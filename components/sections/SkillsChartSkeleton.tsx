import { Skeleton } from "@/components/ui/skeleton";

export function SkillsChartSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {[1, 2].map((i) => (
        <div
          key={i}
          className="rounded-xl border bg-card overflow-hidden h-[400px]"
        >
          {/* Header Skeleton */}
          <div className="border-b bg-muted/50 px-4 py-3">
            <div className="flex items-center justify-between">
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-6 w-8 rounded-full" />
            </div>
          </div>

          {/* Chart Skeleton */}
          <div className="p-4 flex flex-col gap-4">
            {[1, 2, 3, 4, 5, 6].map((j) => (
              <div key={j} className="flex items-center gap-2">
                <Skeleton className="h-4 w-20" />
                <div className="flex-1">
                  <Skeleton className="h-6 w-full rounded-r-md" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
