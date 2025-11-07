"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Star, TrendingUp, BarChart3, Target, FileText, MessageSquare, CheckCircle2 } from "lucide-react"
import { ResultadosEvaluacion } from "../resultados-evaluacion"
import { bancoPreguntas } from "@/lib/data/bancoPreguntas"
import { bancoPlantillas } from "@/lib/data/plantillas"
import { cn } from "@/lib/utils"

interface VerEvaluacionCompletaModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  evaluacionId: string
  tipoEvaluacion: "Evaluación 360" | "Por Competencias" | "Por Objetivos"
  evaluado: {
    id: string
    nombre: string
    puesto: string
    departamento: string
    sucursal: string
    unidad: string
  }
  evaluador?: {
    id: string
    nombre: string
    rol: "Autoevaluación" | "Supervisor" | "Colaborador"
    tipusu?: string
  }
  plantillaId?: string
  resultadosData?: {
    resultadoGeneral: number
    maxPuntuacion: number
    resultadosPorCategoria?: Array<{
      nombre: string
      puntuacion: number
      maxPuntuacion: number
      peso?: number
      comentarios?: string
    }>
    resultadosPorRol?: Array<{
      rol: string
      puntuacion: number
      maxPuntuacion: number
      evaluadores: number
      completado: boolean
    }>
    comentarioGeneral?: string
    recomendaciones?: string[]
  }
  respuestas?: Record<string, number>
}

