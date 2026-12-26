import { Code2, Database, Layers, Wrench } from "lucide-react";
import { GsapReveal, GsapStaggerGrid } from "@/components/ui/GsapAnimations";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SKILL_CATEGORIES, WORKFLOW_PLATFORMS } from "@/data/skills";
import { cn } from "@/lib/utils";

const categoryIcons: Record<string, typeof Code2> = {
  frontend: Layers,
  backend: Code2,
  databases: Database,
  tools: Wrench,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-border-subtle py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <GsapReveal>
          <SectionHeading
            index="03"
            eyebrow="Technical Stack"
            title="Tools I build with and technologies I am expanding."
            description="A transparent breakdown separating my core MERN stack from backend Java foundations and actively expanding modern frontend tooling."
          />
        </GsapReveal>

        <GsapReveal delay={0.04}>
          <div className="mt-8 flex flex-wrap items-center gap-4 text-xs text-text-secondary">
            <span className="font-mono text-[11px] tracking-[0.14em] text-text-muted uppercase">
              Legend:
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>Core Stack</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full border border-border-strong bg-bg-elevated"
                aria-hidden="true"
              />
              <span>Foundation / Expanding</span>
            </span>
          </div>
        </GsapReveal>

        <GsapStaggerGrid className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = categoryIcons[category.id] ?? Code2;

            return (
              <div
                key={category.id}
                data-stagger-card
                className="flex h-full w-full min-w-0 flex-col justify-between rounded-2xl border border-border-subtle bg-bg-card p-5 transition-colors hover:border-border-strong sm:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-[11px] tracking-[0.15em] text-accent-ink uppercase">
                        {category.index}
                      </span>
                      <h3 className="font-display mt-1 text-xl font-semibold tracking-[-0.02em] text-text-primary sm:text-2xl">
                        {category.title}
                      </h3>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-bg-elevated text-text-secondary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {category.description}
                  </p>
                </div>

                <ul
                  className="mt-6 flex flex-wrap gap-2"
                  aria-label={`${category.title} skills`}
                >
                  {category.items.map((skill) => {
                    const isCore = skill.proficiency === "core";
                    return (
                      <li
                        key={skill.name}
                        className={cn(
                          "inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                          isCore
                            ? "border-border-strong bg-bg-primary text-text-primary"
                            : "border-border-subtle bg-bg-elevated text-text-secondary"
                        )}
                      >
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            isCore
                              ? "bg-accent"
                              : "border border-border-strong bg-transparent"
                          )}
                          aria-hidden="true"
                        />
                        <span>{skill.name}</span>
                        {skill.note ? (
                          <span className="font-mono text-[10px] text-text-muted">
                            · {skill.note}
                          </span>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </GsapStaggerGrid>

        <GsapReveal delay={0.1}>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border-subtle bg-bg-card px-5 py-4">
            <span className="font-mono text-[11px] tracking-[0.14em] text-text-muted uppercase">
              Development Environment & APIs
            </span>
            <div className="flex flex-wrap gap-2">
              {WORKFLOW_PLATFORMS.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border border-border-subtle bg-bg-primary px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}
