"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"

interface DetalleEvaluacionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  evaluacionId: string
  tipo: "360" | "competencias" | "objetivos"
}

export function DetalleEvaluacionModal({ open, onOpenChange, evaluacionId, tipo }: DetalleEvaluacionModalProps) {
  // Datos de ejemplo
  const evaluacion = {
    id: evaluacionId,
    tipo: tipo === "360" ? "Evaluación 360" : tipo === "competencias" ? "Por Competencias" : "Por Objetivos",
    empleado: "Roberto Sánchez",
    departamento: "Atención al Cliente",
    fecha: "20/03/2023",
    resultado: "N/A",
    estado: "Pendiente",
    evaluador: "Carlos Méndez",
    periodo: "Primer Trimestre 2023",
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px]">
        <DialogHeader>
          <DialogTitle>Detalle de Evaluación</DialogTitle>
        </DialogHeader>

        <div className="mt-4">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="bg-purple-100 rounded-full p-3">
                <span className="text-purple-500 text-xl">
                  {tipo === "360" && "↗"}
                  {tipo === "competencias" && "⬆"}
                  {tipo === "objetivos" && "→"}
                </span>
              </div>
              <div>
                <h2 className="text-xl font-semibold">{evaluacion.tipo}</h2>
                <p className="text-muted-foreground">
                  {evaluacion.empleado} • {evaluacion.departamento}
                </p>
              </div>
            </div>
            <Badge
              variant="outline"
              className={
                evaluacion.estado === "Pendiente"
                  ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                  : "bg-green-50 text-green-700 border-green-200"
              }
            >
              {evaluacion.estado}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <p className="text-sm text-muted-foreground">Fecha de Evaluación</p>
              <p className="font-medium">{evaluacion.fecha}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Periodo</p>
              <p className="font-medium">{evaluacion.periodo}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Evaluador</p>
              <p className="font-medium">{evaluacion.evaluador}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Resultado</p>
              <p className="font-medium">{evaluacion.resultado}</p>
            </div>
          </div>

          <Tabs defaultValue="preguntas" className="w-full">
            <TabsList className="grid w-full grid-cols-2 max-w-md">
              <TabsTrigger value="preguntas">Preguntas</TabsTrigger>
              <TabsTrigger value="respuestas">Respuestas</TabsTrigger>
            </TabsList>

            <TabsContent value="preguntas" className="mt-4 space-y-4">
              <div>
                <h3 className="font-medium mb-2">Liderazgo</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Comunica claramente los objetivos del equipo</li>
                  <li>Motiva al equipo para alcanzar las metas</li>
                  <li>Resuelve conflictos de manera efectiva</li>
                  <li>Delega responsabilidades adecuadamente</li>
                  <li>Proporciona retroalimentación constructiva</li>
                </ul>
              </div>

              <div>
                <h3 className="font-medium mb-2">Servicio al Cliente</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Atiende con amabilidad y cortesía</li>
                  <li>Resuelve problemas de los clientes eficientemente</li>
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="respuestas" className="mt-4">
              <p className="text-muted-foreground italic">
                {evaluacion.estado === "Pendiente"
                  ? "Esta evaluación aún no ha sido completada."
                  : "Respuestas disponibles en la sección de resultados."}
              </p>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  )
}
