import { Skeleton } from "@/components/ui/skeleton";

export function HeroLoader() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      <div className="relative z-10 container mx-auto max-w-6xl">
        <div className="@container">
          <div className="grid grid-cols-1 @3xl:grid-cols-2 gap-8 @lg:gap-12 items-center">
            {/* Text Content Skeleton */}
            <div className="space-y-4 @md/hero:space-y-6 w-full">
              <Skeleton className="h-16 w-3/4 rounded-lg" />
              <Skeleton className="h-8 w-1/2 rounded-lg" />
              <Skeleton className="h-24 w-full rounded-lg" />

              <div className="flex flex-wrap gap-3 pt-4">
                <Skeleton className="h-10 w-24 rounded-lg" />
                <Skeleton className="h-10 w-24 rounded-lg" />
                <Skeleton className="h-10 w-24 rounded-lg" />
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Skeleton className="h-6 w-32 rounded-lg" />
                <Skeleton className="h-6 w-32 rounded-lg" />
              </div>
            </div>

            {/* Profile Image Skeleton */}
            <div className="aspect-square rounded-2xl overflow-hidden border-4 border-muted w-full">
              <Skeleton className="w-full h-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionLoader() {
  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 space-y-4 flex flex-col items-center">
          <Skeleton className="h-12 w-64 rounded-lg" />
          <Skeleton className="h-6 w-96 max-w-full rounded-lg" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Skeleton className="h-64 w-full rounded-xl" />
          <Skeleton className="h-64 w-full rounded-xl hidden md:block" />
          <Skeleton className="h-64 w-full rounded-xl hidden lg:block" />
        </div>
      </div>
    </section>
  );
}
