"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, Download } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { DescargarInformeModal } from "./modals/descargar-informe-modal"

export function CursosHeader() {
  const [showDescargarModal, setShowDescargarModal] = useState(false)

  return (
    <div className="flex flex-col space-y-4">
      {/* Fila: Volver + Título/Descripción */}
      <div className="flex flex-wrap items-start sm:items-center justify-between gap-4">
        {/* Volver + Título */}
        <div className="flex flex-1 items-start sm:items-center gap-4 flex-wrap sm:flex-nowrap">
          <Button variant="outline" size="sm" className="gap-1 bg-white" asChild>
            <Link href="/cursos-capacitacion">
              <ArrowLeft size={16} />
              <span>Volver</span>
            </Link>
          </Button>

          <div className="flex-1 min-w-[200px]">
            <h1 className="text-base sm:text-xl font-semibold tracking-tight">
              Informe de Cursos de Capacitación - Avisos
            </h1>
            <p className="text-sm text-muted-foreground">
              Gestiona tus cursos de capacitación y mantente al día con los avisos importantes
            </p>
          </div>
        </div>

        {/* Botón Descargar */}
        <div className="w-full sm:w-auto">
          <Button
            variant="outline"
            className="w-full sm:w-auto flex items-center gap-2 bg-primary text-white hover:bg-primary/90"
            onClick={() => setShowDescargarModal(true)}
          >
            <Download size={16} />
            <span>Descargar Informe</span>
          </Button>
        </div>
      </div>

      <DescargarInformeModal open={showDescargarModal} onOpenChange={setShowDescargarModal} />
    </div>



  )
}
