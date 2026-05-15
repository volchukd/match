export default function ReviewRatingSummarySkeleton() {
  return (
    <div className="rounded-xl border border-border bg-surface-muted/40 px-4 py-3" aria-hidden>
      <div className="h-4 w-28 animate-pulse rounded bg-border" />
      <div className="mt-3 h-6 w-20 animate-pulse rounded bg-border" />
      <div className="mt-2 h-4 w-36 animate-pulse rounded bg-border" />
    </div>
  );
}
