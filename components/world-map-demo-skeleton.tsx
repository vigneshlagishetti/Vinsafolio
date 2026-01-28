import { Skeleton } from "@/components/ui/skeleton";

export default function WorldMapDemoSkeleton() {
  return (
    <div className="w-full px-6 pb-12">
      <div className="container mx-auto max-w-6xl">
        <Skeleton className="w-full aspect-[2/1] rounded-lg" />
      </div>
    </div>
  );
}
