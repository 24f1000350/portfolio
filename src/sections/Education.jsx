import { useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { education } from '../data/profile'
import { RevealHeading, Rise } from '../components/Reveal'

export default function Education() {
  const ref = useRef(null)
  const [selected, setSelected] = useState(education.timeline.findIndex((t) => t.current))
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26 })

  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="wrap edu">
        <div className="edu__about">
          <RevealHeading id="education-title" text="Education" />
          <Rise>
            <h3>{education.institute}</h3>
            <p className="muted">{education.program}</p>
          </Rise>
          <Rise>
            <h4>What I'm learning towards</h4>
            <ul className="tags">{education.interests.map((i) => <li key={i}>{i}</li>)}</ul>
          </Rise>
        </div>
        <div className="timeline" ref={ref}>
          <div className="timeline__track" aria-hidden="true"><motion.i style={{ scaleY: progress }} /></div>
          <ol>
            {education.timeline.map((item, i) => (
              <li key={item.when} className={`${selected === i ? 'is-open' : ''} ${item.current ? 'is-current' : ''}`}>
                <button onClick={() => setSelected(i)} aria-expanded={selected === i}>
                  <span className="timeline__dot" aria-hidden="true" />
                  <span className="timeline__when">{item.when}</span>
                  <span className="timeline__title">{item.title}</span>
                </button>
                <motion.div className="timeline__body" initial={false} animate={{ height: selected === i ? 'auto' : 0, opacity: selected === i ? 1 : 0 }}>
                  <p>{item.text}</p>
                </motion.div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
