"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { CheckCircle2, AlertCircle, ChevronLeft, ChevronRight, Info, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { bancoPreguntas } from "@/lib/data/bancoPreguntas"
import { bancoPlantillas } from "@/lib/data/plantillas"

interface AplicarEvaluacionWizardProps {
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
  onComplete?: () => void
}

export function AplicarEvaluacionWizard({
  open,
  onOpenChange,
  evaluacionId,
  tipoEvaluacion,
  evaluado,
  evaluador,
  plantillaId,
  onComplete,
}: AplicarEvaluacionWizardProps) {
  const [step, setStep] = useState(1)
  const [respuestas, setRespuestas] = useState<Record<string, number>>({})
  const [comentarioGeneral, setComentarioGeneral] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [showInstruccionesModal, setShowInstruccionesModal] = useState(false)

  const preguntasPorPagina = 5

  // Detectar si es móvil
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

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
  
  // Primero intentar filtrar por plantilla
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

  const totalPreguntas = preguntas.length
  const totalPages = Math.ceil(totalPreguntas / preguntasPorPagina)
  const preguntasActuales = preguntas.slice(
    (currentPage - 1) * preguntasPorPagina,
    currentPage * preguntasPorPagina
  )

  const preguntasRespondidas = Object.keys(respuestas).filter(
    (key) => respuestas[key] !== null && respuestas[key] !== undefined
  ).length
  const progreso = totalPreguntas > 0 ? (preguntasRespondidas / totalPreguntas) * 100 : 0

  // Obtener instrucciones según tipo de evaluación
  const getInstrucciones = () => {
    if (tipoEvaluacion === "Evaluación 360") {
      return {
        titulo: "Evaluación 360°",
        contenido: `
          Esta es una evaluación 360° donde evaluarás las competencias del empleado desde múltiples perspectivas.
          Usa la escala del 1 al 5 para cada pregunta:
          • 1: Totalmente en desacuerdo
          • 2: En desacuerdo
          • 3: Neutral / Ni de acuerdo ni en desacuerdo
          • 4: De acuerdo
          • 5: Totalmente de acuerdo
          
          Responde con honestidad y objetividad basándote en tu experiencia trabajando con el evaluado.
        `
      }
    } else if (tipoEvaluacion === "Por Competencias") {
      return {
        titulo: "Evaluación por Competencias",
        contenido: `
          Esta evaluación mide el desempeño en competencias específicas.
          Usa la escala del 1 al 5 para cada pregunta:
          • 1: Insuficiente (No cumple en absoluto)
          • 2: Necesita Desarrollo (Cumple mínimamente)
          • 3: Satisfactorio (Cumple las expectativas)
          • 4: Bueno (Supera las expectativas)
          • 5: Sobresaliente (Modelo a seguir)
          
          Evalúa cada competencia de manera objetiva.
        `
      }
    } else {
      return {
        titulo: "Evaluación por Objetivos",
        contenido: `
          Esta evaluación mide el cumplimiento de objetivos específicos.
          Usa la escala del 1 al 5 para cada objetivo:
          • 1: No Alcanzado (0% - 25% de la meta)
          • 2: Parcialmente Alcanzado (26% - 75% de la meta)
          • 3: Alcanzado (76% - 100% de la meta)
          • 4: Supera Ligeramente (101% - 110% de la meta)
          • 5: Supera Significativamente (Más de 110% de la meta)
          
          Evalúa el porcentaje de cumplimiento de cada objetivo.
        `
      }
    }
  }

  // Obtener tooltips según tipo de evaluación
  const getTooltips = () => {
    if (tipoEvaluacion === "Evaluación 360") {
      return {
        1: "Totalmente en desacuerdo",
        2: "En desacuerdo",
        3: "Neutral / Ni de acuerdo ni en desacuerdo",
        4: "De acuerdo",
        5: "Totalmente de acuerdo"
      }
    } else if (tipoEvaluacion === "Por Competencias") {
      return {
        1: "Insuficiente (No cumple en absoluto)",
        2: "Necesita Desarrollo (Cumple mínimamente)",
        3: "Satisfactorio (Cumple las expectativas)",
        4: "Bueno (Supera las expectativas)",
        5: "Sobresaliente (Modelo a seguir)"
      }
    } else {
      return {
        1: "No Alcanzado (0% - 25% de la meta)",
        2: "Parcialmente Alcanzado (26% - 75% de la meta)",
        3: "Alcanzado (76% - 100% de la meta)",
        4: "Supera Ligeramente (101% - 110% de la meta)",
        5: "Supera Significativamente (Más de 110% de la meta)"
      }
    }
  }

  const instrucciones = getInstrucciones()
  const tooltips = getTooltips()

  // Resetear estado al abrir
  useEffect(() => {
    if (open) {
      setStep(1)
      setRespuestas({})
      setComentarioGeneral("")
      setCurrentPage(1)
      setShowSuccess(false)
      setShowInstruccionesModal(false)
    }
  }, [open])

  const handleRespuesta = (preguntaId: string, valor: number) => {
    setRespuestas({ ...respuestas, [preguntaId]: valor })
  }

  const handleNext = () => {
    if (step === 2) {
      // Si estamos en el paso de evaluación y hay más páginas
      if (currentPage < totalPages) {
        setCurrentPage(currentPage + 1)
        return
      }
    }

    if (step < 3) {
      setStep(step + 1)
    }
  }

  const handlePrevious = () => {
    if (step === 2 && currentPage > 1) {
      setCurrentPage(currentPage - 1)
      return
    }

    if (step > 1) {
      setStep(step - 1)
    }
  }

  const canProceed = () => {
    switch (step) {
      case 1:
        return true // Datos generales siempre puede avanzar
      case 2:
        // Verificar que todas las preguntas de la página actual estén respondidas
        return preguntasActuales.every((p) => respuestas[p.id] !== null && respuestas[p.id] !== undefined)
      case 3:
        return comentarioGeneral.trim().length > 0
      default:
        return false
    }
  }

  const canComplete = () => {
    return (
      preguntasRespondidas === totalPreguntas &&
      comentarioGeneral.trim().length > 0
    )
  }

  const handleSubmit = async () => {
    // Validación antes de enviar
    if (!canComplete()) {
      return
    }

    setIsSubmitting(true)
    // Simulación de envío
    setTimeout(() => {
      setIsSubmitting(false)
      setShowSuccess(true)
      setTimeout(() => {
        onOpenChange(false)
        if (onComplete) {
          onComplete()
        }
      }, 2000)
    }, 1500)
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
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
          </div>
        )

      case 2:
        return (
          <div className="space-y-4">
            {/* Instrucciones - Ocultas en móvil, visibles en desktop */}
            {!isMobile && (
              <Alert className="bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-800">
                <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <AlertDescription className="text-blue-900 dark:text-blue-100">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-base">{instrucciones.titulo}</h4>
                    <div className="whitespace-pre-line text-sm leading-relaxed">{instrucciones.contenido}</div>
                  </div>
                </AlertDescription>
              </Alert>
            )}

            {/* Progress Header - Compacto */}
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-muted-foreground">
                    Progreso: {preguntasRespondidas} de {totalPreguntas}
                  </span>
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {Math.round(progreso)}%
                  </span>
                </div>
                <Progress value={progreso} className="h-1.5" />
              </div>
              <div className="ml-4 px-3 py-1.5 bg-white dark:bg-gray-800 rounded-md border border-gray-200 dark:border-gray-700">
                <span className="text-xs font-medium text-muted-foreground">
                  Página {currentPage} de {totalPages}
                </span>
              </div>
            </div>

            {totalPreguntas === 0 ? (
              <Alert variant="destructive" className="py-3">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-sm">
                  No se encontraron preguntas disponibles para esta evaluación. Por favor, verifica que la plantilla tenga preguntas asociadas o que existan preguntas para el tipo de evaluación seleccionado.
                </AlertDescription>
              </Alert>
            ) : (
              <div className="space-y-3">
                {preguntasActuales.map((pregunta, index) => (
                  <Card key={pregunta.id} className="border border-gray-200 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-700 transition-colors relative w-full min-h-[140px] md:min-h-[120px]">
                    {/* Icono de información en esquina superior derecha - Solo visible en móvil */}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setShowInstruccionesModal(true)}
                      className="absolute top-2 right-2 h-6 w-6 text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 z-10 md:hidden"
                    >
                      <Info className="h-4 w-4" />
                    </Button>
                    <CardContent className="pt-4 pb-4 pr-10 md:pr-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start w-full">
                        {/* Columna izquierda: Badge, título y descripción */}
                        <div className="flex items-start gap-3 w-full">
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mt-0.5">
                            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                              {(currentPage - 1) * preguntasPorPagina + index + 1}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0 w-full">
                            <h4 className="font-medium text-sm mb-1.5 leading-snug">{pregunta.titulo}</h4>
                            {pregunta.descripcion && (
                              <p className="text-xs text-muted-foreground">{pregunta.descripcion}</p>
                            )}
                          </div>
                        </div>

                        {/* Columna derecha: Opciones de calificación */}
                        <div className="flex items-center justify-center md:justify-end w-full">
                          <TooltipProvider>
                            <div className="gap-1 md:gap-2 grid grid-cols-5 max-sm:w-full">
                              {[1, 2, 3, 4, 5].map((value) => (
                                <Tooltip key={value}>
                                  <TooltipTrigger asChild>
                                    <label
                                      className={cn(
                                        "flex items-center justify-center h-8 w-full md:w-10 md:h-10 text-base md:text-sm font-medium border-2 rounded-lg cursor-pointer transition-all duration-150",
                                        respuestas[pregunta.id] === value
                                          ? "bg-blue-600 text-white border-blue-600 shadow-md scale-105"
                                          : "bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950"
                                      )}
                                    >
                                      <input
                                        type="radio"
                                        name={`pregunta-${pregunta.id}`}
                                        value={value}
                                        checked={respuestas[pregunta.id] === value}
                                        onChange={() => handleRespuesta(pregunta.id, value)}
                                        className="sr-only"
                                      />
                                      <span>{value}</span>
                                    </label>
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <p className="text-xs">{tooltips[value as keyof typeof tooltips]}</p>
                                  </TooltipContent>
                                </Tooltip>
                              ))}
                            </div>
                          </TooltipProvider>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {currentPage < totalPages && (
              <Alert className="py-2.5">
                <AlertDescription className="text-xs">
                  Completa todas las preguntas de esta página para continuar a la siguiente.
                </AlertDescription>
              </Alert>
            )}
          </div>
        )

      case 3:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="comentario" className="text-sm font-medium">
                Comentario General <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="comentario"
                placeholder="Escribe tus comentarios generales sobre la evaluación..."
                value={comentarioGeneral}
                onChange={(e) => setComentarioGeneral(e.target.value)}
                rows={5}
                className="resize-none text-sm"
              />
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">
                  Este campo es obligatorio antes de enviar la evaluación.
                </p>
                <p className="text-xs text-muted-foreground">
                  {comentarioGeneral.length} caracteres
                </p>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  if (showSuccess) {
    return (
      <Dialog open={open} onOpenChange={() => {}}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-center">
              Evaluación enviada correctamente
            </DialogTitle>
            <DialogDescription className="text-center">
              Tu evaluación fue registrada con éxito. No podrás modificar tus respuestas.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center py-8">
            <CheckCircle2 className="h-16 w-16 text-green-600 mb-4" />
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="pb-4 border-b">
            <DialogTitle className="text-xl font-semibold">
              {step === 1 && "Datos de la Evaluación"}
              {step === 2 && "Responder Preguntas de la Evaluación"}
              {step === 3 && canComplete() && "Confirmar y Enviar Evaluación"}
              {step === 3 && !canComplete() && "Completar Comentario Final"}
            </DialogTitle>
            <DialogDescription className="text-sm">
              {step === 1 && `Revisa la información de la evaluación para ${evaluado.nombre} - ${tipoEvaluacion}`}
              {step === 2 && `Evalúa el desempeño de ${evaluado.nombre} respondiendo todas las preguntas (${preguntasRespondidas} de ${totalPreguntas} completadas)`}
              {step === 3 && canComplete() && `Verifica que todas las ${totalPreguntas} preguntas estén respondidas y el comentario esté completo antes de enviar la evaluación de ${evaluado.nombre}.`}
              {step === 3 && !canComplete() && `Agrega un comentario general sobre la evaluación de ${evaluado.nombre}. ${preguntasRespondidas < totalPreguntas ? `Faltan ${totalPreguntas - preguntasRespondidas} pregunta(s) por responder.` : ""}`}
            </DialogDescription>
          </DialogHeader>

          {/* Progress Bar - 4 pasos */}
          <div className="mt-4 mb-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                {[1, 2, 3].map((stepNumber) => (
                  <div
                    key={stepNumber}
                    className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-semibold transition-all duration-200",
                      step > stepNumber
                        ? "bg-blue-600 text-white shadow-sm"
                        : step === stepNumber
                          ? "bg-blue-600 text-white shadow-md scale-105"
                          : "bg-gray-100 text-gray-400 dark:bg-gray-800"
                    )}
                  >
                    {stepNumber}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="font-medium">
                  {step === 1 && "Datos Generales"}
                  {step === 2 && "Instrucciones y Evaluación"}
                  {step === 3 && "Comentario Final"}
                </span>
                <span className="text-gray-400">•</span>
                <span>{step} de 3</span>
              </div>
            </div>

            <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-300 rounded-full"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>

          <div className="py-2">{renderStep()}</div>

          <DialogFooter className="flex justify-between pt-4 border-t">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={step === 1 || isSubmitting}
              size="sm"
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Anterior
            </Button>
            {step < 3 ? (
              <Button
                onClick={handleNext}
                disabled={!canProceed() || isSubmitting}
                size="sm"
              >
                Siguiente
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={!canComplete() || isSubmitting}
                size="sm"
              >
                {isSubmitting ? "Enviando..." : "Enviar Evaluación"}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal de instrucciones para móvil */}
      <Dialog open={showInstruccionesModal} onOpenChange={setShowInstruccionesModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold flex items-center gap-2">
              <Info className="h-5 w-5 text-blue-600" />
              {instrucciones.titulo}
            </DialogTitle>
            <DialogDescription>
              Instrucciones para completar la evaluación
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
              {instrucciones.contenido}
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => setShowInstruccionesModal(false)} size="sm">
              Entendido
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
