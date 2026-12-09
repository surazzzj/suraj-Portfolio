import type { ProjectCaseStudy } from "@/types";

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "prescripto",
    index: "01",
    title: "Prescripto",
    category: "Appointment Booking Platform",
    filterCategory: "Full-Stack",
    shortDescription:
      "A full-stack appointment booking platform with JWT authentication, slot scheduling, payment integration, and administrative management.",
    overview:
      "Prescripto is a full-stack healthcare appointment booking application built to streamline how patients discover doctors, reserve time slots, complete online payments, and manage upcoming visits—supported by a dedicated administrative dashboard.",
    purpose:
      "Designed to solve multi-role scheduling coordination in a single full-stack system, separating patient booking flows from administrative slot and appointment oversight while keeping media and payment state synchronized.",
    architectureNote:
      "React frontend deployed on Netlify connected to a RESTful Node.js/Express and MongoDB backend deployed on Render, with JWT-based route protection, Cloudinary media storage, and Razorpay & Stripe checkout flows.",
    features: [
      "JWT authentication and role-aware access control for users and administrators.",
      "Interactive appointment slot management preventing conflicting bookings.",
      "Cloudinary integration for structured profile and asset media handling.",
      "Dual payment gateway support with Razorpay and Stripe integrations.",
      "Dedicated admin dashboard for overseeing doctors and appointment records.",
      "End-to-end appointment lifecycle management from booking to status updates.",
    ],
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Bcrypt",
      "Cloudinary",
      "Razorpay",
      "Stripe",
      "Tailwind CSS",
    ],
    liveUrl: "https://finalprescripto.netlify.app",
    backendUrl: "https://prescripto-c9lx.onrender.com",
    previewVariant: "prescripto",
    accentTone: "#C46B45",
    highlights: [
      { label: "Category", value: "Appointment Booking" },
      { label: "Architecture", value: "MERN + REST API" },
      { label: "Payments", value: "Razorpay & Stripe" },
      { label: "Deployment", value: "Netlify & Render" },
    ],
  },
  {
    slug: "forever",
    index: "02",
    title: "Forever",
    category: "E-commerce Application",
    filterCategory: "Full-Stack",
    shortDescription:
      "A modern full-stack e-commerce application delivering a complete storefront, cart management, checkout payments, and an admin panel.",
    overview:
      "Forever is a full-stack e-commerce web application structured around a clean storefront experience, responsive catalog browsing, persistent cart interactions, payment processing, and an operational admin panel for product and order management.",
    purpose:
      "Built to demonstrate an end-to-end retail workflow where storefront state, authenticated customer sessions, checkout payments, and inventory/order administration operate cohesively.",
    architectureNote:
      "Full-stack MERN application featuring a responsive React and Tailwind CSS storefront deployed on Netlify, backed by Express APIs, MongoDB schemas, and integrated checkout services.",
    features: [
      "Authenticated user accounts with secure session handling.",
      "Product catalog browsing with filtering, search, and detailed product views.",
      "Interactive shopping cart with quantity updates and order summary calculation.",
      "Order placement and end-to-end order status tracking.",
      "Integrated payment workflows for online checkout.",
      "Admin panel for managing products, listings, and customer orders.",
    ],
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Cloudinary",
      "Razorpay",
      "Stripe",
      "Tailwind CSS",
    ],
    liveUrl: "https://updatedforever-frontend.netlify.app",
    previewVariant: "forever",
    accentTone: "#9C5B42",
    highlights: [
      { label: "Category", value: "E-commerce Platform" },
      { label: "Architecture", value: "MERN Full-Stack" },
      { label: "Capabilities", value: "Storefront & Admin" },
      { label: "Deployment", value: "Netlify" },
    ],
  },
  {
    slug: "imagify",
    index: "03",
    title: "Imagify",
    category: "AI-Powered Image Generation Application",
    filterCategory: "AI & SaaS",
    shortDescription:
      "An AI-powered image generation platform integrating the Clipdrop API with a credit-based usage model and Razorpay billing.",
    overview:
      "Imagify is a full-stack SaaS-style AI image generation application where users submit text prompts to generate visual assets via the Clipdrop API, track remaining generation credits, and purchase additional credits through Razorpay.",
    purpose:
      "Created to combine third-party AI image synthesis with real-world SaaS mechanics: user authentication, metered credit deduction on the server, and payment verification before granting credits.",
    architectureNote:
      "React frontend hosted on Netlify communicating with an Express and MongoDB backend on Render that orchestrates Clipdrop API calls, user credit balances, and Razorpay transactions.",
    features: [
      "Clipdrop API integration for prompt-driven AI image generation.",
      "Server-verified credit-based generation system tied to user accounts.",
      "Razorpay payment integration for purchasing generation credit packs.",
      "User authentication and persistent account state management.",
      "Dedicated backend service managing API requests and transaction state.",
    ],
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Clipdrop API",
      "Razorpay",
      "JWT",
      "Tailwind CSS",
    ],
    liveUrl: "https://finalimagify.netlify.app",
    backendUrl: "https://imagify-73dh.onrender.com",
    previewVariant: "imagify",
    accentTone: "#B66440",
    highlights: [
      { label: "Category", value: "AI Image SaaS" },
      { label: "AI Engine", value: "Clipdrop API" },
      { label: "Monetization", value: "Credits + Razorpay" },
      { label: "Deployment", value: "Netlify & Render" },
    ],
  },
  {
    slug: "insta-analyzer",
    index: "04",
    title: "Insta Analyzer",
    category: "Instagram Data Analysis Tool",
    filterCategory: "Developer Utility",
    shortDescription:
      "A privacy-friendly utility that compares Instagram's exported followers and following JSON files to surface non-reciprocal accounts.",
    overview:
      "Insta Analyzer is a lightweight, transparent utility designed to parse Instagram's official data export files—specifically followers and following JSON datasets—and identify accounts that do not follow the user back without relying on paid third-party trackers or account credentials.",
    purpose:
      "Many third-party Instagram tools require sharing credentials or paying for subscriptions. Insta Analyzer solves the same problem cleanly using official exported JSON files, prioritizing simplicity, privacy, and zero external service dependencies.",
    architectureNote:
      "File-based JSON parsing and comparison utility published on GitHub, built around direct dataset comparison without external APIs or paid third-party services.",
    features: [
      "Parses and compares Instagram exported followers and following JSON files.",
      "Accurately surfaces accounts that do not follow the user back.",
      "Simple file-based workflow without requiring account passwords.",
      "Zero paid third-party APIs or external tracking services required.",
    ],
    techStack: ["JavaScript (ES6+)", "JSON Data Parsing", "HTML5", "CSS3"],
    githubUrl: "https://github.com/surazzzj/insta-analyzer",
    previewVariant: "insta-analyzer",
    accentTone: "#7A6A58",
    highlights: [
      { label: "Category", value: "Data Utility" },
      { label: "Input", value: "Exported JSON Files" },
      { label: "Dependencies", value: "Zero Paid APIs" },
      { label: "Source", value: "Open on GitHub" },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: ProjectCaseStudy | null;
  next: ProjectCaseStudy | null;
} {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: index > 0 ? PROJECTS[index - 1] : null,
    next: index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null,
  };
}
