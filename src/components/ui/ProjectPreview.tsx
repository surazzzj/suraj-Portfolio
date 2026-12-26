import type { ProjectPreviewVariant } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectPreviewProps {
  variant: ProjectPreviewVariant;
  title: string;
  className?: string;
  uniformHeight?: boolean;
}

export function ProjectPreview({
  variant,
  title,
  className,
  uniformHeight = false,
}: ProjectPreviewProps) {
  return (
    <div
      className={cn(
        "relative w-full min-w-0 overflow-hidden rounded-xl border border-border-subtle bg-bg-elevated p-3.5 sm:p-5",
        className
      )}
      aria-label={`${title} interface architecture preview`}
    >
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-border-subtle pb-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-border-strong" />
          <span className="h-2 w-2 rounded-full bg-border-strong" />
          <span className="h-2 w-2 rounded-full bg-accent/75" />
        </div>
        <span className="font-mono text-[10px] tracking-[0.14em] text-text-muted uppercase">
          Interface Preview
        </span>
      </div>

      <div
        className={cn(
          "w-full min-w-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]",
          uniformHeight && "flex flex-col justify-center sm:min-h-[158px]"
        )}
      >
        {variant === "prescripto" && <PrescriptoMockup />}
        {variant === "forever" && <ForeverMockup />}
        {variant === "imagify" && <ImagifyMockup />}
        {variant === "insta-analyzer" && <InstaAnalyzerMockup />}
      </div>
    </div>
  );
}

