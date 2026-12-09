export type SkillProficiency = "core" | "familiar" | "learning";

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  platform: "github" | "linkedin" | "instagram" | "email";
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  duration: string;
  type: "experience" | "education";
  subtitle?: string;
  summary: string;
  highlights: string[];
}

export interface ProfileConfig {
  name: string;
  wordmark: string;
  monogram: string;
  title: string;
  headline: string;
  supportingHeadline: string;
  heroSummary: string;
  location: string;
  /**
   * Set to a real availability string only when actively seeking/open to roles.
   * Keep null to avoid displaying unverified availability claims.
   */
  availability: string | null;
  /**
   * Centralized contact email placeholder.
   * Set NEXT_PUBLIC_CONTACT_EMAIL in .env.local or replace null with your email address.
   */
  email: string | null;
  /**
   * Canonical site URL for metadata, sitemap, and Open Graph tags.
   * Set NEXT_PUBLIC_SITE_URL in .env.local or update before deploying.
   */
  siteUrl: string;
  resumeFileName: string;
  about: {
    lead: string;
    paragraphs: string[];
    focusAreas: {
      label: string;
      value: string;
    }[];
  };
  creative: {
    identity: string;
    handle: string;
    instagramUrl: string;
    title: string;
    description: string;
    themes: string[];
  };
  socials: SocialLink[];
  experience: ExperienceItem[];
  education: ExperienceItem[];
}

export type ProjectPreviewVariant =
  | "prescripto"
  | "forever"
  | "imagify"
  | "insta-analyzer";

export type ProjectFilterCategory =
  | "All"
  | "Full-Stack"
  | "AI & SaaS"
  | "Developer Utility";

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  category: string;
  filterCategory: Exclude<ProjectFilterCategory, "All">;
  shortDescription: string;
  overview: string;
  purpose: string;
  architectureNote: string;
  features: string[];
  techStack: string[];
  liveUrl?: string;
  backendUrl?: string;
  githubUrl?: string;
  previewVariant: ProjectPreviewVariant;
  accentTone: string;
  highlights: {
    label: string;
    value: string;
  }[];
}

export interface SkillItem {
  name: string;
  proficiency: SkillProficiency;
  note?: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  items: SkillItem[];
}
