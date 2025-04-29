"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  CheckCircle,
  Calendar,
  PenLine,
  TrendingUp,
  BarChart3,
  Target,
  ChevronsLeft,
  ChevronsRight,
  Plus,
  CheckSquare,
  AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

// Datos de ejemplo
const evaluaciones360 = [
  {
    id: "1",
    tipo: "Evaluación 360",
    empleado: "Roberto Sánchez",
    departamento: "Atención al Cliente",
    sucursal: "Central",
    ubicacion: "Piso 2",
    unidad: "Servicio",
    fecha: "20/03/2023",
    responsable: "Carlos Méndez",
    resultado: "N/A",
    estado: "Pendiente",
  },
  {
    id: "2",
    tipo: "Evaluación 360",
    empleado: "Diana Torres",
    departamento: "Recepción",
    sucursal: "Norte",
    ubicacion: "Lobby",
    unidad: "Atención",
    fecha: "22/03/2023",
    responsable: "María López",
    resultado: "N/A",
    estado: "Pendiente",
  },
  {
    id: "3",
    tipo: "Evaluación 360",
    empleado: "Carlos Méndez",
    departamento: "Restaurante",
    sucursal: "Central",
    ubicacion: "Piso 1",
    unidad: "Alimentos",
    fecha: "15/02/2023",
    responsable: "Javier Rodríguez",
    resultado: "85/100",
    estado: "Finalizada",
  },
  {
    id: "4",
    tipo: "Evaluación 360",
    empleado: "Ana Jiménez",
    departamento: "Limpieza",
    sucursal: "Sur",
    ubicacion: "Todos los pisos",
    unidad: "Mantenimiento",
    fecha: "10/02/2023",
    responsable: "Patricia Morales",
    resultado: "78/100",
    estado: "Finalizada",
  },
  {
    id: "9",
    tipo: "Evaluación 360",
    empleado: "Miguel Ángel Pérez",
    departamento: "Cocina",
    sucursal: "Este",
    ubicacion: "Piso 1",
    unidad: "Preparación",
    fecha: "05/04/2023",
    responsable: "Laura Martínez",
    resultado: "N/A",
    estado: "Pendiente",
  },
  {
    id: "10",
    tipo: "Evaluación 360",
    empleado: "Sofía Ramírez",
    departamento: "Bar",
    sucursal: "Central",
    ubicacion: "Piso 2",
    unidad: "Bebidas",
    fecha: "12/04/2023",
    responsable: "Ricardo Gómez",
    resultado: "92/100",
    estado: "Finalizada",
  },
  {
    id: "11",
    tipo: "Evaluación 360",
    empleado: "Javier Moreno",
    departamento: "Seguridad",
    sucursal: "Norte",
    ubicacion: "Entrada Principal",
    unidad: "Vigilancia",
    fecha: "18/04/2023",
    responsable: "Carmen Vega",
    resultado: "N/A",
    estado: "Pendiente",
  },
  {
    id: "12",
    tipo: "Evaluación 360",
    empleado: "Lucía Fernández",
    departamento: "Spa",
    sucursal: "Sur",
    ubicacion: "Piso 3",
    unidad: "Masajes",
    fecha: "25/03/2023",
    responsable: "Daniel Torres",
    resultado: "88/100",
    estado: "Finalizada",
  },
  {
    id: "13",
    tipo: "Evaluación 360",
    empleado: "Eduardo Martín",
    departamento: "Mantenimiento",
    sucursal: "Este",
    ubicacion: "Todos los pisos",
    unidad: "Técnica",
    fecha: "02/04/2023",
    responsable: "Isabel Ruiz",
    resultado: "N/A",
    estado: "Pendiente",
  },
  {
    id: "14",
    tipo: "Evaluación 360",
    empleado: "Marina López",
    departamento: "Eventos",
    sucursal: "Central",
    ubicacion: "Salón Principal",
    unidad: "Coordinación",
    fecha: "08/04/2023",
    responsable: "Pablo Sánchez",
    resultado: "79/100",
    estado: "Finalizada",
  },
  {
    id: "15",
    tipo: "Evaluación 360",
    empleado: "Alejandro Díaz",
    departamento: "Administración",
    sucursal: "Norte",
    ubicacion: "Piso 4",
    unidad: "Finanzas",
    fecha: "15/04/2023",
    responsable: "Elena Castro",
    resultado: "N/A",
    estado: "Pendiente",
  },
  {
    id: "16",
    tipo: "Evaluación 360",
    empleado: "Carmen Ortiz",
    departamento: "Recursos Humanos",
    sucursal: "Central",
    ubicacion: "Piso 3",
    unidad: "Selección",
    fecha: "20/04/2023",
    responsable: "Manuel Vargas",
    resultado: "95/100",
    estado: "Finalizada",
  },
]

