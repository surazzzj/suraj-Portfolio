import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { GsapReveal } from "@/components/ui/GsapAnimations";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { ResumeAction } from "@/components/ui/ResumeAction";
import { PROFILE } from "@/data/profile";

const iconMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  email: Mail,
} as const;

export function Contact({ hasResume }: { hasResume: boolean }) {
  return (
    <section id="contact" className="py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <GsapReveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-text-muted uppercase">
                <span className="text-accent-ink">06</span>
                <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
                <span>Contact</span>
              </div>

              <h2 className="font-serif text-[2.85rem] leading-[0.96] tracking-[-0.02em] text-text-primary sm:text-[4rem] lg:text-[4.5rem]">
                Have something in mind?
                <span className="font-editorial-italic mt-0.5 block text-[2.95rem] leading-[0.86] font-medium tracking-[-0.03em] text-accent-ink sm:text-[4.1rem] lg:text-[4.65rem]">
                  Let&apos;s build it.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary">
                Whether you&apos;re hiring for a full-stack or MERN role,
                discussing a web project, or connecting around engineering and
                design, reach out through any of the channels below.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                {PROFILE.email ? (
                  <MagneticWrap>
                    <ButtonLink
                      href={`mailto:${PROFILE.email}`}
                      variant="primary"
                      size="lg"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Send an Email</span>
                    </ButtonLink>
                  </MagneticWrap>
                ) : (
                  <MagneticWrap>
                    <ButtonLink
                      href={
                        PROFILE.socials.find((s) => s.platform === "linkedin")
                          ?.href ??
                        "https://linkedin.com/in/suraj-rawat-510bb1229"
                      }
                      variant="primary"
                      size="lg"
                      external
                    >
                      <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                      <span>Message on LinkedIn</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  </MagneticWrap>
                )}

                <MagneticWrap>
                  <ResumeAction
                    hasResume={hasResume}
                    variant="secondary"
                    label={hasResume ? "Download Resume" : "Resume"}
                  />
                </MagneticWrap>

                <Link
                  href="/contact"
                  className="font-display inline-flex h-12 items-center gap-1.5 px-3 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
                >
                  <span>Contact details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="space-y-3.5">
                {PROFILE.socials.map((social) => {
                  const Icon = iconMap[social.platform];
                  return (
                    <a
                      key={social.platform}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-border-subtle bg-bg-card px-5 py-4 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-border-strong hover:bg-bg-card-hover"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-elevated text-text-secondary transition-colors duration-300 group-hover:border-accent/40 group-hover:text-accent-ink">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-display text-sm font-semibold text-text-primary">
                            {social.label}
                          </p>
                          <p className="font-mono text-xs text-text-muted">
                            {social.handle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 text-text-muted transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-ink"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}
