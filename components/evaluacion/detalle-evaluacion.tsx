"use client"

import { useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { FileText, TrendingUp, BarChart3, Target, Download, ClipboardCheck } from "lucide-react"
import { FormularioEvaluacion } from "./formulario-evaluacion"
import { ResultadosEvaluacion } from "./resultados-evaluacion"
import { ProgresoEvaluacion } from "./progreso-evaluacion"
import { AplicarEvaluacionWizard } from "./modals/aplicar-evaluacion-wizard"
import { SeleccionarEvaluador360Modal } from "./modals/seleccionar-evaluador-360-modal"
import { VerEvaluacionCompletaModal } from "./modals/ver-evaluacion-completa-modal"
import { bancoPlantillas } from "@/lib/data/plantillas"
import { bancoPreguntas } from "@/lib/data/bancoPreguntas"
import { useToast } from "@/hooks/use-toast"

// Datos de ejemplo
const evaluacionesData = {
  "1": {
    id: "1",
    tipo: "Evaluación 360",
    empleado: "Roberto Sánchez",
    departamento: "Atención al Cliente",
    sucursal: "Central",
    ubicacion: "Piso 2",
    unidad: "Servicio",
    puesto: "Supervisor de Atención al Cliente",
    fecha: "20/03/2023",
    periodo: "Primer Trimestre 2023",
    evaluador: "Carlos Méndez",
    fechaCierre: "15/03/2023",
    estado: "Pendiente",
    evaluadores360: {
      supervisores: ["Carlos Méndez", "Ana Martínez", "Javier Rodríguez"],
      autoevaluador: ["Roberto Sánchez"],
      colaboradores: ["María López", "Juan Pérez", "Diana Torres"],
    },
  },
  "2": {
    id: "2",
    tipo: "Evaluación 360",
    empleado: "Diana Torres",
    departamento: "Recepción",
    sucursal: "Norte",
    ubicacion: "Lobby",
    unidad: "Atención",
    puesto: "Recepcionista",
    fecha: "22/03/2023",
    periodo: "Primer Trimestre 2023",
    evaluador: "María López",
    fechaCierre: "15/03/2023",
    estado: "Pendiente",
    evaluadores360: {
      supervisores: ["María López", "Patricia Morales", "Roberto Sánchez"],
      autoevaluador: ["Diana Torres"],
      colaboradores: ["Carlos Méndez", "Ana Jiménez", "Luis Ramírez"],
    },
  },
  "3": {
    id: "3",
    tipo: "Evaluación 360",
    empleado: "Carlos Méndez",
    departamento: "Restaurante",
    sucursal: "Central",
    ubicacion: "Piso 1",
    unidad: "Alimentos",
    puesto: "Chef Ejecutivo",
    fecha: "15/02/2023",
    periodo: "Primer Trimestre 2023",
    evaluador: "Javier Rodríguez",
    fechaCierre: "28/02/2023",
    estado: "Finalizada",
    evaluadores360: {
      supervisores: ["Javier Rodríguez", "Ana Martínez", "Patricia Morales"],
      autoevaluador: ["Carlos Méndez"],
      colaboradores: ["María González", "Luis Ramírez", "Javier López"],
    },
  },
  "4": {
    id: "4",
    tipo: "Evaluación 360",
    empleado: "Ana Jiménez",
    departamento: "Limpieza",
    sucursal: "Sur",
    ubicacion: "Todos los pisos",
    unidad: "Mantenimiento",
    puesto: "Supervisora de Limpieza",
    fecha: "10/02/2023",
    periodo: "Primer Trimestre 2023",
    evaluador: "Patricia Morales",
    fechaCierre: "25/02/2023",
    estado: "Finalizada",
    evaluadores360: {
      supervisores: ["Patricia Morales", "Carlos Méndez", "Roberto Sánchez"],
      autoevaluador: ["Ana Jiménez"],
      colaboradores: ["María López", "Diana Torres", "Juan Pérez"],
    },
  },
  "5": {
    id: "5",
    tipo: "Por Competencias",
    empleado: "Luis Ramírez",
    departamento: "Recursos Humanos",
    sucursal: "Central",
    ubicacion: "Piso 3",
    unidad: "Selección",
    puesto: "Analista de RRHH",
    fecha: "25/03/2023",
    periodo: "Primer Trimestre 2023",
    evaluador: "Ana Martínez",
    fechaCierre: "15/03/2023",
    estado: "Pendiente",
  },
  "6": {
    id: "6",
    tipo: "Por Competencias",
    empleado: "María González",
    departamento: "Contabilidad",
    sucursal: "Central",
    ubicacion: "Piso 4",
    unidad: "Finanzas",
    puesto: "Contadora",
    fecha: "18/03/2023",
    periodo: "Primer Trimestre 2023",
    evaluador: "María González",
    fechaCierre: "25/03/2023",
    estado: "Finalizada",
  },
  "7": {
    id: "7",
    tipo: "Por Objetivos",
    empleado: "Javier López",
    departamento: "Ventas",
    sucursal: "Norte",
    ubicacion: "Piso 1",
    unidad: "Corporativo",
    puesto: "Gerente de Ventas",
    fecha: "30/03/2023",
    periodo: "Primer Trimestre 2023",
    evaluador: "Roberto Sánchez",
    fechaCierre: "15/03/2023",
    estado: "Pendiente",
  },
  "8": {
    id: "8",
    tipo: "Por Objetivos",
    empleado: "Patricia Morales",
    departamento: "Marketing",
    sucursal: "Central",
    ubicacion: "Piso 3",
    unidad: "Digital",
    puesto: "Coordinadora de Marketing",
    fecha: "05/03/2023",
    periodo: "Primer Trimestre 2023",
    evaluador: "Carlos Méndez",
    fechaCierre: "15/03/2023",
    estado: "Finalizada",
  },
}

interface DetalleEvaluacionProps {
  id: string
}

export function DetalleEvaluacion({ id }: DetalleEvaluacionProps) {
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("evaluacion")
  const [showAplicarWizard, setShowAplicarWizard] = useState(false)
  const [showSeleccionarEvaluador, setShowSeleccionarEvaluador] = useState(false)
  const [showVerCompleta, setShowVerCompleta] = useState(false)
  const [evaluacionAplicada, setEvaluacionAplicada] = useState(false) // Estado para rastrear si se aplicó
  const [evaluadorSeleccionado, setEvaluadorSeleccionado] = useState<{
    id: string
    nombre: string
    rol: "Autoevaluación" | "Supervisor" | "Colaborador"
    tipusu?: string
  } | null>(null)
  const [respuestasGuardadas, setRespuestasGuardadas] = useState<Record<string, number>>({})

  const evaluacionData = evaluacionesData[id as keyof typeof evaluacionesData]

  if (!evaluacionData) {
    return <div>Evaluación no encontrada</div>
  }

  // Simular evaluadores para 360
  const evaluadores360 = evaluacionData.tipo === "Evaluación 360" ? [
    {
      id: "1",
      nombre: evaluacionData.empleado, // Autoevaluación
      rol: "Autoevaluación" as const,
      tipusu: "Evaluado",
      completado: false,
    },
    {
      id: "2",
      nombre: evaluacionData.evaluador,
      rol: "Supervisor" as const,
      tipusu: "Supervisor",
      completado: false,
    },
    {
      id: "3",
      nombre: "María López",
      rol: "Colaborador" as const,
      tipusu: "Colega",
      completado: false,
    },
    {
      id: "4",
      nombre: "Juan Pérez",
      rol: "Colaborador" as const,
      tipusu: "Subordinado",
      completado: false,
    },
  ] : []

  // Obtener plantilla si existe
  const plantilla = bancoPlantillas.find((p) => 
    p.tipoPrueba === evaluacionData.tipo || 
    (evaluacionData.tipo === "Evaluación 360" && p.tipoPrueba === "360")
  )

  const handleAplicarEvaluacion = () => {
    if (evaluacionData.tipo === "Evaluación 360") {
      // Para 360, primero seleccionar evaluador
      setShowSeleccionarEvaluador(true)
    } else {
      // Para otros tipos, abrir wizard directamente
      setEvaluadorSeleccionado({
        id: "default",
        nombre: evaluacionData.evaluador,
        rol: "Supervisor",
      })
      setShowAplicarWizard(true)
    }
  }

  const handleSeleccionarEvaluador = (evaluador: {
    id: string
    nombre: string
    rol: "Autoevaluación" | "Supervisor" | "Colaborador"
    completado: boolean
  }) => {
    setEvaluadorSeleccionado({
      id: evaluador.id,
      nombre: evaluador.nombre,
      rol: evaluador.rol,
      tipusu: evaluadores360.find((e) => e.id === evaluador.id)?.tipusu,
    })
    setShowAplicarWizard(true)
  }

  // Datos mock para progreso
  const getProgresoData = () => {
    const estaCompletada = evaluacionData.estado === "Finalizada" || evaluacionAplicada
    
    if (evaluacionData.tipo === "Evaluación 360") {
      // Para 360: mostrar progreso por rol con límites específicos
      return {
        totalPreguntas: 7, // 1 + 3 + 3
        preguntasRespondidas: estaCompletada ? 7 : 5,
        progresoPorCategoria: [],
        progresoPorRol: [
          { rol: "Autoevaluación", completado: estaCompletada ? 1 : 1, total: 1 },
          { rol: "Supervisor", completado: estaCompletada ? 3 : 2, total: 3 },
          { rol: "Colaboradores", completado: estaCompletada ? 3 : 2, total: 3 },
        ],
      }
    } else {
      // Para Competencias u Objetivos: usar los mismos items que en formulario-evaluacion.tsx
      // Si hay plantilla, usar esos items; si no, usar los items por defecto del formulario
      const items = plantilla?.itemsSeleccionados || []
      
      // Items por defecto según formulario-evaluacion.tsx con cantidad real de items por título
      // Por Competencias: Liderazgo (3), Comunicación Efectiva (3), Orientación al Cliente (3), 
      //                   Resolución de Problemas (3), Trabajo en Equipo (2)
      // Por Objetivos: Cada objetivo tiene 1 item (solo el objetivo mismo)
      const categoriasDefault = evaluacionData.tipo === "Por Competencias" 
        ? [
            { nombre: "Liderazgo", completado: estaCompletada ? 3 : 0, total: 3 },
            { nombre: "Comunicación Efectiva", completado: estaCompletada ? 3 : 0, total: 3 },
            { nombre: "Orientación al Cliente", completado: estaCompletada ? 3 : 0, total: 3 },
            { nombre: "Resolución de Problemas", completado: estaCompletada ? 3 : 0, total: 3 },
            { nombre: "Trabajo en Equipo", completado: estaCompletada ? 2 : 0, total: 2 },
          ]
        : [
            { nombre: "Objetivo 1: Incrementar Ventas", completado: estaCompletada ? 1 : 0, total: 1 },
            { nombre: "Objetivo 2: Mejorar Satisfacción del Cliente", completado: estaCompletada ? 1 : 0, total: 1 },
            { nombre: "Objetivo 3: Reducir Tiempo de Respuesta", completado: estaCompletada ? 1 : 0, total: 1 },
            { nombre: "Objetivo 4: Incrementar Eficiencia Operativa", completado: estaCompletada ? 1 : 0, total: 1 },
            { nombre: "Objetivo 5: Desarrollo de Habilidades del Equipo", completado: estaCompletada ? 1 : 0, total: 1 },
            { nombre: "Objetivo 6: Mejorar Calidad de Productos/Servicios", completado: estaCompletada ? 1 : 0, total: 1 },
          ]
      
      // Si hay plantilla, usar esos items; si no, usar los por defecto
      // Para plantilla, necesitamos contar cuántas preguntas hay por cada item
      const progresoPorCategoria = items.length > 0
        ? items.map((item) => {
            // Contar preguntas asociadas a este item en la plantilla
            // Por defecto, asumimos que cada item tiene preguntas asociadas
            // Si no hay plantilla específica, usar valores por defecto según el nombre
            let totalItems = 1 // Por defecto
            
            // Mapeo de nombres conocidos a sus cantidades
            if (evaluacionData.tipo === "Por Competencias") {
              const itemsPorCompetencia: Record<string, number> = {
                "Liderazgo": 3,
                "Comunicación Efectiva": 3,
                "Orientación al Cliente": 3,
                "Resolución de Problemas": 3,
                "Trabajo en Equipo": 2,
              }
              totalItems = itemsPorCompetencia[item.nombre] || 3 // Por defecto 3 si no se encuentra
            } else {
              // Para objetivos, cada uno tiene 1 item
              totalItems = 1
            }
            
            return {
              nombre: item.nombre,
              completado: estaCompletada ? totalItems : 0,
              total: totalItems,
            }
          })
        : categoriasDefault
      
      const totalPreguntas = progresoPorCategoria.reduce((sum, cat) => sum + cat.total, 0)
      const preguntasRespondidas = progresoPorCategoria.reduce((sum, cat) => sum + cat.completado, 0)
      
      return {
        totalPreguntas,
        preguntasRespondidas,
        progresoPorCategoria,
        progresoPorRol: [],
      }
    }
  }

  const progresoData = getProgresoData()

  // Función para generar resultados basados en respuestas
  const generarResultados = () => {
    // Calcular resultado general (simulado)
    const resultadoGeneral = 4.2 + (Math.random() * 0.6) // Entre 4.2 y 4.8
    
    if (evaluacionData.tipo === "Evaluación 360") {
      return {
        resultadoGeneral: Number(resultadoGeneral.toFixed(2)),
        maxPuntuacion: 5,
        resultadosPorCategoria: [],
        resultadosPorRol: [
          { 
            rol: evaluadorSeleccionado?.rol || "Autoevaluación", 
            puntuacion: Number((resultadoGeneral + 0.1).toFixed(2)), 
            maxPuntuacion: 5, 
            evaluadores: 1, 
            completado: true 
          },
          { 
            rol: "Supervisor", 
            puntuacion: Number((resultadoGeneral - 0.1).toFixed(2)), 
            maxPuntuacion: 5, 
            evaluadores: 1, 
            completado: true 
          },
          { 
            rol: "Colaboradores", 
            puntuacion: Number(resultadoGeneral.toFixed(2)), 
            maxPuntuacion: 5, 
            evaluadores: 2, 
            completado: true 
          },
        ],
        comentarioGeneral: "El empleado muestra un excelente desempeño en todas las áreas evaluadas. Destaca especialmente en liderazgo y trabajo en equipo. Se recomienda continuar con el desarrollo de habilidades técnicas.",
        recomendaciones: [
          "Curso de Liderazgo Avanzado",
          "Taller de Comunicación Efectiva",
        ],
      }
    } else {
      return {
        resultadoGeneral: Number(resultadoGeneral.toFixed(2)),
        maxPuntuacion: 5,
        resultadosPorCategoria: [
          { nombre: "Liderazgo", puntuacion: Number((resultadoGeneral + 0.3).toFixed(2)), maxPuntuacion: 5, peso: 30 },
          { nombre: "Comunicación", puntuacion: Number((resultadoGeneral - 0.2).toFixed(2)), maxPuntuacion: 5, peso: 25 },
          { nombre: "Trabajo en Equipo", puntuacion: Number(resultadoGeneral.toFixed(2)), maxPuntuacion: 5, peso: 25 },
          { nombre: "Orientación al Cliente", puntuacion: Number((resultadoGeneral - 0.1).toFixed(2)), maxPuntuacion: 5, peso: 20 },
        ],
        resultadosPorRol: [],
        comentarioGeneral: "El empleado muestra un excelente desempeño en todas las áreas evaluadas. Destaca especialmente en liderazgo y trabajo en equipo. Se recomienda continuar con el desarrollo de habilidades técnicas.",
        recomendaciones: [
          "Curso de Liderazgo Avanzado",
          "Taller de Comunicación Efectiva",
        ],
      }
    }
  }

  // Datos mock para resultados - mostrar si está finalizada O si se aplicó
  const resultadosData = (evaluacionData.estado === "Finalizada" || evaluacionAplicada) 
    ? (evaluacionAplicada ? generarResultados() : {
    resultadoGeneral: 4.2,
    maxPuntuacion: 5,
    resultadosPorCategoria: evaluacionData.tipo !== "Evaluación 360" ? [
      { nombre: "Liderazgo", puntuacion: 4.5, maxPuntuacion: 5, peso: 30 },
      { nombre: "Comunicación", puntuacion: 4.0, maxPuntuacion: 5, peso: 25 },
      { nombre: "Trabajo en Equipo", puntuacion: 4.2, maxPuntuacion: 5, peso: 25 },
      { nombre: "Orientación al Cliente", puntuacion: 4.1, maxPuntuacion: 5, peso: 20 },
    ] : [],
    resultadosPorRol: evaluacionData.tipo === "Evaluación 360" ? [
      { rol: "Autoevaluación", puntuacion: 4.3, maxPuntuacion: 5, evaluadores: 1, completado: true },
      { rol: "Supervisor", puntuacion: 4.1, maxPuntuacion: 5, evaluadores: 1, completado: true },
      { rol: "Colaboradores", puntuacion: 4.2, maxPuntuacion: 5, evaluadores: 2, completado: true },
    ] : [],
    comentarioGeneral: "El empleado muestra un excelente desempeño en todas las áreas evaluadas. Destaca especialmente en liderazgo y trabajo en equipo. Se recomienda continuar con el desarrollo de habilidades técnicas.",
    recomendaciones: [
      "Curso de Liderazgo Avanzado",
      "Taller de Comunicación Efectiva",
    ],
      })
    : null

  // Handler para cuando se complete la evaluación
  const handleEvaluacionCompletada = () => {
    setEvaluacionAplicada(true)
    // Simular respuestas guardadas (en producción vendrían de la API)
    const respuestasSimuladas: Record<string, number> = {}
    const plantilla = bancoPlantillas.find((p) => 
      p.tipoPrueba === evaluacionData.tipo || 
      (evaluacionData.tipo === "Evaluación 360" && p.tipoPrueba === "360")
    )
    
    // Obtener preguntas y asignar respuestas aleatorias
    const preguntas = plantilla
      ? bancoPreguntas.filter((p) => {
          return plantilla.itemsSeleccionados.some((item) => {
            const tipoMapeado = item.tipo.toLowerCase() === "competencia" ? "Competencia" :
                              item.tipo.toLowerCase() === "objetivo" ? "Objetivo" : "Componente"
            return item.id === p.vinculoId && tipoMapeado === p.vinculoTipo && p.activo
          })
        })
      : bancoPreguntas.filter((p) => {
          const mappedTipo = evaluacionData.tipo === "Evaluación 360" ? "Componente" :
                           evaluacionData.tipo === "Por Competencias" ? "Competencia" : "Objetivo"
          return p.vinculoTipo === mappedTipo && p.activo
        })
    
    preguntas.forEach((pregunta) => {
      respuestasSimuladas[pregunta.id] = Math.floor(Math.random() * 3) + 3 // Entre 3 y 5
    })
    
    setRespuestasGuardadas(respuestasSimuladas)
    setActiveTab("resultados") // Cambiar automáticamente a la pestaña de resultados
  }

  const handleVerResultados = () => {
    setShowVerCompleta(true)
  }

  // Función para generar y descargar PDF de resultados (estilo similar a test16pf)
  const handleExportarPDF = useCallback(() => {
    if (!resultadosData) {
      toast({
        title: "Error",
        description: "No hay resultados disponibles para exportar.",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Generando PDF",
      description: "Preparando archivo PDF...",
    })

    try {
      const porcentajeGeneral = (resultadosData.resultadoGeneral / resultadosData.maxPuntuacion) * 100
      const esSobresaliente = resultadosData.resultadoGeneral > 4.5

      const getPuntuacionColor = (puntuacion: number, max: number) => {
        const porcentaje = (puntuacion / max) * 100
        if (porcentaje >= 90) return "#22c55e"
        if (porcentaje >= 70) return "#3b82f6"
        if (porcentaje >= 50) return "#eab308"
        return "#ef4444"
      }

      const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body { 
              font-family: 'Arial', sans-serif; 
              padding: 40px; 
              color: #333; 
              line-height: 1.6;
              max-width: 900px;
              margin: 0 auto;
            }
            .header { 
              text-align: center; 
              margin-bottom: 40px; 
              border-bottom: 3px solid #2563eb; 
              padding-bottom: 20px; 
            }
            .header h1 { 
              color: #1e40af; 
              margin: 0; 
              font-size: 28px; 
              font-weight: bold;
            }
            .header p { 
              color: #64748b; 
              margin: 8px 0 0 0; 
              font-size: 16px; 
            }
            .candidate-info {
              background-color: #f8fafc;
              padding: 20px;
              border-radius: 8px;
              margin-bottom: 30px;
              border: 1px solid #e2e8f0;
            }
            .candidate-info h3 {
              margin: 0 0 12px 0;
              color: #1e40af;
              font-size: 18px;
            }
            .candidate-info p {
              margin: 4px 0;
              font-size: 14px;
            }
            .section-title { 
              background-color: #eff6ff; 
              padding: 12px 16px; 
              border-left: 4px solid #2563eb; 
              font-size: 18px; 
              font-weight: bold; 
              margin: 30px 0 20px 0;
              color: #1e40af;
            }
            .general-result {
              background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
              color: white;
              padding: 25px;
              border-radius: 8px;
              margin: 20px 0;
              text-align: center;
            }
            .general-result h3 {
              margin: 0 0 8px 0;
              font-size: 16px;
              opacity: 0.9;
            }
            .general-result .result-score {
              font-size: 42px;
              font-weight: bold;
              margin: 10px 0;
            }
            .general-result .result-max {
              font-size: 18px;
              opacity: 0.9;
            }
            .general-result .badge {
              display: inline-block;
              background-color: rgba(255, 255, 255, 0.2);
              padding: 6px 12px;
              border-radius: 20px;
              margin-top: 10px;
              font-size: 14px;
            }
            .progress-bar {
              background-color: #e2e8f0;
              height: 10px;
              border-radius: 5px;
              overflow: hidden;
              margin-top: 15px;
            }
            .progress-fill {
              background: linear-gradient(90deg, #3b82f6 0%, #2563eb 100%);
              height: 100%;
              border-radius: 5px;
              transition: width 0.3s ease;
            }
            .result-item { 
              display: flex; 
              justify-content: space-between; 
              align-items: center;
              padding: 14px 16px; 
              margin-bottom: 12px; 
              background-color: #f8fafc; 
              border-radius: 6px;
              border: 1px solid #e2e8f0;
            }
            .result-item .result-info {
              flex: 1;
            }
            .result-item .result-name {
              font-weight: 600;
              color: #1e293b;
              font-size: 15px;
              margin-bottom: 4px;
            }
            .result-item .result-desc {
              font-size: 12px;
              color: #64748b;
            }
            .result-item .result-score {
              font-size: 18px;
              font-weight: bold;
              color: #2563eb;
              margin-left: 20px;
            }
            .result-item .star {
              color: #eab308;
              margin-left: 8px;
            }
            .analysis-box {
              background-color: #f8fafc;
              padding: 20px;
              border-radius: 8px;
              margin: 20px 0;
              border-left: 4px solid #64748b;
            }
            .analysis-box h3 {
              margin: 0 0 12px 0;
              color: #1e293b;
              font-size: 16px;
            }
            .analysis-box p {
              margin: 0;
              color: #475569;
              font-size: 14px;
              text-align: justify;
            }
            .recommendations-box {
              background-color: #f0fdf4;
              padding: 20px;
              border-radius: 8px;
              margin: 20px 0;
              border-left: 4px solid #22c55e;
            }
            .recommendations-box h3 {
              margin: 0 0 12px 0;
              color: #166534;
              font-size: 16px;
            }
            .recommendations-box ul {
              margin: 0;
              padding-left: 20px;
              color: #15803d;
              font-size: 14px;
            }
            .recommendations-box li {
              margin-bottom: 8px;
            }
            .footer {
              margin-top: 40px;
              padding-top: 20px;
              border-top: 2px solid #e2e8f0;
              text-align: center;
              color: #64748b;
              font-size: 12px;
            }
            @media print {
              body { padding: 20px; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Informe de Resultados - ${evaluacionData.tipo}</h1>
            <p>Evaluación de Desempeño</p>
          </div>

          <div class="candidate-info">
            <h3>Información del Evaluado</h3>
            <p><strong>Nombre:</strong> ${evaluacionData.empleado}</p>
            <p><strong>Puesto:</strong> ${evaluacionData.puesto}</p>
            <p><strong>Departamento:</strong> ${evaluacionData.departamento}</p>
            <p><strong>Sucursal:</strong> ${evaluacionData.sucursal}</p>
            <p><strong>Fecha de Evaluación:</strong> ${evaluacionData.fecha}</p>
            <p><strong>Período:</strong> ${evaluacionData.periodo}</p>
            ${evaluacionData.evaluador ? `<p><strong>Evaluador:</strong> ${evaluacionData.evaluador}</p>` : ''}
          </div>

          <div class="general-result">
            <h3>Resultado General Ponderado</h3>
            <div class="result-score">${resultadosData.resultadoGeneral.toFixed(2)}</div>
            <div class="result-max">de ${resultadosData.maxPuntuacion}</div>
            ${esSobresaliente ? '<div class="badge">⭐ Sobresaliente</div>' : ''}
            <div class="progress-bar">
              <div class="progress-fill" style="width: ${porcentajeGeneral}%"></div>
            </div>
          </div>

          ${evaluacionData.tipo === "Evaluación 360" && resultadosData.resultadosPorRol && resultadosData.resultadosPorRol.length > 0 ? `
            <div class="section-title">Resultados por Grupo de Evaluadores</div>
            <p style="margin-bottom: 20px; color: #64748b; font-size: 14px;">
              La evaluación 360° recopila feedback desde múltiples perspectivas para ofrecer una visión integral del desempeño.
            </p>
            ${resultadosData.resultadosPorRol.map((resultado: any) => `
              <div class="result-item">
                <div class="result-info">
                  <div class="result-name">${resultado.rol}</div>
                  <div class="result-desc">${resultado.evaluadores} evaluador${resultado.evaluadores !== 1 ? 'es' : ''} ${resultado.completado ? '• Completado' : '• En proceso'}</div>
                  <div class="progress-bar">
                    <div class="progress-fill" style="width: ${(resultado.puntuacion / resultado.maxPuntuacion) * 100}%; background: linear-gradient(90deg, ${getPuntuacionColor(resultado.puntuacion, resultado.maxPuntuacion)} 0%, ${getPuntuacionColor(resultado.puntuacion, resultado.maxPuntuacion)} 100%);"></div>
                  </div>
                </div>
                <div class="result-score" style="color: ${getPuntuacionColor(resultado.puntuacion, resultado.maxPuntuacion)}">
                  ${resultado.puntuacion.toFixed(2)}/${resultado.maxPuntuacion}
                  ${resultado.puntuacion > 4.5 ? '<span class="star">⭐</span>' : ''}
                </div>
              </div>
            `).join('')}
          ` : ''}

          ${resultadosData.resultadosPorCategoria && resultadosData.resultadosPorCategoria.length > 0 ? `
            <div class="section-title">${evaluacionData.tipo === "Por Competencias" ? "Resultados por Competencia" : "Resultados por Objetivo"}</div>
            <p style="margin-bottom: 20px; color: #64748b; font-size: 14px;">
              ${evaluacionData.tipo === "Por Competencias" 
                ? "Desglose detallado del desempeño en cada competencia evaluada." 
                : "Desglose detallado del cumplimiento de cada objetivo establecido."}
            </p>
            ${resultadosData.resultadosPorCategoria.map((categoria: any) => `
              <div class="result-item">
                <div class="result-info">
                  <div class="result-name">${categoria.nombre}</div>
                  ${categoria.peso ? `<div class="result-desc">Peso: ${categoria.peso}%</div>` : ''}
                  ${categoria.comentarios ? `<div class="result-desc" style="margin-top: 4px;">${categoria.comentarios}</div>` : ''}
                  <div class="progress-bar">
                    <div class="progress-fill" style="width: ${(categoria.puntuacion / categoria.maxPuntuacion) * 100}%; background: linear-gradient(90deg, ${getPuntuacionColor(categoria.puntuacion, categoria.maxPuntuacion)} 0%, ${getPuntuacionColor(categoria.puntuacion, categoria.maxPuntuacion)} 100%);"></div>
                  </div>
                </div>
                <div class="result-score" style="color: ${getPuntuacionColor(categoria.puntuacion, categoria.maxPuntuacion)}">
                  ${categoria.puntuacion.toFixed(2)}/${categoria.maxPuntuacion}
                  ${categoria.puntuacion > 4.5 ? '<span class="star">⭐</span>' : ''}
                </div>
              </div>
            `).join('')}
          ` : ''}

          ${resultadosData.comentarioGeneral ? `
            <div class="section-title">Comentario General</div>
            <div class="analysis-box">
              <h3>Observaciones y Comentarios</h3>
              <p>${resultadosData.comentarioGeneral}</p>
            </div>
          ` : ''}

          ${resultadosData.recomendaciones && resultadosData.recomendaciones.length > 0 ? `
            <div class="section-title">Recomendaciones de Cursos</div>
            <div class="recommendations-box">
              <h3>Sugerencias para el Desarrollo Profesional</h3>
              <ul>
                ${resultadosData.recomendaciones.map((rec: string) => `<li>${rec}</li>`).join('')}
              </ul>
            </div>
          ` : ''}

          <div class="footer">
            <p>Este informe es confidencial y debe ser utilizado únicamente con fines de evaluación profesional.</p>
            <p>Generado el ${new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })} a las ${new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}</p>
          </div>
        </body>
        </html>
      `;

      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(htmlContent);
        printWindow.document.close();
        printWindow.onload = () => printWindow.print();
      }

      toast({
        title: "PDF Generado",
        description: "El archivo PDF se está preparando para imprimir.",
      })
    } catch (error) {
      console.error("Error al generar PDF:", error)
      toast({
        title: "Error",
        description: "No se pudo generar el PDF. Por favor, intente nuevamente.",
        variant: "destructive",
      })
    }
  }, [resultadosData, evaluacionData, toast])

  const getTipoIcon = () => {
    switch (evaluacionData.tipo) {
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

  return (
    <div className="space-y-6">
      {/* Header Principal */}
      <Card>
        <CardContent className="pt-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-blue-500 to-sky-600 flex items-center justify-center shadow-lg">
                  {getTipoIcon()}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold tracking-tight">{evaluacionData.tipo}</h1>
              <Badge
                variant="outline"
                className={
                  evaluacionData.estado === "Pendiente"
                        ? "bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-950 dark:text-yellow-400 dark:border-yellow-800"
                        : "bg-green-50 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-400 dark:border-green-800"
                }
              >
                {evaluacionData.estado}
              </Badge>
            </div>
                <p className="text-muted-foreground text-base mb-4">
                  Evaluado: {evaluacionData.empleado} • {evaluacionData.departamento}
                </p>
                
                {/* Grid de información */}
                <div className={`grid grid-cols-1 md:grid-cols-4 ${evaluacionData.tipo === "Evaluación 360" && "lg:grid-cols-7"} gap-4 pt-4 border-t border-gray-200 dark:border-gray-800`}>
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Fecha de Evaluación</p>
                    <p className="text-sm font-semibold">{evaluacionData.fecha}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Fecha de Cierre</p>
                    <p className="text-sm font-semibold">{evaluacionData.fechaCierre || "N/A"}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Puesto</p>
                    <p className="text-sm font-semibold">{evaluacionData.puesto}</p>
                  </div>
                  {evaluacionData.tipo !== "Evaluación 360" && (
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Evaluador</p>
                      <p className="text-sm font-semibold">{evaluacionData.evaluador}</p>
                    </div>
                  )}
                  {evaluacionData.tipo === "Evaluación 360" && "evaluadores360" in evaluacionData && evaluacionData.evaluadores360 && (
                    <>
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Supervisores</p>
                        <p className="text-sm font-semibold">
                          {evaluacionData.evaluadores360.supervisores.slice(0, 3).join(", ")}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Autoevaluador</p>
                        <p className="text-sm font-semibold">
                          {evaluacionData.evaluadores360.autoevaluador[0] || "N/A"}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Colaboradores</p>
                        <p className="text-sm font-semibold">
                          {evaluacionData.evaluadores360.colaboradores.slice(0, 3).join(", ")}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
              </div>
            </div>
          </CardContent>
        </Card>

      {/* Contenido Principal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="pt-6">
              <Tabs defaultValue="evaluacion" className="w-full" onValueChange={setActiveTab} value={activeTab}>
                <TabsList className="grid w-full grid-cols-2 mb-6 bg-gray-100 dark:bg-gray-800">
                  <TabsTrigger 
                    value="evaluacion"
                    className="data-[state=active]:bg-white data-[state=active]:shadow-sm dark:data-[state=active]:bg-gray-900"
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    Evaluación
                  </TabsTrigger>
                  <TabsTrigger 
                    value="resultados"
                    disabled={!evaluacionAplicada && evaluacionData.estado !== "Finalizada"}
                    className="data-[state=active]:bg-white data-[state=active]:shadow-sm dark:data-[state=active]:bg-gray-900 disabled:opacity-50"
                  >
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Resultados
                  </TabsTrigger>
          </TabsList>

                <TabsContent value="evaluacion" className="mt-0">
            <FormularioEvaluacion tipo={evaluacionData.tipo as "Evaluación 360" | "Por Competencias" | "Por Objetivos"} />
          </TabsContent>

                <TabsContent value="resultados" className="mt-0">
            {resultadosData ? (
              <ResultadosEvaluacion
                tipo={evaluacionData.tipo as "Evaluación 360" | "Por Competencias" | "Por Objetivos"}
                resultadoGeneral={resultadosData.resultadoGeneral}
                maxPuntuacion={resultadosData.maxPuntuacion}
                resultadosPorCategoria={resultadosData.resultadosPorCategoria}
                resultadosPorRol={resultadosData.resultadosPorRol}
                comentarioGeneral={resultadosData.comentarioGeneral}
                recomendaciones={resultadosData.recomendaciones}
                nombreEmpleado={evaluacionData.empleado}
                cargo={evaluacionData.puesto}
                unidad={evaluacionData.unidad}
              />
            ) : (
              <ResultadosEvaluacion
                tipo={evaluacionData.tipo as "Evaluación 360" | "Por Competencias" | "Por Objetivos"}
                nombreEmpleado={evaluacionData.empleado}
                cargo={evaluacionData.puesto}
                unidad={evaluacionData.unidad}
              />
            )}
          </TabsContent>
        </Tabs>
            </CardContent>
          </Card>
      </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
          <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
                  <ClipboardCheck className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold">Acciones</h3>
              </div>
            <div className="space-y-3">
              <Button 
                className="w-full flex items-center gap-2 justify-center"
                onClick={handleAplicarEvaluacion}
              >
                <ClipboardCheck className="h-4 w-4" />
                Aplicar Evaluación
              </Button>
              <Button 
                variant="outline" 
                className="w-full flex items-center gap-2 justify-center"
                  onClick={handleVerResultados}
                  disabled={!evaluacionAplicada && evaluacionData.estado !== "Finalizada"}
              >
                <FileText className="h-4 w-4" />
                Ver resultados
              </Button>
              <Button 
                variant="outline" 
                className="w-full flex items-center gap-2 justify-center"
                  disabled={!resultadosData}
                  onClick={handleExportarPDF}
              >
                <Download className="h-4 w-4" />
                Exportar PDF
              </Button>
            </div>
          </CardContent>
        </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold">
                  {evaluacionData.tipo === "Evaluación 360" ? "Progreso de Evaluación" : "Resumen de Evaluación"}
                </h3>
              </div>
              <ProgresoEvaluacion
                tipo={evaluacionData.tipo as "Evaluación 360" | "Por Competencias" | "Por Objetivos"}
                totalPreguntas={progresoData.totalPreguntas}
                preguntasRespondidas={progresoData.preguntasRespondidas}
                progresoPorCategoria={progresoData.progresoPorCategoria}
                progresoPorRol={progresoData.progresoPorRol}
              />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Modales */}
      {evaluacionData.tipo === "Evaluación 360" && (
        <SeleccionarEvaluador360Modal
          open={showSeleccionarEvaluador}
          onOpenChange={setShowSeleccionarEvaluador}
          evaluado={{
            id: id,
            nombre: evaluacionData.empleado,
          }}
          evaluadores={evaluadores360}
          onSeleccionar={handleSeleccionarEvaluador}
        />
      )}

      {evaluadorSeleccionado && (
        <AplicarEvaluacionWizard
          open={showAplicarWizard}
          onOpenChange={setShowAplicarWizard}
          evaluacionId={id}
          tipoEvaluacion={evaluacionData.tipo as "Evaluación 360" | "Por Competencias" | "Por Objetivos"}
          evaluado={{
            id: id,
            nombre: evaluacionData.empleado,
            puesto: evaluacionData.puesto,
            departamento: evaluacionData.departamento,
            sucursal: evaluacionData.sucursal,
            unidad: evaluacionData.unidad,
          }}
          evaluador={evaluadorSeleccionado}
          plantillaId={plantilla?.id}
          onComplete={handleEvaluacionCompletada}
        />
      )}

      <VerEvaluacionCompletaModal
        open={showVerCompleta}
        onOpenChange={setShowVerCompleta}
        evaluacionId={id}
        tipoEvaluacion={evaluacionData.tipo as "Evaluación 360" | "Por Competencias" | "Por Objetivos"}
        evaluado={{
          id: id,
          nombre: evaluacionData.empleado,
          puesto: evaluacionData.puesto,
          departamento: evaluacionData.departamento,
          sucursal: evaluacionData.sucursal,
          unidad: evaluacionData.unidad,
        }}
        evaluador={evaluadorSeleccionado || undefined}
        plantillaId={plantilla?.id}
        resultadosData={resultadosData || undefined}
        respuestas={respuestasGuardadas}
      />
    </div>
  )
}
