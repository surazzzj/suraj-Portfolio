import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GsapReveal, GsapStaggerGrid } from "@/components/ui/GsapAnimations";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROJECTS } from "@/data/projects";

export function Projects() {
  return (
    <section
      id="projects"
      className="border-b border-border-subtle py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <GsapReveal>
          <SectionHeading
            index="02"
            eyebrow="Selected Work"
            title="Full-stack systems built from schema to interface."
            description="Each project pairs structured backend APIs, authentication, and third-party integrations with responsive frontend interfaces."
          />
        </GsapReveal>

        <GsapStaggerGrid className="mt-14 grid grid-cols-1 gap-6 md:auto-rows-fr md:grid-cols-2 lg:gap-8">
          {PROJECTS.map((project) => (
            <div key={project.slug} data-stagger-card className="h-full w-full min-w-0">
              <ProjectCard project={project} featured />
            </div>
          ))}
        </GsapStaggerGrid>

        <GsapReveal delay={0.1}>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
            <p className="text-xs text-text-muted sm:text-sm">
              Select any project to explore its full case study, architecture
              notes, and verified links.
            </p>
            <Link
              href="/projects"
              className="font-display inline-flex items-center gap-1.5 text-sm font-medium text-text-primary transition-colors hover:text-accent-ink"
            >
              <span>Browse all projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}
