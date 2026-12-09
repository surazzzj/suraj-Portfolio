import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail, MapPin } from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/ui/BrandIcons";
import { HeroReveal, Reveal } from "@/components/ui/MotionPrimitives";
import { ResumeAction } from "@/components/ui/ResumeAction";
import { PROFILE } from "@/data/profile";
import { hasResumeFile } from "@/lib/resume";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Suraj Rawat via LinkedIn, GitHub, or Instagram for full-stack development opportunities and collaborations.",
  alternates: {
    canonical: "/contact",
  },
};

const iconMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  email: Mail,
} as const;

export default function ContactPage() {
  const resumeExists = hasResumeFile(PROFILE.resumeFileName);

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <HeroReveal>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted transition-colors hover:text-text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-8 border-b border-border-subtle pb-10">
            <p className="font-mono text-xs tracking-[0.16em] text-accent-ink uppercase">
              Contact · Direct Channels
            </p>
            <h1 className="font-serif mt-3 text-[2.85rem] leading-[0.96] tracking-[-0.02em] text-text-primary sm:text-[4rem] lg:text-[4.5rem]">
              Have something in mind?
              <span className="font-editorial-italic mt-0.5 block text-[2.95rem] leading-[0.86] font-medium tracking-[-0.03em] text-accent-ink sm:text-[4.1rem]">
                Let&apos;s build it.
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
              Reach out directly via LinkedIn or explore my repositories on
              GitHub. For creative photography work, connect via Shivframes on
              Instagram.
            </p>
          </div>
        </HeroReveal>

        <Reveal delay={0.08}>
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              {PROFILE.email ? (
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex items-center justify-between rounded-2xl border border-border-strong bg-bg-card p-5 transition-colors hover:border-accent"
                >
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-accent-soft text-accent-ink">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-text-primary">
                        Email
                      </p>
                      <p className="font-mono text-xs text-text-secondary">
                        {PROFILE.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-text-muted transition-colors group-hover:text-accent-ink"
                    aria-hidden="true"
                  />
                </a>
              ) : null}

              {PROFILE.socials.map((social) => {
                const Icon = iconMap[social.platform];
                return (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-border-subtle bg-bg-card p-5 transition-colors hover:border-border-strong hover:bg-bg-card-hover"
                  >
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-bg-elevated text-text-secondary transition-colors group-hover:text-accent-ink">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-text-primary">
                          {social.label}
                        </p>
                        <p className="font-mono text-xs text-text-muted">
                          {social.handle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-ink"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-border-subtle bg-bg-card p-6">
                <div className="flex items-center gap-2 font-mono text-xs text-text-muted uppercase">
                  <MapPin className="h-3.5 w-3.5 text-accent-ink" aria-hidden="true" />
                  <span>Location</span>
                </div>
                <p className="mt-2 text-lg font-medium text-text-primary">
                  {PROFILE.location}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  Focused on MERN stack engineering, full-stack web
                  applications, and Java/Spring Boot backend systems.
                </p>
                <div className="mt-5 border-t border-border-subtle pt-5">
                  <ResumeAction
                    hasResume={resumeExists}
                    variant="secondary"
                    label={resumeExists ? "Download Resume" : "Resume"}
                    className="w-full justify-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
