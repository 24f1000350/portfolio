import { createRoot } from 'react-dom/client'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/instrument-sans'
import './styles/base.css'
import { profile } from './data/profile'

createRoot(document.getElementById('root')).render(
  <main className="notfound">
    <p className="notfound__code gradient">404</p>
    <h1>This page does not exist.</h1>
    <p className="muted">The address may be mistyped, or the page may have moved.</p>
    <a className="btn btn--primary" href="/">Go to {profile.name}'s homepage</a>
  </main>,
)
