"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { FormularioEvaluacion } from "../formulario-evaluacion"

interface AplicarEvaluacionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  evaluacionId: string
  tipo: "360" | "competencias" | "objetivos"
}

export function AplicarEvaluacionModal({ open, onOpenChange, evaluacionId, tipo }: AplicarEvaluacionModalProps) {
  // Datos de ejemplo
  const evaluacion = {
    id: evaluacionId,
    tipo: tipo === "360" ? "Evaluación 360" : tipo === "competencias" ? "Por Competencias" : "Por Objetivos",
    empleado: "Roberto Sánchez",
    departamento: "Atención al Cliente",
    fecha: "20/03/2023",
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px]">
        <DialogHeader>
          <DialogTitle>Aplicar Evaluación</DialogTitle>
        </DialogHeader>

        <div className="mt-4">
          <div className="mb-6">
            <h2 className="text-lg font-semibold">
              {evaluacion.tipo} - {evaluacion.empleado}
            </h2>
            <p className="text-muted-foreground">
              {evaluacion.departamento} • {evaluacion.fecha}
            </p>
          </div>

          <FormularioEvaluacion />
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button type="submit">Guardar Evaluación</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
