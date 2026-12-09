import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="font-mono text-xs tracking-[0.16em] text-accent-ink uppercase">
          404 · Page Not Found
        </p>
        <h1 className="font-display mt-3 text-4xl font-semibold tracking-[-0.03em] text-text-primary sm:text-5xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-text-secondary">
          The link you followed may be outdated or the route was moved. Head
          back to the main portfolio or explore the project archive.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </ButtonLink>
          <ButtonLink href="/projects" variant="secondary" size="md">
            <span>View Projects</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
