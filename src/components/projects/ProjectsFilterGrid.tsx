"use client";

import { useState } from "react";
import { motion } from "motion/react";
import type { ProjectCaseStudy, ProjectFilterCategory } from "@/types";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { cn } from "@/lib/utils";

const CATEGORIES: ProjectFilterCategory[] = [
  "All",
  "Full-Stack",
  "AI & SaaS",
  "Developer Utility",
];

export function ProjectsFilterGrid({
  projects,
}: {
  projects: ProjectCaseStudy[];
}) {
  const [selected, setSelected] = useState<ProjectFilterCategory>("All");

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((project) => project.filterCategory === selected);

  return (
    <div>
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter projects by category"
      >
        {CATEGORIES.map((category) => {
          const isActive = selected === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelected(category)}
              className={cn(
                "font-display relative rounded-full border px-4 py-2 text-xs font-medium tracking-[-0.01em] transition-colors cursor-pointer",
                isActive
                  ? "border-border-strong text-text-primary"
                  : "border-border-subtle bg-bg-card text-text-secondary hover:border-border-strong hover:text-text-primary"
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-bg-elevated"
                  aria-hidden="true"
                />
              ) : null}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:auto-rows-fr md:grid-cols-2 lg:gap-8">
        {filtered.map((project) => (
          <div key={project.slug} className="h-full w-full min-w-0">
            <ProjectCard project={project} featured />
          </div>
        ))}
      </div>
    </div>
  );
}
