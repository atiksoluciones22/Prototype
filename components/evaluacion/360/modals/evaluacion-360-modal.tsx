"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Download, Printer, CheckSquare } from "lucide-react"

interface Evaluacion360ModalProps {
  evaluacion: any
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function Evaluacion360Modal({ evaluacion, open, onOpenChange }: Evaluacion360ModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Detalle de Evaluación 360°</DialogTitle>
          <DialogDescription>Información detallada de la evaluación 360° para {evaluacion.empleado}</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="general" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="preguntas">Preguntas</TabsTrigger>
            <TabsTrigger value="resultados">Resultados</TabsTrigger>
            <TabsTrigger value="comentarios">Comentarios</TabsTrigger>
          </TabsList>
          <TabsContent value="general" className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Empleado</h3>
                <p className="text-base">{evaluacion.empleado}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Sucursal</h3>
                <p className="text-base">{evaluacion.sucursal}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Ubicación</h3>
                <p className="text-base">{evaluacion.ubicacion}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Unidad</h3>
                <p className="text-base">{evaluacion.unidad}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Fecha</h3>
                <p className="text-base">{evaluacion.fecha}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Responsable</h3>
                <p className="text-base">{evaluacion.responsable}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Resultado</h3>
                <p className="text-base">{evaluacion.resultado}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Estado</h3>
                <Badge
                  variant="outline"
                  className={
                    evaluacion.estado === "pendiente"
                      ? "bg-blue-100 text-blue-800 hover:bg-blue-100"
                      : evaluacion.estado === "activa"
                        ? "bg-amber-100 text-amber-800 hover:bg-amber-100"
                        : "bg-green-100 text-green-800 hover:bg-green-100"
                  }
                >
                  {evaluacion.estado === "pendiente"
                    ? "Pendiente"
                    : evaluacion.estado === "activa"
                      ? "Activa"
                      : "Finalizada"}
                </Badge>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="preguntas" className="space-y-4 mt-4">
            <div className="space-y-4">
              <div className="p-4 border rounded-md">
                <h3 className="font-medium mb-2">1. ¿Cómo calificaría la capacidad de liderazgo del evaluado?</h3>
                <p className="text-sm text-muted-foreground">Evalúe del 1 al 5, donde 5 es excelente.</p>
              </div>
              <div className="p-4 border rounded-md">
                <h3 className="font-medium mb-2">2. ¿El evaluado comunica efectivamente sus ideas y expectativas?</h3>
                <p className="text-sm text-muted-foreground">Evalúe del 1 al 5, donde 5 es excelente.</p>
              </div>
              <div className="p-4 border rounded-md">
                <h3 className="font-medium mb-2">3. ¿El evaluado demuestra habilidades para resolver problemas?</h3>
                <p className="text-sm text-muted-foreground">Evalúe del 1 al 5, donde 5 es excelente.</p>
              </div>
              <div className="p-4 border rounded-md">
                <h3 className="font-medium mb-2">4. ¿El evaluado trabaja bien en equipo?</h3>
                <p className="text-sm text-muted-foreground">Evalúe del 1 al 5, donde 5 es excelente.</p>
              </div>
              <div className="p-4 border rounded-md">
                <h3 className="font-medium mb-2">5. ¿El evaluado cumple con los plazos establecidos?</h3>
                <p className="text-sm text-muted-foreground">Evalúe del 1 al 5, donde 5 es excelente.</p>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="resultados" className="space-y-4 mt-4">
            <div className="space-y-4">
              <div className="p-4 border rounded-md">
                <h3 className="font-medium mb-2">Resultados por Categoría</h3>
                <div className="space-y-2 mt-4">
                  <div>
                    <div className="flex justify-between items-center">
                      <span>Liderazgo</span>
                      <span>4.5/5</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: "90%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center">
                      <span>Comunicación</span>
                      <span>4.2/5</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: "84%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center">
                      <span>Resolución de Problemas</span>
                      <span>4.8/5</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: "96%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center">
                      <span>Trabajo en Equipo</span>
                      <span>4.0/5</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: "80%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center">
                      <span>Cumplimiento</span>
                      <span>3.8/5</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: "76%" }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="comentarios" className="space-y-4 mt-4">
            <div className="space-y-4">
              <div className="p-4 border rounded-md">
                <h3 className="font-medium mb-2">Comentarios de Supervisores</h3>
                <p className="text-sm">
                  "El empleado ha demostrado un excelente desempeño en la resolución de problemas y liderazgo. Podría
                  mejorar en el cumplimiento de plazos y comunicación con el equipo."
                </p>
              </div>
              <div className="p-4 border rounded-md">
                <h3 className="font-medium mb-2">Comentarios de Compañeros</h3>
                <p className="text-sm">
                  "Buen compañero de trabajo, siempre dispuesto a ayudar. A veces podría mejorar la comunicación de sus
                  expectativas para facilitar el trabajo en equipo."
                </p>
              </div>
              <div className="p-4 border rounded-md">
                <h3 className="font-medium mb-2">Comentarios de Subordinados</h3>
                <p className="text-sm">
                  "Excelente líder, proporciona orientación clara y apoyo. Ocasionalmente podría ser más flexible con
                  los plazos cuando surgen imprevistos."
                </p>
              </div>
              <div className="p-4 border rounded-md">
                <h3 className="font-medium mb-2">Auto-evaluación</h3>
                <p className="text-sm">
                  "Considero que mis fortalezas están en la resolución de problemas y el liderazgo. Estoy trabajando en
                  mejorar mi gestión del tiempo para cumplir mejor con los plazos establecidos."
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter className="flex flex-col sm:flex-row gap-2">
          <Button variant="outline" className="sm:mr-auto">
            <Printer className="mr-2 h-4 w-4" />
            Imprimir
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Descargar PDF
          </Button>
          {(evaluacion.estado === "Pendiente" || evaluacion.estado === "Activa") && (
            <Button variant="default" className="bg-green-600 hover:bg-green-700">
              <CheckSquare className="mr-2 h-4 w-4" />
              Finalizar Evaluación
            </Button>
          )}
          <Button onClick={() => onOpenChange(false)}>Cerrar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
