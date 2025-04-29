import type { Metadata } from "next"
import { EvaluacionObjetivosHeader } from "@/components/evaluacion/objetivos/evaluacion-objetivos-header"
import { EvaluacionObjetivosTabs } from "@/components/evaluacion/objetivos/evaluacion-objetivos-tabs"
import { EvaluacionObjetivosStats } from "@/components/evaluacion/objetivos/evaluacion-objetivos-stats"
import { EvaluacionObjetivosFilters } from "@/components/evaluacion/objetivos/evaluacion-objetivos-filters"
import { EvaluacionObjetivosTable } from "@/components/evaluacion/objetivos/evaluacion-objetivos-table"

export const metadata: Metadata = {
  title: "Evaluación por Objetivos | Ho-Tech",
  description: "Gestión de evaluaciones por objetivos para empleados",
}

export default function EvaluacionObjetivosPage() {
  return (
    <div className="flex flex-col gap-8">
      <EvaluacionObjetivosHeader />
      <EvaluacionObjetivosTabs />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <EvaluacionObjetivosStats />
      </div>
      <EvaluacionObjetivosFilters />
      <EvaluacionObjetivosTable />
    </div>
  )
}