export function VerEvaluacionCompletaModal({
  open,
  onOpenChange,
  evaluacionId,
  tipoEvaluacion,
  evaluado,
  evaluador,
  plantillaId,
  resultadosData,
  respuestas = {},
}: VerEvaluacionCompletaModalProps) {
  // Obtener preguntas desde la plantilla o banco
  const plantilla = plantillaId ? bancoPlantillas.find((p) => p.id === plantillaId) : null

  // Mapear tipos de plantilla a tipos de bancoPreguntas
  const mapeoTipos: Record<string, string> = {
    "competencia": "Competencia",
    "objetivo": "Objetivo",
    "360": "Componente"
  }

  // Mapear tipoEvaluacion a vinculoTipo
  const getMappedTipo = (tipo: string): string => {
    switch (tipo) {
      case "Evaluación 360":
        return "Componente"
      case "Por Competencias":
        return "Competencia"
      case "Por Objetivos":
        return "Objetivo"
      default:
        return ""
    }
  }

  // Obtener preguntas
  let preguntas = plantilla
    ? bancoPreguntas.filter((p) => {
        return plantilla.itemsSeleccionados.some((item) => {
          const tipoMapeado = mapeoTipos[item.tipo.toLowerCase()] || item.tipo
          return item.id === p.vinculoId && tipoMapeado === p.vinculoTipo && p.activo
        })
      })
    : bancoPreguntas.filter((p) => {
        const mappedTipo = getMappedTipo(tipoEvaluacion)
        return p.vinculoTipo === mappedTipo && p.activo
      })

  // Si hay plantilla pero no se encontraron preguntas, hacer fallback al tipo de evaluación
  if (plantilla && preguntas.length === 0) {
    const mappedTipo = getMappedTipo(tipoEvaluacion)
    preguntas = bancoPreguntas.filter((p) => p.vinculoTipo === mappedTipo && p.activo)
  }

  const getTipoIcon = () => {
    switch (tipoEvaluacion) {
      case "Evaluación 360":
        return <TrendingUp className="h-5 w-5 text-white" />
      case "Por Competencias":
        return <BarChart3 className="h-5 w-5 text-white" />
      case "Por Objetivos":
        return <Target className="h-5 w-5 text-white" />
      default:
        return <TrendingUp className="h-5 w-5 text-white" />
    }
  }

  const getPuntuacionColor = (puntuacion: number, max: number) => {
    const porcentaje = (puntuacion / max) * 100
    if (porcentaje >= 90) return "text-green-600"
    if (porcentaje >= 70) return "text-blue-600"
    if (porcentaje >= 50) return "text-yellow-600"
    return "text-red-600"
  }

  const preguntasRespondidas = Object.keys(respuestas).filter(
    (key) => respuestas[key] !== null && respuestas[key] !== undefined
  ).length

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="pb-4 border-b">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-sky-600 flex items-center justify-center shadow-lg">
              {getTipoIcon()}
            </div>
            <div>
              <DialogTitle className="text-xl font-semibold">Evaluación Completa</DialogTitle>
              <p className="text-sm text-muted-foreground mt-0.5">
                {tipoEvaluacion} • {evaluado.nombre}
              </p>
            </div>
          </div>
        </DialogHeader>

        <Tabs defaultValue="informacion" className="w-full mt-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="informacion" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Información
            </TabsTrigger>
            <TabsTrigger value="preguntas" className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Preguntas y Respuestas
            </TabsTrigger>
            <TabsTrigger value="resultados" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Resultados
            </TabsTrigger>
          </TabsList>

          <TabsContent value="informacion" className="mt-6 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Datos Generales</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Nombre de la Prueba</Label>
                    <p className="text-sm font-semibold">{plantilla?.nombre || `Evaluación ${tipoEvaluacion}`}</p>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Tipo</Label>
                    <p className="text-sm font-semibold">{tipoEvaluacion}</p>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Evaluado</Label>
                    <p className="text-sm font-semibold">{evaluado.nombre}</p>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Puesto</Label>
                    <p className="text-sm font-semibold">{evaluado.puesto}</p>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Departamento</Label>
                    <p className="text-sm font-semibold">{evaluado.departamento}</p>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Sucursal</Label>
                    <p className="text-sm font-semibold">{evaluado.sucursal}</p>
                  </div>
                  {evaluador && (
                    <>
                      <div className="space-y-1">
                        <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Evaluador</Label>
                        <p className="text-sm font-semibold">{evaluador.nombre}</p>
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Rol</Label>
                        <p className="text-sm font-semibold">{evaluador.rol}</p>
                      </div>
                    </>
                  )}
                  <div className="space-y-1">
                    <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Fecha de Aplicación</Label>
                    <p className="text-sm font-semibold">{new Date().toLocaleDateString("es-ES")}</p>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Hora</Label>
                    <p className="text-sm font-semibold">{new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {resultadosData && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Resumen de Respuestas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Preguntas respondidas</span>
                      <span className="font-semibold">{preguntasRespondidas} de {preguntas.length}</span>
                    </div>
                    <Progress value={(preguntasRespondidas / preguntas.length) * 100} className="h-2" />
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline" className="text-xs">
                        {Math.round((preguntasRespondidas / preguntas.length) * 100)}% Completado
                      </Badge>
                      {resultadosData.comentarioGeneral && (
                        <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                          <MessageSquare className="h-3 w-3 mr-1" />
                          Comentario incluido
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="preguntas" className="mt-6">
            <div className="space-y-4">
              {preguntas.length === 0 ? (
                <Card>
                  <CardContent className="py-8">
                    <div className="text-center text-muted-foreground">
                      <FileText className="h-10 w-10 mx-auto mb-3 opacity-50" />
                      <p className="text-sm font-medium">No hay preguntas disponibles</p>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                preguntas.map((pregunta, index) => {
                  const respuesta = respuestas[pregunta.id]
                  const tieneRespuesta = respuesta !== null && respuesta !== undefined

                  return (
                    <Card key={pregunta.id} className={cn(
                      "border",
                      tieneRespuesta ? "border-green-200 dark:border-green-800" : "border-gray-200 dark:border-gray-800"
                    )}>
                      <CardContent className="pt-4 pb-4">
                        <div className="flex items-start gap-3">
                          <div className={cn(
                            "flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5 text-xs font-semibold",
                            tieneRespuesta 
                              ? "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400" 
                              : "bg-gray-100 text-gray-400 dark:bg-gray-800"
                          )}>
                            {index + 1}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm mb-1.5 leading-snug">{pregunta.titulo}</h4>
                            {pregunta.descripcion && (
                              <p className="text-xs text-muted-foreground mb-3">{pregunta.descripcion}</p>
                            )}

                            {tieneRespuesta ? (
                              <div className="mt-3">
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="text-xs font-medium text-muted-foreground">Respuesta:</span>
                                  <Badge className={cn(
                                    "text-xs",
                                    respuesta >= 4 ? "bg-green-100 text-green-700 border-green-200" :
                                    respuesta >= 3 ? "bg-blue-100 text-blue-700 border-blue-200" :
                                    respuesta >= 2 ? "bg-yellow-100 text-yellow-700 border-yellow-200" :
                                    "bg-red-100 text-red-700 border-red-200"
                                  )}>
                                    {respuesta} de 5
                                  </Badge>
                                </div>
                                <div className="flex gap-1">
                                  {[1, 2, 3, 4, 5].map((value) => (
                                    <div
                                      key={value}
                                      className={cn(
                                        "w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium border-2 transition-all",
                                        respuesta === value
                                          ? "bg-blue-600 text-white border-blue-600 shadow-md"
                                          : "bg-gray-50 dark:bg-gray-900 border-gray-300 dark:border-gray-700 opacity-50"
                                      )}
                                    >
                                      {value}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ) : (
                              <div className="mt-3">
                                <Badge variant="outline" className="text-xs bg-gray-50 text-gray-500">
                                  Sin respuesta
                                </Badge>
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })
              )}
            </div>
          </TabsContent>

          <TabsContent value="resultados" className="mt-6">
            {resultadosData ? (
              <ResultadosEvaluacion
                tipo={tipoEvaluacion}
                resultadoGeneral={resultadosData.resultadoGeneral}
                maxPuntuacion={resultadosData.maxPuntuacion}
                resultadosPorCategoria={resultadosData.resultadosPorCategoria}
                resultadosPorRol={resultadosData.resultadosPorRol}
                comentarioGeneral={resultadosData.comentarioGeneral}
                recomendaciones={resultadosData.recomendaciones}
              />
            ) : (
              <Card>
                <CardContent className="py-12">
                  <div className="text-center text-muted-foreground">
                    <BarChart3 className="h-10 w-10 mx-auto mb-3 opacity-50" />
                    <p className="text-sm font-medium">No hay resultados disponibles aún</p>
                    <p className="text-xs mt-1">Complete la evaluación para ver los resultados</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}

