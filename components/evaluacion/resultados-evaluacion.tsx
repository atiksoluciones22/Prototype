"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Star, TrendingUp, BarChart3, Target, Users, MessageSquare, BookOpen, FileText, Download, Sparkles, AlertCircle, CheckCircle2, Clock, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"

interface ResultadoCategoria {
  nombre: string
  puntuacion: number
  maxPuntuacion: number
  peso?: number
  comentarios?: string
}

interface ResultadoRol {
  rol: string
  puntuacion: number
  maxPuntuacion: number
  evaluadores: number
  completado: boolean
}

interface ResultadosEvaluacionProps {
  tipo?: "Evaluación 360" | "Por Competencias" | "Por Objetivos"
  resultadoGeneral?: number
  maxPuntuacion?: number
  resultadosPorCategoria?: ResultadoCategoria[]
  resultadosPorRol?: ResultadoRol[] // Para 360
  comentarioGeneral?: string
  recomendaciones?: string[]
  // Props adicionales para Plan de Crecimiento
  nombreEmpleado?: string
  cargo?: string
  unidad?: string
}

export function ResultadosEvaluacion({
  tipo = "Evaluación 360",
  resultadoGeneral = 0,
  maxPuntuacion = 5,
  resultadosPorCategoria = [],
  resultadosPorRol = [],
  comentarioGeneral = "",
  recomendaciones = [],
  nombreEmpleado = "",
  cargo = "",
  unidad = "",
}: ResultadosEvaluacionProps) {
  const porcentajeGeneral = maxPuntuacion > 0 ? (resultadoGeneral / maxPuntuacion) * 100 : 0
  const esSobresaliente = resultadoGeneral > 4.5
  const [planGenerado, setPlanGenerado] = useState(false)

  const getPuntuacionColor = (puntuacion: number, max: number) => {
    const porcentaje = (puntuacion / max) * 100
    if (porcentaje >= 90) return "text-green-600"
    if (porcentaje >= 70) return "text-blue-600"
    if (porcentaje >= 50) return "text-yellow-600"
    return "text-red-600"
  }

  const getProgressColor = (puntuacion: number, max: number) => {
    const porcentaje = (puntuacion / max) * 100
    if (porcentaje >= 90) return "bg-green-600"
    if (porcentaje >= 70) return "bg-blue-600"
    if (porcentaje >= 50) return "bg-yellow-600"
    return "bg-red-600"
  }

  const getTipoIcon = () => {
    switch (tipo) {
      case "Evaluación 360":
        return <TrendingUp className="h-5 w-5" />
      case "Por Competencias":
        return <BarChart3 className="h-5 w-5" />
      case "Por Objetivos":
        return <Target className="h-5 w-5" />
      default:
        return <TrendingUp className="h-5 w-5" />
    }
  }

  // Funciones auxiliares para Plan de Crecimiento
  const getEstadoDesempeno = () => {
    const porcentaje = porcentajeGeneral
    if (porcentaje >= 90) return { texto: "Excelente", color: "text-green-600", bg: "bg-green-50", border: "border-green-200" }
    if (porcentaje >= 70) return { texto: "Adecuado", color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-200" }
    if (porcentaje >= 50) return { texto: "En desarrollo", color: "text-yellow-600", bg: "bg-yellow-50", border: "border-yellow-200" }
    return { texto: "Deficiente", color: "text-red-600", bg: "bg-red-50", border: "border-red-200" }
  }

  const getAreasMejora = () => {
    const umbral = 3.0 // Umbral para considerar área de mejora
    if (tipo === "Evaluación 360") {
      return resultadosPorRol.filter(r => r.puntuacion < umbral)
    } else {
      return resultadosPorCategoria.filter(c => c.puntuacion < umbral)
    }
  }

  const getSubtituloPlan = () => {
    switch (tipo) {
      case "Por Competencias":
        return "Fortalecer habilidades y comportamientos clave"
      case "Por Objetivos":
        return "Mejorar alineación y cumplimiento de metas"
      case "Evaluación 360":
        return "Mejorar relaciones y comunicación con los pares y supervisores"
      default:
        return "Desarrollar competencias y alcanzar objetivos"
    }
  }

  const handleGenerarPlan = () => {
    setPlanGenerado(true)
    // Aquí se podría integrar con backend para generar plan automáticamente
  }

  const handleExportarPDF = () => {
    // Aquí se implementaría la lógica de exportación a PDF
    console.log("Exportando plan a PDF...")
  }

  // Componente Plan de Crecimiento
  const PlanCrecimiento = ({
    tipo,
    resultadoGeneral,
    maxPuntuacion,
    porcentajeGeneral,
    resultadosPorCategoria,
    resultadosPorRol,
    nombreEmpleado,
    cargo,
    unidad,
    getEstadoDesempeno,
    getAreasMejora,
    getSubtituloPlan,
    getPuntuacionColor,
    getProgressColor,
    planGenerado,
    onGenerarPlan,
    onExportarPDF,
  }: {
    tipo: string
    resultadoGeneral: number
    maxPuntuacion: number
    porcentajeGeneral: number
    resultadosPorCategoria: ResultadoCategoria[]
    resultadosPorRol: ResultadoRol[]
    nombreEmpleado: string
    cargo: string
    unidad: string
    getEstadoDesempeno: () => { texto: string; color: string; bg: string; border: string }
    getAreasMejora: () => (ResultadoCategoria | ResultadoRol)[]
    getSubtituloPlan: () => string
    getPuntuacionColor: (p: number, m: number) => string
    getProgressColor: (p: number, m: number) => string
    planGenerado: boolean
    onGenerarPlan: () => void
    onExportarPDF: () => void
  }) => {
    const estado = getEstadoDesempeno()
    const areasMejora = getAreasMejora()
    const subtitulo = getSubtituloPlan()

    const contenidoDesktop = (
      <Card className="rounded-xl shadow-sm border border-gray-200 dark:border-gray-800">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-lg font-semibold">Plan de Crecimiento a Corto Plazo</CardTitle>
                <p className="text-xs text-muted-foreground mt-0.5">{subtitulo}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={onGenerarPlan}
                className="hidden md:flex"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Generar Plan
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onExportarPDF}
                className="hidden md:flex"
              >
                <Download className="h-4 w-4 mr-2" />
                Exportar PDF
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Bloque 1: Resumen del desempeño actual */}
          <div className="space-y-4">
            <h4 className="font-semibold text-base flex items-center gap-2">
              <FileText className="h-4 w-4 text-muted-foreground" />
              Resumen del Desempeño Actual
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                <p className="text-xs text-muted-foreground mb-1">Información del Colaborador</p>
                <p className="font-semibold text-sm">{nombreEmpleado || "N/A"}</p>
                <p className="text-xs text-muted-foreground mt-1">{cargo || "N/A"}</p>
                {unidad && <p className="text-xs text-muted-foreground">{unidad}</p>}
                <p className="text-xs text-muted-foreground mt-1">Tipo: {tipo}</p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                <p className="text-xs text-muted-foreground mb-1">Puntaje Final</p>
                <div className="flex items-center gap-3">
                  <div>
                    <p className={cn("text-2xl font-bold", getPuntuacionColor(resultadoGeneral, maxPuntuacion))}>
                      {resultadoGeneral.toFixed(2)}/{maxPuntuacion}
                    </p>
                    <Progress
                      value={porcentajeGeneral}
                      className={cn("h-2 mt-2", getProgressColor(resultadoGeneral, maxPuntuacion))}
                    />
                  </div>
                  <Badge className={cn("ml-auto", estado.bg, estado.color, estado.border)}>
                    {estado.texto}
                  </Badge>
                </div>
              </div>
            </div>
            {tipo === "Evaluación 360" && resultadosPorRol.length > 0 && (
              <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
                <p className="text-xs font-medium text-muted-foreground mb-2">Resumen por Grupo</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {resultadosPorRol.map((rol, idx) => (
                    <div key={idx} className="text-center">
                      <p className="text-xs text-muted-foreground">{rol.rol}</p>
                      <p className={cn("font-semibold text-sm", getPuntuacionColor(rol.puntuacion, rol.maxPuntuacion))}>
                        {rol.puntuacion.toFixed(2)}/{rol.maxPuntuacion}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bloque 2: Áreas de mejora */}
          <div className="space-y-4">
            <h4 className="font-semibold text-base flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
              Áreas de Mejora
            </h4>
            {areasMejora.length > 0 ? (
              <div className="space-y-2">
                {areasMejora.map((area, idx) => {
                  const esRol = "evaluadores" in area
                  const nombre = esRol ? (area as ResultadoRol).rol : (area as ResultadoCategoria).nombre
                  const puntuacion = esRol ? (area as ResultadoRol).puntuacion : (area as ResultadoCategoria).puntuacion
                  const maxPunt = esRol ? (area as ResultadoRol).maxPuntuacion : (area as ResultadoCategoria).maxPuntuacion
                  const porcentaje = (puntuacion / maxPunt) * 100

                  return (
                    <div key={idx} className="p-3 border border-yellow-200 dark:border-yellow-800 rounded-lg bg-yellow-50 dark:bg-yellow-950">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{nombre}</span>
                          {esRol && (
                            <Badge variant="outline" className="text-xs">
                              {(area as ResultadoRol).evaluadores} evaluador{(area as ResultadoRol).evaluadores !== 1 ? "es" : ""}
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={cn("font-semibold text-sm", getPuntuacionColor(puntuacion, maxPunt))}>
                            {puntuacion.toFixed(2)}/{maxPunt}
                          </span>
                          <span className="text-xs text-muted-foreground">Umbral: 3.0</span>
                        </div>
                      </div>
                      <Progress
                        value={porcentaje}
                        className={cn("h-1.5", getProgressColor(puntuacion, maxPunt))}
                      />
                      <div className="mt-2">
                        <a href="#" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                          Ver curso recomendado <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800 text-center">
                <CheckCircle2 className="h-5 w-5 mx-auto mb-2 text-green-600" />
                <p className="text-sm font-medium text-green-800 dark:text-green-200">
                  El colaborador no presenta áreas urgentes de mejora
                </p>
              </div>
            )}
          </div>

          {/* Bloque 3: Plan de acción */}
          {planGenerado && (
            <div className="space-y-4">
              <h4 className="font-semibold text-base flex items-center gap-2">
                <Target className="h-4 w-4 text-muted-foreground" />
                Siguientes Pasos Recomendados
              </h4>
              <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 rounded-lg border border-blue-200 dark:border-blue-800 space-y-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">📝 Propuesta de Mejora</p>
                  <p className="text-sm leading-relaxed">
                    Basado en los resultados de la evaluación, se recomienda enfocarse en las áreas identificadas mediante
                    capacitación específica y seguimiento continuo durante los próximos meses.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-1">🗓 Plazo Estimado</p>
                    <Badge variant="outline" className="bg-white dark:bg-gray-900">
                      <Clock className="h-3 w-3 mr-1" />
                      3 meses
                    </Badge>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-1">🎯 Resultado Esperado</p>
                    <Badge variant="outline" className="bg-white dark:bg-gray-900">
                      Mejora del 15-20% en áreas identificadas
                    </Badge>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">🔗 Recursos Sugeridos</p>
                  <div className="space-y-2">
                    {recomendaciones.slice(0, 2).map((rec, idx) => (
                      <a
                        key={idx}
                        href="#"
                        className="block p-2 bg-white dark:bg-gray-900 rounded border border-gray-200 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-700 transition-colors text-sm"
                      >
                        <div className="flex items-center justify-between">
                          <span>{rec}</span>
                          <ExternalLink className="h-3 w-3 text-blue-600" />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-2">✅ Estado</p>
                  <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700">
                    Pendiente
                  </Badge>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    )

    // Versión móvil con acordeón
    const contenidoMobile = (
      <Card className="rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 md:hidden">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white">
                <TrendingUp className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-base font-semibold">Plan de Crecimiento</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">{subtitulo}</p>
            </div>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </div>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="resumen">
              <AccordionTrigger className="text-sm font-medium">Resumen del Desempeño</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3 pt-2">
                  <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Colaborador</p>
                    <p className="font-semibold text-sm">{nombreEmpleado || "N/A"}</p>
                    <p className="text-xs text-muted-foreground mt-1">{cargo || "N/A"}</p>
                  </div>
                  <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <p className="text-xs text-muted-foreground mb-1">Puntaje</p>
                    <p className={cn("text-xl font-bold", getPuntuacionColor(resultadoGeneral, maxPuntuacion))}>
                      {resultadoGeneral.toFixed(2)}/{maxPuntuacion}
                    </p>
                    <Badge className={cn("mt-2", estado.bg, estado.color, estado.border)}>
                      {estado.texto}
                    </Badge>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="mejora">
              <AccordionTrigger className="text-sm font-medium">Áreas de Mejora</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2 pt-2">
                  {areasMejora.length > 0 ? (
                    areasMejora.map((area, idx) => {
                      const esRol = "evaluadores" in area
                      const nombre = esRol ? (area as ResultadoRol).rol : (area as ResultadoCategoria).nombre
                      const puntuacion = esRol ? (area as ResultadoRol).puntuacion : (area as ResultadoCategoria).puntuacion
                      const maxPunt = esRol ? (area as ResultadoRol).maxPuntuacion : (area as ResultadoCategoria).maxPuntuacion

                      return (
                        <div key={idx} className="p-3 border border-yellow-200 rounded-lg bg-yellow-50">
                          <p className="font-medium text-sm mb-1">{nombre}</p>
                          <p className={cn("text-sm font-semibold", getPuntuacionColor(puntuacion, maxPunt))}>
                            {puntuacion.toFixed(2)}/{maxPunt}
                          </p>
                        </div>
                      )
                    })
                  ) : (
                    <p className="text-sm text-center text-muted-foreground py-4">
                      No hay áreas urgentes de mejora
                    </p>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="accion">
              <AccordionTrigger className="text-sm font-medium">Plan de Acción</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3 pt-2">
                  {!planGenerado ? (
                    <Button onClick={onGenerarPlan} className="w-full" size="sm">
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generar Plan Automáticamente
                    </Button>
                  ) : (
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-medium mb-1">Propuesta</p>
                        <p className="text-sm">Mejora continua mediante capacitación específica.</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium mb-1">Plazo</p>
                        <Badge variant="outline">3 meses</Badge>
                      </div>
                    </div>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <div className="flex gap-2 mt-4">
            <Button variant="outline" size="sm" onClick={onGenerarPlan} className="flex-1">
              <Sparkles className="h-4 w-4 mr-2" />
              Generar
            </Button>
            <Button variant="outline" size="sm" onClick={onExportarPDF} className="flex-1">
              <Download className="h-4 w-4 mr-2" />
              PDF
            </Button>
          </div>
        </CardContent>
      </Card>
    )

    return (
      <>
        <div className="hidden md:block">{contenidoDesktop}</div>
        <div className="md:hidden">{contenidoMobile}</div>
      </>
    )
  }

  // Renderizar resultados para Evaluación 360
  if (tipo === "Evaluación 360") {
    return (
      <div className="space-y-6">
        {/* Header con Resultado General */}
        <div className="p-4 sm:p-5 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-0">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg bg-blue-600 flex items-center justify-center text-white flex-shrink-0">
                <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base sm:text-lg font-semibold">Resultado General Ponderado</h3>
                <p className="text-xs text-muted-foreground mt-0.5">Evaluación 360°</p>
              </div>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3">
              <div className="text-right sm:text-right">
                <div className={cn("text-2xl sm:text-3xl font-bold", getPuntuacionColor(resultadoGeneral, maxPuntuacion))}>
                  {resultadoGeneral.toFixed(2)}
                </div>
                <div className="text-xs text-muted-foreground">de {maxPuntuacion}</div>
              </div>
              {esSobresaliente && (
                <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700 whitespace-nowrap flex-shrink-0">
                  <Star className="h-3 w-3 mr-1 fill-yellow-500" />
                  Sobresaliente
                </Badge>
              )}
            </div>
          </div>
          <div className="mt-4">
            <Progress 
              value={porcentajeGeneral} 
              className={cn("h-2", getProgressColor(resultadoGeneral, maxPuntuacion))} 
            />
          </div>
        </div>

        {/* Resultados por Rol */}
        {resultadosPorRol.length > 0 ? (
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <CardTitle className="text-base font-semibold">Resultados por Grupo de Evaluadores</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {resultadosPorRol.map((resultado, index) => {
                const porcentaje = resultado.maxPuntuacion > 0 
                  ? (resultado.puntuacion / resultado.maxPuntuacion) * 100 
                  : 0
                const esSobresalienteRol = resultado.puntuacion > 4.5

                return (
                  <div key={index} className="p-3 sm:p-3.5 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 mb-2 sm:mb-2.5">
                      <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
                        <span className="font-medium text-sm">{resultado.rol}</span>
                        <Badge variant="outline" className="text-xs h-5 px-2 whitespace-nowrap">
                          {resultado.evaluadores} evaluador{resultado.evaluadores !== 1 ? "es" : ""}
                        </Badge>
                        {!resultado.completado && (
                          <Badge variant="outline" className="text-xs h-5 px-2 bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-950 dark:text-yellow-400 dark:border-yellow-800 whitespace-nowrap">
                            En proceso
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={cn("font-bold text-sm sm:text-base", getPuntuacionColor(resultado.puntuacion, resultado.maxPuntuacion))}>
                          {resultado.puntuacion.toFixed(2)}/{resultado.maxPuntuacion}
                        </span>
                      </div>
                    </div>
                    <Progress 
                      value={porcentaje} 
                      className={cn("h-1.5", getProgressColor(resultado.puntuacion, resultado.maxPuntuacion))} 
                    />
                  </div>
                )
              })}
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="py-8">
              <div className="text-center text-muted-foreground">
                <Users className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm font-medium">No hay resultados por rol disponibles aún</p>
                <p className="text-xs mt-1">Los resultados aparecerán cuando los evaluadores completen sus evaluaciones</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Comentario General */}
        {comentarioGeneral && (
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
                <CardTitle className="text-base font-semibold">Comentario General</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                <p className="text-sm whitespace-pre-line leading-relaxed">{comentarioGeneral}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recomendaciones */}
        {recomendaciones.length > 0 && (
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-muted-foreground" />
                <CardTitle className="text-base font-semibold">Recomendaciones de Cursos</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {recomendaciones.map((recomendacion, index) => (
                <div key={index} className="p-3 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 flex-shrink-0"></div>
                    <p className="text-sm leading-relaxed">{recomendacion}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Mensaje si no hay ningún dato */}
        {resultadoGeneral === 0 && resultadosPorRol.length === 0 && !comentarioGeneral && recomendaciones.length === 0 && (
          <Card>
            <CardContent className="py-12">
              <div className="text-center text-muted-foreground">
                <TrendingUp className="h-10 w-10 mx-auto mb-3 opacity-50" />
                <p className="text-sm font-medium">No hay resultados disponibles aún</p>
                <p className="text-xs mt-1">Complete la evaluación para ver los resultados</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Plan de Crecimiento a Corto Plazo */}
        {resultadoGeneral > 0 && (
          <PlanCrecimiento
            tipo={tipo}
            resultadoGeneral={resultadoGeneral}
            maxPuntuacion={maxPuntuacion}
            porcentajeGeneral={porcentajeGeneral}
            resultadosPorCategoria={resultadosPorCategoria}
            resultadosPorRol={resultadosPorRol}
            nombreEmpleado={nombreEmpleado}
            cargo={cargo}
            unidad={unidad}
            getEstadoDesempeno={getEstadoDesempeno}
            getAreasMejora={getAreasMejora}
            getSubtituloPlan={getSubtituloPlan}
            getPuntuacionColor={getPuntuacionColor}
            getProgressColor={getProgressColor}
            planGenerado={planGenerado}
            onGenerarPlan={handleGenerarPlan}
            onExportarPDF={handleExportarPDF}
          />
        )}
      </div>
    )
  }

  // Renderizar resultados para Competencias u Objetivos
  return (
    <div className="space-y-6">
      {/* Header con Resultado General */}
      <div className="p-4 sm:p-5 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 rounded-lg border border-blue-200 dark:border-blue-800">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-0">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg bg-blue-600 flex items-center justify-center text-white flex-shrink-0">
              {tipo === "Por Competencias" ? (
                <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5" />
              ) : (
                <Target className="h-4 w-4 sm:h-5 sm:w-5" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-base sm:text-lg font-semibold">Resultado General Ponderado</h3>
              <p className="text-xs text-muted-foreground mt-0.5">{tipo}</p>
            </div>
          </div>
          <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3">
            <div className="text-right sm:text-right">
              <div className={cn("text-2xl sm:text-3xl font-bold", getPuntuacionColor(resultadoGeneral, maxPuntuacion))}>
                {resultadoGeneral.toFixed(2)}
              </div>
              <div className="text-xs text-muted-foreground">de {maxPuntuacion}</div>
            </div>
            {esSobresaliente && (
              <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700 whitespace-nowrap flex-shrink-0">
                <Star className="h-3 w-3 mr-1 fill-yellow-500" />
                Sobresaliente
              </Badge>
            )}
          </div>
        </div>
        <div className="mt-4">
          <Progress 
            value={porcentajeGeneral} 
            className={cn("h-2", getProgressColor(resultadoGeneral, maxPuntuacion))} 
          />
        </div>
      </div>

      {/* Resultados por Categoría */}
      {resultadosPorCategoria.length > 0 ? (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              {tipo === "Por Competencias" ? (
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              ) : (
                <Target className="h-4 w-4 text-muted-foreground" />
              )}
              <CardTitle className="text-base font-semibold">
                {tipo === "Por Competencias" ? "Resultados por Competencia" : "Resultados por Objetivo"}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {resultadosPorCategoria.map((categoria, index) => {
              const porcentaje = categoria.maxPuntuacion > 0 
                ? (categoria.puntuacion / categoria.maxPuntuacion) * 100 
                : 0
              const esSobresalienteCat = categoria.puntuacion > 4.5

              return (
                <div key={index} className="p-3 sm:p-3.5 border border-gray-200 dark:border-gray-800 rounded-lg hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
                  <div className="flex gap-2 mb-2 sm:flex-row sm:gap-0 sm:items-center justify-between sm:mb-2.5">
                    <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
                      <span className="font-medium text-sm">{categoria.nombre}</span>
                      {categoria.peso && (
                        <Badge variant="outline" className="text-xs h-5 px-2 whitespace-nowrap">
                          Peso: {categoria.peso}%
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={cn("font-bold text-sm sm:text-base", getPuntuacionColor(categoria.puntuacion, categoria.maxPuntuacion))}>
                        {categoria.puntuacion.toFixed(2)}/{categoria.maxPuntuacion}
                      </span>
                    </div>
                  </div>
                  <Progress 
                    value={porcentaje} 
                    className={cn("h-1.5", getProgressColor(categoria.puntuacion, categoria.maxPuntuacion))} 
                  />
                  {categoria.comentarios && (
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{categoria.comentarios}</p>
                  )}
                </div>
              )
            })}
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="py-8">
            <div className="text-center text-muted-foreground">
              {tipo === "Por Competencias" ? (
                <BarChart3 className="h-8 w-8 mx-auto mb-2 opacity-50" />
              ) : (
                <Target className="h-8 w-8 mx-auto mb-2 opacity-50" />
              )}
              <p className="text-sm font-medium">No hay resultados por categoría disponibles aún</p>
              <p className="text-xs mt-1">Los resultados aparecerán cuando se complete la evaluación</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Comentario General */}
      {comentarioGeneral && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
              <CardTitle className="text-base font-semibold">Comentario General</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
              <p className="text-sm whitespace-pre-line leading-relaxed">{comentarioGeneral}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recomendaciones */}
      {recomendaciones.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-muted-foreground" />
              <CardTitle className="text-base font-semibold">Recomendaciones de Cursos</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {recomendaciones.map((recomendacion, index) => (
              <div key={index} className="p-3 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
                <div className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 flex-shrink-0"></div>
                  <p className="text-sm leading-relaxed">{recomendacion}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Mensaje si no hay ningún dato */}
      {resultadoGeneral === 0 && resultadosPorCategoria.length === 0 && !comentarioGeneral && recomendaciones.length === 0 && (
        <Card>
          <CardContent className="py-12">
            <div className="text-center text-muted-foreground">
              {getTipoIcon() && (
                <div className="h-10 w-10 mx-auto mb-3 opacity-50">
                  {getTipoIcon()}
                </div>
              )}
              <p className="text-sm font-medium">No hay resultados disponibles aún</p>
              <p className="text-xs mt-1">Complete la evaluación para ver los resultados</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Plan de Crecimiento a Corto Plazo */}
      {resultadoGeneral > 0 && (
        <PlanCrecimiento
          tipo={tipo}
          resultadoGeneral={resultadoGeneral}
          maxPuntuacion={maxPuntuacion}
          porcentajeGeneral={porcentajeGeneral}
          resultadosPorCategoria={resultadosPorCategoria}
          resultadosPorRol={resultadosPorRol}
          nombreEmpleado={nombreEmpleado}
          cargo={cargo}
          unidad={unidad}
          getEstadoDesempeno={getEstadoDesempeno}
          getAreasMejora={getAreasMejora}
          getSubtituloPlan={getSubtituloPlan}
          getPuntuacionColor={getPuntuacionColor}
          getProgressColor={getProgressColor}
          planGenerado={planGenerado}
          onGenerarPlan={handleGenerarPlan}
          onExportarPDF={handleExportarPDF}
        />
      )}
    </div>
  )
}
