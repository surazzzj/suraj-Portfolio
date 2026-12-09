import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { ProjectsFilterGrid } from "@/components/projects/ProjectsFilterGrid";
import { HeroReveal, Reveal } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected full-stack web applications, AI platforms, and developer utilities built by Suraj Rawat.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <HeroReveal>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted transition-colors hover:text-text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-8 border-b border-border-subtle pb-8">
            <p className="font-mono text-xs tracking-[0.16em] text-accent-ink uppercase">
              Selected Projects · Archive
            </p>
            <h1 className="font-display mt-3 text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-text-primary sm:text-5xl">
              Case studies &amp; shipped builds.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
              A focused collection of full-stack MERN applications, payment and
              AI API integrations, and lightweight developer tooling.
            </p>
          </div>
        </HeroReveal>

        <Reveal delay={0.08} className="mt-10">
          <ProjectsFilterGrid projects={PROJECTS} />
        </Reveal>
      </div>
    </section>
  );
}
