const STACK_ITEMS = [
  "MERN Stack",
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Java & Spring Boot",
  "TypeScript",
  "Next.js",
  "Tailwind CSS",
  "Razorpay & Stripe",
];

export function TechMarquee() {
  const track = [...STACK_ITEMS, ...STACK_ITEMS];

  return (
    <div
      className="group relative overflow-hidden border-b border-border-subtle bg-bg-elevated/45 py-3.5 select-none"
      aria-label="Core technologies marquee"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg-primary to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg-primary to-transparent" />

      <div className="animate-marquee flex w-max items-center gap-8 group-hover:[animation-play-state:paused]">
        {track.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-8 font-mono text-[11px] tracking-[0.18em] text-text-secondary uppercase"
          >
            <span className="transition-colors hover:text-accent-ink">
              {item}
            </span>
            <span
              className="h-1 w-1 rounded-full bg-accent/70"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
