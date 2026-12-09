"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ProjectPreview } from "@/components/ui/ProjectPreview";
import { cn } from "@/lib/utils";
import type { ProjectCaseStudy } from "@/types";

interface ProjectCardProps {
  project: ProjectCaseStudy;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  }

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-bg-card p-6 transition-colors duration-300 hover:border-border-strong sm:p-7",
        featured && "lg:col-span-1"
      )}
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      {/* Subtle Awwwards cursor-tracking copper sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(196, 107, 69, 0.09), transparent 60%)`,
        }}
      />

      <div className="relative z-10 flex flex-1 flex-col">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 font-mono text-xs text-text-muted">
            <span className="text-accent-ink">{project.index}</span>
            <span aria-hidden="true">/</span>
            <span className="truncate">{project.category}</span>
          </div>
          <span className="shrink-0 rounded-full border border-border-subtle bg-bg-elevated px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-text-secondary uppercase">
            {project.filterCategory}
          </span>
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="inline-block w-fit focus-visible:rounded-sm"
        >
          <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-text-primary transition-colors duration-300 group-hover:text-accent-ink sm:text-[1.85rem]">
            {project.title}
          </h3>
        </Link>

        <p className="mt-2.5 line-clamp-3 min-h-[4.35rem] text-sm leading-relaxed text-text-secondary sm:text-[15px]">
          {project.shortDescription}
        </p>

        <div className="mt-5">
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`Inspect ${project.title} case study`}
            className="block rounded-xl focus-visible:outline-offset-4"
          >
            <ProjectPreview
              variant={project.previewVariant}
              title={project.title}
              uniformHeight
              className="transition-colors duration-300 group-hover:border-border-strong"
            />
          </Link>
        </div>

        <ul
          className="mt-5 flex min-h-[4.25rem] flex-wrap content-start gap-1.5"
          aria-label={`${project.title} technology stack`}
        >
          {project.techStack.slice(0, 6).map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-border-subtle bg-bg-primary px-2.5 py-1 font-mono text-[11px] text-text-secondary"
            >
              {tech}
            </li>
          ))}
          {project.techStack.length > 6 ? (
            <li className="rounded-md border border-border-subtle bg-bg-elevated px-2.5 py-1 font-mono text-[11px] text-text-muted">
              +{project.techStack.length - 6} more
            </li>
          ) : null}
        </ul>
      </div>

      <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="font-display inline-flex items-center gap-1.5 text-sm font-medium text-text-primary transition-colors hover:text-accent-ink"
        >
          <span>Case Study</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>

        <div className="flex items-center gap-2.5">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary"
            >
              <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          ) : null}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-border-strong bg-bg-elevated px-3 py-1.5 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent-ink"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
