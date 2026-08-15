import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="container-site py-10 lg:py-14">
      <Skeleton className="h-3 w-48" />
      <Skeleton className="mt-6 aspect-16/9 w-full rounded-2xl" />
      <div className="mt-3 flex gap-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-24 rounded-lg" />
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-6">
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    </div>
  );
}
