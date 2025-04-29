import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import SolicitudFormWizard from "@/components/solicitudes/solicitud-form-wizard"

export default function EditarSolicitudPage({ params }: { params: { id: string } }) {
  // En una aplicación real, aquí se obtendría la información de la solicitud
  // para pre-cargar el formulario

  return (
    <main className="p-6">
      <div className="mb-6">
        <Button variant="outline" size="sm" asChild className="gap-2 px-3 bg-white">
          <Link href={`/solicitudes/${params.id}`}>
            <ChevronLeft size={16} />
            <span>Volver</span>
          </Link>
        </Button>
        <h1 className="text-2xl font-bold mt-2">Editar Solicitud</h1>
        <p className="text-gray-500 mt-1">Modifique los datos de la solicitud</p>
      </div>

      <div className="mt-6">
        <SolicitudFormWizard tipo="Vacaciones" isEditing={true} solicitudId={params.id} />
      </div>
    </main>
  )
}
