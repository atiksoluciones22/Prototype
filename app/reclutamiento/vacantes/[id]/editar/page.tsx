import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import EditarVacanteForm from "@/components/reclutamiento/editar-vacante-form"

export default function EditarVacantePage({ params }: { params: { id: string } }) {
  return (
    <main className="p-6">
      <div className="mb-6">
        <div className="flex items-center gap-6">
          <Button variant="outline" size="sm" asChild className="gap-2 px-3 bg-white">
            <Link href={`/reclutamiento/vacantes/${params.id}`}>
              <ChevronLeft className="h-5 w-5" />
              Volver
            </Link>
          </Button>
          <h1 className="text-2xl font-semibold">Editar Vacante</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <EditarVacanteForm id={params.id} />
      </div>
    </main>
  )
}
