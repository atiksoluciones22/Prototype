import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import ComprobanteDetalle from "@/components/comprobantes/comprobante-detalle"

export default function DetalleComprobantePage({ params }: { params: { id: string } }) {
  return (
    <main className="w-full h-full">
      <div className="mb-6">
        <div className="flex items-center gap-6">
          <Button variant="outline" size="sm" className="gap-2 px-3 bg-white" asChild>
            <Link href="/comprobantes">
              <ChevronLeft className="h-5 w-5" />
              Volver
            </Link>
          </Button>
          <h1 className="text-2xl font-semibold">Detalle de Comprobante</h1>
        </div>
      </div>

      <ComprobanteDetalle id={params.id} />
    </main>
  )
}
