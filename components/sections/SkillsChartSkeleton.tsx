import { Skeleton } from "@/components/ui/skeleton";

export function SkillsChartSkeleton() {
  const items = [1, 2, 3, 4];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {items.map((i) => (
        <div key={i} className="rounded-xl border bg-card overflow-hidden">
          {/* Header Skeleton */}
          <div className="border-b bg-muted/50 px-4 py-3 flex items-center justify-between">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-5 w-8 rounded-full" />
          </div>

          {/* Chart Body Skeleton */}
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-4 flex-1" />
            </div>
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 flex-1" />
            </div>
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-14" />
              <Skeleton className="h-4 flex-1" />
            </div>
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-18" />
              <Skeleton className="h-4 flex-1" />
            </div>
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-4 flex-1" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
