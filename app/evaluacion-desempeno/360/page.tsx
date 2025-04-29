import type { Metadata } from "next"
import { Evaluacion360Header } from "@/components/evaluacion-desempeno/360/evaluacion-360-header"
import { Evaluacion360Tabs } from "@/components/evaluacion-desempeno/360/evaluacion-360-tabs"

export const metadata: Metadata = {
  title: "Evaluaciones 360° | Ho-Tech",
  description: "Gestión de evaluaciones 360° para empleados",
}

export default function Evaluacion360Page() {
  return (
    <div className="flex flex-col gap-8">
      <Evaluacion360Header />
      <Evaluacion360Tabs />
    </div>
  )
}
