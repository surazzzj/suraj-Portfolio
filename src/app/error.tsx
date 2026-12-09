"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";
import { buttonStyles } from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Portfolio route error:", error);
  }, [error]);

  return (
    <section className="flex min-h-[65vh] items-center py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="font-mono text-xs tracking-[0.16em] text-accent-ink uppercase">
          Unexpected Error
        </p>
        <h1 className="font-display mt-3 text-3xl font-semibold tracking-[-0.03em] text-text-primary sm:text-4xl">
          Something interrupted the render.
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-text-secondary">
          Try reloading this section. If the issue persists, return to the
          homepage.
        </p>
        <div className="mt-8">
          <button
            type="button"
            onClick={reset}
            className={buttonStyles("primary", "md")}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
        </div>
      </div>
    </section>
  );
}
