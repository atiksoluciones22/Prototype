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
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Button variant="outline" size="sm" className="h-9" asChild>
              <Link href="/reclutamiento" className="flex items-center">
                <ChevronLeft className="h-4 w-4 mr-1" />
                Volver
              </Link>
            </Button>
          </div>
          <h2 className="text-3xl font-bold tracking-tight">Pruebas Psicométricas</h2>
          <p className="text-muted-foreground">Gestiona las pruebas psicométricas para tus ofertas de trabajo</p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" className="h-9 bg-blue-600 hover:bg-blue-700" asChild>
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
