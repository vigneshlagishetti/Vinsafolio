import { Skeleton } from "@/components/ui/skeleton";

export function WorldMapSkeleton() {
  return (
    <div className="w-full px-6 pb-12">
      <div className="container mx-auto max-w-6xl">
        <div className="w-full aspect-[2/1] rounded-lg relative font-sans">
          <Skeleton className="w-full h-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}
