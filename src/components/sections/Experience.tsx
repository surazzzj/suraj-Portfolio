import { Briefcase, GraduationCap } from "lucide-react";
import { GsapReveal, GsapStaggerGrid } from "@/components/ui/GsapAnimations";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROFILE } from "@/data/profile";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-border-subtle py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <GsapReveal>
          <SectionHeading
            index="04"
            eyebrow="Background"
            title="Training & Academic Foundation."
            description="Structured full-stack engineering training paired with a Computer Science Engineering degree specializing in Data Science."
          />
        </GsapReveal>

        <GsapStaggerGrid className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
          {/* Experience Column */}
          <div
            data-stagger-card
            className="h-full w-full min-w-0 rounded-2xl border border-border-subtle bg-bg-card p-5 sm:p-8"
          >
            <div className="flex items-center gap-3 border-b border-border-subtle pb-4">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-elevated text-accent-ink">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-text-muted uppercase">
                  Professional Training
                </p>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-text-primary sm:text-2xl">
                  Experience
                </h3>
              </div>
            </div>

            <div className="mt-6 space-y-6">
              {PROFILE.experience.map((item) => (
                <article
                  key={item.id}
                  className="relative border-l border-border-strong pl-5"
                >
                  <span
                    className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full border-2 border-bg-card bg-accent"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-semibold tracking-[-0.015em] text-text-primary">
                      {item.organization}
                    </h4>
                    <span className="rounded-full border border-border-subtle bg-bg-elevated px-2.5 py-0.5 font-mono text-[11px] text-text-secondary">
                      {item.duration}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-accent-ink">
                    {item.role}
                    {item.subtitle ? ` — ${item.subtitle}` : ""}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {item.summary}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-text-secondary">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div
            data-stagger-card
            className="h-full w-full min-w-0 rounded-2xl border border-border-subtle bg-bg-card p-5 sm:p-8"
          >
            <div className="flex items-center gap-3 border-b border-border-subtle pb-4">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-elevated text-accent-ink">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-text-muted uppercase">
                  Academic Degree
                </p>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-text-primary sm:text-2xl">
                  Education
                </h3>
              </div>
            </div>

            <div className="mt-6 space-y-6">
              {PROFILE.education.map((item) => (
                <article
                  key={item.id}
                  className="relative border-l border-border-strong pl-5"
                >
                  <span
                    className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full border-2 border-bg-card bg-accent"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-semibold tracking-[-0.015em] text-text-primary">
                      {item.role}
                    </h4>
                    <span className="rounded-full border border-border-subtle bg-bg-elevated px-2.5 py-0.5 font-mono text-[11px] text-text-secondary">
                      {item.duration}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-accent-ink">
                    {item.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {item.summary}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-text-secondary">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </GsapStaggerGrid>
      </div>
    </section>
  );
}
