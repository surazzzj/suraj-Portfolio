import { ArrowUpRight, Camera } from "lucide-react";
import { GsapReveal } from "@/components/ui/GsapAnimations";
import { PROFILE } from "@/data/profile";

export function CreativeSide() {
  return (
    <section
      id="creative"
      className="border-b border-border-subtle py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <GsapReveal>
          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-border-subtle bg-bg-card p-5 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-7">
              <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-text-muted uppercase">
                <span className="text-accent-ink">05</span>
                <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
                <span>Beyond Code · {PROFILE.creative.identity}</span>
              </div>

              <h2 className="font-display text-2xl leading-[1.15] font-semibold tracking-[-0.025em] text-text-primary sm:text-3xl">
                {PROFILE.creative.title}
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
                {PROFILE.creative.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.creative.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-bg-primary px-4 py-2 text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent-ink"
                >
                  <Camera
                    className="h-3.5 w-3.5 text-accent-ink"
                    aria-hidden="true"
                  />
                  <span>Explore {PROFILE.creative.handle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Subtle typographic viewfinder frame — zero stock images */}
            <div className="min-w-0 lg:col-span-5">
              <div className="relative rounded-xl border border-border-subtle bg-bg-elevated p-5">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-text-muted uppercase">
                  <span>Viewfinder Notes</span>
                  <span className="text-accent-ink">
                    {PROFILE.creative.handle}
                  </span>
                </div>

                <div className="my-5 grid grid-cols-2 gap-2.5">
                  {PROFILE.creative.themes.map((theme, idx) => (
                    <div
                      key={theme}
                      className="rounded-lg border border-border-subtle bg-bg-card p-3"
                    >
                      <span className="font-mono text-[10px] text-text-muted">
                        0{idx + 1}
                      </span>
                      <p className="font-display mt-1 text-xs font-medium text-text-primary">
                        {theme}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-border-subtle pt-3 font-mono text-[10px] text-text-muted">
                  <span>{PROFILE.creative.identity}</span>
                  <span>Composition &amp; Light</span>
                </div>
              </div>
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}
