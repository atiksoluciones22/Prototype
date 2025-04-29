"use client"

import { useState } from "react"
import { NuevaEvaluacionModal } from "./modals/nueva-evaluacion-modal"

export function EvaluacionHeader() {
  const [showModal, setShowModal] = useState(false)

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Evaluaciones</h1>
          <p className="text-muted-foreground">Gestiona y programa las evaluaciones de desempeño de tus empleados</p>
        </div>
        <div className="mt-4 sm:mt-0 flex gap-2">{/* Botones eliminados según solicitud */}</div>
      </div>

      {showModal && <NuevaEvaluacionModal open={showModal} onOpenChange={setShowModal} />}
    </div>
  )
}
