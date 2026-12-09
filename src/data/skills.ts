import type { SkillCategory } from "@/types";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    index: "01",
    title: "Frontend Development",
    description:
      "Core interface engineering with React and modern CSS, actively expanding into TypeScript and Next.js.",
    items: [
      { name: "HTML5", proficiency: "core" },
      { name: "CSS3", proficiency: "core" },
      { name: "JavaScript (ES6+)", proficiency: "core" },
      { name: "React.js", proficiency: "core" },
      { name: "Tailwind CSS", proficiency: "core" },
      { name: "TypeScript", proficiency: "learning", note: "Expanding" },
      { name: "Next.js", proficiency: "learning", note: "Expanding" },
    ],
  },
  {
    id: "backend",
    index: "02",
    title: "Backend Development",
    description:
      "Primary REST API engineering in Node.js and Express, complemented by Java and Spring Boot foundations.",
    items: [
      { name: "Node.js", proficiency: "core" },
      { name: "Express.js", proficiency: "core" },
      { name: "Java", proficiency: "familiar", note: "Foundation" },
      { name: "Spring Boot", proficiency: "familiar", note: "Foundation" },
      { name: "Spring Security", proficiency: "learning", note: "Practiced" },
      { name: "Spring Data JPA", proficiency: "learning", note: "Practiced" },
    ],
  },
  {
    id: "databases",
    index: "03",
    title: "Databases & Modeling",
    description:
      "Document-oriented persistence with MongoDB and Mongoose alongside relational modeling with MySQL.",
    items: [
      { name: "MongoDB", proficiency: "core" },
      { name: "Mongoose", proficiency: "core" },
      { name: "MySQL", proficiency: "familiar", note: "Foundation" },
      { name: "Hibernate", proficiency: "learning", note: "Practiced" },
    ],
  },
  {
    id: "tools",
    index: "04",
    title: "Tools, Auth & Integrations",
    description:
      "Daily workflow tools, deployment platforms, authentication primitives, and third-party APIs.",
    items: [
      { name: "Git & GitHub", proficiency: "core" },
      { name: "Postman", proficiency: "core" },
      { name: "JWT & Bcrypt", proficiency: "core" },
      { name: "Cloudinary", proficiency: "core" },
      { name: "Razorpay & Stripe", proficiency: "core" },
      { name: "Docker", proficiency: "learning", note: "Tooling" },
      { name: "Figma", proficiency: "familiar", note: "UI Design" },
      { name: "Vercel / Netlify / Render", proficiency: "core" },
    ],
  },
];

export const WORKFLOW_PLATFORMS: string[] = [
  "VS Code",
  "Eclipse",
  "Maven",
  "npm",
  "Clipdrop API",
];
