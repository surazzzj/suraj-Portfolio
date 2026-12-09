# Suraj Rawat — Developer Portfolio

A personal full-stack developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS 4**, **GSAP**, **Lenis**, and **Motion**—combining editorial typography, light and dark themes, custom architectural project previews, and dedicated case-study routes.

**Live Site:** [https://suraj-rawat-portfolio-xi.vercel.app](https://suraj-rawat-portfolio-xi.vercel.app)

---

## Highlights

- **Editorial & Modern Typography**: `Instrument Serif` paired with `Cormorant Garamond` italic for expressive Hero and Contact headlines, `Space Grotesk` for section and card headings, `Manrope` for body copy, and `Geist Mono` for technical metadata.
- **Light & Dark Theme System**: CSS-variable design tokens (`#F7F5F0` warm paper light mode / `#111110` deep charcoal dark mode) with `#C46B45` copper accents, OS preference detection on first load, and persistent toggle state.
- **Smooth Motion & Micro-Interactions**:
  - **Lenis** smooth wheel scrolling synchronized with **GSAP `ScrollTrigger`**.
  - **Motion** spring transitions for active navigation pills, category filter tabs, accessible modals, and the full-height mobile menu drawer.
  - Full `prefers-reduced-motion` support across CSS, Lenis, GSAP, and Motion.
- **Dedicated Project Case Studies**: Individual routes for every featured build detailing overview, purpose, key features, technology stack, architecture notes, and verified links.
- **Centralized Configuration**: All personal copy, social links, projects, and skill categories live in typed modules under `src/data/`.

---

## Featured Projects

| Project | Category | Links |
| --- | --- | --- |
| **Prescripto** | Appointment Booking Platform | [Live Demo](https://finalprescripto.netlify.app) · [Backend](https://prescripto-c9lx.onrender.com) |
| **Forever** | E-commerce Application | [Live Demo](https://updatedforever-frontend.netlify.app) |
| **Imagify** | AI-Powered Image Generation Application | [Live Demo](https://finalimagify.netlify.app) · [Backend](https://imagify-73dh.onrender.com) |
| **Insta Analyzer** | Instagram Data Analysis Tool | [GitHub](https://github.com/surazzzj/insta-analyzer) |

---

## Tech Stack

- **Framework**: Next.js `16.5.1` (App Router, Turbopack, Cache Components)
- **Language**: TypeScript (`strict: true`)
- **Styling**: Tailwind CSS `4.3.3`
- **Animation**: GSAP (`gsap`), Lenis (`lenis`), Motion (`motion`)
- **Icons & Fonts**: Lucide React (`lucide-react`), `next/font/google`
- **Deployment**: Vercel

---

## Routes

- `/` — Multi-section portfolio homepage (Hero, About, Selected Work, Technical Stack, Experience & Education, Beyond Code / Shivframes, Contact)
- `/about` — Extended background, focus summary, skills, and experience
- `/projects` — Interactive category-filtered project archive (`All`, `Full-Stack`, `AI & SaaS`, `Developer Utility`)
- `/projects/[slug]` — Case study pages (`prescripto`, `forever`, `imagify`, `insta-analyzer`)
- `/contact` — Direct channels and location overview
- `/robots.txt`, `/sitemap.xml`, `/icon.svg` — SEO and site identity metadata

---

## Project Structure

```text
src/
  app/
    about/page.tsx
    contact/page.tsx
    projects/
      page.tsx
      [slug]/
        page.tsx
        not-found.tsx
    error.tsx
    globals.css
    icon.svg
    layout.tsx
    loading.tsx
    not-found.tsx
    page.tsx
    robots.ts
    sitemap.ts
  components/
    layout/
    projects/
    providers/
    sections/
    ui/
  data/
    profile.ts
    projects.ts
    skills.ts
  lib/
    resume.ts
    utils.ts
  types/
    index.ts
```

---

## Getting Started Locally

```bash
# Install dependencies
npm install

# Run the development server
npm run dev

# Lint and build for production
npm run lint
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Configuration & Customization

Personal details and optional integrations are centralized in [`src/data/profile.ts`](src/data/profile.ts):

- **Email CTA**: Set `NEXT_PUBLIC_CONTACT_EMAIL` in `.env.local` (or update `email` in `src/data/profile.ts`).
- **Canonical Site URL**: Set `NEXT_PUBLIC_SITE_URL` in `.env.local` (defaults to `https://surajrawat.vercel.app`).
- **Resume PDF**: Place your real PDF at `public/resume.pdf` — [`src/lib/resume.ts`](src/lib/resume.ts) detects it automatically and enables direct download links.

---

## Connect

- **GitHub**: [github.com/surazzzj](https://github.com/surazzzj)
- **LinkedIn**: [linkedin.com/in/suraj-rawat-510bb1229](https://linkedin.com/in/suraj-rawat-510bb1229)
- **Instagram (Shivframes)**: [@shivframes_](https://instagram.com/shivframes_)
