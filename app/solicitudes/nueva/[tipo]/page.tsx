import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import SolicitudFormWizard from "@/components/solicitudes/solicitud-form-wizard"

export default function NuevaSolicitudPage({ params }: { params: { tipo: string } }) {
  // Decodificar y formatear el tipo de solicitud
  const tipoDecodificado = decodeURIComponent(params.tipo)
  const tipoFormateado = tipoDecodificado.charAt(0).toUpperCase() + tipoDecodificado.slice(1)

  return (
    <main className="p-6">
      <div className="mb-6">
        <Button variant="outline" size="sm" asChild className="gap-2 px-3 bg-white">
          <Link href="/solicitudes">
            <ChevronLeft size={16} />
            <span>Volver</span>
          </Link>
        </Button>
        <h1 className="text-xl font-semibold mt-2">Nueva Solicitud de {tipoFormateado}</h1>
        <p className="text-subtitle mt-1">Complete el formulario para enviar su solicitud</p>
      </div>

      <div className="mt-6">
        <SolicitudFormWizard tipo={tipoFormateado} />
      </div>
    </main>
  )
}
