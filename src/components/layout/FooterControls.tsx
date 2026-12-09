"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const noopSubscribe = () => () => {};

export function CopyrightYear() {
  const year = useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  return <>{year}</>;
}

export function BackToTopButton() {
  const { scrollTo } = useSmoothScroll();

  return (
    <button
      type="button"
      onClick={() => scrollTo(0, 0)}
      className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-bg-card px-3.5 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary cursor-pointer"
    >
      <span>Back to top</span>
      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
}