const evaluacionesCompetencias = [
  {
    id: "5",
    tipo: "Por Competencias",
    empleado: "Luis Ramírez",
    departamento: "Recursos Humanos",
    sucursal: "Central",
    ubicacion: "Piso 3",
    unidad: "Selección",
    fecha: "25/03/2023",
    responsable: "Supervisor",
    resultado: "N/A",
    estado: "Pendiente",
  },
  {
    id: "6",
    tipo: "Por Competencias",
    empleado: "María González",
    departamento: "Contabilidad",
    sucursal: "Central",
    ubicacion: "Piso 4",
    unidad: "Finanzas",
    fecha: "18/03/2023",
    responsable: "Auto-evaluación",
    resultado: "92/100",
    estado: "Finalizada",
  },
  {
    id: "17",
    tipo: "Por Competencias",
    empleado: "Roberto Blanco",
    departamento: "Marketing",
    sucursal: "Norte",
    ubicacion: "Piso 2",
    unidad: "Digital",
    fecha: "05/04/2023",
    responsable: "Supervisor",
    resultado: "N/A",
    estado: "Pendiente",
  },
  {
    id: "18",
    tipo: "Por Competencias",
    empleado: "Laura Soto",
    departamento: "Ventas",
    sucursal: "Este",
    ubicacion: "Piso 1",
    unidad: "Corporativo",
    fecha: "10/04/2023",
    responsable: "Auto-evaluación",
    resultado: "87/100",
    estado: "Finalizada",
  },
  {
    id: "19",
    tipo: "Por Competencias",
    empleado: "Carlos Vega",
    departamento: "Tecnología",
    sucursal: "Central",
    ubicacion: "Piso 5",
    unidad: "Desarrollo",
    fecha: "15/04/2023",
    responsable: "Supervisor",
    resultado: "N/A",
    estado: "Pendiente",
  },
  {
    id: "20",
    tipo: "Por Competencias",
    empleado: "Ana Martínez",
    departamento: "Atención al Cliente",
    sucursal: "Sur",
    ubicacion: "Piso 1",
    unidad: "Servicio",
    fecha: "20/04/2023",
    responsable: "Auto-evaluación",
    resultado: "90/100",
    estado: "Finalizada",
  },
  {
    id: "21",
    tipo: "Por Competencias",
    empleado: "Pedro Jiménez",
    departamento: "Logística",
    sucursal: "Norte",
    ubicacion: "Almacén",
    unidad: "Distribución",
    fecha: "25/04/2023",
    responsable: "Supervisor",
    resultado: "N/A",
    estado: "Pendiente",
  },
  {
    id: "22",
    tipo: "Por Competencias",
    empleado: "Sofía Morales",
    departamento: "Compras",
    sucursal: "Central",
    ubicacion: "Piso 3",
    unidad: "Adquisiciones",
    fecha: "01/05/2023",
    responsable: "Auto-evaluación",
    resultado: "85/100",
    estado: "Finalizada",
  },
  {
    id: "23",
    tipo: "Por Competencias",
    empleado: "Miguel Torres",
    departamento: "Calidad",
    sucursal: "Este",
    ubicacion: "Piso 2",
    unidad: "Control",
    fecha: "05/05/2023",
    responsable: "Supervisor",
    resultado: "N/A",
    estado: "Pendiente",
  },
  {
    id: "24",
    tipo: "Por Competencias",
    empleado: "Elena Ruiz",
    departamento: "Administración",
    sucursal: "Sur",
    ubicacion: "Piso 4",
    unidad: "Gestión",
    fecha: "10/05/2023",
    responsable: "Auto-evaluación",
    resultado: "93/100",
    estado: "Finalizada",
  },
  {
    id: "25",
    tipo: "Por Competencias",
    empleado: "Javier Castro",
    departamento: "Legal",
    sucursal: "Central",
    ubicacion: "Piso 6",
    unidad: "Contratos",
    fecha: "15/05/2023",
    responsable: "Supervisor",
    resultado: "N/A",
    estado: "Pendiente",
  },
  {
    id: "26",
    tipo: "Por Competencias",
    empleado: "Carmen López",
    departamento: "Comunicación",
    sucursal: "Norte",
    ubicacion: "Piso 3",
    unidad: "Prensa",
    fecha: "20/05/2023",
    responsable: "Auto-evaluación",
    resultado: "89/100",
    estado: "Finalizada",
  },
]

