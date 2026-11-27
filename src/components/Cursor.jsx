import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useMediaQuery } from '../hooks'

// A trailing ring. The system cursor stays visible, so usability is unaffected.
export default function Cursor() {
  const enabled = useMediaQuery('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 450, damping: 35, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 450, damping: 35, mass: 0.4 })
  const [big, setBig] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY)
      setBig(!!e.target.closest?.('a, button, input, textarea, [data-cursor]'))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <motion.div className="cursor" style={{ x: sx, y: sy }} aria-hidden="true">
      <span className={big ? 'is-big' : ''} />
    </motion.div>
  )
}
