import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Camera } from "lucide-react";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { ButtonLink } from "@/components/ui/Button";
import { HeroReveal, Reveal } from "@/components/ui/MotionPrimitives";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, education, KodNest training, technical stack, and creative side of Suraj Rawat, MERN Stack and Full-Stack Developer.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border-subtle py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <HeroReveal>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted transition-colors hover:text-text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>

            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="font-mono text-xs tracking-[0.16em] text-accent-ink uppercase">
                  About · {PROFILE.name}
                </p>
                <h1 className="font-display mt-3 text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-text-primary sm:text-5xl">
                  Building dependable web software with restraint and clarity.
                </h1>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <p className="font-mono text-xs text-text-muted">
                  {PROFILE.location}
                </p>
                <p className="mt-1 text-sm font-medium text-text-secondary">
                  {PROFILE.title}
                </p>
              </div>
            </div>
          </HeroReveal>

          <Reveal delay={0.08}>
            <div className="mt-12 grid gap-10 border-t border-border-subtle pt-12 lg:grid-cols-12">
              <div className="space-y-5 text-base leading-relaxed text-text-secondary lg:col-span-7">
                <p className="font-display text-xl leading-[1.4] font-medium tracking-[-0.02em] text-text-primary sm:text-2xl">
                  {PROFILE.about.lead}
                </p>
                {PROFILE.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-2xl border border-border-subtle bg-bg-card p-6">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-accent-ink uppercase">
                    Focus Summary
                  </p>
                  <dl className="mt-4 space-y-4">
                    {PROFILE.about.focusAreas.map((item) => (
                      <div
                        key={item.label}
                        className="border-b border-border-subtle pb-3 last:border-b-0 last:pb-0"
                      >
                        <dt className="font-mono text-[11px] text-text-muted uppercase">
                          {item.label}
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-text-primary">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="rounded-2xl border border-border-subtle bg-bg-card p-6">
                  <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-accent-ink uppercase">
                    <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{PROFILE.creative.identity}</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {PROFILE.creative.description}
                  </p>
                  <a
                    href={PROFILE.creative.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-text-primary transition-colors hover:text-accent-ink"
                  >
                    <span>Instagram {PROFILE.creative.handle}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-12 flex flex-wrap gap-3">
              <ButtonLink href="/projects" variant="primary" size="md">
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary" size="md">
                <span>Get in Touch</span>
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <Skills />
      <Experience />
    </>
  );
}
