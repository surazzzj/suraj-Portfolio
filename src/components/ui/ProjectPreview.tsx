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
        "relative overflow-hidden rounded-xl border border-border-subtle bg-bg-elevated p-4 sm:p-5",
        className
      )}
      aria-label={`${title} interface architecture preview`}
    >
      {/* Top browser / window chrome */}
      <div className="mb-3.5 flex items-center justify-between border-b border-border-subtle pb-2.5">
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
          "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]",
          uniformHeight && "flex min-h-[158px] flex-col justify-center"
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
    <div className="grid gap-3 sm:grid-cols-12">
      <div className="rounded-lg border border-border-subtle bg-bg-card p-3 sm:col-span-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-wider text-accent-ink uppercase">
            JWT Session
          </span>
          <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[9px] text-accent-ink">
            Verified
          </span>
        </div>
        <div className="mt-3 space-y-1.5">
          <div className="h-2.5 w-3/4 rounded bg-text-primary/15" />
          <div className="h-2 w-1/2 rounded bg-text-secondary/15" />
        </div>
        <div className="mt-4 border-t border-border-subtle pt-2.5">
          <p className="font-mono text-[10px] text-text-muted">Checkout</p>
          <div className="mt-1.5 flex gap-1.5">
            <span className="rounded border border-border-subtle px-2 py-0.5 font-mono text-[9px] text-text-secondary">
              Razorpay
            </span>
            <span className="rounded border border-border-subtle px-2 py-0.5 font-mono text-[9px] text-text-secondary">
              Stripe
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-border-subtle bg-bg-card p-3 sm:col-span-7">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-text-primary">
            Appointment Slots
          </span>
          <span className="font-mono text-[10px] text-text-muted">
            Admin Sync
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {["09:30", "10:15", "11:00", "14:00", "15:30", "16:45"].map(
            (slot, idx) => (
              <div
                key={slot}
                className={cn(
                  "rounded-md border px-2 py-1.5 text-center font-mono text-[10px]",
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
    <div className="grid gap-3 sm:grid-cols-12">
      <div className="grid grid-cols-2 gap-2.5 sm:col-span-7">
        {[
          { tag: "Outerwear", price: "Catalog" },
          { tag: "Essentials", price: "In Stock" },
        ].map((item, idx) => (
          <div
            key={item.tag}
            className="rounded-lg border border-border-subtle bg-bg-card p-2.5"
          >
            <div
              className={cn(
                "h-16 rounded-md border border-border-subtle",
                idx === 0 ? "bg-accent-soft" : "bg-bg-elevated"
              )}
            />
            <p className="mt-2 text-[11px] font-medium text-text-primary">
              {item.tag}
            </p>
            <p className="font-mono text-[9px] text-text-muted">{item.price}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col justify-between rounded-lg border border-border-subtle bg-bg-card p-3 sm:col-span-5">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-text-primary">
              Order & Cart
            </span>
            <span className="font-mono text-[9px] text-accent-ink">Admin</span>
          </div>
          <div className="mt-2.5 space-y-1.5">
            <div className="flex justify-between font-mono text-[10px] text-text-secondary">
              <span>Cart State</span>
              <span>Synced</span>
            </div>
            <div className="flex justify-between font-mono text-[10px] text-text-secondary">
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
    <div className="grid gap-3 sm:grid-cols-12">
      <div className="flex flex-col justify-between rounded-lg border border-border-subtle bg-bg-card p-3 sm:col-span-7">
        <div>
          <span className="font-mono text-[10px] tracking-wider text-accent-ink uppercase">
            Prompt Engine
          </span>
          <div className="mt-2 rounded-md border border-border-subtle bg-bg-elevated p-2 font-mono text-[10px] leading-relaxed text-text-secondary">
            &ldquo;Minimalist copper architecture at dusk...&rdquo;
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-mono text-[10px] text-text-muted">
            Clipdrop API
          </span>
          <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] text-white">
            Generate
          </span>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-lg border border-border-subtle bg-bg-card p-3 sm:col-span-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-text-muted">Credits</span>
          <span className="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] text-accent-ink">
            Razorpay
          </span>
        </div>
        <div className="mt-3 flex h-16 items-center justify-center rounded-md border border-dashed border-border-strong bg-bg-elevated">
          <div className="h-8 w-8 rounded-full border border-accent/60 bg-accent-soft" />
        </div>
      </div>
    </div>
  );
}

function InstaAnalyzerMockup() {
  return (
    <div className="flex flex-col justify-between rounded-lg border border-border-subtle bg-bg-card p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-2.5">
        <span className="font-mono text-[10px] text-text-primary">
          followers_1.json ↔ following.json
        </span>
        <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[9px] text-accent-ink">
          Local JSON Diff
        </span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div className="rounded border border-border-subtle bg-bg-elevated p-2.5">
          <span className="block text-[9px] text-text-muted">Input A</span>
          <span className="mt-0.5 block text-text-primary">Followers</span>
        </div>
        <div className="rounded border border-border-subtle bg-bg-elevated p-2.5">
          <span className="block text-[9px] text-text-muted">Input B</span>
          <span className="mt-0.5 block text-text-primary">Following</span>
        </div>
        <div className="rounded border border-accent/40 bg-accent-soft p-2.5">
          <span className="block text-[9px] text-accent-ink">Output</span>
          <span className="mt-0.5 block text-text-primary">Non-Mutuals</span>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-border-subtle pt-2 font-mono text-[9px] text-text-muted">
        <span>Zero third-party APIs</span>
        <span>Privacy-first parsing</span>
      </div>
    </div>
  );
}