function PrescriptoMockup() {
  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12 sm:gap-3">
      <div className="min-w-0 rounded-lg border border-border-subtle bg-bg-card p-2.5 sm:col-span-5 sm:p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate font-mono text-[10px] tracking-wider text-accent-ink uppercase">
            JWT Session
          </span>
          <span className="shrink-0 rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[9px] text-accent-ink">
            Verified
          </span>
        </div>
        <div className="mt-2.5 space-y-1.5 sm:mt-3">
          <div className="h-2.5 w-3/4 rounded bg-text-primary/15" />
          <div className="h-2 w-1/2 rounded bg-text-secondary/15" />
        </div>
        <div className="mt-3 border-t border-border-subtle pt-2 sm:mt-4 sm:pt-2.5">
          <p className="font-mono text-[10px] text-text-muted">Checkout</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            <span className="rounded border border-border-subtle px-2 py-0.5 font-mono text-[9px] text-text-secondary">
              Razorpay
            </span>
            <span className="rounded border border-border-subtle px-2 py-0.5 font-mono text-[9px] text-text-secondary">
              Stripe
            </span>
          </div>
        </div>
      </div>

      <div className="min-w-0 rounded-lg border border-border-subtle bg-bg-card p-2.5 sm:col-span-7 sm:p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-xs font-medium text-text-primary">
            Appointment Slots
          </span>
          <span className="shrink-0 font-mono text-[10px] text-text-muted">
            Admin Sync
          </span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-1.5 sm:mt-3">
          {["09:30", "10:15", "11:00", "14:00", "15:30", "16:45"].map(
            (slot, idx) => (
              <div
                key={slot}
                className={cn(
                  "rounded-md border px-1.5 py-1.5 text-center font-mono text-[10px] sm:px-2",
                  idx === 2
                    ? "border-accent bg-accent-soft font-medium text-accent-ink"
                    : "border-border-subtle text-text-secondary"
                )}
              >
                {slot}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

function ForeverMockup() {
  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12 sm:gap-3">
      <div className="grid min-w-0 grid-cols-2 gap-2.5 sm:col-span-7">
        {[
          { tag: "Outerwear", price: "Catalog" },
          { tag: "Essentials", price: "In Stock" },
        ].map((item, idx) => (
          <div
            key={item.tag}
            className="min-w-0 rounded-lg border border-border-subtle bg-bg-card p-2.5"
          >
            <div
              className={cn(
                "h-14 rounded-md border border-border-subtle sm:h-16",
                idx === 0 ? "bg-accent-soft" : "bg-bg-elevated"
              )}
            />
            <p className="mt-2 truncate text-[11px] font-medium text-text-primary">
              {item.tag}
            </p>
            <p className="font-mono text-[9px] text-text-muted">{item.price}</p>
          </div>
        ))}
      </div>

      <div className="flex min-w-0 flex-col justify-between rounded-lg border border-border-subtle bg-bg-card p-2.5 sm:col-span-5 sm:p-3">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-xs font-medium text-text-primary">
              Order &amp; Cart
            </span>
            <span className="shrink-0 font-mono text-[9px] text-accent-ink">
              Admin
            </span>
          </div>
          <div className="mt-2 space-y-1.5 sm:mt-2.5">
            <div className="flex justify-between gap-2 font-mono text-[10px] text-text-secondary">
              <span>Cart State</span>
              <span>Synced</span>
            </div>
            <div className="flex justify-between gap-2 font-mono text-[10px] text-text-secondary">
              <span>Payment</span>
              <span>Verified</span>
            </div>
          </div>
        </div>
        <div className="mt-3 rounded-md bg-text-primary px-2.5 py-1.5 text-center font-mono text-[10px] text-bg-primary">
          Checkout Flow
        </div>
      </div>
    </div>
  );
}

function ImagifyMockup() {
  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12 sm:gap-3">
      <div className="flex min-w-0 flex-col justify-between rounded-lg border border-border-subtle bg-bg-card p-2.5 sm:col-span-7 sm:p-3">
        <div>
          <span className="font-mono text-[10px] tracking-wider text-accent-ink uppercase">
            Prompt Engine
          </span>
          <div className="mt-2 rounded-md border border-border-subtle bg-bg-elevated p-2 font-mono text-[10px] leading-relaxed text-text-secondary">
            &ldquo;Minimalist copper architecture at dusk...&rdquo;
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="truncate font-mono text-[10px] text-text-muted">
            Clipdrop API
          </span>
          <span className="shrink-0 rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] text-white">
            Generate
          </span>
        </div>
      </div>

      <div className="flex min-w-0 flex-col justify-between rounded-lg border border-border-subtle bg-bg-card p-2.5 sm:col-span-5 sm:p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] text-text-muted">Credits</span>
          <span className="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] text-accent-ink">
            Razorpay
          </span>
        </div>
        <div className="mt-2.5 flex h-14 items-center justify-center rounded-md border border-dashed border-border-strong bg-bg-elevated sm:mt-3 sm:h-16">
          <div className="h-8 w-8 rounded-full border border-accent/60 bg-accent-soft" />
        </div>
      </div>
    </div>
  );
}

function InstaAnalyzerMockup() {
  return (
    <div className="flex w-full min-w-0 flex-col justify-between rounded-lg border border-border-subtle bg-bg-card p-3 sm:p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-2.5">
        <span className="min-w-0 truncate font-mono text-[10px] text-text-primary">
          followers_1.json ↔ following.json
        </span>
        <span className="shrink-0 rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[9px] text-accent-ink">
          Local JSON Diff
        </span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1.5 font-mono text-[10px] sm:gap-2">
        <div className="min-w-0 rounded border border-border-subtle bg-bg-elevated p-2 sm:p-2.5">
          <span className="block truncate text-[9px] text-text-muted">
            Input A
          </span>
          <span className="mt-0.5 block truncate text-text-primary">
            Followers
          </span>
        </div>
        <div className="min-w-0 rounded border border-border-subtle bg-bg-elevated p-2 sm:p-2.5">
          <span className="block truncate text-[9px] text-text-muted">
            Input B
          </span>
          <span className="mt-0.5 block truncate text-text-primary">
            Following
          </span>
        </div>
        <div className="min-w-0 rounded border border-accent/40 bg-accent-soft p-2 sm:p-2.5">
          <span className="block truncate text-[9px] text-accent-ink">
            Output
          </span>
          <span className="mt-0.5 block truncate text-text-primary">
            Non-Mutuals
          </span>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-2 font-mono text-[9px] text-text-muted">
        <span>Zero third-party APIs</span>
        <span>Privacy-first parsing</span>
      </div>
    </div>
  );
}
