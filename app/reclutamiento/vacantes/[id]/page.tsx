import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import VacanteDetalle from "@/components/reclutamiento/vacante-detalle"
import { notFound } from "next/navigation"

export default function DetalleVacantePage({ params }: { params: { id: string } }) {
  // Verificar si el ID es una de nuestras rutas especiales y redirigir si es necesario
  if (params.id === "crear-nueva" || params.id === "nueva") {
    notFound() // Esto permitirá que Next.js busque otras rutas
  }

  return (
    <main className="p-6">
      <div className="mb-6">
        <div className="flex items-center gap-6">
          <Button variant="outline" size="sm" className="gap-2 px-3 bg-white" asChild>
            <Link href="/reclutamiento/vacantes">
              <ChevronLeft className="h-5 w-5" />
              Volver
            </Link>
          </Button>
          <h1 className="text-2xl font-semibold">Detalle de la Oferta de Trabajo</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-3">
          <VacanteDetalle id={params.id} />
        </div>
      </div>
    </main>
  )
}
