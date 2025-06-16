import type { Metadata } from "next"
import Link from "next/link"
import { ChevronLeft, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import PruebasPsicometricasContent from "@/components/reclutamiento/pruebas/pruebas-content"

export const metadata: Metadata = {
  title: "Pruebas Psicométricas",
  description: "Gestiona las pruebas psicométricas para tus ofertas de trabajo",
}

export default function PruebasPsicometricasPage() {
  return (
    <div className="w-full max-w-full overflow-hidden">
      <div className="flex flex-col sm:flex-row justify-between w-full mb-2 gap-4">

          <div className="flex items-center gap-3 sm:gap-6">
            <Button variant="outline" size="sm" className="h-9" asChild>
              <Link href="/reclutamiento" className="flex items-center">
                <ChevronLeft className="h-4 w-4 mr-1" />Volver
              </Link>
            </Button>
          </div>
          <h2 className="text-3xl font-bold tracking-tight">Pruebas Psicométricas</h2>
          <p className="text-muted-foreground">Gestiona las pruebas psicométricas para tus ofertas de trabajo</p>

        <div className="w-full sm:w-auto">
          <Button size="sm" className="h-9 bg-blue-600 hover:bg-blue-700 w-full sm:w-auto" asChild>
            <Link href="/reclutamiento/pruebas/nueva" className="flex items-center">
              <Plus className="mr-2 h-4 w-4" />
              Nueva Prueba
            </Link>
          </Button>
        </div>
      </div>
      <PruebasPsicometricasContent />
    </div>
  )
}
