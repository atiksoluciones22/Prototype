import type { Metadata } from "next"
import { EvaluacionCompetenciaHeader } from "@/components/evaluacion/competencia/evaluacion-competencia-header"
import { EvaluacionCompetenciaTabs } from "@/components/evaluacion/competencia/evaluacion-competencia-tabs"
import { EvaluacionCompetenciaStats } from "@/components/evaluacion/competencia/evaluacion-competencia-stats"
import { EvaluacionCompetenciaFilters } from "@/components/evaluacion/competencia/evaluacion-competencia-filters"
import { EvaluacionCompetenciaTable } from "@/components/evaluacion/competencia/evaluacion-competencia-table"

export const metadata: Metadata = {
  title: "Evaluación por Competencia | Ho-Tech",
  description: "Gestión de evaluaciones por competencia para empleados",
}

export default function EvaluacionCompetenciaPage() {
  return (
    <div className="flex flex-col gap-8">
      <EvaluacionCompetenciaHeader />
      <EvaluacionCompetenciaTabs />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <EvaluacionCompetenciaStats />
      </div>
      <EvaluacionCompetenciaFilters />
      <EvaluacionCompetenciaTable />
    </div>
  )
}
