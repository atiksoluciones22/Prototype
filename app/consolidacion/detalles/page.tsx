import type { Metadata } from "next"
import ConsolidacionHeader from "@/components/consolidacion/consolidacion-header"
import ConsolidacionDetallesImpositivos from "@/components/consolidacion/consolidacion-detalles-impositivos"

export const metadata: Metadata = {
  title: "Detalles Impositivos | Consolidación | Portal VIPS",
  description: "Detalles impositivos por empleado",
}

export default function ConsolidacionDetallesPage() {
  return (
    <div className="flex flex-col gap-6">
      <ConsolidacionHeader />
      <ConsolidacionDetallesImpositivos />
    </div>
  )
}
