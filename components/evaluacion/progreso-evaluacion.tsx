"use client"

import { Progress } from "@/components/ui/progress"

interface ProgresoEvaluacionProps {
  tipo?: "Evaluación 360" | "Por Competencias" | "Por Objetivos"
  totalPreguntas?: number
  preguntasRespondidas?: number
  progresoPorCategoria?: Array<{
    nombre: string
    completado: number
    total: number
  }>
  // Para evaluaciones 360
  progresoPorRol?: Array<{
    rol: string
    completado: number
    total: number
  }>
}

export function ProgresoEvaluacion({
  tipo = "Evaluación 360",
  totalPreguntas = 0,
  preguntasRespondidas = 0,
  progresoPorCategoria = [],
  progresoPorRol = [],
}: ProgresoEvaluacionProps) {
  const porcentajeCompletado = totalPreguntas > 0 
    ? (preguntasRespondidas / totalPreguntas) * 100 
    : 0

  // Si es 360, siempre mostrar por rol (aunque esté vacío inicialmente)
  if (tipo === "Evaluación 360") {
    // Si no hay datos de rol pero es 360, mostrar estructura por defecto
    const rolesToShow = progresoPorRol.length > 0 ? progresoPorRol : [
      { rol: "Autoevaluación", completado: 0, total: 1 },
      { rol: "Supervisor", completado: 0, total: 3 },
      { rol: "Colaboradores", completado: 0, total: 3 },
    ]
    
    return (
      <div className="space-y-4">
        {rolesToShow.map((progreso, index) => {
          const porcentaje = progreso.total > 0 
            ? (progreso.completado / progreso.total) * 100 
            : 0
          
          return (
            <div key={index}>
              <div className="flex justify-between mb-1 text-sm">
                <span className="font-medium">{progreso.rol}</span>
                <span className="text-muted-foreground">
                  {progreso.completado}/{progreso.total}
                </span>
              </div>
              <Progress value={porcentaje} className="h-2" />
            </div>
          )
        })}

        <div className="mt-6 pt-4 border-t">
          <div className="flex justify-between mb-1">
            <span className="font-semibold">Total</span>
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              {preguntasRespondidas}/{totalPreguntas || 7}
            </span>
          </div>
          <Progress value={porcentajeCompletado} className="h-2.5" />
        </div>
      </div>
    )
  }

  // Si hay categorías, mostrar por categoría (Competencias u Objetivos)
  if (progresoPorCategoria.length > 0) {
    // Para "Por Objetivos", mostrar solo un resumen general
    if (tipo === "Por Objetivos") {
      const totalObjetivos = progresoPorCategoria.length
      const objetivosCompletados = progresoPorCategoria.filter(cat => cat.completado === cat.total).length
      const porcentajeObjetivos = totalObjetivos > 0 
        ? (objetivosCompletados / totalObjetivos) * 100 
        : 0
      
      return (
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-1 text-sm">
              <span className="font-medium">Objetivos</span>
              <span className="text-muted-foreground">
                {objetivosCompletados}/{totalObjetivos}
              </span>
            </div>
            <Progress value={porcentajeObjetivos} className="h-2" />
          </div>

          <div className="mt-6 pt-4 border-t">
            <div className="flex justify-between mb-1">
              <span className="font-semibold">Total</span>
              <span className="font-semibold text-blue-600 dark:text-blue-400">
                {preguntasRespondidas}/{totalPreguntas || progresoPorCategoria.reduce((sum, cat) => sum + cat.total, 0)}
              </span>
            </div>
            <Progress value={porcentajeCompletado} className="h-2.5" />
          </div>
        </div>
      )
    }
    
    // Para "Por Competencias", mostrar cada categoría individualmente
    return (
      <div className="space-y-4">
        {progresoPorCategoria.map((categoria, index) => {
          const porcentaje = categoria.total > 0 
            ? (categoria.completado / categoria.total) * 100 
            : 0
          
          return (
            <div key={index}>
              <div className="flex justify-between mb-1 text-sm">
                <span className="font-medium">{categoria.nombre}</span>
                <span className="text-muted-foreground">
                  {categoria.completado}/{categoria.total}
                </span>
              </div>
              <Progress value={porcentaje} className="h-2" />
            </div>
          )
        })}

        <div className="mt-6 pt-4 border-t">
          <div className="flex justify-between mb-1">
            <span className="font-semibold">Total</span>
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              {preguntasRespondidas}/{totalPreguntas || progresoPorCategoria.reduce((sum, cat) => sum + cat.total, 0)}
            </span>
          </div>
          <Progress value={porcentajeCompletado} className="h-2.5" />
        </div>
      </div>
    )
  }

  // Vista general simple - siempre mostrar algo
  return (
    <div className="space-y-4">
      <div>
        <div className="flex justify-between mb-1 text-sm">
          <span>Progreso General</span>
          <span>
            {preguntasRespondidas}/{totalPreguntas || 0} preguntas respondidas
          </span>
        </div>
        <Progress value={porcentajeCompletado} className="h-2.5" />
      </div>
      
      <div className="text-xs text-muted-foreground text-center">
        {porcentajeCompletado.toFixed(0)}% completado
      </div>
    </div>
  )
}
