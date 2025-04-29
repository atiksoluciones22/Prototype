import type { Metadata } from "next"
import ConsolidacionHeader from "@/components/consolidacion/consolidacion-header"
import ConsolidacionEmpleados from "@/components/consolidacion/consolidacion-empleados"

export const metadata: Metadata = {
  title: "Empleados | Consolidación | Portal VIPS",
  description: "Consolidación de empleados en general",
}

export default function ConsolidacionEmpleadosPage() {
  return (
    <div className="flex flex-col gap-6">
      <ConsolidacionHeader />
      <ConsolidacionEmpleados />
    </div>
  )
}
