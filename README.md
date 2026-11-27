# Aman Kushwaha: portfolio

React + Vite, Framer Motion, GSAP, Three.js, Lucide.

    npm install
    npm run dev       # local development
    npm run build     # production files in dist/

Needs Node 20.19+ or 22.12+.

## Editing your details
Everything is in `src/data/profile.js`.

| To add | Set |
|---|---|
| Email | `profile.email` |
| Resume button | put `resume.pdf` in `public/`, set `profile.resumeUrl: '/resume.pdf'` |
| Project code / demo links | `repo` and `demo` on each project |
| Real screenshots | put the file in `public/`, add `image: '/file.webp'` to the project |

SEO text and social-preview tags are in `index.html`.

## Deploying (Netlify recommended)
1. Push this folder to a GitHub repository.
2. Netlify > Add new site > Import from Git. Settings come from `netlify.toml`.
3. In the site's **Forms** settings, enable form detection, then redeploy. Messages appear under Forms; add a notification there if you want alerts.
4. Send yourself a test message and confirm it arrives.

Deploy from Git (not drag-and-drop of `dist/`): the form only switches on when Netlify runs the build.

**Vercel:** import the repository. For the contact form, create a form endpoint (e.g. Formspree) and set
`contactForm.endpoint` in `profile.js`. Until then the form copies the message and points visitors to LinkedIn.

## Domain: amankushwaha.me
Register the domain if you have not, add it under the host's Domains settings, then create the DNS records
the host shows you at your registrar. HTTPS is issued automatically once DNS resolves.
