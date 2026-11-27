import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { profile } from '../data/profile'

export default function Preloader({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1300)
    return () => clearTimeout(t)
  }, [onDone])
  return (
    <motion.div className="preloader" exit={{ y: '-100%' }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }} role="status" aria-label="Loading">
      <div className="preloader__dots" aria-hidden="true">
        {Array.from({ length: 25 }, (_, i) => <i key={i} style={{ animationDelay: `${((i % 5) + Math.floor(i / 5)) * 70}ms` }} />)}
      </div>
      <strong aria-hidden="true">{profile.monogram}</strong>
    </motion.div>
  )
}