const evaluacionesObjetivos = [
  {
    id: "7",
    tipo: "Por Objetivos",
    empleado: "Javier López",
    departamento: "Ventas",
    sucursal: "Norte",
    ubicacion: "Piso 1",
    unidad: "Corporativo",
    fecha: "30/03/2023",
    responsable: "Trimestral",
    resultado: "N/A",
    estado: "Pendiente",
  },
  {
    id: "8",
    tipo: "Por Objetivos",
    empleado: "Patricia Morales",
    departamento: "Marketing",
    sucursal: "Central",
    ubicacion: "Piso 3",
    unidad: "Digital",
    fecha: "05/03/2023",
    responsable: "Mensual",
    resultado: "88/100",
    estado: "Finalizada",
  },
  {
    id: "27",
    tipo: "Por Objetivos",
    empleado: "Daniel Fernández",
    departamento: "Comercial",
    sucursal: "Este",
    ubicacion: "Piso 2",
    unidad: "Cuentas Clave",
    fecha: "10/04/2023",
    responsable: "Trimestral",
    resultado: "N/A",
    estado: "Pendiente",
  },
  {
    id: "28",
    tipo: "Por Objetivos",
    empleado: "Lucía Martín",
    departamento: "Desarrollo de Negocio",
    sucursal: "Central",
    ubicacion: "Piso 4",
    unidad: "Expansión",
    fecha: "15/04/2023",
    responsable: "Anual",
    resultado: "92/100",
    estado: "Finalizada",
  },
  {
    id: "29",
    tipo: "Por Objetivos",
    empleado: "Alejandro Sánchez",
    departamento: "Operaciones",
    sucursal: "Sur",
    ubicacion: "Piso 1",
    unidad: "Logística",
    fecha: "20/04/2023",
    responsable: "Mensual",
    resultado: "N/A",
    estado: "Pendiente",
  },
  {
    id: "30",
    tipo: "Por Objetivos",
    empleado: "Marina Díaz",
    departamento: "Finanzas",
    sucursal: "Norte",
    ubicacion: "Piso 5",
    unidad: "Presupuestos",
    fecha: "25/04/2023",
    responsable: "Trimestral",
    resultado: "85/100",
    estado: "Finalizada",
  },
  {
    id: "31",
    tipo: "Por Objetivos",
    empleado: "Pablo Ortiz",
    departamento: "Tecnología",
    sucursal: "Central",
    ubicacion: "Piso 3",
    unidad: "Innovación",
    fecha: "01/05/2023",
    responsable: "Anual",
    resultado: "N/A",
    estado: "Pendiente",
  },
  {
    id: "32",
    tipo: "Por Objetivos",
    empleado: "Isabel Torres",
    departamento: "Recursos Humanos",
    sucursal: "Este",
    ubicacion: "Piso 2",
    unidad: "Desarrollo",
    fecha: "05/05/2023",
    responsable: "Mensual",
    resultado: "90/100",
    estado: "Finalizada",
  },
  {
    id: "33",
    tipo: "Por Objetivos",
    empleado: "Eduardo Ruiz",
    departamento: "Calidad",
    sucursal: "Sur",
    ubicacion: "Piso 1",
    unidad: "Procesos",
    fecha: "10/05/2023",
    responsable: "Trimestral",
    resultado: "N/A",
    estado: "Pendiente",
  },
  {
    id: "34",
    tipo: "Por Objetivos",
    empleado: "Sofía Castro",
    departamento: "Atención al Cliente",
    sucursal: "Norte",
    ubicacion: "Piso 1",
    unidad: "Satisfacción",
    fecha: "15/05/2023",
    responsable: "Mensual",
    resultado: "87/100",
    estado: "Finalizada",
  },
  {
    id: "35",
    tipo: "Por Objetivos",
    empleado: "Miguel Vargas",
    departamento: "Proyectos",
    sucursal: "Central",
    ubicacion: "Piso 4",
    unidad: "Gestión",
    fecha: "20/05/2023",
    responsable: "Trimestral",
    resultado: "N/A",
    estado: "Pendiente",
  },
  {
    id: "36",
    tipo: "Por Objetivos",
    empleado: "Laura Blanco",
    departamento: "Comunicación",
    sucursal: "Este",
    ubicacion: "Piso 3",
    unidad: "Interna",
    fecha: "25/05/2023",
    responsable: "Anual",
    resultado: "94/100",
    estado: "Finalizada",
  },
]

