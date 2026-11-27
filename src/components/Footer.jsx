import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { ArrowUp, Github, Linkedin } from 'lucide-react'
import { profile, sections } from '../data/profile'

export function BackToTop() {
  const [show, setShow] = useState(false)
  const { scrollYProgress } = useScroll()
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.a href="#home" className="totop" aria-label="Back to top" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
          <svg viewBox="0 0 48 48" aria-hidden="true"><motion.circle cx="24" cy="24" r="22" style={{ pathLength: scrollYProgress }} /></svg>
          <ArrowUp size={20} />
        </motion.a>
      )}
    </AnimatePresence>
  )
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer__name">{profile.name}</p>
        <p className="footer__tag">{profile.tagline}</p>
        <nav aria-label="Footer">{sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <div className="footer__end">
          <p>Copyright © {new Date().getFullYear()} {profile.name}</p>
          <div>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
