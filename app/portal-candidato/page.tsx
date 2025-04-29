import PortalCandidatoHeader from "@/components/portal-candidato/portal-candidato-header"
import MisPostulaciones from "@/components/portal-candidato/mis-postulaciones"

export default function PortalCandidatoPage() {
  return (
    <div className="space-y-6">
      <PortalCandidatoHeader />
      <MisPostulaciones />
    </div>
  )
}
