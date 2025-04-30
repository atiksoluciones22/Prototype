"use client"

import type React from "react"

import { DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  Calendar,
  Home,
  Clock,
  CheckCircle,
  XCircle,
  Download,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Plus,
  Tag,
  FileText,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Importar el nuevo componente de acción de edición
import { EditSolicitudAction } from "./solicitudes-table-edit-action"

// First, update the imports at the top of the file to include our new modal components
import {
  ApprovalModal,
  ApprovalConfirmationModal,
  ApprovalSuccessModal,
  RejectionModal,
  RejectionConfirmationModal,
  RejectionSuccessModal,
} from "./modals/approval-flow-modals"

// First, add the import for the employee details modal at the top of the file
import { EmployeeDetailsModal } from "./modals/employee-details-modal"

// Importar el utilitario de íconos al principio del archivo
import { getSolicitudIcon } from "@/utils/solicitud-icons"

// Importa el hook useMobile:
import { useMobile } from "@/hooks/use-mobile"
import { useUserRole } from "../sidebar"

// Datos de ejemplo
const solicitudesData = [
  {
    id: "1",
    tipo: "Vacaciones",
    icon: Calendar,
    empleado: "María Rodríguez",
    departamento: "Recepción",
    fecha: "15/03/2025",
    periodo: "01/04/2025 - 15/04/2025",
    empresa: "Grupo Puntacana",
    sucursal: "Puntacana Resort & Club",
    estado: "Pendiente",
  },
  {
    id: "2",
    tipo: "Cambio Alojamiento",
    icon: Home,
    empleado: "Luis Morales",
    departamento: "Mantenimiento",
    fecha: "10/03/2025",
    periodo: "01/04/2025 - N/A",
    empresa: "Grupo Barceló",
    sucursal: "Barceló Bávaro Palace",
    estado: "Aprobada",
  },
  {
    id: "3",
    tipo: "Uniformes",
    icon: Tag,
    empleado: "Pedro Almonte",
    departamento: "Restaurante",
    fecha: "14/03/2025",
    periodo: "N/A",
    empresa: "Meliá Hotels",
    sucursal: "Meliá Caribe Beach",
    estado: "Rechazada",
  },
  {
    id: "4",
    tipo: "Permiso",
    icon: Clock,
    empleado: "Julia Hernández",
    departamento: "Spa",
    fecha: "13/03/2025",
    periodo: "20/03/2025 - 22/03/2025",
    empresa: "AM Resorts",
    sucursal: "Secrets Cap Cana",
    estado: "Pendiente",
  },
  {
    id: "5",
    tipo: "Licencia Médica",
    icon: FileText,
    empleado: "Roberto Sánchez",
    departamento: "Atención al Cliente",
    fecha: "16/03/2025",
    periodo: "18/03/2025 - 25/03/2025",
    empresa: "Grupo Piñero",
    sucursal: "Bahia Principe Grand La Romana",
    estado: "Aprobada",
  },
  {
    id: "6",
    tipo: "Vacaciones",
    icon: Calendar,
    empleado: "Carlos Jiménez",
    departamento: "Cocina",
    fecha: "12/03/2025",
    periodo: "05/04/2025 - 20/04/2025",
    empresa: "Hard Rock Hotels",
    sucursal: "Hard Rock Punta Cana",
    estado: "Rechazada",
  },
  {
    id: "7",
    tipo: "Permiso",
    icon: Clock,
    empleado: "Ana Martínez",
    departamento: "Administración",
    fecha: "08/03/2025",
    periodo: "15/03/2025 - 16/03/2025",
    empresa: "Grupo Coral Hospitality",
    sucursal: "Coral Hospitality Santo Domingo",
    estado: "Pendiente",
  },
  {
    id: "8",
    tipo: "Vacaciones",
    icon: Calendar,
    empleado: "Jorge Pérez",
    departamento: "Seguridad",
    fecha: "05/03/2025",
    periodo: "10/04/2025 - 25/04/2025",
    empresa: "RIU Hotels & Resorts",
    sucursal: "RIU Palace Punta Cana",
    estado: "Aprobada",
  },
  {
    id: "9",
    tipo: "Licencia Médica",
    icon: FileText,
    empleado: "Laura Gómez",
    departamento: "Recepción",
    fecha: "18/03/2025",
    periodo: "20/03/2025 - 27/03/2025",
    empresa: "Grupo Excellence",
    sucursal: "Excellence Punta Cana",
    estado: "Rechazada",
  },
  {
    id: "10",
    tipo: "Uniformes",
    icon: Tag,
    empleado: "Miguel Torres",
    departamento: "Restaurante",
    fecha: "20/03/2025",
    periodo: "N/A",
    empresa: "Grupo Iberostar",
    sucursal: "Iberostar Selection Bávaro",
    estado: "Pendiente",
  },
  {
    id: "11",
    tipo: "Cambio Alojamiento",
    icon: Home,
    empleado: "Carmen Díaz",
    departamento: "Spa",
    fecha: "22/03/2025",
    periodo: "01/04/2025 - N/A",
    empresa: "Lopesan Hotel Group",
    sucursal: "Lopesan Costa Bávaro",
    estado: "Aprobada",
  },
  {
    id: "12",
    tipo: "Permiso",
    icon: Clock,
    empleado: "Daniel Ruiz",
    departamento: "Mantenimiento",
    fecha: "25/03/2025",
    periodo: "28/03/2025 - 29/03/2025",
    empresa: "Catalonia Hotels",
    sucursal: "Catalonia Royal Bávaro",
    estado: "Rechazada",
  },
  {
    id: "13",
    tipo: "Vacaciones",
    icon: Calendar,
    empleado: "Luisa Fernández",
    departamento: "Animación",
    fecha: "02/04/2025",
    periodo: "15/05/2025 - 30/05/2025",
    empresa: "Be Live Hotels",
    sucursal: "Be Live Collection Punta Cana",
    estado: "Pendiente",
  },
  {
    id: "14",
    tipo: "Licencia Médica",
    icon: FileText,
    empleado: "Ramón Guzmán",
    departamento: "Jardinería",
    fecha: "05/04/2025",
    periodo: "10/04/2025 - 20/04/2025",
    empresa: "Majestic Resorts",
    sucursal: "Majestic Mirage Punta Cana",
    estado: "Aprobada",
  },
  {
    id: "15",
    tipo: "Uniformes",
    icon: Tag,
    empleado: "Patricia Mejía",
    departamento: "Housekeeping",
    fecha: "08/04/2025",
    periodo: "N/A",
    empresa: "Ocean Hotels",
    sucursal: "Ocean Blue & Sand Bávaro",
    estado: "Rechazada",
  },
  {
    id: "16",
    tipo: "Cambio Alojamiento",
    icon: Home,
    empleado: "Francisco Medina",
    departamento: "Recepción",
    fecha: "10/04/2025",
    periodo: "01/05/2025 - N/A",
    empresa: "Viva Wyndham Resorts",
    sucursal: "Viva Wyndham Dominicus Beach",
    estado: "Pendiente",
  },
  {
    id: "17",
    tipo: "Permiso",
    icon: Clock,
    empleado: "Elena Castillo",
    departamento: "Contabilidad",
    fecha: "12/04/2025",
    periodo: "18/04/2025 - 19/04/2025",
    empresa: "Grupo Hodelpa",
    sucursal: "Hodelpa Gran Almirante",
    estado: "Aprobada",
  },
]

const solicitudesEmpleado = [
  {
    id: "1",
    tipo: "Vacaciones",
    icon: Calendar,
    empleado: "María Rodríguez",
    departamento: "Recepción",
    fecha: "15/03/2025",
    periodo: "01/04/2025 - 15/04/2025",
    empresa: "Grupo Puntacana",
    sucursal: "Puntacana Resort & Club",
    estado: "Pendiente",
  },
]


// Modificar la interfaz de props para incluir los filtros
interface SolicitudesTableProps {
  activeTab: string
  filters?: {
    searchTerm: string
    tipoSeleccionado: string[]
    estadoSeleccionado: string[]
  }
}

export default function SolicitudesTable({
  activeTab,
  filters = { searchTerm: "", tipoSeleccionado: [], estadoSeleccionado: [] },
}: SolicitudesTableProps) {
  // Dentro de la función SolicitudesTable, añade la detección de móvil:
  const isMobile = useMobile()
  // Replace the existing confirmDialog state with separate states for each modal
  const [showApprovalModal, setShowApprovalModal] = useState(false)
  const [showApprovalConfirmModal, setShowApprovalConfirmModal] = useState(false)
  const [showApprovalSuccessModal, setShowApprovalSuccessModal] = useState(false)
  const [showRejectionModal, setShowRejectionModal] = useState(false)
  const [showRejectionConfirmModal, setShowRejectionConfirmModal] = useState(false)
  const [showRejectionSuccessModal, setShowRejectionSuccessModal] = useState(false)
  const [selectedSolicitud, setSelectedSolicitud] = useState<{
    id: string
    empleado: string
    tipo: string
  } | null>(null)
  const { isAdmin } = useUserRole()
  const [comentario, setComentario] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const [showExportDialog, setShowExportDialog] = useState(false)
  const [exportOptions, setExportOptions] = useState({
    includeDetails: true,
    includeComments: true,
    format: "excel",
  })

  const [selectedRows, setSelectedRows] = useState<string[]>([])
  const [selectAll, setSelectAll] = useState(false)
  const [showBulkActions, setShowBulkActions] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [comentarioOpcional, setComentarioOpcional] = useState("")
  const maxComentarioLength = 200
  const [showConfirmationModal, setShowConfirmationModal] = useState(false)
  const [showSuccessMessage, setShowSuccessMessage] = useState(false)

  // Add state for the employee modal after the other state declarations (around line 100)
  const [showEmployeeModal, setShowEmployeeModal] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null)
  const [employeeModalOpen, setEmployeeModalOpen] = useState(false)

  const { toast } = useToast()

  // Add state for sorting
  const [sortColumn, setSortColumn] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")

  // Función para calcular días transcurridos desde una fecha en formato DD/MM/YYYY
  const calcularDiasTranscurridos = (fechaString: string): number => {
    const [dia, mes, anio] = fechaString.split("/").map(Number)
    const fechaSolicitud = new Date(anio, mes - 1, dia) // Mes es 0-indexado en JavaScript
    const fechaActual = new Date()

    // Calcular diferencia en milisegundos y convertir a días
    const diferenciaMilisegundos = fechaActual.getTime() - fechaSolicitud.getTime()
    return Math.floor(diferenciaMilisegundos / (1000 * 60 * 60 * 24))
  }

  // Modificar la función de filtrado para incluir los nuevos filtros
  const filteredSolicitudes = (isAdmin ? solicitudesData : solicitudesEmpleado).filter((solicitud) => {
    // Filtro por pestaña activa
    const tabMatch =
      activeTab === "todas"
        ? true
        : activeTab === "pendientes"
          ? solicitud.estado === "Pendiente"
          : activeTab === "aprobadas"
            ? solicitud.estado === "Aprobada"
            : activeTab === "rechazadas"
              ? solicitud.estado === "Rechazada"
              : true

    // Filtro por término de búsqueda
    const searchMatch = !filters.searchTerm
      ? true
      : solicitud.empleado.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        solicitud.tipo.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        solicitud.departamento.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        solicitud.empresa.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        solicitud.sucursal.toLowerCase().includes(filters.searchTerm.toLowerCase())

    // Filtro por tipo de solicitud
    const tipoMatch =
      filters.tipoSeleccionado.length === 0
        ? true
        : filters.tipoSeleccionado.some((tipo) => solicitud.tipo.toLowerCase().includes(tipo.toLowerCase()))

    // Filtro por estado
    const estadoMatch =
      filters.estadoSeleccionado.length === 0 ? true : filters.estadoSeleccionado.includes(solicitud.estado)

    // Combinar todos los filtros
    return tabMatch && searchMatch && tipoMatch && estadoMatch
  })

  // Apply sorting to the filtered data
  const sortedSolicitudes = [...filteredSolicitudes].sort((a, b) => {
    if (!sortColumn) return 0

    let valueA, valueB

    switch (sortColumn) {
      case "tipo":
        valueA = a.tipo
        valueB = b.tipo
        break
      case "id":
        valueA = a.id
        valueB = b.id
        break
      case "empleado":
        // Ordenar primero por empleado y luego por departamento
        valueA = a.empleado + a.departamento
        valueB = b.empleado + b.departamento
        break
      case "periodo":
        valueA = a.periodo
        valueB = b.periodo
        break
      case "empresa":
        valueA = a.empresa
        valueB = b.empresa
        break
      case "diasTranscurridos":
        valueA = calcularDiasTranscurridos(a.fecha)
        valueB = calcularDiasTranscurridos(b.fecha)
        break
      case "estado":
        valueA = a.estado
        valueB = b.estado
        break
      default:
        return 0
    }

    if (valueA < valueB) return sortDirection === "asc" ? -1 : 1
    if (valueA > valueB) return sortDirection === "asc" ? 1 : -1
    return 0
  })

  // Paginación
  const totalPages = Math.ceil(sortedSolicitudes.length / itemsPerPage)
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = (currentPage - 1) * itemsPerPage
  const currentItems = sortedSolicitudes.slice(indexOfFirstItem, indexOfLastItem)

  // Efecto para manejar la selección de todas las filas
  useEffect(() => {
    if (selectAll) {
      setSelectedRows(currentItems.map((item) => item.id))
    } else if (selectedRows.length === currentItems.length) {
      setSelectedRows([])
    }
  }, [selectAll, currentItems])

  // Efecto para mostrar/ocultar acciones en masa
  useEffect(() => {
    setShowBulkActions(selectedRows.length > 0)
  }, [selectedRows])

  // Replace the handleAction function with this new implementation
  const handleAction = (action: "aprobar" | "rechazar", solicitud: (typeof filteredSolicitudes)[0]) => {
    setSelectedSolicitud({
      id: solicitud.id,
      empleado: solicitud.empleado,
      tipo: solicitud.tipo,
    })

    if (action === "aprobar") {
      setShowApprovalModal(true)
    } else {
      setShowRejectionModal(true)
    }
  }

  // Add these new handler functions
  const handleApprovalConfirm = (comentarioText: string) => {
    setComentario(comentarioText)
    setShowApprovalModal(false)
    setShowApprovalConfirmModal(true)
  }

  const handleRejectionConfirm = (comentarioText: string) => {
    if (!comentarioText.trim()) {
      toast({
        title: "Se requiere un comentario",
        description: "Por favor, indique el motivo del rechazo.",
        variant: "destructive",
      })
      return
    }

    setComentario(comentarioText)
    setShowRejectionModal(false)
    setShowRejectionConfirmModal(true)
  }

  const processApproval = () => {
    setIsProcessing(true)

    // Simulación de proceso
    setTimeout(() => {
      setIsProcessing(false)
      setShowApprovalConfirmModal(false)
      setShowApprovalSuccessModal(true)

      // Log the action (for demonstration)
      console.log(`Solicitud ${selectedSolicitud?.id} aprobada. Comentario: ${comentario}`)
    }, 1500)
  }

  const processRejection = () => {
    setIsProcessing(true)

    // Simulación de proceso
    setTimeout(() => {
      setIsProcessing(false)
      setShowRejectionConfirmModal(false)
      setShowRejectionSuccessModal(true)

      // Log the action (for demonstration)
      console.log(`Solicitud ${selectedSolicitud?.id} rechazada. Motivo: ${comentario}`)
    }, 1500)
  }

  const handleApprovalComplete = () => {
    setShowApprovalSuccessModal(false)
    toast({
      title: "Solicitud aprobada",
      description: `La solicitud de ${selectedSolicitud?.tipo.toLowerCase()} ha sido aprobada correctamente.`,
    })
    setSelectedSolicitud(null)
    setComentario("")
  }

  const handleRejectionComplete = () => {
    setShowRejectionSuccessModal(false)
    toast({
      title: "Solicitud rechazada",
      description: `La solicitud de ${selectedSolicitud?.tipo.toLowerCase()} ha sido rechazada correctamente.`,
      variant: "destructive",
    })
    setSelectedSolicitud(null)
    setComentario("")
  }

  const handleBulkAction = (action: "aprobar" | "rechazar") => {
    // Aquí iría la lógica para realizar acciones en masa
    toast({
      title: action === "aprobar" ? "Solicitudes aprobadas" : "Solicitudes rechazadas",
      description: `Se han ${action === "aprobar" ? "aprobado" : "rechazado"} ${selectedRows.length} solicitudes.`,
    })

    // Limpiar selección
    setSelectedRows([])
    setSelectAll(false)
  }

  const confirmAction = () => {
    // Validar comentario para rechazo
    // Aquí iría la lógica para aprobar o rechazar la solicitud
    console.log(
      `Solicitud ${selectedSolicitud?.id} ${selectedSolicitud?.action === "aprobar" ? "aprobada" : "rechazada"}`,
    )

    toast({
      title: selectedSolicitud?.action === "aprobar" ? "Solicitud aprobada" : "Solicitud rechazada",
      description: `La solicitud de ${selectedSolicitud?.tipo?.toLowerCase()} ha sido ${selectedSolicitud?.action === "aprobar" ? "aprobada" : "rechazada"} correctamente.`,
    })
  }

  const handleExport = () => {
    // Simulación de exportación
    toast({
      title: "Exportando datos",
      description: "Preparando archivo para descarga...",
    })

    setTimeout(() => {
      toast({
        title: "Exportación completada",
        description: `Datos exportados en formato ${exportOptions.format.toUpperCase()}.`,
      })
      setShowExportDialog(false)
    }, 1500)
  }

  const handleRowSelect = (id: string) => {
    setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]))
  }

  const handleSelectAllChange = () => {
    setSelectAll(!selectAll)
  }

  // Modificar la función getBadgeStyles para incluir el estado "Aprobada" y "Rechazada"
  const getBadgeStyles = (estado: string) => {
    switch (estado) {
      case "Pendiente":
        return "bg-amber-100 text-amber-800 hover:bg-amber-100 dark:bg-amber-950 dark:text-amber-400 dark:hover:bg-amber-950"
      case "Aprobada":
        return "bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-950 dark:text-green-400 dark:hover:bg-green-950"
      case "Activa":
        return "bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-950 dark:text-green-400 dark:hover:bg-green-950"
      case "Rechazada":
        return "bg-red-100 text-red-800 hover:bg-red-100 dark:bg-red-950 dark:text-red-400 dark:hover:bg-red-950"
      case "Finalizada":
        return "bg-gray-100 text-gray-800 hover:bg-gray-100 dark:bg-gray-950 dark:text-gray-400 dark:hover:bg-gray-950"
      default:
        return "bg-amber-100 text-amber-800 hover:bg-amber-100 dark:bg-amber-950 dark:text-amber-400 dark:hover:bg-amber-950"
    }
  }

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      // Toggle direction if clicking the same column
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      // Set new column and default to ascending
      setSortColumn(column)
      setSortDirection("asc")
    }
  }

  // Add a function to handle employee click after the other handler functions
  const handleEmployeeClick = (solicitud: any) => {
    // Mock employee data based on the solicitud
    const employeeData = {
      id: solicitud.id,
      name: solicitud.empleado,
      // Randomly assign gender for demo purposes
      gender: Math.random() > 0.5 ? "male" : "female",
      photo: "", // Empty photo to test fallback
      status: "Activo",
      company: solicitud.empresa || "Grupo Puntacana",
      branch: solicitud.sucursal || "Puntacana Resort & Club",
      department: solicitud.departamento,
      employeeType: "Fijo",
      position: solicitud.puesto || "Especialista",
      contractDate: "15/01/2022",
      endDate: "",
      chainStartDate: "15/01/2022",
      chainSeniority: "2 años, 3 meses, 15 días",
      contractSeniority: "2 años, 3 meses, 15 días",
    }

    setSelectedEmployee(employeeData)
    setEmployeeModalOpen(true)
  }

  const [comentarioText, setComentarioText] = useState("")
  const [charCount, setCharCount] = useState(0)

  const handleTextChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = event.target.value
    if (text.length <= 500) {
      setComentarioText(text)
      setCharCount(text.length)
    }
  }

  return (
    <>
      {/* Actualiza el contenedor de la tabla para asegurar que tenga scroll horizontal en móviles: */}
      <div className="w-full overflow-x-auto pb-2">
        <table className="w-full border-collapse min-w-[640px]">
          <thead className="bg-gray-50">
            <tr className="border-b border-gray-200">
              <th
                className="text-left py-3 px-4 text-sm font-bold text-gray-700 cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort("id")}
              >
                <div className="flex items-center">
                  Código
                  {sortColumn === "id" && <span className="ml-1">{sortDirection === "asc" ? "↑" : "↓"}</span>}
                </div>
              </th>
              <th
                className="text-left py-3 px-4 text-sm font-bold text-gray-700 min-w-[180px] w-[15%] cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort("tipo")}
              >
                <div className="flex items-center">
                  Tipo
                  {sortColumn === "tipo" && <span className="ml-1">{sortDirection === "asc" ? "↑" : "↓"}</span>}
                </div>
              </th>
              <th
                className="text-left py-3 px-4 text-sm font-bold text-gray-700 cursor-pointer hover:bg-gray-100 min-w-[180px] w-[18%]"
                onClick={() => handleSort("empleado")}
              >
                <div className="flex items-center">
                  Empleado
                  {sortColumn === "empleado" && <span className="ml-1">{sortDirection === "asc" ? "↑" : "↓"}</span>}
                </div>
              </th>
              <th
                className="text-left py-3 px-4 text-sm font-bold text-gray-700 cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort("periodo")}
              >
                <div className="flex items-center">
                  Período
                  {sortColumn === "periodo" && <span className="ml-1">{sortDirection === "asc" ? "↑" : "↓"}</span>}
                </div>
              </th>
              <th
                className="text-left py-3 px-4 text-sm font-bold text-gray-700 cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort("empresa")}
              >
                <div className="flex items-center">
                  Empresa/Sucursal
                  {sortColumn === "empresa" && <span className="ml-1">{sortDirection === "asc" ? "↑" : "↓"}</span>}
                </div>
              </th>
              <th
                className="text-left py-3 px-4 text-sm font-bold text-gray-700 cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort("diasTranscurridos")}
              >
                <div className="flex items-center">
                  Solicitado:
                  {sortColumn === "diasTranscurridos" && (
                    <span className="ml-1">{sortDirection === "asc" ? "↑" : "↓"}</span>
                  )}
                </div>
              </th>
              <th
                className="text-left py-3 px-4 text-sm font-bold text-gray-700 cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort("estado")}
              >
                <div className="flex items-center">
                  Estado
                  {sortColumn === "estado" && <span className="ml-1">{sortDirection === "asc" ? "↑" : "↓"}</span>}
                </div>
              </th>
              <th className="text-center py-3 px-4 text-sm font-bold text-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.length > 0 ? (
              currentItems.map((solicitud) => (
                <tr key={solicitud.id} className="border-b border-gray-100 hover:bg-gray-50">
                  {/* Ajusta el tamaño de texto en las celdas para móviles: */}
                  <td className="px-3 py-2 border-b text-xs sm:text-sm">
                    <span className="text-xs font-medium text-gray-500">{solicitud.id.padStart(6, "0")}</span>
                  </td>
                  <td className="px-3 py-2 border-b text-xs sm:text-sm">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center">
                        {(() => {
                          const IconComponent = getSolicitudIcon(solicitud.tipo)
                          return <IconComponent size={20} className="text-blue-600" />
                        })()}
                      </div>
                      <div className="ml-3 flex flex-col">
                        <span className="font-medium">{solicitud.tipo}</span>
                        <span className="text-xs text-gray-400">{solicitud.fecha}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-2 border-b text-xs sm:text-sm">
                    <div className="flex flex-col">
                      <span
                        className="font-medium cursor-pointer hover:text-blue-600 hover:underline"
                        onClick={() => handleEmployeeClick(solicitud)}
                      >
                        {solicitud.empleado}
                      </span>
                      <span className="text-xs text-gray-500">Código {solicitud.id.padStart(3, "0")}</span>
                      <span className="text-xs text-gray-500">{solicitud.departamento}</span>
                    </div>
                  </td>
                  <td className="px-3 py-2 border-b text-xs sm:text-sm text-left">
                    {solicitud.periodo.includes("-") ? solicitud.periodo.replace(" - ", " al ") : solicitud.periodo}
                  </td>
                  <td className="px-3 py-2 border-b text-xs sm:text-sm">
                    <div className="flex flex-col">
                      <span className="text-gray-700">{solicitud.empresa}</span>
                      <span className="text-xs text-gray-500">{solicitud.sucursal}</span>
                    </div>
                  </td>
                  <td className="px-3 py-2 border-b text-xs sm:text-sm">
                    hace {calcularDiasTranscurridos(solicitud.fecha)} días
                  </td>
                  <td className="px-3 py-2 border-b text-xs sm:text-sm">
                    <div
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent ${getBadgeStyles(solicitud.estado)}`}
                    >
                      {solicitud.estado}
                    </div>
                  </td>
                  <td className="px-3 py-2 border-b text-xs sm:text-sm">
                    <div className="flex items-center gap-2 justify-end">
                      <Button variant="outline" size="sm" asChild className="h-8 [&_svg]:size-3">
                        <Link href={`/solicitudes/${solicitud.id}`} state={{ tipoSolicitud: solicitud.tipo }}>
                          Ver detalles
                          <ArrowRight size={16} className="ml-1" />
                        </Link>
                      </Button>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="icon" className="h-8 w-8 [&_svg]:size-3">
                            <Plus size={12} />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" onCloseAutoFocus={(e) => e.preventDefault()}>
                          {solicitud.estado === "Pendiente" ? (
                            <>
                              {
                                isAdmin ?
                                <></> :
                                <EditSolicitudAction
                                  solicitudId={solicitud.id}
                                  tipo={solicitud.tipo.toLowerCase()}
                                  status={solicitud.estado}
                                />
                              }
                              <DropdownMenuItem
                                onClick={() => {
                                  // Simulación de descarga
                                  toast({
                                    title: "Descargando solicitud",
                                    description: "Preparando archivo PDF...",
                                  })
                                  setTimeout(() => {
                                    toast({
                                      title: "Descarga completada",
                                      description: "El archivo se ha descargado correctamente.",
                                    })
                                  }, 1500)
                                }}
                                className="flex items-center cursor-pointer"
                              >
                                <Download size={16} className="mr-2" />
                                Descargar PDF
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              {
                               isAdmin ? 
                                <>
                                  <DropdownMenuItem
                                    onClick={() => handleAction("aprobar", solicitud)}
                                    className="text-green-600 flex items-center cursor-pointer"
                                  >
                                    <CheckCircle size={16} className="mr-2" />
                                    Aprobar solicitud
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() => handleAction("rechazar", solicitud)}
                                    className="text-red-600 flex items-center cursor-pointer"
                                  >
                                    <XCircle size={16} className="mr-2" />
                                    Rechazar solicitud
                                  </DropdownMenuItem>
                                </> : <></>
                              }
                            </>
                          ) : (
                            <DropdownMenuItem
                              onClick={() => {
                                // Simulación de descarga
                                toast({
                                  title: "Descargando solicitud",
                                  description: "Preparando archivo PDF...",
                                })
                                setTimeout(() => {
                                  toast({
                                    title: "Descarga completada",
                                    description: "El archivo se ha descargado correctamente.",
                                  })
                                }, 1500)
                              }}
                              className="flex items-center cursor-pointer"
                            >
                              <Download size={16} className="mr-2" />
                              Descargar PDF
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={10} className="py-6 text-center text-gray-500">
                  No hay solicitudes {activeTab} para mostrar
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col sm:flex-row items-center mt-4 gap-2 sm:gap-4">
        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
          <span className="text-xs sm:text-sm text-gray-500 whitespace-nowrap">
            {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, sortedSolicitudes.length)} de {sortedSolicitudes.length}
          </span>

          <Select
            value={itemsPerPage.toString()}
            onValueChange={(value) => {
              setItemsPerPage(Number.parseInt(value))
              setCurrentPage(1)
            }}
          >
            <SelectTrigger className="w-[80px] h-8 text-xs">
              <SelectValue placeholder="Filas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1 hidden sm:block"></div>

        <div className="flex items-center gap-1 sm:gap-2 w-full sm:w-auto justify-center sm:justify-end mt-2 sm:mt-0">
          <nav className="flex items-center gap-1">
            {/* First page button */}
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-9"
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1 || totalPages === 0}
              title="Primera página"
            >
              <ChevronsLeft size={16} />
            </Button>

            {/* Previous page button */}
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1 || totalPages === 0}
              title="Página anterior"
            >
              <ChevronLeft size={16} />
            </Button>

            {/* Page numbers */}
            <div className="hidden sm:flex items-center gap-1">
              {Array.from({ length: totalPages }).map((_, index) => {
                const pageNumber = index + 1

                // Show first page, last page, current page, and pages around current page
                if (
                  pageNumber === 1 ||
                  pageNumber === totalPages ||
                  (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                ) {
                  return (
                    <Button
                      key={pageNumber}
                      variant={currentPage === pageNumber ? "default" : "outline"}
                      size="icon"
                      className={`h-8 w-8 ${currentPage === pageNumber ? "bg-blue-600 text-white hover:bg-blue-700" : ""}`}
                      onClick={() => setCurrentPage(pageNumber)}
                      disabled={totalPages === 0}
                    >
                      {pageNumber}
                    </Button>
                  )
                }

                // Show ellipsis for skipped pages
                if (
                  (pageNumber === 2 && currentPage > 3) ||
                  (pageNumber === totalPages - 1 && currentPage < totalPages - 2)
                ) {
                  return (
                    <span key={pageNumber} className="px-1 text-gray-500">
                      ...
                    </span>
                  )
                }

                return null
              })}
            </div>

            {/* Mobile page indicator */}
            <span className="text-sm text-gray-500 sm:hidden px-1">
              {currentPage}/{Math.max(1, totalPages)}
            </span>

            {/* Next page button */}
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages || totalPages === 0}
              title="Página siguiente"
            >
              <ChevronRight size={16} />
            </Button>

            {/* Last page button */}
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 hidden sm:flex"
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages || totalPages === 0}
              title="Última página"
            >
              <ChevronsRight size={16} />
            </Button>
          </nav>
        </div>
      </div>

      {/* Replace the existing Dialog components at the bottom of the file with these new components */}
      {selectedSolicitud && (
        <>
          <ApprovalModal
            open={showApprovalModal}
            onOpenChange={setShowApprovalModal}
            onConfirm={handleApprovalConfirm}
            solicitudTipo={selectedSolicitud.tipo}
            empleado={selectedSolicitud.empleado}
            comentario={comentarioText}
            charCount={charCount}
            handleTextChange={handleTextChange}
          />

          <ApprovalConfirmationModal
            open={showApprovalConfirmModal}
            onOpenChange={setShowApprovalConfirmModal}
            onConfirm={processApproval}
            isProcessing={isProcessing}
          />

          <ApprovalSuccessModal
            open={showApprovalSuccessModal}
            onOpenChange={setShowApprovalSuccessModal}
            onAccept={handleApprovalComplete}
          />

          <RejectionModal
            open={showRejectionModal}
            onOpenChange={setShowRejectionModal}
            onConfirm={handleRejectionConfirm}
            solicitudTipo={selectedSolicitud.tipo}
            empleado={selectedSolicitud.empleado}
          />

          <RejectionConfirmationModal
            open={showRejectionConfirmModal}
            onOpenChange={setShowRejectionConfirmModal}
            onConfirm={processRejection}
            isProcessing={isProcessing}
          />

          <RejectionSuccessModal
            open={showRejectionSuccessModal}
            onOpenChange={setShowRejectionSuccessModal}
            onAccept={handleRejectionComplete}
          />
        </>
      )}
      <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Exportar solicitudes</DialogTitle>
            <DialogDescription>Seleccione las opciones para exportar las solicitudes {activeTab}.</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="includeDetails"
                checked={exportOptions.includeDetails}
                onCheckedChange={(checked) => setExportOptions((prev) => ({ ...prev, includeDetails: !!checked }))}
              />
              <Label htmlFor="includeDetails">Incluir detalles completos</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="includeComments"
                checked={exportOptions.includeComments}
                onCheckedChange={(checked) => setExportOptions((prev) => ({ ...prev, includeComments: !!checked }))}
              />
              <Label htmlFor="includeComments">Incluir comentarios</Label>
            </div>

            <div className="space-y-2">
              <Label>Formato de exportación</Label>
              <RadioGroup
                value={exportOptions.format}
                onValueChange={(value) => setExportOptions((prev) => ({ ...prev, format: value }))}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="excel" id="excel" />
                  <Label htmlFor="excel">Excel (.xlsx)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="csv" id="csv" />
                  <Label htmlFor="csv">CSV (.csv)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="pdf" id="pdf" />
                  <Label htmlFor="pdf">PDF (.pdf)</Label>
                </div>
              </RadioGroup>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowExportDialog(false)}>
              Cancelar
            </Button>
            <Button onClick={handleExport}>
              <Download className="mr-2 h-4 w-4" />
              Exportar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <EmployeeDetailsModal open={employeeModalOpen} onOpenChange={setEmployeeModalOpen} employee={selectedEmployee} />
    </>
  )
}
