import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-6">
      <Skeleton className="h-10 w-[250px] mb-4" />
      <Skeleton className="h-6 w-full max-w-[500px] mb-8" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <Skeleton className="h-32 rounded-lg" />
        <Skeleton className="h-32 rounded-lg" />
        <Skeleton className="h-32 rounded-lg" />
      </div>

      <div className="mt-6">
        <Skeleton className="h-12 w-full rounded-lg mb-4" />
      </div>

      <div className="mt-6">
        <Skeleton className="h-10 w-full rounded-t-lg" />
        <Skeleton className="h-[400px] w-full rounded-b-lg" />
      </div>
    </div>
  )
}
