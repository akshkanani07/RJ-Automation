import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="section-wrap min-h-[60vh] py-16" role="status" aria-label="Loading page">
      <Skeleton className="h-3 w-36 rounded-full bg-emerald/15" />
      <Skeleton className="mt-6 h-12 w-full max-w-2xl rounded-xl bg-ink/8" />
      <Skeleton className="mt-3 h-12 w-4/5 max-w-xl rounded-xl bg-ink/8" />
      <Skeleton className="mt-6 h-5 w-full max-w-xl rounded-full bg-ink/8" />
      <Skeleton className="mt-2 h-5 w-3/4 max-w-lg rounded-full bg-ink/8" />
      <span className="sr-only">Loading content…</span>
    </div>
  );
}
