export function SkillsChartSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="rounded-xl border bg-card overflow-hidden h-[300px] flex flex-col"
        >
          <div className="border-b bg-muted/50 px-4 py-3 h-12 flex items-center justify-between">
            <div className="h-4 w-24 bg-muted/20 rounded animate-pulse" />
            <div className="h-6 w-8 bg-muted/20 rounded-full animate-pulse" />
          </div>
          <div className="p-4 flex-1">
            <div className="w-full h-full bg-muted/10 rounded animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}
