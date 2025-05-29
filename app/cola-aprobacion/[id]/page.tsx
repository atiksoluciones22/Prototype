import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import SolicitudDetalle from "@/components/cola-aprobacion/solicitud-detalle"

export default function DetalleSolicitudPage({ params }: { params: { id: string } }) {
  return (
    <main className="space-y-6">
      <div className="mb-6">
        <div className="flex items-center gap-6">
          <Button variant="outline" size="sm" asChild className="gap-2 px-3 bg-white">
            <Link href="/cola-aprobacion">
              <ChevronLeft className="h-5 w-5" />
              Volver
            </Link>
          </Button>
          <h1 className="text-2xl font-semibold">Detalle de Solicitud en Cola</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-3">
          <SolicitudDetalle id={params.id} />
        </div>
      </div>
    </main>
  )
}
