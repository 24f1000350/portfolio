import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Code, BrainCircuit, GraduationCap } from 'lucide-react'
import { about, pillars } from '../data/profile'
import { RevealHeading, Rise } from '../components/Reveal'

gsap.registerPlugin(ScrollTrigger)
const icons = { technology: Code, intelligence: BrainCircuit, education: GraduationCap }

export default function About() {
  const lead = useRef(null)
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(lead.current.querySelectorAll('span'), { opacity: 0.18 }, {
        opacity: 1, stagger: 0.05, ease: 'none',
        scrollTrigger: { trigger: lead.current, start: 'top 85%', end: 'bottom 55%', scrub: true },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap">
        <RevealHeading id="about-title" text="One person, three ways of working." />
        <p className="about__lead" ref={lead}>
          {about.paragraphs[0].split(' ').map((w, i) => <span key={i}>{w} </span>)}
        </p>
        <Rise as="p" className="about__sub">{about.paragraphs[1]}</Rise>
        <div className="pillars">
          {pillars.map((p, i) => {
            const Icon = icons[p.id]
            return (
              <Rise key={p.id} delay={i * 0.12} className="pillar">
                <div style={{ '--accent': p.color }}>
                  <Icon className="pillar__icon" size={40} strokeWidth={1.25} aria-hidden="true" />
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </Rise>
            )
          })}
        </div>
      </div>
    </section>
  )
}
