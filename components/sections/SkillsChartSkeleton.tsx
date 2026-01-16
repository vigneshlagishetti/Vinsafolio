"use client";

import { Skeleton } from "@/components/ui/skeleton";

export function SkillsChartSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="rounded-xl border bg-card overflow-hidden">
          <div className="border-b bg-muted/50 px-4 py-3 flex justify-between items-center">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-5 w-8 rounded-full" />
          </div>
          <div className="p-4">
            {/* Chart Area Skeleton */}
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((j) => (
                <div key={j} className="flex items-center gap-2">
                  <Skeleton className="h-4 w-20" /> {/* YAxis label */}
                  <Skeleton className="h-5 w-full rounded-r-md" /> {/* Bar */}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
