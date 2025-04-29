import type { Metadata } from "next"
import { EvaluacionCompetenciaHeader } from "@/components/evaluacion-desempeno/competencia/evaluacion-competencia-header"
import { EvaluacionCompetenciaTabs } from "@/components/evaluacion-desempeno/competencia/evaluacion-competencia-tabs"

export const metadata: Metadata = {
  title: "Evaluaciones por Competencia | Ho-Tech",
  description: "Gestión de evaluaciones por competencia para empleados",
}

export default function EvaluacionCompetenciaPage() {
  return (
    <div className="flex flex-col gap-8">
      <EvaluacionCompetenciaHeader />
      <EvaluacionCompetenciaTabs />
    </div>
  )
}
