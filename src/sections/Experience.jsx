import { MapPin } from 'lucide-react'
import { venture } from '../data/profile'
import { RevealHeading, Rise } from '../components/Reveal'

export default function Experience() {
  return (
    <section id="experience" className="section venture" aria-labelledby="experience-title">
      <div className="wrap">
        <RevealHeading id="experience-title" text="Beyond Technology" />
        <RevealHeading as="p" className="venture__quote" text={venture.philosophy} />
        <div className="venture__grid">
          <Rise>
            <h3>{venture.role}, {venture.name}</h3>
            <p className="venture__place"><MapPin size={16} aria-hidden="true" /> {venture.location}</p>
            <p className="muted">{venture.description}</p>
          </Rise>
          <Rise delay={0.12}>
            <h4>{venture.experienceYears} years of teaching experience</h4>
            <table className="subjects">
              <caption className="sr-only">Subjects taught</caption>
              <thead className="sr-only"><tr><th>Subject</th><th>Classes</th></tr></thead>
              <tbody>{venture.subjects.map(([s, c]) => <tr key={s + c}><th scope="row">{s}</th><td>{c}</td></tr>)}</tbody>
            </table>
          </Rise>
        </div>
        <div className="venture__cross">
          {venture.intersection.map(([title, text], i) => (
            <Rise key={title} delay={i * 0.1}><h4>{title}</h4><p className="muted">{text}</p></Rise>
          ))}
        </div>
      </div>
    </section>
  )
}
