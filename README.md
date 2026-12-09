# Suraj Rawat — Developer Portfolio

A modern, fully responsive personal portfolio showcasing my journey as a **MERN Stack Developer and Full-Stack Developer**.

Built with **Next.js, TypeScript, Tailwind CSS 4, GSAP, Lenis, and Motion**, this portfolio combines expressive editorial typography, carefully crafted interactions, light and dark themes, custom project previews, and dedicated project case studies.

🌐 **Live Portfolio:** [suraj-rawat-portfolio-xi.vercel.app](https://suraj-rawat-portfolio-xi.vercel.app)

---

## ✦ Highlights

- **Modern Editorial Design** — A distinctive visual identity featuring expressive typography, spacious layouts, refined color palettes, and carefully designed UI elements.
- **Premium Typography** — Instrument Serif, Cormorant Garamond, Space Grotesk, Manrope, and Geist Mono create a balanced typographic hierarchy.
- **Light & Dark Themes** — A persistent theme system featuring warm paper (`#F7F5F0`) and deep charcoal (`#111110`) backgrounds, complemented by a copper accent (`#C46B45`).
- **Smooth Animations & Interactions** — Lenis-powered smooth scrolling, GSAP ScrollTrigger animations, and Motion-powered transitions.
- **Accessibility First** — Reduced-motion support across CSS, Lenis, GSAP, and Motion, along with accessible navigation and interaction patterns.
- **Dedicated Project Case Studies** — Individual project pages covering overviews, purposes, key features, technology stacks, architecture notes, and available links.
- **Responsive Experience** — Carefully adapted layouts for desktops, tablets, and mobile devices.
- **Centralized Configuration** — Personal information, social links, project details, and skill categories are maintained in reusable, typed modules under `src/data/`.
- **SEO Optimized** — Structured metadata, Open Graph information, sitemap, robots configuration, and custom site identity assets.

---

## 🚀 Featured Projects

A selection of full-stack applications and developer-focused tools I've built.

| Project | Category | Live Demo | Source / Backend |
|---|---|---|---|
| **Prescripto** | Appointment Booking Platform | [Live Demo](https://finalprescripto.netlify.app) | [Backend](https://prescripto-c9lx.onrender.com) |
| **Forever** | E-commerce Application | [Live Demo](https://updatedforever-frontend.netlify.app) | — |
| **Imagify** | AI Image Generation Application | [Live Demo](https://finalimagify.netlify.app) | [Backend](https://imagify-73dh.onrender.com) |
| **Insta Analyzer** | Instagram Data Analysis Tool | — | [GitHub](https://github.com/surazzzj/insta-analyzer) |

### Project Overview

**1. Prescripto — Appointment Booking Platform**

A full-stack appointment booking application featuring JWT authentication, appointment slot management, Cloudinary integration, Razorpay and Stripe payment integrations, and an administrative dashboard.

**2. Forever — E-commerce Application**

A full-stack shopping platform featuring user authentication, product browsing, shopping cart functionality, order management, payment integrations, and an admin panel.

**3. Imagify — AI Image Generation Platform**

An AI-powered image generation application integrating the Clipdrop API with a credit-based generation system and Razorpay payment integration.

**4. Insta Analyzer — Instagram Data Analysis Tool**

A utility that analyzes Instagram-exported follower and following JSON files to identify accounts that do not follow back, without relying on paid third-party services.

---

## 🛠️ Tech Stack

The technologies and tools used to build this portfolio.

| Technology | Purpose |
|---|---|
| Next.js 16.5.1 | React framework and App Router |
| TypeScript | Type-safe development |
| Tailwind CSS 4.3.3 | Utility-first styling |
| GSAP | Advanced animations |
| GSAP ScrollTrigger | Scroll-based interactions |
| Lenis | Smooth scrolling |
| Motion | UI animations and transitions |
| Lucide React | Icon library |
| next/font | Font optimization |
| Vercel | Deployment and hosting |

### Development Tools

- **Code Editor:** Visual Studio Code
- **Version Control:** Git & GitHub
- **Package Manager:** npm
- **Deployment:** Vercel

---

## 📂 Website Structure

The portfolio is organized into dedicated sections and routes.

| Route | Description |
|---|---|
| `/` | Main portfolio featuring Hero, About, Selected Projects, Technical Skills, Experience, Creative Side, and Contact. |
| `/about` | Extended background, development interests, skills, and experience. |
| `/projects` | Interactive project archive with category-based filtering. |
| `/projects/prescripto` | Prescripto project case study. |
| `/projects/forever` | Forever project case study. |
| `/projects/imagify` | Imagify project case study. |
| `/projects/insta-analyzer` | Insta Analyzer project case study. |
| `/contact` | Contact channels and location information. |
| `/robots.txt` | Search engine crawling configuration. |
| `/sitemap.xml` | Website sitemap. |
| `/icon.svg` | Custom website icon. |

---

## 🏗️ Project Architecture

```text
src/
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── projects/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       ├── page.tsx
│   │       └── not-found.tsx
│   ├── error.tsx
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   ├── loading.tsx
│   ├── not-found.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
│
├── components/
│   ├── layout/
│   ├── projects/
│   ├── providers/
│   ├── sections/
│   └── ui/
│
├── data/
│   ├── profile.ts
│   ├── projects.ts
│   └── skills.ts
│
├── lib/
│   ├── resume.ts
│   └── utils.ts
│
└── types/
    └── index.ts
```

---

## ⚙️ Getting Started

Follow these steps to run the portfolio locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm
- Git

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the project root.

```env
NEXT_PUBLIC_SITE_URL=https://suraj-rawat-portfolio-xi.vercel.app
NEXT_PUBLIC_CONTACT_EMAIL=your-email@example.com
```

Replace the contact email with your actual email address.

### 3. Start the Development Server

```bash
npm run dev
```

### 4. Open in Browser

Visit:

```text
http://localhost:3000
```

### 5. Production Build

```bash
npm run lint
npm run build
npm run start
```

The production server will start locally after a successful build.

---

## 🔧 Configuration & Customization

The portfolio follows a centralized configuration approach to make future updates easier.

### Personal Information

Update:

```text
src/data/profile.ts
```

This file contains personal information, social profile links, contact details, and relevant website configuration.

### Project Information

Update:

```text
src/data/projects.ts
```

Add or modify project descriptions, categories, technologies, previews, and external links.

### Technical Skills

Update:

```text
src/data/skills.ts
```

Manage skill categories and technology information.

### Resume

Place your actual resume PDF at:

```text
public/resume.pdf
```

The resume utility in `src/lib/resume.ts` detects the file and enables the corresponding download links.

### Site URL

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` to your actual production URL. Keep the canonical URL configuration in sync with the deployed domain.

---

## 🎨 Design & Experience

The visual direction of this portfolio is based on a combination of modern editorial design and minimal digital experiences.

**Design Principles:**
- Expressive typography and balanced hierarchy.
- Warm light and sophisticated dark themes.
- Minimalist layouts with generous whitespace.
- Asymmetric project presentations.
- Purposeful animations and smooth transitions.
- Responsive layouts across screen sizes.
- Accessibility and reduced-motion support.

**Animation Technologies:**
- GSAP
- GSAP ScrollTrigger
- Lenis
- Motion

---

## 📬 Connect With Me

I'm interested in building meaningful digital products, collaborating with developers, and exploring opportunities in frontend and full-stack development.

Let's connect!

| Platform | Profile |
|---|---|
| GitHub | [@surazzzj](https://github.com/surazzzj) |
| LinkedIn | [Suraj Rawat](https://linkedin.com/in/suraj-rawat-510bb1229) |
| Instagram | [@shivframes_](https://instagram.com/shivframes_) |
| Portfolio | [Visit Website](https://suraj-rawat-portfolio-xi.vercel.app) |

---

<div align="center">

### Designed & Developed by Suraj Rawat

*Building thoughtful experiences, one project at a time.*

**© 2026 Suraj Rawat. All Rights Reserved.**

</div>
