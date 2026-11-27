import { useEffect, useRef } from 'react'
import { useMediaQuery } from '../hooks'

// Faint drifting dust behind the whole page; nearby motes lean away from the pointer.
export default function Particles() {
  const ref = useRef(null)
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w, h, dots, frame
    const pointer = { x: -999, y: -999 }
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const d of dots) {
        if (!reduced) {
          d.y -= d.v; if (d.y < -4) d.y = h + 4
        }
        const dx = d.x - pointer.x, dy = d.y - pointer.y
        const dist = Math.hypot(dx, dy)
        const push = dist < 130 ? (130 - dist) / 130 * 18 : 0
        ctx.globalAlpha = d.a + push / 60
        ctx.beginPath()
        ctx.arc(d.x + (dx / (dist || 1)) * push, d.y + (dy / (dist || 1)) * push, d.r, 0, 6.283)
        ctx.fill()
      }
      if (!reduced) frame = requestAnimationFrame(draw)
    }
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth; h = window.innerHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = '#aebcff'
      dots = Array.from({ length: Math.min(90, Math.round(w / 16)) }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: 0.5 + Math.random() * 1.2, v: 0.05 + Math.random() * 0.18, a: 0.08 + Math.random() * 0.28,
      }))
      cancelAnimationFrame(frame)
      draw()
    }
    const move = (e) => { pointer.x = e.clientX; pointer.y = e.clientY }
    size()
    window.addEventListener('resize', size)
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', size)
      window.removeEventListener('pointermove', move)
    }
  }, [reduced])

  return <canvas ref={ref} className="particles" aria-hidden="true" />
}
