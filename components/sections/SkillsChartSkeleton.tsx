export function SkillsChartSkeleton() {
  // Use a deterministic array of widths to simulate variety without hydration mismatches
  const widths = ["65%", "80%", "72%", "90%", "60%"];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* biome-ignore lint/suspicious/noArrayIndexKey: using index for skeleton is safe as content is static */}
      {[...Array(4)].map((_, i) => (
        <div key={i} className="rounded-xl border bg-card overflow-hidden">
          {/* Header Skeleton */}
          <div className="border-b bg-muted/50 px-4 py-3 flex items-center justify-between">
            <div className="h-6 w-32 bg-muted/10 animate-pulse rounded" />
            <div className="h-5 w-8 bg-muted/10 animate-pulse rounded-full" />
          </div>

          {/* Chart Skeleton */}
          <div className="p-4 space-y-4">
            {/* Bars */}
            {[...Array(5)].map((_, j) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: using index for skeleton is safe
              <div key={j} className="flex items-center gap-2">
                <div
                  className="h-4 bg-muted/10 animate-pulse rounded-r-md"
                  style={{ width: widths[j % widths.length] }}
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
