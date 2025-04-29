"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, FileEdit, Printer } from "lucide-react"

interface Evaluacion360ModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  evaluacion: any
}

export function Evaluacion360Modal({ open, onOpenChange, evaluacion }: Evaluacion360ModalProps) {
  if (!evaluacion) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Detalle de Evaluación 360°</DialogTitle>
          <DialogDescription>
            ID: {evaluacion.id} | Empleado: {evaluacion.empleado}
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="general" className="mt-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="general">Información General</TabsTrigger>
            <TabsTrigger value="preguntas">Preguntas</TabsTrigger>
            <TabsTrigger value="resultados">Resultados</TabsTrigger>
            <TabsTrigger value="comentarios">Comentarios</TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-4 pt-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <h4 className="font-medium text-sm text-muted-foreground">Empleado</h4>
                <p>{evaluacion.empleado}</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-sm text-muted-foreground">Sucursal</h4>
                <p>{evaluacion.sucursal}</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-sm text-muted-foreground">Ubicación</h4>
                <p>{evaluacion.ubicacion}</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-sm text-muted-foreground">Unidad</h4>
                <p>{evaluacion.unidad}</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-sm text-muted-foreground">Fecha de Evaluación</h4>
                <p>{evaluacion.fecha}</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-sm text-muted-foreground">Responsable</h4>
                <p>{evaluacion.responsable}</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-sm text-muted-foreground">Estado</h4>
                <p>
                  {evaluacion.resultado === "Pendiente" ? (
                    <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                      Pendiente
                    </Badge>
                  ) : evaluacion.resultado === "Activa" ? (
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                      Activa
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      {evaluacion.resultado}
                    </Badge>
                  )}
                </p>
              </div>
            </div>

            <div className="rounded-lg border p-4">
              <h4 className="font-medium mb-2">Descripción de la Evaluación</h4>
              <p className="text-sm text-muted-foreground">
                Esta evaluación 360° está diseñada para proporcionar una visión integral del desempeño del empleado
                desde múltiples perspectivas, incluyendo supervisores, compañeros, subordinados y autoevaluación.
              </p>
            </div>

            <div className="rounded-lg border p-4">
              <h4 className="font-medium mb-2">Participantes</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Supervisor directo</span>
                  <Badge variant="outline">Completado</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Compañeros (3)</span>
                  <Badge variant="outline">2/3 Completados</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Subordinados (2)</span>
                  <Badge variant="outline">1/2 Completados</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Autoevaluación</span>
                  <Badge variant="outline">Pendiente</Badge>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="preguntas" className="space-y-4 pt-4">
            <div className="space-y-4">
              <div className="rounded-lg border p-4">
                <h4 className="font-medium mb-2">Sección 1: Habilidades de Comunicación</h4>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">1. ¿El empleado comunica ideas de manera clara y efectiva?</p>
                    <p className="text-sm text-muted-foreground">Escala: 1 (Nunca) a 5 (Siempre)</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium">2. ¿El empleado escucha activamente a los demás?</p>
                    <p className="text-sm text-muted-foreground">Escala: 1 (Nunca) a 5 (Siempre)</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium">3. ¿El empleado proporciona retroalimentación constructiva?</p>
                    <p className="text-sm text-muted-foreground">Escala: 1 (Nunca) a 5 (Siempre)</p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border p-4">
                <h4 className="font-medium mb-2">Sección 2: Trabajo en Equipo</h4>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">
                      4. ¿El empleado colabora efectivamente con los miembros del equipo?
                    </p>
                    <p className="text-sm text-muted-foreground">Escala: 1 (Nunca) a 5 (Siempre)</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium">
                      5. ¿El empleado contribuye positivamente al ambiente de trabajo?
                    </p>
                    <p className="text-sm text-muted-foreground">Escala: 1 (Nunca) a 5 (Siempre)</p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border p-4">
                <h4 className="font-medium mb-2">Sección 3: Liderazgo</h4>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">6. ¿El empleado demuestra iniciativa?</p>
                    <p className="text-sm text-muted-foreground">Escala: 1 (Nunca) a 5 (Siempre)</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium">7. ¿El empleado inspira a otros con su ejemplo?</p>
                    <p className="text-sm text-muted-foreground">Escala: 1 (Nunca) a 5 (Siempre)</p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="resultados" className="space-y-4 pt-4">
            {evaluacion.resultado.startsWith("Finalizada") ? (
              <div className="space-y-4">
                <div className="rounded-lg border p-4">
                  <h4 className="font-medium mb-2">Resultado General</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold">{evaluacion.resultado.split(" - ")[1]}</span>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      4.2/5.0
                    </Badge>
                  </div>
                </div>

                <div className="rounded-lg border p-4">
                  <h4 className="font-medium mb-2">Resultados por Sección</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Habilidades de Comunicación</span>
                      <Badge variant="outline">4.5/5.0</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Trabajo en Equipo</span>
                      <Badge variant="outline">4.0/5.0</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Liderazgo</span>
                      <Badge variant="outline">4.2/5.0</Badge>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border p-4">
                  <h4 className="font-medium mb-2">Resultados por Evaluador</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Supervisor</span>
                      <Badge variant="outline">4.3/5.0</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Compañeros</span>
                      <Badge variant="outline">4.1/5.0</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Subordinados</span>
                      <Badge variant="outline">4.5/5.0</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Autoevaluación</span>
                      <Badge variant="outline">4.0/5.0</Badge>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex h-[300px] items-center justify-center text-muted-foreground">
                Los resultados estarán disponibles cuando la evaluación sea finalizada
              </div>
            )}
          </TabsContent>

          <TabsContent value="comentarios" className="space-y-4 pt-4">
            {evaluacion.resultado.startsWith("Finalizada") ? (
              <div className="space-y-4">
                <div className="rounded-lg border p-4">
                  <h4 className="font-medium mb-2">Comentarios del Supervisor</h4>
                  <p className="text-sm text-muted-foreground">
                    El empleado ha demostrado un excelente desempeño en sus responsabilidades. Destaca su capacidad para
                    comunicarse efectivamente y su disposición para colaborar con el equipo. Recomiendo que continúe
                    desarrollando sus habilidades de liderazgo.
                  </p>
                </div>

                <div className="rounded-lg border p-4">
                  <h4 className="font-medium mb-2">Comentarios de Compañeros</h4>
                  <p className="text-sm text-muted-foreground">
                    Es un placer trabajar con este empleado. Siempre está dispuesto a ayudar y aporta ideas valiosas al
                    equipo. Su actitud positiva contribuye significativamente al ambiente de trabajo.
                  </p>
                </div>

                <div className="rounded-lg border p-4">
                  <h4 className="font-medium mb-2">Comentarios de Subordinados</h4>
                  <p className="text-sm text-muted-foreground">
                    El empleado es un líder inspirador que proporciona orientación clara y apoyo constante. Valoro su
                    disposición para escuchar nuestras ideas y su enfoque en el desarrollo del equipo.
                  </p>
                </div>

                <div className="rounded-lg border p-4">
                  <h4 className="font-medium mb-2">Autoevaluación</h4>
                  <p className="text-sm text-muted-foreground">
                    Considero que he cumplido con mis objetivos y responsabilidades de manera efectiva. Me gustaría
                    mejorar mis habilidades de gestión del tiempo y continuar desarrollándome profesionalmente.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex h-[300px] items-center justify-center text-muted-foreground">
                Los comentarios estarán disponibles cuando la evaluación sea finalizada
              </div>
            )}
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-2 mt-4">
          <Button variant="outline">
            <Printer className="mr-2 h-4 w-4" /> Imprimir
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Descargar PDF
          </Button>
          {(evaluacion.resultado === "Pendiente" || evaluacion.resultado === "Activa") && (
            <Button>
              <FileEdit className="mr-2 h-4 w-4" /> Aplicar Evaluación
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
