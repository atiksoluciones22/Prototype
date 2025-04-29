import type { Metadata } from "next"
import { Evaluacion360Header } from "@/components/evaluacion/360/evaluacion-360-header"
import { Evaluacion360Tabs } from "@/components/evaluacion/360/evaluacion-360-tabs"
import { Evaluacion360Stats } from "@/components/evaluacion/360/evaluacion-360-stats"
import { Evaluacion360Filters } from "@/components/evaluacion/360/evaluacion-360-filters"
import { Evaluacion360Table } from "@/components/evaluacion/360/evaluacion-360-table"

export const metadata: Metadata = {
  title: "Evaluación 360° | Ho-Tech",
  description: "Gestión de evaluaciones 360° para empleados",
}

export default function Evaluacion360Page() {
  return (
    <div className="flex flex-col gap-8">
      <Evaluacion360Header />
      <Evaluacion360Tabs />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Evaluacion360Stats />
      </div>
      <Evaluacion360Filters />
      <Evaluacion360Table />
    </div>
  )
}
