import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { profile, sections } from '../data/profile'
import { useActiveSection } from '../hooks'

const ids = sections.map(([id]) => id)

export default function Navbar() {
  const active = useActiveSection(ids)
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!open) return
    const key = (e) => e.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 901px)')
    const close = () => wide.matches && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', key)
    wide.addEventListener('change', close)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', key)
      wide.removeEventListener('change', close)
    }
  }, [open])

  const go = () => { document.body.style.overflow = ''; setOpen(false) }

  return (
    <header className={`nav ${solid || open ? 'is-solid' : ''}`}>
      <div className="nav__bar">
        <a className="logo" href="#home" onClick={go} aria-label={`${profile.name}, home`}>{profile.monogram}</a>
        <nav className="nav__links" aria-label="Primary">
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''} aria-current={active === id ? 'true' : undefined}>
              {active === id && <motion.span layoutId="nav-pill" className="nav__pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <button className="nav__toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" className="nav__mobile" aria-label="Mobile" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            {sections.map(([id, label], i) => (
              <motion.a key={id} href={`#${id}`} onClick={go} className={active === id ? 'is-active' : ''} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>{label}</motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
