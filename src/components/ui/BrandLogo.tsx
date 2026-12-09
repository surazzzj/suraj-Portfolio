import Link from "next/link";
import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";

export function BrandLogo({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${PROFILE.name} — Home`}
      className={cn(
        "group inline-flex items-center gap-3 text-text-primary focus-visible:rounded-lg",
        className
      )}
    >
      <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-border-strong bg-bg-card transition-all duration-300 group-hover:border-accent group-hover:shadow-[0_0_20px_-6px_var(--accent)]">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-6 w-6 transition-transform duration-300 group-hover:scale-105"
          aria-hidden="true"
        >
          <path
            d="M10.5 11.5H21C23.7614 11.5 26 13.7386 26 16.5C26 19.2614 23.7614 21.5 21 21.5H14.5C11.7386 21.5 9.5 23.7386 9.5 26.5"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M17.5 21.5L25 27"
            stroke="var(--accent)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle
            cx="26"
            cy="10"
            r="2"
            fill="var(--accent)"
            className="transition-transform duration-300 group-hover:scale-125"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-semibold tracking-[-0.025em] text-text-primary transition-colors group-hover:text-accent-ink">
          {PROFILE.wordmark}
        </span>
        <span className="mt-1 font-mono text-[10px] tracking-[0.14em] text-text-muted uppercase">
          MERN · Full-Stack
        </span>
      </span>
    </Link>
  );
}
