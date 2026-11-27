import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import * as Icons from '../components/icons'
import { skillGroups } from '../data/profile'
import { RevealHeading } from '../components/Reveal'

export default function Skills() {
  const [active, setActive] = useState(0)
  const group = skillGroups[active]

  const onKey = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (active + step + skillGroups.length) % skillGroups.length
    setActive(next)
    document.getElementById(`tab-${skillGroups[next].id}`).focus()
  }

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <RevealHeading id="skills-title" text="Technical skills" />
        <div className="skills">
          <div className="skills__tabs" role="tablist" aria-label="Skill categories" onKeyDown={onKey}>
            {skillGroups.map((g, i) => (
              <button key={g.id} id={`tab-${g.id}`} role="tab" aria-selected={i === active} aria-controls="skill-panel" tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>
                {i === active && <motion.span layoutId="skill-tab" className="skills__marker" />}
                <span>{g.title}</span>
              </button>
            ))}
          </div>
          <div id="skill-panel" className="skills__panel" role="tabpanel" aria-labelledby={`tab-${group.id}`}>
            <AnimatePresence mode="wait">
              <motion.ul key={group.id} initial="hide" animate="show" exit={{ opacity: 0, transition: { duration: 0.15 } }} transition={{ staggerChildren: 0.05 }}>
                {group.skills.map(([name, icon]) => {
                  const Icon = Icons[icon]
                  return (
                    <motion.li key={name} variants={{ hide: { opacity: 0, scale: 0.85, y: 14 }, show: { opacity: 1, scale: 1, y: 0 } }}>
                      <div className="skill" data-cursor>
                        <Icon size={30} strokeWidth={1.4} aria-hidden="true" />
                        <span>{name}</span>
                      </div>
                    </motion.li>
                  )
                })}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
