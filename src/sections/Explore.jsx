import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import * as Icons from '../components/icons'
import { interests } from '../data/profile'
import { RevealHeading } from '../components/Reveal'

// Positions around an ellipse, in percent.
const spot = (i) => {
  const a = (i / interests.length) * Math.PI * 2 - Math.PI / 2
  return [50 + Math.cos(a) * 38, 50 + Math.sin(a) * 41]
}

export default function Explore() {
  const [active, setActive] = useState(0)
  const item = interests[active]

  return (
    <section id="explore" className="section" aria-labelledby="explore-title">
      <div className="wrap">
        <RevealHeading id="explore-title" text="What I explore" />
        <p className="muted">Choose an interest to see what it connects to.</p>
        <div className="orbit">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <ellipse cx="50" cy="50" rx="38" ry="41" />
            {item.links.map((name) => {
              const [x1, y1] = spot(active)
              const [x2, y2] = spot(interests.findIndex((x) => x.name === name))
              return <motion.path key={item.name + name} d={`M${x1} ${y1} Q50 50 ${x2} ${y2}`} style={{ stroke: item.color }} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 0.6 }} />
            })}
          </svg>
          {interests.map((it, i) => {
            const Icon = Icons[it.icon]
            const [x, y] = spot(i)
            const state = i === active ? 'is-active' : item.links.includes(it.name) ? 'is-linked' : ''
            return (
              <button key={it.name} className={`orbit__node ${state}`} style={{ left: `${x}%`, top: `${y}%`, '--accent': it.color, '--d': `${i * -0.8}s` }} aria-pressed={i === active} onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}>
                <span><Icon size={20} aria-hidden="true" />{it.name}</span>
              </button>
            )
          })}
          <div className="orbit__core" aria-live="polite" style={{ '--accent': item.color }}>
            <AnimatePresence mode="wait">
              <motion.div key={item.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                <h3>{item.name}</h3>
                <p>{item.note}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
