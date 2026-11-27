// Illustrative diagrams of each project's structure. They are not screenshots.
// To use a real screenshot, add `image: '/my-shot.webp'` to the project in profile.js.

const Box = ({ x, y, w = 120, h = 44, label, hi }) => (
  <g className={hi ? 'v-box v-box--hi' : 'v-box'}>
    <rect x={x} y={y} width={w} height={h} rx="10" />
    <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle">{label}</text>
  </g>
)

function Pipeline() {
  return (
    <>
      {['Admin', 'Company', 'Student'].map((r, i) => <Box key={r} x={40 + i * 185} y={44} w={150} label={r} hi={i === 2} />)}
      <path className="v-flow" d="M115 88 V150 H485 V88 M300 88 V150 M300 150 V196" />
      {['Applied', 'Tracked', 'Shortlisted'].map((s, i) => <Box key={s} x={40 + i * 185} y={238} w={150} label={s} />)}
      <Box x={225} y={174} w={150} h={34} label="Placement drive" hi />
      <path className="v-flow" d="M300 208 V222 H115 V238 M300 222 V238 M300 222 H485 V238" />
      <text className="v-note" x="300" y="322" textAnchor="middle">or rejected, with a notification</text>
    </>
  )
}

function Architecture() {
  return (
    <>
      <Box x={30} y={150} label="Vue.js" />
      <Box x={235} y={132} w={130} h={80} label="Flask API" hi />
      <Box x={450} y={58} label="SQLite" />
      <Box x={450} y={150} label="Redis" />
      <Box x={450} y={256} label="Celery" />
      <path className="v-flow" d="M150 172 H235 M365 160 C410 160 405 80 450 80 M365 172 H450 M510 194 V256" />
      <text className="v-note" x="192" y="158" textAnchor="middle">REST</text>
      <text className="v-note" x="430" y="285" textAnchor="end">background tasks</text>
    </>
  )
}

function Slots() {
  const taken = [1, 4, 7, 8, 12, 17]
  return (
    <>
      <text className="v-note" x="60" y="52">Examination slots</text>
      {Array.from({ length: 20 }, (_, i) => (
        <rect key={i} className={taken.includes(i) ? 'v-slot v-slot--taken' : 'v-slot'} style={{ '--d': `${i * 60}ms` }} x={60 + (i % 5) * 98} y={72 + Math.floor(i / 5) * 58} width="86" height="46" rx="8" />
      ))}
      <rect className="v-slot--key v-slot--taken" x="60" y="318" width="12" height="12" rx="3" /><text className="v-note" x="80" y="329">booked</text>
      <rect className="v-slot--key v-slot" x="160" y="318" width="12" height="12" rx="3" /><text className="v-note" x="180" y="329">open</text>
    </>
  )
}

function Clusters() {
  const hues = ['#a98bff', '#5b8cff', '#45dbe6', '#c3b0ff', '#8fb0ff', '#7be9f0', '#8a6cf0', '#3d6fe0', '#2fb8c4', '#e0d6ff']
  const centres = [[90, 90], [200, 70], [315, 105], [430, 70], [520, 135], [85, 230], [195, 190], [310, 255], [420, 195], [500, 270]]
  return (
    <>
      {centres.map(([cx, cy], k) => (
        <g key={k} className="v-cluster" style={{ '--d': `${k * 200}ms` }} fill={hues[k]}>
          {Array.from({ length: 22 }, (_, i) => {
            const r = Math.sqrt(i / 22) * 36, a = i * 2.4 + k
            return <circle key={i} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r * 0.8} r="3.4" />
          })}
        </g>
      ))}
      <text className="v-note" x="300" y="332" textAnchor="middle">ten expression categories</text>
    </>
  )
}

const visuals = { pipeline: Pipeline, architecture: Architecture, slots: Slots, clusters: Clusters }

export default function ProjectVisual({ project }) {
  if (project.image) return <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
  const Visual = visuals[project.visual]
  return (
    <svg viewBox="0 0 600 360" role="img" aria-label={`Illustration of the ${project.title} structure`}>
      <Visual />
    </svg>
  )
}
