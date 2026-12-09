import Link from "next/link";
import {
  BackToTopButton,
  CopyrightYear,
} from "@/components/layout/FooterControls";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/ui/BrandIcons";
import { PROFILE } from "@/data/profile";

const socialIcons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
} as const;

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-bg-primary">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <Link
              href="/"
              className="font-serif text-2xl tracking-tight text-text-primary hover:text-accent-ink"
            >
              {PROFILE.name}
            </Link>
            <p className="mt-1.5 max-w-sm text-sm text-text-secondary">
              {PROFILE.title}. Crafted with Next.js, TypeScript, Tailwind CSS,
              and Motion.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {PROFILE.socials.map((social) => {
              const Icon =
                socialIcons[social.platform as keyof typeof socialIcons];
              return (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} profile`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-bg-card px-3.5 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                >
                  {Icon ? (
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : null}
                  <span>{social.label}</span>
                </a>
              );
            })}
            <BackToTopButton />
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-border-subtle pt-6 font-mono text-xs text-text-muted sm:flex-row sm:items-center">
          <p>
            © <CopyrightYear /> {PROFILE.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/about" className="hover:text-text-primary">
              About
            </Link>
            <Link href="/projects" className="hover:text-text-primary">
              Projects
            </Link>
            <Link href="/contact" className="hover:text-text-primary">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
