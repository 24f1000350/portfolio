import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

const N = 2744 // 14^3, so the lattice is exact

function lattice() {
  const out = new Float32Array(N * 3)
  for (let i = 0; i < N; i++) {
    out.set([(i % 14) / 13 - 0.5, (Math.floor(i / 14) % 14) / 13 - 0.5, Math.floor(i / 196) / 13 - 0.5].map((v) => v * 2.1), i * 3)
  }
  return out
}

// Ten clusters, echoing a ten-class problem.
function clusters() {
  const out = new Float32Array(N * 3)
  let seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const gauss = () => Math.sqrt(-2 * Math.log(rnd() || 1e-6)) * Math.cos(6.283 * rnd())
  for (let i = 0; i < N; i++) {
    const k = i % 10
    const y = 1 - (k + 0.5) / 5
    const r = Math.sqrt(1 - y * y)
    const a = k * 2.39996
    out.set([Math.cos(a) * r * 1.35 + gauss() * 0.13, y * 1.35 + gauss() * 0.13, Math.sin(a) * r * 1.35 + gauss() * 0.13], i * 3)
  }
  return out
}

// An open book: two curved pages, with points gathered into lines of "text".
function book() {
  const out = new Float32Array(N * 3)
  const perPage = N / 2, cols = 49, rows = perPage / cols // 49 x 28
  for (let i = 0; i < N; i++) {
    const side = i < perPage ? -1 : 1
    const j = i % perPage
    const u = (j % cols) / (cols - 1)
    const row = Math.floor(j / cols)
    const v = (Math.floor(row / 2) + (row % 2) * 0.22) / (rows / 2 - 0.6)
    const x = side * (0.04 + u * 1.55)
    const y = (0.5 - v) * 2.05 + Math.sin(u * Math.PI) * 0.12
    const z = -Math.sin(u * Math.PI * 0.85) * 0.38 + u * 0.28
    out.set([x, y, z], i * 3)
  }
  return out
}

const SHAPES = { technology: lattice, intelligence: clusters, education: book }

export default function PointField({ shape, color, reduced }) {
  const host = useRef(null)
  const state = useRef({})
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const el = host.current
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    } catch {
      setFailed(true)
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50)
    camera.position.z = 6

    const shapes = Object.fromEntries(Object.entries(SHAPES).map(([k, f]) => [k, f()]))
    const positions = new Float32Array(N * 3)
    for (let i = 0; i < N * 3; i++) positions[i] = reduced ? shapes[state.current.shape][i] : (Math.random() - 0.5) * 7
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const dot = document.createElement('canvas')
    dot.width = dot.height = 64
    const g = dot.getContext('2d')
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32)
    grad.addColorStop(0, '#fff'); grad.addColorStop(0.45, 'rgba(255,255,255,.85)'); grad.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = grad; g.fillRect(0, 0, 64, 64)
    const texture = new THREE.CanvasTexture(dot)

    const material = new THREE.PointsMaterial({ size: 0.058, map: texture, color: state.current.color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
    const points = new THREE.Points(geometry, material)
    scene.add(points)

    const pointer = { x: 0, y: 0 }
    const target = new THREE.Color()
    let frame = 0, visible = true, t = 0, last = 0

    const render = (now = 0) => {
      const dt = Math.min((now - last) / 1000, 0.05) || 0.016
      last = now
      t += dt
      const goal = shapes[state.current.shape]
      const ease = reduced ? 1 : 1 - Math.pow(0.04, dt)
      for (let i = 0; i < N * 3; i++) positions[i] += (goal[i] - positions[i]) * ease
      geometry.attributes.position.needsUpdate = true
      material.color.lerp(target.set(state.current.color), ease)
      // The book only sways, so it stays readable; the other forms turn a little more.
      const isBook = state.current.shape === 'education'
      const ry = (isBook ? Math.sin(t * 0.5) * 0.22 : 0.65 + Math.sin(t * 0.25) * 0.7) + pointer.x * 0.5
      const rx = (isBook ? -0.35 : 0.32) + pointer.y * 0.3
      points.rotation.y += (ry - points.rotation.y) * (reduced ? 1 : 0.05)
      points.rotation.x += (rx - points.rotation.x) * (reduced ? 1 : 0.05)
      // Each form has its own density and footprint.
      const scale = isBook ? 0.9 : 1
      points.scale.setScalar(points.scale.x + (scale - points.scale.x) * ease)
      material.size += ((state.current.shape === 'technology' ? 0.07 : 0.058) - material.size) * ease
      renderer.render(scene, camera)
      if (!reduced && visible) frame = requestAnimationFrame(render)
    }

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el
      if (!w || !h) return
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.position.z = w / h < 1 ? 6 / Math.max(w / h, 0.7) : 6
      camera.updateProjectionMatrix()
      renderer.render(scene, camera)
    }
    const move = (e) => {
      if (reduced) return
      pointer.x = e.clientX / window.innerWidth - 0.5
      pointer.y = e.clientY / window.innerHeight - 0.5
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (visible) frame = requestAnimationFrame(render)
    })
    io.observe(el)
    window.addEventListener('pointermove', move, { passive: true })
    state.current.redraw = () => { if (reduced) render() }
    resize()

    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect(); io.disconnect()
      window.removeEventListener('pointermove', move)
      geometry.dispose(); material.dispose(); texture.dispose(); renderer.dispose()
      renderer.domElement.remove()
    }
  }, [reduced])

  // Declared first-run values are read inside the effect above.
  state.current.shape = shape
  state.current.color = color
  useEffect(() => { state.current.redraw?.() }, [shape, color])

  return (
    <div ref={host} className="pointfield" role="img" aria-label={`A field of points arranged to represent ${shape}`}>
      {failed && <p className="pointfield__fallback">Technology, intelligence and education.</p>}
    </div>
  )
}
