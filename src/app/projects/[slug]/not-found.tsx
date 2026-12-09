import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export default function ProjectNotFound() {
  return (
    <section className="flex min-h-[65vh] items-center py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="font-mono text-xs tracking-[0.16em] text-accent-ink uppercase">
          404 · Case Study Not Found
        </p>
        <h1 className="font-display mt-3 text-3xl font-semibold tracking-[-0.03em] text-text-primary sm:text-4xl">
          Project case study unavailable.
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-text-secondary">
          No project matches that slug. Browse all four featured builds from the
          projects archive.
        </p>
        <div className="mt-8">
          <ButtonLink href="/projects" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Projects</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
