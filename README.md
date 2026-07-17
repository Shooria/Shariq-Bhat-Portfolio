# Shariq Mushtaq Bhat — Personal Portfolio

A luxury-editorial personal website built for Shariq Mushtaq Bhat's transition
from commercial business development into luxury hospitality. Positioned for
recruiters at brands like Aman, Four Seasons, Six Senses, Ritz-Carlton,
Rosewood, Raffles, Mandarin Oriental, Jumeirah, Accor Luxury and NEOM.

## Design system

- **Palette:** Warm Ivory `#F7F3EC`, Stone `#EFE8D9`, Deep Charcoal `#28241F`,
  Champagne Gold `#B08D57` / `#C9A96E`, Warm Grey borders `#D9CFBE`.
- **Type:** Cormorant Garamond (display) paired with Inter (body/UI), loaded
  via `next/font/google` in `app/layout.tsx`.
- **Signature element — "The Thread":** a single champagne-gold hairline runs
  the full height of the page and fills in sync with scroll position
  (`components/Thread.tsx`), visually tying every chapter of the story
  together — a nod to the relationship-building throughline of the resume.
- **Motion:** Framer Motion, luxury-paced eases (`cubic-bezier(0.22,1,0.36,1)`),
  scroll-triggered reveals only — no bounce, no spin, `prefers-reduced-motion`
  respected globally in `app/globals.css`.

## Content policy

All copy is derived strictly from the uploaded resume. No hospitality job
titles, employers, or experience have been invented. Positioning language
intentionally uses terms like "Commercial Professional," "Relationship
Builder," and "Transitioning into Luxury Hospitality" rather than any
hospitality-insider title, per the brief.

Two items from the source resume were deliberately **left off the public
site** as a matter of standard personal-safety practice for a public-facing
page — date of birth and home address. Everything else (email, phone,
LinkedIn name, full work history, education, certifications, achievements)
is included.

**Before deploying:** the resume text only contained the LinkedIn display
name "Shariq Bhat," not a profile URL. Open `lib/data.ts` and set
`contact.linkedinHref` to the real profile URL — it currently points to `#`.

## Project structure

```
app/
  layout.tsx        Root layout, fonts, SEO metadata
  page.tsx           Composes all sections
  globals.css         Design tokens, base styles, signature-element CSS
  sitemap.ts          Dynamic sitemap
components/
  Nav.tsx             Minimal fixed navigation
  Thread.tsx          Scroll-linked signature line
  Reveal.tsx           Reusable scroll-reveal wrapper
  Hero.tsx, About.tsx, Journey.tsx, Experience.tsx, Achievements.tsx,
  Counter.tsx, Skills.tsx, Philosophy.tsx, Gallery.tsx, ResumeSection.tsx,
  Contact.tsx, Footer.tsx
lib/
  data.ts             All resume-derived content in one place
public/
  images/             Portrait photography
  Shariq_Mushtaq_Bhat_Resume.pdf
  robots.txt
```

## Getting started

Requires Node.js 18.18+.

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Build

```bash
npm run build
npm run start
```

## Deployment (Vercel — recommended)

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Next.js** (auto-detected). No environment variables
   are required.
4. Deploy. Vercel will build and host the site on a `*.vercel.app` domain,
   or attach a custom domain under Project → Settings → Domains.

## Deployment (alternative — Netlify)

1. `npm run build`
2. Install the Netlify Next.js runtime plugin, or deploy via the Netlify CLI:
   `netlify deploy --build`
3. Set the publish directory to `.next` and enable the official Next.js
   plugin so server components and image optimisation keep working.

## Before going live — checklist

- [ ] Set the real LinkedIn URL in `lib/data.ts`
- [ ] Update `siteUrl` in `app/layout.tsx` and `app/sitemap.ts` to the final
      domain
- [ ] Swap the placeholder Open Graph image if a dedicated share image is
      preferred over the hero portrait
- [ ] Run `npm run build` locally once and click through every section on
      mobile width before deploying
- [ ] Run a Lighthouse pass in Chrome DevTools after the first deploy to
      confirm Performance / Accessibility / SEO scores

## Accessibility & performance notes

- All interactive elements have visible keyboard focus states
  (`app/globals.css`).
- `prefers-reduced-motion` disables animation and smooth scroll globally.
- Images use `next/image` with explicit `sizes` for responsive loading.
- Fonts are subset and loaded with `display: swap` to avoid blocking render.
