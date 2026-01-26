import { Skeleton } from "@/components/ui/skeleton";

export function SkillsChartSkeleton() {
  // Use a static array to avoid "noArrayIndexKey" issues and ensure stable hydration
  const skeletonItems = [1, 2, 3, 4];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {skeletonItems.map((item) => (
        <div
          key={item}
          className="rounded-xl border bg-card overflow-hidden h-[300px] flex flex-col"
        >
          {/* Header Skeleton */}
          <div className="border-b bg-muted/50 px-4 py-3 flex items-center justify-between shrink-0">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-5 w-8 rounded-full" />
          </div>

          {/* Chart Area Skeleton */}
          <div className="p-4 flex-1">
            <Skeleton className="h-full w-full rounded-md" />
          </div>
        </div>
      ))}
    </div>
  );
}
