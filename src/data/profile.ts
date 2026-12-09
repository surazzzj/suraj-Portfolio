import type { ProfileConfig } from "@/types";

/**
 * Centralized portfolio configuration.
 * Update personal details, links, email, or canonical site URL here.
 */
export const PROFILE: ProfileConfig = {
  name: "Suraj Rawat",
  wordmark: "Suraj Rawat",
  monogram: "SR",
  title: "MERN Stack Developer | Full-Stack Developer",
  headline: "MERN Stack Developer",
  supportingHeadline:
    "Building thoughtful, scalable and user-focused digital experiences.",
  heroSummary:
    "I design and engineer modern full-stack web applications using React, Node.js, Express, and MongoDB—paired with foundational experience in Java and Spring Boot.",
  location: "Bengaluru, India",
  availability: null,
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? null,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://surajrawat.vercel.app",
  resumeFileName: "resume.pdf",
  about: {
    lead: "I'm a computer science graduate and full-stack developer who enjoys turning ideas into practical, thoughtfully designed digital experiences.",
    paragraphs: [
      "My primary focus is the MERN stack, where I work with React, Node.js, Express, and MongoDB to build responsive, API-driven, and scalable web applications—handling authentication, state management, database modeling, and payment integrations.",
      "I also have hands-on training with Java, Spring Boot, Spring Data JPA, Spring Security, Hibernate, and MySQL, and I am continuously expanding my frontend craft with TypeScript and Next.js.",
      "Beyond engineering, I enjoy photography, visual composition, and exploring the creative side of digital design through Shivframes.",
    ],
    focusAreas: [
      {
        label: "Primary Focus",
        value: "MERN Stack & RESTful Architecture",
      },
      {
        label: "Backend Foundations",
        value: "Node.js, Express, Java & Spring Boot",
      },
      {
        label: "Currently Expanding",
        value: "TypeScript & Next.js App Router",
      },
      {
        label: "Creative Lens",
        value: "Visual Composition via Shivframes",
      },
    ],
  },
  creative: {
    identity: "Shivframes",
    handle: "@shivframes_",
    instagramUrl: "https://instagram.com/shivframes_",
    title: "Visual storytelling beyond the editor.",
    description:
      "Outside of writing code, I explore photography under Shivframes. Studying framing, light, geometry, and negative space directly shapes how I approach interface hierarchy, layout rhythm, and visual restraint in software.",
    themes: [
      "Architectural Geometry",
      "Light & Contrast",
      "Minimal Framing",
      "Visual Rhythm",
    ],
  },
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/surazzzj",
      handle: "github.com/surazzzj",
      platform: "github",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/suraj-rawat-510bb1229",
      handle: "in/suraj-rawat-510bb1229",
      platform: "linkedin",
    },
    {
      label: "Instagram",
      href: "https://instagram.com/shivframes_",
      handle: "@shivframes_",
      platform: "instagram",
    },
  ],
  experience: [
    {
      id: "kodnest",
      role: "Trainee",
      organization: "KodNest Technologies",
      duration: "8 months",
      type: "experience",
      subtitle: "Full-Stack Development Training",
      summary:
        "Completed an 8-month intensive trainee program focused on full-stack software development fundamentals and practical engineering workflows.",
      highlights: [
        "Built practical web applications and strengthened core problem-solving across frontend and backend layers.",
        "Practiced Java, Spring Boot ecosystem concepts, relational databases, and modern JavaScript web development.",
      ],
    },
  ],
  education: [
    {
      id: "btech-cse-ds",
      role: "B.Tech in Computer Science Engineering",
      organization: "Data Science Specialization",
      duration: "2025",
      type: "education",
      subtitle: "Undergraduate Engineering Degree",
      summary:
        "Graduated in 2025 with a Bachelor of Technology in Computer Science Engineering specializing in Data Science.",
      highlights: [
        "Core coursework in software engineering, data structures, databases, and data science foundations.",
        "Applied engineering fundamentals toward full-stack web applications and data-oriented utilities.",
      ],
    },
  ],
};
