import type { Metadata } from "next"
import { EvaluacionObjetivosHeader } from "@/components/evaluacion-desempeno/objetivos/evaluacion-objetivos-header"
import { EvaluacionObjetivosTabs } from "@/components/evaluacion-desempeno/objetivos/evaluacion-objetivos-tabs"

export const metadata: Metadata = {
  title: "Evaluaciones por Objetivos | Ho-Tech",
  description: "Gestión de evaluaciones por objetivos para empleados",
}

export default function EvaluacionObjetivosPage() {
  return (
    <div className="flex flex-col gap-8">
      <EvaluacionObjetivosHeader />
      <EvaluacionObjetivosTabs />
    </div>
  )
}
