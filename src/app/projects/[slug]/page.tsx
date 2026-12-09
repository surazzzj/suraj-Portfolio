import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Server,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import {
  PROJECTS,
  getAdjacentProjects,
  getProjectBySlug,
} from "@/data/projects";
import { ButtonLink } from "@/components/ui/Button";
import { HeroReveal, Reveal } from "@/components/ui/MotionPrimitives";
import { ProjectPreview } from "@/components/ui/ProjectPreview";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — ${project.category}`,
      description: project.shortDescription,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <article className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <HeroReveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted transition-colors hover:text-text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Projects</span>
            </Link>
            <span className="font-mono text-xs text-text-muted">
              Case Study {project.index} / 0{PROJECTS.length}
            </span>
          </div>

          <header className="mt-8 border-b border-border-subtle pb-10">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-accent-ink uppercase">
              <span>{project.category}</span>
              <span className="text-border-strong" aria-hidden="true">
                ·
              </span>
              <span className="text-text-muted">{project.filterCategory}</span>
            </div>

            <h1 className="font-display mt-3 text-4xl leading-[1.04] font-semibold tracking-[-0.03em] text-text-primary sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>

            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-text-secondary sm:text-xl">
              {project.shortDescription}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {project.liveUrl ? (
                <ButtonLink
                  href={project.liveUrl}
                  variant="primary"
                  size="md"
                  external
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              ) : null}

              {project.githubUrl ? (
                <ButtonLink
                  href={project.githubUrl}
                  variant="secondary"
                  size="md"
                  external
                >
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                  <span>View Repository</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              ) : null}

              {project.backendUrl ? (
                <ButtonLink
                  href={project.backendUrl}
                  variant="secondary"
                  size="md"
                  external
                >
                  <Server className="h-4 w-4" aria-hidden="true" />
                  <span>Backend Service</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              ) : null}
            </div>
          </header>
        </HeroReveal>

        <Reveal delay={0.08} className="mt-10">
          <ProjectPreview
            variant={project.previewVariant}
            title={project.title}
            className="p-6 sm:p-8"
          />
        </Reveal>

        {/* Key Metadata Strip */}
        <Reveal delay={0.1}>
          <dl className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-border-subtle bg-bg-card p-6 sm:grid-cols-4">
            {project.highlights.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-[11px] tracking-wider text-text-muted uppercase">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-text-primary">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Overview & Purpose */}
        <div className="mt-12 grid gap-10 border-b border-border-subtle pb-12 lg:grid-cols-12">
          <Reveal delay={0.12} className="lg:col-span-6">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-text-primary">Overview</h2>
            <p className="mt-3 text-base leading-relaxed text-text-secondary">
              {project.overview}
            </p>
          </Reveal>

          <Reveal delay={0.16} className="lg:col-span-6">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-text-primary">Purpose</h2>
            <p className="mt-3 text-base leading-relaxed text-text-secondary">
              {project.purpose}
            </p>
          </Reveal>
        </div>

        {/* Features & Technology Stack */}
        <div className="mt-12 grid gap-10 border-b border-border-subtle pb-12 lg:grid-cols-12">
          <Reveal delay={0.12} className="lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-text-primary">
              Main Features
            </h2>
            <ul className="mt-5 space-y-3">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm leading-relaxed text-text-secondary sm:text-base"
                >
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-accent-ink"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.16} className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-border-subtle bg-bg-card p-6">
              <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-text-primary">
                Technology Stack
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-border-subtle bg-bg-primary px-3 py-1.5 font-mono text-xs text-text-primary"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-bg-card p-6">
              <h3 className="font-mono text-xs tracking-[0.14em] text-accent-ink uppercase">
                Architecture &amp; Hosting
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                {project.architectureNote}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Next / Previous Navigation */}
        <nav
          aria-label="Adjacent case studies"
          className="mt-10 grid gap-4 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={`/projects/${previous.slug}`}
              className="group rounded-2xl border border-border-subtle bg-bg-card p-5 transition-colors hover:border-border-strong"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-text-muted uppercase">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous Project</span>
              </span>
              <p className="font-display mt-2 text-xl font-semibold tracking-[-0.02em] text-text-primary transition-colors group-hover:text-accent-ink">
                {previous.title}
              </p>
              <p className="mt-0.5 text-xs text-text-secondary">
                {previous.category}
              </p>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="group rounded-2xl border border-border-subtle bg-bg-card p-5 text-right transition-colors hover:border-border-strong"
            >
              <span className="inline-flex items-center justify-end gap-1.5 font-mono text-[11px] text-text-muted uppercase">
                <span>Next Project</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <p className="font-display mt-2 text-xl font-semibold tracking-[-0.02em] text-text-primary transition-colors group-hover:text-accent-ink">
                {next.title}
              </p>
              <p className="mt-0.5 text-xs text-text-secondary">
                {next.category}
              </p>
            </Link>
          ) : null}
        </nav>
      </div>
    </article>
  );
}
