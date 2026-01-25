import { Skeleton } from "@/components/ui/skeleton";

export function SectionSkeleton() {
  return (
    <div className="py-20 px-6">
      <div className="container mx-auto max-w-4xl space-y-12">
        {/* Header Skeleton */}
        <div className="text-center space-y-4">
          <Skeleton className="h-10 w-48 md:w-64 mx-auto" />
          <Skeleton className="h-6 w-32 md:w-48 mx-auto" />
        </div>

        {/* Content Skeleton */}
        <div className="space-y-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-[90%]" />
          <Skeleton className="h-4 w-[95%]" />
          <Skeleton className="h-4 w-[85%]" />
        </div>

        {/* Optional Grid Skeleton Hint */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
          <Skeleton className="h-48 w-full rounded-lg" />
          <Skeleton className="h-48 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}
