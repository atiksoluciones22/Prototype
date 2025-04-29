import { EvaluacionHeader } from "@/components/evaluacion/evaluacion-header"
import { EvaluacionStats } from "@/components/evaluacion/evaluacion-stats"
import { EvaluacionFilters } from "@/components/evaluacion/evaluacion-filters"
import { EvaluacionTabs } from "@/components/evaluacion/evaluacion-tabs"
import { Settings, ChevronLeft, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

// Modificar el componente para agregar el botón de volver
export default function EvaluacionPage() {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex items-center mb-2">
        <div className="flex items-center gap-4">
          <Button variant="outline" asChild className="gap-2 px-3">
            <Link href="/">
              <ChevronLeft className="h-5 w-5" />
              Volver
            </Link>
          </Button>
          <EvaluacionHeader />
        </div>
        <div className="flex items-center gap-3 ml-auto">
          <Button variant="outline" size="sm" className="gap-2">
            <Settings className="h-4 w-4" />
            Configuración
          </Button>
          <Button variant="default" size="sm" className="gap-2">
            <Plus className="h-4 w-4" />
            Nueva Evaluación
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <EvaluacionStats />
      </div>
      <div className="mt-6">
        <EvaluacionFilters />
      </div>
      <div className="mt-6 bg-white rounded-lg shadow">
        <EvaluacionTabs />
      </div>
    </div>
  )
}
