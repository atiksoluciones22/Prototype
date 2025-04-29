import type { Metadata } from "next"
import ConsolidacionHeader from "@/components/consolidacion/consolidacion-header"
import ConsolidacionNominas from "@/components/consolidacion/consolidacion-nominas"

export const metadata: Metadata = {
  title: "Nóminas | Consolidación | Portal VIPS",
  description: "Consolidación de nóminas",
}

export default function ConsolidacionNominasPage() {
  return (
    <div className="flex flex-col gap-6">
      <ConsolidacionHeader />
      <ConsolidacionNominas />
    </div>
  )
}
