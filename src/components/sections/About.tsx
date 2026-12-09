import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GsapReveal, GsapStaggerGrid } from "@/components/ui/GsapAnimations";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROFILE } from "@/data/profile";

export function About() {
  return (
    <section
      id="about"
      className="border-b border-border-subtle py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <GsapReveal>
          <SectionHeading
            index="01"
            eyebrow="About"
            title="Engineering clarity with an eye for composition."
            description="Computer science graduate focused on full-stack MERN development, backend fundamentals, and deliberate digital craft."
          />
        </GsapReveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <GsapReveal delay={0.05} className="lg:col-span-7">
            <p className="font-display text-xl leading-[1.4] font-medium tracking-[-0.02em] text-text-primary sm:text-2xl">
              {PROFILE.about.lead}
            </p>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-text-secondary">
              {PROFILE.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8">
              <Link
                href="/about"
                className="font-display inline-flex items-center gap-2 border-b border-border-strong pb-1 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-accent-ink"
              >
                <span>Read full background</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </GsapReveal>

          <div className="lg:col-span-5">
            <GsapStaggerGrid className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
              {PROFILE.about.focusAreas.map((item) => (
                <div
                  key={item.label}
                  data-stagger-card
                  className="rounded-xl border border-border-subtle bg-bg-card p-5 transition-colors hover:border-border-strong"
                >
                  <p className="font-mono text-[11px] tracking-[0.14em] text-accent-ink uppercase">
                    {item.label}
                  </p>
                  <p className="font-display mt-1.5 text-base font-medium tracking-[-0.015em] text-text-primary">
                    {item.value}
                  </p>
                </div>
              ))}
            </GsapStaggerGrid>
          </div>
        </div>
      </div>
    </section>
  );
}
