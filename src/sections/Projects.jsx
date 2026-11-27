import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { profile, projects } from '../data/profile'
import ProjectVisual from '../components/ProjectVisual'
import { RevealHeading, Rise } from '../components/Reveal'
import { useMediaQuery } from '../hooks'

function Preview({ project }) {
  const tilt = useMediaQuery('(hover: hover) and (prefers-reduced-motion: no-preference)')
  const rx = useSpring(0, { stiffness: 200, damping: 20 })
  const ry = useSpring(0, { stiffness: 200, damping: 20 })
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const glow = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 65%)`

  const move = (e) => {
    if (!tilt) return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 8); rx.set((0.5 - py) * 8)
    gx.set(px * 100); gy.set(py * 100)
  }
  const leave = () => { rx.set(0); ry.set(0) }

  return (
    <div className="project__stage" onPointerMove={move} onPointerLeave={leave} data-cursor>
      <motion.figure className="project__preview" style={{ rotateX: rx, rotateY: ry }}>
        <motion.span className="project__glow" style={{ background: glow }} aria-hidden="true" />
        <ProjectVisual project={project} />
        {!project.image && <figcaption>Illustrative diagram</figcaption>}
      </motion.figure>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="wrap">
        <RevealHeading id="projects-title" text="Featured projects" />
        <div className="projects">
          {projects.map((p) => (
            <article key={p.id} className="project" style={{ '--accent': p.accent }}>
              <Rise className="project__media"><Preview project={p} /></Rise>
              <Rise className="project__text" delay={0.1}>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <ul className="tags" aria-label="Technologies used">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                <h4>{p.featureLabel || 'Key features'}</h4>
                <ul className="features">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <div className="actions">
                  {p.repo && <a className="btn btn--small" href={p.repo} target="_blank" rel="noreferrer"><Github size={16} /> View code</a>}
                  {p.demo
                    ? <a className="btn btn--small" href={p.demo} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live demo</a>
                    : <span className="soon">Live demo: Coming Soon</span>}
                </div>
              </Rise>
            </article>
          ))}
        </div>
        <Rise className="projects__more">
          <a className="btn" href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> Visit my GitHub profile</a>
        </Rise>
      </div>
    </section>
  )
}
