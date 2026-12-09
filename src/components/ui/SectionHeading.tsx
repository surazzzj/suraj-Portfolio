import { GsapDividerLine } from "@/components/ui/GsapAnimations";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "split";
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
  align = "split",
}: SectionHeadingProps) {
  return (
    <div className={cn(className)}>
      <div
        className={cn(
          "pb-8",
          align === "split" && "grid gap-6 md:grid-cols-12 md:items-end"
        )}
      >
        <div className={cn(align === "split" ? "md:col-span-7" : "max-w-3xl")}>
          <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-text-muted uppercase">
            <span className="text-accent-ink">{index}</span>
            <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h2 className="font-display text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-text-primary sm:text-4xl lg:text-[2.85rem]">
            {title}
          </h2>
        </div>
        {description ? (
          <p
            className={cn(
              "text-sm leading-relaxed text-text-secondary sm:text-base",
              align === "split"
                ? "md:col-span-5 md:max-w-md md:justify-self-end"
                : "mt-4 max-w-2xl"
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      <GsapDividerLine />
    </div>
  );
}
