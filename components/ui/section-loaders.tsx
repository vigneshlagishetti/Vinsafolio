import { Skeleton } from "@/components/ui/skeleton";

export function SectionLoader() {
  return (
    <div className="py-20 px-6 container mx-auto max-w-6xl space-y-8 animate-pulse">
      <div className="space-y-4 text-center mx-auto max-w-2xl">
        <Skeleton className="h-10 w-3/4 mx-auto" />
        <Skeleton className="h-4 w-1/2 mx-auto" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Skeleton className="h-64 w-full rounded-xl" />
        <Skeleton className="h-64 w-full rounded-xl" />
        <Skeleton className="h-64 w-full rounded-xl hidden lg:block" />
      </div>
    </div>
  );
}

export function HeroLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      <div className="container mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center animate-pulse">
        <div className="space-y-6 w-full">
          <Skeleton className="h-16 w-3/4" />
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-24 w-full" />
          <div className="flex gap-4 pt-4">
            <Skeleton className="h-10 w-24 rounded-lg" />
            <Skeleton className="h-10 w-24 rounded-lg" />
            <Skeleton className="h-10 w-24 rounded-lg" />
          </div>
        </div>
        <div className="flex justify-center w-full">
          <Skeleton className="h-[300px] w-[300px] md:h-[400px] md:w-[400px] rounded-full" />
        </div>
      </div>
    </div>
  );
}
