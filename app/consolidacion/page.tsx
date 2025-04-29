import type { Metadata } from "next"
import ConsolidacionHeader from "@/components/consolidacion/consolidacion-header"
import ConsolidacionTabs from "@/components/consolidacion/consolidacion-tabs"

// Agregar las importaciones necesarias
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Consolidación | Portal VIPS",
  description: "Módulo de Consolidación de información relevante de empleados",
}

// Modificar el componente para agregar el botón de volver
export default function ConsolidacionPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between mb-2">
        <Button variant="outline" asChild className="gap-2 px-3">
          <Link href="/">
            <ChevronLeft className="h-5 w-5" />
            Volver
          </Link>
        </Button>
        <div className="flex-1 mx-6">
          <h1 className="text-xl font-semibold">Módulo de Consolidación</h1>
          <p className="text-subtitle text-muted-foreground mt-1">
            Gestiona la información consolidada de empleados y candidatos
          </p>
        </div>
        <ConsolidacionHeader />
      </div>
      <ConsolidacionTabs defaultTab="impositiva" />
    </div>
  )
}
