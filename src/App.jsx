import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Cursor from './components/Cursor'
import Particles from './components/Particles'
import Footer, { BackToTop } from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Education from './sections/Education'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Explore from './sections/Explore'
import Contact from './sections/Contact'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loading, setLoading] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const done = useCallback(() => setLoading(false), [])
  const ambient = useRef(null)

  useEffect(() => {
    // Parallax for the ambient light.
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray(ambient.current.children).forEach((el, i) => {
        gsap.to(el, { yPercent: i % 2 ? 60 : -50, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 1 } })
      })
    })
    // Honour a #section link once content exists.
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
    return () => mm.revert()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Preloader onDone={done} />}</AnimatePresence>
      <a className="skip" href="#about">Skip to content</a>
      <div className="ambient" ref={ambient} aria-hidden="true"><i /><i /><i /></div>
      <Particles />
      <Cursor />
      <Navbar />
      <main>
        <Hero ready={!loading} />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Experience />
        <Explore />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  )
}
