import { Skeleton } from "@/components/ui/skeleton"

export default function DetallesPostulacionLoading() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Skeleton className="h-9 w-48" />
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-6 w-24" />
            </div>
            <Skeleton className="h-4 w-72" />
          </div>
        </div>

        <Skeleton className="h-32 w-full mb-6" />

        <div className="mb-6">
          <Skeleton className="h-10 w-full" />
        </div>

        <div className="space-y-8">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="relative pl-8">
              <Skeleton className="absolute -left-8 mt-1.5 h-8 w-8 rounded-full" />
              <div className="mb-2">
                <Skeleton className="h-6 w-48 mb-1" />
                <Skeleton className="h-4 w-32" />
              </div>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4 mt-1" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
