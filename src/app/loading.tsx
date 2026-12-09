export default function Loading() {
  return (
    <div
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8"
      role="status"
      aria-label="Loading page content"
    >
      <div className="space-y-6 animate-pulse">
        <div className="h-3 w-32 rounded bg-bg-elevated" />
        <div className="h-14 w-3/4 rounded-lg bg-bg-elevated" />
        <div className="h-5 w-1/2 rounded bg-bg-elevated" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="h-72 rounded-2xl border border-border-subtle bg-bg-card" />
          <div className="h-72 rounded-2xl border border-border-subtle bg-bg-card" />
        </div>
      </div>
    </div>
  );
}