interface EvaluacionTableProps {
  tipo: "360" | "competencias" | "objetivos"
  date?: Date
  viewMode?: "list" | "grid"
}

export function EvaluacionTable({ tipo, date, viewMode = "list" }: EvaluacionTableProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState("10")
  const [showFinalizarModal, setShowFinalizarModal] = useState(false)
  const [selectedEvaluacion, setSelectedEvaluacion] = useState<any>(null)
  const router = useRouter()

  // Función para convertir string de fecha (DD/MM/YYYY) a objeto Date
  const parseDate = (dateString: string): Date => {
    const [day, month, year] = dateString.split("/").map(Number)
    return new Date(year, month - 1, day)
  }

  // Seleccionar los datos según el tipo y filtrar por fecha si es necesario
  const getEvaluaciones = () => {
    let evaluaciones

    switch (tipo) {
      case "360":
        evaluaciones = evaluaciones360
        break
      case "competencias":
        evaluaciones = evaluacionesCompetencias
        break
      case "objetivos":
        evaluaciones = evaluacionesObjetivos
        break
      default:
        evaluaciones = []
    }

    // Aplicar filtro de fecha si hay fecha seleccionada
    if (date) {
      return evaluaciones.filter((evaluacion) => {
        const fechaEvaluacion = parseDate(evaluacion.fecha)
        const year = date.getFullYear()
        const month = date.getMonth()
        const day = date.getDate()

        return (
          fechaEvaluacion.getFullYear() === year &&
          fechaEvaluacion.getMonth() === month &&
          fechaEvaluacion.getDate() === day
        )
      })
    }

    return evaluaciones
  }

  const evaluaciones = getEvaluaciones()

  const handleVerDetalle = (id: string) => {
    router.push(`/evaluacion/${id}`)
  }

  const handleFinalizarEvaluacion = (evaluacion: any) => {
    setSelectedEvaluacion(evaluacion)
    setShowFinalizarModal(true)
  }

  const confirmarFinalizarEvaluacion = () => {
    // Aquí iría la lógica para finalizar la evaluación
    console.log(`Finalizando evaluación ${selectedEvaluacion.id}`)

    // Cerrar el modal
    setShowFinalizarModal(false)

    // Mostrar mensaje de éxito o redirigir si es necesario
    // Por ejemplo, podríamos actualizar el estado de la evaluación localmente
    // o recargar los datos
  }

  // Función para obtener el estilo del badge según el estado
  const getBadgeStyles = (estado: string) => {
    switch (estado) {
      case "Pendiente":
        return "bg-amber-100 text-amber-800 hover:bg-amber-100 dark:bg-amber-950 dark:text-amber-400 dark:hover:bg-amber-950"
      case "Finalizada":
        return "bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-950 dark:text-green-400 dark:hover:bg-green-950"
      case "Rechazada":
        return "bg-red-100 text-red-800 hover:bg-red-100 dark:bg-red-950 dark:text-red-400 dark:hover:bg-red-950"
      default:
        return "bg-amber-100 text-amber-800 hover:bg-amber-100 dark:bg-amber-950 dark:text-amber-400 dark:hover:bg-amber-950"
    }
  }

  return (
    <div className="p-4 bg-white rounded-lg border">
      <div className="overflow-x-auto w-full rounded-md">
        <table className="w-full border-collapse border border-gray-200">
          <thead className="bg-gray-50">
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Código</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700 min-w-[180px] w-[15%]">Tipo</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700 min-w-[180px] w-[18%]">Empleado</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Departamento</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Fecha</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Resultado</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Estado</th>
              <th className="text-center py-3 px-4 text-sm font-bold text-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {evaluaciones.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-6 text-center text-gray-500">
                  No hay evaluaciones disponibles
                </td>
              </tr>
            ) : (
              evaluaciones.map((evaluacion) => (
                <tr key={evaluacion.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-2.5 px-4 text-sm">
                    <span className="text-xs font-medium text-gray-500">{evaluacion.id.padStart(6, "0")}</span>
                  </td>
                  <td className="py-2.5 px-4 text-sm">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-purple-50 flex items-center justify-center">
                        {tipo === "competencias" ? (
                          <BarChart3 size={20} className="text-purple-600" />
                        ) : tipo === "objetivos" ? (
                          <Target size={20} className="text-purple-600" />
                        ) : (
                          <TrendingUp size={20} className="text-purple-600" />
                        )}
                      </div>
                      <div className="ml-3 flex flex-col">
                        <span className="font-medium">{evaluacion.tipo}</span>
                        <span className="text-xs text-gray-400">{evaluacion.fecha}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-sm">
                    <div className="flex flex-col">
                      <span className="font-medium">{evaluacion.empleado}</span>
                      <span className="text-xs text-gray-500">Código {evaluacion.id.padStart(3, "0")}</span>
                      <span className="text-xs text-gray-500">{evaluacion.departamento}</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-sm">{evaluacion.departamento}</td>
                  <td className="py-2.5 px-4 text-sm">{evaluacion.fecha}</td>
                  <td className="py-2.5 px-4 text-sm">{evaluacion.resultado}</td>
                  <td className="py-2.5 px-4">
                    <div
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent ${getBadgeStyles(evaluacion.estado)}`}
                    >
                      {evaluacion.estado}
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-sm">
                    <div className="flex items-center gap-2 justify-end">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleVerDetalle(evaluacion.id)}
                        className="bg-white flex items-center gap-1"
                      >
                        Ver detalles <ChevronRight className="h-4 w-4" />
                      </Button>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="sm" className="bg-white w-8 h-8 p-0">
                            <Plus className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {evaluacion.estado === "Pendiente" && (
                            <DropdownMenuItem
                              className="flex items-center gap-2 cursor-pointer"
                              onClick={() => router.push(`/evaluacion/${evaluacion.id}/aplicar`)}
                            >
                              <CheckCircle className="h-4 w-4" />
                              <span>Aplicar</span>
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem
                            className="flex items-center gap-2 cursor-pointer"
                            onClick={() => router.push(`/evaluacion/${evaluacion.id}/editar`)}
                          >
                            <PenLine className="h-4 w-4" />
                            <span>Editar</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="flex items-center gap-2 cursor-pointer"
                            onClick={() => router.push(`/evaluacion/calendario`)}
                          >
                            <Calendar className="h-4 w-4" />
                            <span>Ver en calendario</span>
                          </DropdownMenuItem>
                          {(evaluacion.estado === "Pendiente" || evaluacion.estado === "Activa") && (
                            <DropdownMenuItem
                              className="flex items-center gap-2 cursor-pointer"
                              onClick={() => handleFinalizarEvaluacion(evaluacion)}
                            >
                              <CheckSquare className="h-4 w-4" />
                              <span>Finalizar Evaluación</span>
                            </DropdownMenuItem>
                          )}
                          {evaluacion.estado === "Finalizada" && (
                            <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
                              <FileText className="h-4 w-4" />
                              <span>Descargar PDF</span>
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col sm:flex-row items-center mt-6 mb-4 gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">
            Mostrando 1-{evaluaciones.length} de {evaluaciones.length} resultados
          </span>
          <Select value={rowsPerPage} onValueChange={(value) => setRowsPerPage(value)}>
            <SelectTrigger className="w-[80px] h-8 text-xs">
              <SelectValue placeholder={rowsPerPage} />
            </SelectTrigger>
            <SelectContent>
              {["10", "25", "50"].map((pageSize) => (
                <SelectItem key={pageSize} value={pageSize}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex-1"></div>
        <div className="flex items-center gap-2 ml-auto">
          <nav className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-9"
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              title="Primera página"
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              title="Página anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="hidden sm:flex items-center gap-1">
              {Array.from({ length: 1 }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={page === currentPage ? "default" : "outline"}
                  size="icon"
                  className={`h-8 w-8 ${page === currentPage ? "bg-blue-600 text-white hover:bg-blue-700" : ""}`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </Button>
              ))}
            </div>
            <span className="text-sm text-gray-500 sm:hidden px-1">{currentPage}/1</span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={true}
              title="Página siguiente"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 hidden sm:flex"
              onClick={() => setCurrentPage(1)}
              disabled={true}
              title="Última página"
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </nav>
        </div>
      </div>

      {/* Modal de confirmación para finalizar evaluación */}
      <Dialog open={showFinalizarModal} onOpenChange={setShowFinalizarModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-amber-500" />
              Confirmar finalización
            </DialogTitle>
            <DialogDescription>
              ¿Estás seguro que deseas finalizar esta evaluación? Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          {selectedEvaluacion && (
            <div className="py-4">
              <div className="flex flex-col space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Evaluación:</span>
                  <span className="text-sm">{selectedEvaluacion.tipo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Empleado:</span>
                  <span className="text-sm">{selectedEvaluacion.empleado}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Departamento:</span>
                  <span className="text-sm">{selectedEvaluacion.departamento}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Fecha:</span>
                  <span className="text-sm">{selectedEvaluacion.fecha}</span>
                </div>
              </div>
            </div>
          )}
          <DialogFooter className="sm:justify-between">
            <Button variant="outline" onClick={() => setShowFinalizarModal(false)}>
              Cancelar
            </Button>
            <Button
              variant="default"
              className="bg-green-600 hover:bg-green-700 text-white"
              onClick={confirmarFinalizarEvaluacion}
            >
              <CheckSquare className="h-4 w-4 mr-2" />
              Finalizar Evaluación
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
