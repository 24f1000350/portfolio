import { lazy, Suspense, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { pillars, profile } from '../data/profile'
import { useMediaQuery } from '../hooks'

const PointField = lazy(() => import('../components/PointField'))
const ease = [0.2, 0.7, 0.2, 1]

export default function Hero({ ready }) {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [index, setIndex] = useState(0)
  const [manual, setManual] = useState(false)
  const pillar = pillars[index]

  useEffect(() => {
    if (!ready || manual || reduced) return
    const t = setInterval(() => setIndex((i) => (i + 1) % pillars.length), 5200)
    return () => clearInterval(t)
  }, [ready, manual, reduced])

  const state = ready ? 'show' : 'hide'
  const up = (delay) => ({ variants: { hide: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }, initial: 'hide', animate: state, transition: { delay, duration: 0.7, ease } })
  const line = (delay) => ({ variants: { hide: { y: '108%' }, show: { y: 0 } }, initial: 'hide', animate: state, transition: { delay, duration: 0.95, ease } })

  return (
    <section id="home" className="hero" aria-labelledby="hero-name">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <h1 id="hero-name" className="hero__name" aria-label={profile.name}>
            <span className="mask" aria-hidden="true"><motion.span className="word" {...line(0.05)}>{profile.firstName}</motion.span></span>
            <span className="mask" aria-hidden="true"><motion.span className="word gradient" {...line(0.17)}>{profile.lastName}</motion.span></span>
          </h1>
          <motion.p className="hero__roles" {...up(0.4)}>
            {profile.roles.map((r) => <span key={r}>{r}</span>)}
          </motion.p>
          <motion.p className="hero__headline" {...up(0.52)}>
            {profile.headline.map((h) => <span key={h}>{h} </span>)}
          </motion.p>
          <motion.p className="hero__intro" {...up(0.64)}>{profile.intro}</motion.p>
          <motion.div className="actions" {...up(0.76)}>
            <a className="btn btn--primary" href="#projects">Explore My Work</a>
            <a className="btn" href="#contact">Let's Connect</a>
            {profile.resumeUrl && <a className="btn" href={profile.resumeUrl} download><Download size={18} /> Download Resume</a>}
          </motion.div>
        </div>

        <motion.div className="hero__visual" style={{ '--accent': pillar.color }} {...up(0.3)}>
          <div className="hero__stage">
            <Suspense fallback={<div className="pointfield" />}>
              <PointField shape={pillar.id} color={pillar.color} reduced={reduced} />
            </Suspense>
          </div>
          <div className="switcher" role="group" aria-label="Change the shape of the point field">
            {pillars.map((p, i) => (
              <button key={p.id} style={{ '--accent': p.color }} aria-pressed={i === index} onClick={() => { setIndex(i); setManual(true) }}>
                {i === index && <motion.span layoutId="switch-line" className="switcher__line" />}
                {p.title}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
      <a href="#about" className="scroll-cue" aria-label="Scroll to About">
        <span>Scroll</span><ArrowDown size={16} />
      </a>
    </section>
  )
}
