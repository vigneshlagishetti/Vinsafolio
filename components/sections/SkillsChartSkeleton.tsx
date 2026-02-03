import { Skeleton } from "@/components/ui/skeleton";

export function SkillsChartSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="rounded-xl border bg-card overflow-hidden h-full"
        >
          {/* Header Skeleton */}
          <div className="border-b bg-muted/50 px-4 py-3 flex items-center justify-between">
            <Skeleton className="h-6 w-32 rounded" />
            <Skeleton className="h-5 w-8 rounded-full" />
          </div>

          {/* Chart Skeleton */}
          <div className="p-4">
            <Skeleton className="h-[200px] w-full rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}
