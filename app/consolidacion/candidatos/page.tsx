import type { Metadata } from "next"
import ConsolidacionHeader from "@/components/consolidacion/consolidacion-header"
import ConsolidacionCandidatos from "@/components/consolidacion/consolidacion-candidatos"

export const metadata: Metadata = {
  title: "Candidatos | Consolidación | Portal VIPS",
  description: "Consolidación de búsquedas de candidatos en reclutamiento",
}

export default function ConsolidacionCandidatosPage() {
  return (
    <div className="flex flex-col gap-6">
      <ConsolidacionHeader />
      <ConsolidacionCandidatos />
    </div>
  )
}
