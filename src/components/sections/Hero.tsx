import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { GsapHeroStage } from "@/components/ui/GsapAnimations";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { ResumeAction } from "@/components/ui/ResumeAction";
import { PROFILE } from "@/data/profile";

export function Hero({ hasResume }: { hasResume: boolean }) {
  const githubUrl =
    PROFILE.socials.find((s) => s.platform === "github")?.href ??
    "https://github.com/surazzzj";
  const linkedInUrl =
    PROFILE.socials.find((s) => s.platform === "linkedin")?.href ??
    "https://linkedin.com/in/suraj-rawat-510bb1229";

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border-subtle"
    >
      <GsapHeroStage>
        <div
          data-hero-parallax
          className="editorial-grid-bg pointer-events-none absolute inset-0 opacity-35"
          aria-hidden="true"
        />
        <div
          data-hero-parallax
          className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-accent-soft blur-3xl opacity-60"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-16 sm:px-8 sm:pt-24 sm:pb-24 lg:pt-28 lg:pb-28">
          <div
            data-hero-item
            className="mb-9 flex flex-wrap items-center gap-3 font-mono text-xs text-text-muted"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-bg-card px-3 py-1 text-text-secondary">
              <MapPin
                className="h-3.5 w-3.5 text-accent-ink"
                aria-hidden="true"
              />
              <span>{PROFILE.location}</span>
            </span>
            {PROFILE.availability ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent-soft px-3 py-1 text-accent-ink">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span>{PROFILE.availability}</span>
              </span>
            ) : null}
            <span className="hidden tracking-[0.16em] uppercase sm:inline">
              Full-Stack Engineering Portfolio
            </span>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-8">
              <div data-hero-item>
                <p className="font-mono text-xs tracking-[0.18em] text-accent-ink uppercase sm:text-sm">
                  Hi, I&apos;m {PROFILE.name}.
                </p>
                <h1 className="mt-4 font-serif text-[3.25rem] leading-[0.92] tracking-[-0.025em] text-text-primary sm:text-[4.65rem] lg:text-[5.45rem]">
                  {PROFILE.headline}
                  <span className="font-editorial-italic mt-0.5 block text-[3.05rem] leading-[0.84] font-medium tracking-[-0.03em] text-accent-ink sm:text-[4.4rem] lg:text-[5.15rem]">
                    crafting scalable web systems.
                  </span>
                </h1>
              </div>

              <div data-hero-item>
                <p className="font-display mt-8 max-w-2xl text-lg leading-relaxed font-medium tracking-[-0.015em] text-text-primary sm:text-xl">
                  {PROFILE.supportingHeadline}
                </p>
                <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
                  {PROFILE.heroSummary}
                </p>
              </div>

              <div
                data-hero-item
                className="mt-9 flex flex-wrap items-center gap-3"
              >
                <MagneticWrap>
                  <ButtonLink href="#projects" variant="primary" size="lg">
                    <span>View My Work</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </MagneticWrap>

                <MagneticWrap>
                  <ResumeAction
                    hasResume={hasResume}
                    variant="secondary"
                    label={hasResume ? "Download Resume" : "Resume"}
                  />
                </MagneticWrap>

                <div className="flex items-center gap-2 sm:ml-2">
                  <MagneticWrap strength={0.18}>
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub profile"
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-border-subtle bg-bg-card px-4 text-sm font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                    >
                      <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  </MagneticWrap>
                  <MagneticWrap strength={0.18}>
                    <a
                      href={linkedInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn profile"
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-border-subtle bg-bg-card px-4 text-sm font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
                    >
                      <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                  </MagneticWrap>
                </div>
              </div>
            </div>

            {/* Asymmetric editorial monogram & technical specification card */}
            <div data-hero-item className="min-w-0 lg:col-span-4">
              <aside
                aria-label="Developer summary card"
                className="rounded-2xl border border-border-strong bg-bg-card p-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div className="flex items-center justify-between border-b border-border-subtle pb-5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-border-strong bg-bg-elevated">
                    <svg
                      viewBox="0 0 36 36"
                      fill="none"
                      className="h-8 w-8 text-text-primary"
                      aria-hidden="true"
                    >
                      <path
                        d="M10.5 11.5H21C23.7614 11.5 26 13.7386 26 16.5C26 19.2614 23.7614 21.5 21 21.5H14.5C11.7386 21.5 9.5 23.7386 9.5 26.5"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                      />
                      <path
                        d="M17.5 21.5L25 27"
                        stroke="var(--accent)"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      <circle cx="26" cy="10" r="2" fill="var(--accent)" />
                    </svg>
                  </div>
                  <div className="text-right font-mono text-[11px] leading-relaxed text-text-muted">
                    <span className="block text-accent-ink">B.TECH CSE</span>
                    <span>DATA SCIENCE &apos;25</span>
                  </div>
                </div>

                <dl className="mt-5 space-y-3.5 text-sm">
                  <div className="flex items-baseline justify-between gap-4 border-b border-border-subtle pb-2.5">
                    <dt className="font-mono text-[11px] text-text-muted uppercase">
                      Primary Stack
                    </dt>
                    <dd className="font-display text-right font-medium text-text-primary">
                      MERN Stack
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-border-subtle pb-2.5">
                    <dt className="font-mono text-[11px] text-text-muted uppercase">
                      Backend
                    </dt>
                    <dd className="text-right text-text-secondary">
                      Node.js, Express, Java
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-border-subtle pb-2.5">
                    <dt className="font-mono text-[11px] text-text-muted uppercase">
                      Training
                    </dt>
                    <dd className="text-right text-text-secondary">
                      KodNest (8 mos)
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-[11px] text-text-muted uppercase">
                      Creative Side
                    </dt>
                    <dd className="text-right text-text-secondary">
                      {PROFILE.creative.identity}
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>

          <div
            data-hero-item
            className="mt-16 flex items-center justify-between border-t border-border-subtle pt-5 font-mono text-[11px] tracking-[0.16em] text-text-muted uppercase"
          >
            <span>React · Node.js · Express · MongoDB · Java</span>
            <a
              href="#about"
              className="inline-flex items-center gap-1.5 text-text-secondary transition-colors hover:text-accent-ink"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </GsapHeroStage>
    </section>
  );
}
