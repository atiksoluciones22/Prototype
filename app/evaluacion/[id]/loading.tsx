import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"

export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-6">
        <Button variant="ghost" size="sm" className="gap-1" disabled>
          <ChevronLeft className="h-4 w-4" />
          Volver
        </Button>
        <h1 className="text-2xl font-bold mt-2">Detalle de Evaluación</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <Skeleton className="h-[200px] rounded-lg mb-6" />
          <Skeleton className="h-10 w-full max-w-[300px] mb-4" />
          <Skeleton className="h-[400px] rounded-lg" />
        </div>

        <div>
          <Skeleton className="h-[150px] rounded-lg mb-6" />
          <Skeleton className="h-[250px] rounded-lg" />
        </div>
      </div>
    </div>
  )
}
