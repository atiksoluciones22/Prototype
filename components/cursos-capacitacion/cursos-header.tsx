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
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" className="gap-1 bg-white" asChild>
            <Link href="/cursos-capacitacion">
              <ArrowLeft size={16} />
              <span>Volver</span>
            </Link>
          </Button>

          <div>
            <h1 className="text-xl font-semibold tracking-tight">Informe de Cursos de Capacitación - Avisos</h1>
            <p className="text-sm text-muted-foreground">
              Gestiona tus cursos de capacitación y mantente al día con los avisos importantes
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            className="flex items-center gap-2 bg-white"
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
