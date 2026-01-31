import { Skeleton } from "@/components/ui/skeleton";

export function SkillsChartSkeleton() {
  const items = [1, 2, 3, 4];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {items.map((i) => (
        <div key={i} className="rounded-xl border bg-card overflow-hidden">
          {/* Category Header */}
          <div className="border-b bg-muted/50 px-4 py-3 flex items-center justify-between">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-5 w-8 rounded-full" />
          </div>

          {/* Chart Area */}
          <div className="p-4 space-y-4">
            {/* Mimic bars */}
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-[90%]" />
            <Skeleton className="h-4 w-[75%]" />
            <Skeleton className="h-4 w-[85%]" />
            <Skeleton className="h-4 w-[60%]" />
          </div>
        </div>
      ))}
    </div>
  );
}
