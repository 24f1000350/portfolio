import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Github, Globe, Linkedin, Mail, Phone } from 'lucide-react'
import { contactForm, profile } from '../data/profile'
import { RevealHeading, Rise } from '../components/Reveal'

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const area = Object.assign(document.createElement('textarea'), { value: text })
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}

function CopyButton({ value, label }) {
  const [status, setStatus] = useState('')
  const copy = async () => {
    setStatus((await copyText(value)) ? 'Copied' : 'Copy failed')
    setTimeout(() => setStatus(''), 1800)
  }
  return (
    <button type="button" className="copy" onClick={copy} aria-label={`Copy ${label}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={status} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }}>
          {status === 'Copied' ? <Check size={17} /> : <Copy size={17} />}
        </motion.span>
      </AnimatePresence>
      <span className="copy__status" role="status">{status}</span>
    </button>
  )
}

const rules = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Enter your name.'),
  contact: (v) => (/^\S+@\S+\.\S{2,}$/.test(v.trim()) || /^\+?[\d\s()-]{8,18}$/.test(v.trim()) ? '' : 'Enter a valid email address or phone number.'),
  message: (v) => (v.trim().length >= 10 ? '' : 'Write at least 10 characters.'),
}
const empty = { name: '', contact: '', message: '', 'bot-field': '' }

// __ON_NETLIFY__ is set at build time (see vite.config.js).
const delivery = contactForm.endpoint ? 'endpoint' : __ON_NETLIFY__ ? 'netlify' : 'none'

function Form() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const change = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((x) => ({ ...x, [name]: rules[name](value) }))
    if (status !== 'idle') setStatus('idle')
  }

  const submit = async (e) => {
    e.preventDefault()
    const found = Object.fromEntries(Object.entries(rules).map(([k, rule]) => [k, rule(values[k])]))
    setErrors(found)
    const first = Object.keys(found).find((k) => found[k])
    if (first) return e.target.elements[first].focus()

    if (delivery === 'none') {
      const text = `${values.message.trim()}\n\n${values.name.trim()} (${values.contact.trim()})`
      return setStatus((await copyText(text)) ? 'copied' : 'error')
    }
    if (values['bot-field']) return
    setStatus('sending')
    try {
      const res = delivery === 'endpoint'
        ? await fetch(contactForm.endpoint, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(values) })
        : await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ 'form-name': 'contact', ...values }).toString() })
      if (!res.ok) throw new Error(res.status)
      setValues(empty)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const field = (name, label, props = {}) => {
    const Tag = props.rows ? 'textarea' : 'input'
    return (
      <div className="field">
        <label htmlFor={`f-${name}`}>{label}</label>
        <Tag id={`f-${name}`} name={name} value={values[name]} onChange={change} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `e-${name}` : undefined} {...props} />
        {errors[name] && <p className="field__error" id={`e-${name}`}>{errors[name]}</p>}
      </div>
    )
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      {field('name', 'Your name', { autoComplete: 'name', maxLength: 80 })}
      {field('contact', 'Your email or phone', { maxLength: 120 })}
      {field('message', 'Your message', { rows: 5, maxLength: 2000 })}
      <input className="sr-only" tabIndex={-1} aria-hidden="true" autoComplete="off" name="bot-field" value={values['bot-field']} onChange={change} />
      <button className="btn btn--primary" disabled={status === 'sending'}>
        {delivery === 'none' ? 'Copy my message' : status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p className={`form__status ${status === 'error' ? 'is-error' : ''}`} role="status">
        {status === 'sent' && 'Message sent. Thank you.'}
        {status === 'error' && 'That did not go through. Please reach me on LinkedIn or by phone.'}
        {status === 'copied' && <>Message copied. Paste it to me on <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>.</>}
        {status === 'idle' && delivery === 'none' && 'Direct sending is not set up yet. Copy your message, then paste it to me on LinkedIn.'}
      </p>
    </form>
  )
}

export default function Contact() {
  const rows = [
    { icon: Phone, label: 'Phone', text: profile.phoneDisplay, href: profile.phoneHref, copy: profile.phoneDisplay },
    profile.email && { icon: Mail, label: 'Email', text: profile.email, href: `mailto:${profile.email}`, copy: profile.email },
    { icon: Linkedin, label: 'LinkedIn', text: 'aman-kushwaha-43744a291', href: profile.linkedin, copy: profile.linkedin, external: true },
    { icon: Github, label: 'GitHub', text: '24f1000350', href: profile.github, copy: profile.github, external: true },
    { icon: Globe, label: 'Website', text: 'amankushwaha.me', href: profile.website, copy: profile.website },
  ].filter(Boolean)

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap">
        <RevealHeading id="contact-title" className="contact__title" text="Have an Idea? Let's Build Something Meaningful." />
        <div className="contact__grid">
          <Rise>
            <p className="contact__name">{profile.name}</p>
            <ul className="contact__list">
              {rows.map(({ icon: Icon, label, text, href, copy, external }) => (
                <li key={label}>
                  <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                    <span className="contact__icon"><Icon size={20} aria-hidden="true" /></span>
                    <span><small>{label}</small>{text}</span>
                  </a>
                  <CopyButton value={copy} label={label} />
                </li>
              ))}
            </ul>
          </Rise>
          <Rise delay={0.12}><Form /></Rise>
        </div>
      </div>
    </section>
  )
}
