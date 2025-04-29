import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import { DetalleEvaluacion } from "@/components/evaluacion/detalle-evaluacion"

export default function DetalleEvaluacionPage({ params }: { params: { id: string } }) {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-6">
        <Button variant="outline" size="sm" asChild className="gap-2 px-3 bg-white">
          <Link href="/evaluacion">
            <ChevronLeft className="h-4 w-4" />
            Volver
          </Link>
        </Button>
        <h1 className="text-2xl font-bold mt-2">Detalle de Evaluación</h1>
      </div>

      <DetalleEvaluacion id={params.id} />
    </div>
  )
}
