import { Skeleton } from "@/components/ui/skeleton";

export function SkillsChartSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="rounded-xl border bg-card overflow-hidden h-[300px]"
        >
          <div className="border-b bg-muted/50 px-4 py-3 h-[50px]" />
          <div className="p-4 space-y-4">
            {[1, 2, 3, 4, 5].map((j) => (
              <Skeleton key={j} className="h-6 w-full" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
