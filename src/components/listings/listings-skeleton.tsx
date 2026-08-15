import { Skeleton } from "@/components/ui/skeleton";
import { PropertyCardSkeleton } from "@/components/property-card-skeleton";

export function ListingsSkeleton() {
  return (
    <div className="container-site py-12 lg:py-16">
      <Skeleton className="h-3 w-32" />
      <Skeleton className="mt-4 h-10 w-96 max-w-full" />
      <Skeleton className="mt-3 h-5 w-full max-w-xl" />
      <Skeleton className="mt-6 h-11 w-full max-w-xl" />

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[280px_1fr]">
        <div className="hidden lg:block">
          <Skeleton className="h-[600px] w-full rounded-xl" />
        </div>
        <div>
          <div className="flex items-center justify-between border-b border-border pb-5">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-9 w-44" />
          </div>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <PropertyCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
