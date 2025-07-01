"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import {
  ArrowRight,
  ChevronsLeft,
  ChevronsRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Plus,
  Download,
  CheckCircle,
  XCircle,
  Eye,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { getSolicitudIcon } from "@/utils/solicitud-icons"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useToast } from "@/hooks/use-toast"

// Importar los modales de aprobación y rechazo
import {
  ApprovalModal,
  ApprovalConfirmationModal,
  ApprovalSuccessModal,
} from "@/components/solicitudes/modals/approval-flow-modals"

import {
  RechazoModal,
  ConfirmacionRechazoModal,
  RechazoExitosoModal,
} from "@/components/solicitudes/modals/rechazo-modals"

// Definir la interfaz DateRange
interface DateRange {
  from: Date | null
  to: Date | null
}

// Modificar la interfaz ColaTableProps para incluir el rango de fechas
interface ColaTableProps {
  activeTab: string
  filters: any
  itemsPerPage: number
  allowedStates: string[]
  dateRange?: DateRange // Añadir esta propiedad
}

// Actualizar la desestructuración de props para incluir dateRange
export default function ColaTable({ activeTab, filters, itemsPerPage, allowedStates, dateRange }: ColaTableProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [recordsPerPage, setRecordsPerPage] = useState(10)
  const { toast } = useToast()

  // Estados para los modales de aprobación
  const [showApprovalModal, setShowApprovalModal] = useState(false)
  const [showApprovalConfirmModal, setShowApprovalConfirmModal] = useState(false)
  const [showApprovalSuccessModal, setShowApprovalSuccessModal] = useState(false)
  const [selectedSolicitud, setSelectedSolicitud] = useState<{
    id: string
    empleado: string
    tipo: string
  } | null>(null)
  const [comentario, setComentario] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  // Estados para los modales de rechazo
  const [showRechazoModal, setShowRechazoModal] = useState(false)
  const [showRechazoConfirmModal, setShowRechazoConfirmModal] = useState(false)
  const [showRechazoSuccessModal, setShowRechazoSuccessModal] = useState(false)
  const [motivoRechazo, setMotivoRechazo] = useState("")

  // Datos de ejemplo
  const solicitudesData = [
    {
      id: "SOL-000001",
      tipo: "Ausencias",
      empleado: "María Rodríguez",
      codigo: "001",
      departamento: "Recepción",
      fecha: "15/03/2025",
      fechaInicio: "01/04/2025",
      fechaFin: "15/04/2025",
      empresa: "Grupo Puntacana",
      sucursal: "Puntacana Resort & Club",
      estado: "Pendiente",
      prioridad: "Alta",
      nivel: "2",
      solicitadoHace: "8 días",
    },
    {
      id: "SOL-000002",
      tipo: "Cambio de posición",
      empleado: "Luis Morales",
      codigo: "002",
      departamento: "Mantenimiento",
      fecha: "10/03/2025",
      fechaInicio: "01/04/2025",
      fechaFin: "N/A",
      empresa: "Grupo Barceló",
      sucursal: "Barceló Bávaro Palace",
      estado: "Aprobada",
      prioridad: "Media",
      nivel: "3",
      solicitadoHace: "18 días",
    },
    {
      id: "SOL-000003",
      tipo: "Suspensiones",
      empleado: "Pedro Almonte",
      codigo: "003",
      departamento: "Restaurante",
      fecha: "14/03/2025",
      fechaInicio: "N/A",
      fechaFin: "N/A",
      empresa: "Meliá Hotels",
      sucursal: "Meliá Caribe Beach",
      estado: "Rechazada",
      prioridad: "Baja",
      nivel: "1",
      solicitadoHace: "5 días",
    },
    {
      id: "SOL-000004",
      tipo: "Cambio de horario",
      empleado: "Julia Hernández",
      codigo: "004",
      departamento: "Spa",
      fecha: "13/03/2025",
      fechaInicio: "20/03/2025",
      fechaFin: "22/03/2025",
      empresa: "AM Resorts",
      sucursal: "Secrets Cap Cana",
      estado: "Pendiente",
      prioridad: "Alta",
      nivel: "1",
      solicitadoHace: "13 días",
    },
    {
      id: "SOL-000005",
      tipo: "Amonestación",
      empleado: "Roberto Sánchez",
      codigo: "005",
      departamento: "Atención al Cliente",
      fecha: "16/03/2025",
      fechaInicio: "18/03/2025",
      fechaFin: "25/03/2025",
      empresa: "Grupo Piñero",
      sucursal: "Bahia Principe Grand La Romana",
      estado: "Pendiente",
      prioridad: "Media",
      nivel: "2",
      solicitadoHace: "16 días",
    },
    {
      id: "SOL-000006",
      tipo: "Salida",
      empleado: "Carlos Jiménez",
      codigo: "006",
      departamento: "Cocina",
      fecha: "12/03/2025",
      fechaInicio: "05/04/2025",
      fechaFin: "20/04/2025",
      empresa: "Hard Rock Hotels",
      sucursal: "Hard Rock Punta Cana",
      estado: "Pendiente",
      prioridad: "Baja",
      nivel: "1",
      solicitadoHace: "3 días",
    },
    {
      id: "SOL-000007",
      tipo: "Cambio de propina",
      empleado: "Ana Martínez",
      codigo: "007",
      departamento: "Administración",
      fecha: "08/03/2025",
      fechaInicio: "15/03/2025",
      fechaFin: "16/03/2025",
      empresa: "Grupo Coral Hospitality",
      sucursal: "Coral Hospitality Santo Domingo",
      estado: "Aprobada",
      prioridad: "Media",
      nivel: "3",
      solicitadoHace: "16 días",
    },
    {
      id: "SOL-000008",
      tipo: "Transferencia",
      empleado: "Jorge Pérez",
      codigo: "008",
      departamento: "Seguridad",
      fecha: "05/03/2025",
      fechaInicio: "10/04/2025",
      fechaFin: "25/04/2025",
      empresa: "RIU Hotels & Resorts",
      sucursal: "RIU Palace Punta Cana",
      estado: "Pendiente",
      prioridad: "Alta",
      nivel: "2",
      solicitadoHace: "16 días",
    },
    {
      id: "SOL-000009",
      tipo: "Vacaciones",
      empleado: "Carmen Díaz",
      codigo: "009",
      departamento: "Recursos Humanos",
      fecha: "18/03/2025",
      fechaInicio: "01/05/2025",
      fechaFin: "15/05/2025",
      empresa: "Grupo Puntacana",
      sucursal: "Puntacana Resort & Club",
      estado: "Pendiente",
      prioridad: "Media",
      nivel: "2",
      solicitadoHace: "4 días",
    },
    {
      id: "SOL-000010",
      tipo: "Licencia Médica",
      empleado: "Miguel Torres",
      codigo: "010",
      departamento: "Contabilidad",
      fecha: "17/03/2025",
      fechaInicio: "20/03/2025",
      fechaFin: "27/03/2025",
      empresa: "Grupo Barceló",
      sucursal: "Barceló Bávaro Palace",
      estado: "Aprobada",
      prioridad: "Alta",
      nivel: "1",
      solicitadoHace: "7 días",
    },
    {
      id: "SOL-000011",
      tipo: "Permiso",
      empleado: "Laura Gómez",
      codigo: "011",
      departamento: "Marketing",
      fecha: "19/03/2025",
      fechaInicio: "22/03/2025",
      fechaFin: "23/03/2025",
      empresa: "Meliá Hotels",
      sucursal: "Meliá Caribe Beach",
      estado: "Rechazada",
      prioridad: "Baja",
      nivel: "3",
      solicitadoHace: "10 días",
    },
    {
      id: "SOL-000012",
      tipo: "Cambio de horario",
      empleado: "Daniel Ramírez",
      codigo: "012",
      departamento: "Ventas",
      fecha: "20/03/2025",
      fechaInicio: "01/04/2025",
      fechaFin: "30/04/2025",
      empresa: "AM Resorts",
      sucursal: "Secrets Cap Cana",
      estado: "Pendiente",
      prioridad: "Media",
      nivel: "2",
      solicitadoHace: "9 días",
    },
    {
      id: "SOL-000013",
      tipo: "Amonestación",
      empleado: "Patricia López",
      codigo: "013",
      departamento: "Limpieza",
      fecha: "21/03/2025",
      fechaInicio: "25/03/2025",
      fechaFin: "25/03/2025",
      empresa: "Grupo Piñero",
      sucursal: "Bahia Principe Grand La Romana",
      estado: "Pendiente",
      prioridad: "Alta",
      nivel: "1",
      solicitadoHace: "6 días",
    },
    {
      id: "SOL-000014",
      tipo: "Ausencias",
      empleado: "Fernando Castro",
      codigo: "014",
      departamento: "Mantenimiento",
      fecha: "22/03/2025",
      fechaInicio: "05/04/2025",
      fechaFin: "10/04/2025",
      empresa: "Hard Rock Hotels",
      sucursal: "Hard Rock Punta Cana",
      estado: "Aprobada",
      prioridad: "Baja",
      nivel: "2",
      solicitadoHace: "5 días",
    },
    {
      id: "SOL-000015",
      tipo: "Cambio de posición",
      empleado: "Sofía Mendoza",
      codigo: "015",
      departamento: "Recepción",
      fecha: "23/03/2025",
      fechaInicio: "01/05/2025",
      fechaFin: "N/A",
      empresa: "Grupo Coral Hospitality",
      sucursal: "Coral Hospitality Santo Domingo",
      estado: "Pendiente",
      prioridad: "Media",
      nivel: "3",
      solicitadoHace: "4 días",
    },
    {
      id: "SOL-000016",
      tipo: "Transferencia",
      empleado: "Javier Ortiz",
      codigo: "016",
      departamento: "Restaurante",
      fecha: "24/03/2025",
      fechaInicio: "15/04/2025",
      fechaFin: "30/04/2025",
      empresa: "RIU Hotels & Resorts",
      sucursal: "RIU Palace Punta Cana",
      estado: "Rechazada",
      prioridad: "Alta",
      nivel: "1",
      solicitadoHace: "3 días",
    },
    {
      id: "SOL-000017",
      tipo: "Salida",
      empleado: "Elena Vargas",
      codigo: "017",
      departamento: "Administración",
      fecha: "25/03/2025",
      fechaInicio: "30/04/2025",
      fechaFin: "30/04/2025",
      empresa: "Grupo Puntacana",
      sucursal: "Puntacana Resort & Club",
      estado: "Pendiente",
      prioridad: "Baja",
      nivel: "2",
      solicitadoHace: "2 días",
    },
  ]

  // Modificar la función filteredSolicitudes para incluir el filtro por fecha
  const filteredSolicitudes = useMemo(() => {
    return solicitudesData.filter((solicitud) => {
      // Asegurar que solo se muestren los estados permitidos
      if (!allowedStates.includes(solicitud.estado)) {
        return false
      }
      console.log("Tab activo", activeTab)

      // Filtro por pestaña activa
      const tabMatch =
        activeTab === "pendientes"
          ? solicitud.estado === "Pendiente"
          : activeTab === "aprobadas"
            ? solicitud.estado === "Aprobada"
            : activeTab === "rechazadas"
              ? solicitud.estado === "Rechazada"
              : activeTab === "mis-aprobaciones"
                ? solicitud.estado === "Aprobada"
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

      // Filtro por prioridad
      const prioridadMatch =
        !filters.prioridadSeleccionada || filters.prioridadSeleccionada.length === 0
          ? true
          : filters.prioridadSeleccionada.includes(solicitud.prioridad)

      // Filtro por rango de fechas
      const dateMatch =
        !dateRange || !dateRange.from
          ? true
          : (() => {
              // Convertir la fecha de la solicitud (formato dd/mm/yyyy) a objeto Date
              const parts = solicitud.fecha.split("/")
              const solicitudDate = new Date(
                Number.parseInt(parts[2]),
                Number.parseInt(parts[1]) - 1,
                Number.parseInt(parts[0]),
              )

              // Verificar si la fecha está dentro del rango
              if (dateRange.to) {
                return solicitudDate >= dateRange.from && solicitudDate <= dateRange.to
              }

              // Si solo hay fecha de inicio, verificar si es igual o posterior
              return solicitudDate >= dateRange.from
            })()

      // Combinar todos los filtros
      return tabMatch && searchMatch && tipoMatch && estadoMatch && prioridadMatch && dateMatch
    })
  }, [activeTab, filters, allowedStates, dateRange])

  // Paginación
  const totalPages = Math.ceil(filteredSolicitudes.length / recordsPerPage)
  const indexOfLastItem = currentPage * recordsPerPage
  const indexOfFirstItem = indexOfLastItem - recordsPerPage
  const currentItems = filteredSolicitudes.slice(indexOfFirstItem, indexOfLastItem)

  const getEstadoBadge = (estado: string) => {
    switch (estado) {
      case "Pendiente":
        return (
          <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-amber-50 text-amber-700 border-amber-200">
            Pendiente
          </div>
        )
      case "Aprobada":
        return (
          <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-green-50 text-green-700 border-green-200">
            Aprobada
          </div>
        )
      case "Rechazada":
        return (
          <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-red-50 text-red-700 border-red-200">
            Rechazada
          </div>
        )
      default:
        return (
          <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
            {estado}
          </div>
        )
    }
  }

  const getPrioridadBadge = (prioridad: string) => {
    switch (prioridad) {
      case "Alta":
        return (
          <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-red-50 text-red-700 border-red-200">
            Alta
          </div>
        )
      case "Media":
        return (
          <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-amber-50 text-amber-700 border-amber-200">
            Media
          </div>
        )
      case "Baja":
        return (
          <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-blue-50 text-blue-700 border-blue-200">
            Baja
          </div>
        )
      default:
        return (
          <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
            {prioridad}
          </div>
        )
    }
  }

  const getTipoIcon = (tipo: string) => {
    const IconComponent = getSolicitudIcon(tipo)
    return <IconComponent size={20} className="text-blue-600" />
  }

  const handleDescargarPDF = (id: string) => {
    toast({
      title: "Descarga iniciada",
      description: `El PDF de la solicitud ${id} se está descargando.`,
      variant: "default",
    })
  }

  // Funciones para el flujo de aprobación
  const handleAprobarSolicitudClick = (solicitud: any) => {
    setSelectedSolicitud({
      id: solicitud.id,
      empleado: solicitud.empleado,
      tipo: solicitud.tipo,
    })
    setShowApprovalModal(true)
  }

  const handleApprovalConfirm = (comentarioText: string) => {
    setComentario(comentarioText)
    setShowApprovalModal(false)
    setShowApprovalConfirmModal(true)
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

  const handleApprovalComplete = () => {
    setShowApprovalSuccessModal(false)
    toast({
      title: "Solicitud aprobada",
      description: `La solicitud de ${selectedSolicitud?.tipo.toLowerCase()} ha sido aprobada correctamente.`,
    })
    setSelectedSolicitud(null)
    setComentario("")
  }

  // Funciones para el flujo de rechazo
  const handleRechazarSolicitudClick = (solicitud: any) => {
    setSelectedSolicitud({
      id: solicitud.id,
      empleado: solicitud.empleado,
      tipo: solicitud.tipo,
    })
    setShowRechazoModal(true)
  }

  const handleRechazoConfirm = (motivoText: string) => {
    setMotivoRechazo(motivoText)
    setShowRechazoModal(false)
    setShowRechazoConfirmModal(true)
  }

  const processRechazo = () => {
    setIsProcessing(true)

    // Simulación de proceso
    setTimeout(() => {
      setIsProcessing(false)
      setShowRechazoConfirmModal(false)
      setShowRechazoSuccessModal(true)

      // Log the action (for demonstration)
      console.log(`Solicitud ${selectedSolicitud?.id} rechazada. Motivo: ${motivoRechazo}`)
    }, 1500)
  }

  const handleRechazoComplete = () => {
    setShowRechazoSuccessModal(false)
    toast({
      title: "Solicitud rechazada",
      description: `La solicitud de ${selectedSolicitud?.tipo?.toLowerCase()} ha sido rechazada.`,
      variant: "destructive",
    })
    setSelectedSolicitud(null)
    setMotivoRechazo("")
  }

  const handleRechazarSolicitud = (id: string) => {
    toast({
      title: "Solicitud rechazada",
      description: `La solicitud ${id} ha sido rechazada.`,
      variant: "destructive",
    })
  }

  // Función para extraer solo la parte numérica del ID
  const getNumericId = (id: string) => {
    // Asumiendo que el formato es "SOL-000001", extraemos solo los números
    return id.split("-")[1] || id
  }

  return (
    <>
      <div className="overflow-x-auto border rounded-md bg-white">
        <table className="w-full border-collapse">
          <thead className="bg-gray-50">
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700 w-[8%]">Código</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700 min-w-[180px] w-[15%]">Tipo</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700 min-w-[180px] w-[18%]">Empleado</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Periodo</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Empresa/Sucursal</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Solicitado</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Nivel</th>
              <th className="text-center py-3 px-4 text-sm font-bold text-gray-700">Estado</th>
              <th className="text-center py-3 px-4 text-sm font-bold text-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((solicitud) => (
              <tr key={solicitud.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-2.5 px-4">
                  <span className="text-xs font-medium text-gray-500">{getNumericId(solicitud.id)}</span>
                </td>
                <td className="py-2.5 px-4 text-sm">
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center">
                      {getTipoIcon(solicitud.tipo)}
                    </div>
                    <div className="ml-3">
                      <div className="font-medium">{solicitud.tipo}</div>
                      <div className="text-xs text-gray-500">{solicitud.fecha}</div>
                    </div>
                  </div>
                </td>
                <td className="py-2.5 px-4 text-sm">
                  <div>
                    <div className="font-medium cursor-pointer text-gray-800 hover:text-blue-600 hover:underline">
                      {solicitud.empleado}
                    </div>
                    <div className="text-xs text-gray-500">Código {solicitud.codigo}</div>
                    <div className="text-xs text-gray-500">{solicitud.departamento}</div>
                  </div>
                </td>
                <td className="py-2.5 px-4 text-sm">
                  {solicitud.fechaInicio !== "N/A" ? `${solicitud.fechaInicio} al ${solicitud.fechaFin}` : "N/A"}
                </td>
                <td className="py-2.5 px-4 text-sm">
                  <div>
                    <div className="font-medium">{solicitud.empresa}</div>
                    <div className="text-xs text-gray-500">{solicitud.sucursal}</div>
                  </div>
                </td>
                <td className="py-2.5 px-4 text-sm">hace {solicitud.solicitadoHace}</td>
                <td className="py-2.5 px-4 text-sm text-center">
                  <div className="flex flex-col items-center">
                    <span className="text-xs text-gray-500">Nivel {solicitud.nivel}</span>
                  </div>
                </td>
                <td className="py-2.5 px-4 text-sm text-center">{getEstadoBadge(solicitud.estado)}</td>
                <td className="py-2.5 px-4 text-sm">
                  <div className="flex items-center gap-2 justify-end">
                    <Button variant="outline" size="sm" asChild className="h-9 rounded-md px-3">
                      <Link href={`/cola-aprobacion/${solicitud.id}`}>
                        Ver detalles
                        <ArrowRight size={16} className="ml-1" />
                      </Link>
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 border border-input bg-background hover:bg-accent hover:text-accent-foreground [&_svg]:size-3"
                        >
                          <Plus />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {solicitud.estado === "Pendiente" ? (
                          <>
                            <div
                              role="menuitem"
                              className="relative select-none gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 flex items-center cursor-pointer"
                              onClick={() => {
                                // Acción de editar
                                window.location.href = `/cola-aprobacion/${solicitud.id}`
                              }}
                            >
                              <Eye className="mr-2" />
                              Editar solicitud
                            </div>
                            <div
                              role="menuitem"
                              className="relative select-none gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 flex items-center cursor-pointer"
                              onClick={() => handleDescargarPDF(solicitud.id)}
                            >
                              <Download className="mr-2" />
                              Descargar PDF
                            </div>
                            <div
                              role="menuitem"
                              className="relative select-none gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 flex items-center cursor-pointer text-green-600"
                              onClick={() => handleAprobarSolicitudClick(solicitud)}
                            >
                              <CheckCircle className="mr-2" />
                              Aprobar solicitud
                            </div>
                            <DropdownMenuItem onClick={() => handleRechazarSolicitudClick(solicitud)}>
                              <XCircle className="mr-2 h-4 w-4 text-red-600" />
                              <span>Rechazar solicitud</span>
                            </DropdownMenuItem>
                          </>
                        ) : (
                          <div
                            role="menuitem"
                            className="relative select-none gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 flex items-center cursor-pointer"
                            onClick={() => handleDescargarPDF(solicitud.id)}
                          >
                            <Download className="mr-2" />
                            Descargar PDF
                          </div>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col sm:flex-row items-center mt-4 gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">
            Mostrando {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredSolicitudes.length)} de{" "}
            {filteredSolicitudes.length} resultados
          </span>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                role="combobox"
                aria-expanded="false"
                aria-autocomplete="none"
                dir="ltr"
                data-state="closed"
                className="flex items-center justify-between rounded-md border border-input bg-background px-3 py-2 ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1 w-[80px] h-8 text-xs"
              >
                <span style={{ pointerEvents: "none" }}>{recordsPerPage}</span>
                <ChevronDown className="h-4 w-4 opacity-50" aria-hidden="true" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem
                onClick={() => {
                  setRecordsPerPage(10)
                  setCurrentPage(1)
                }}
              >
                10
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  setRecordsPerPage(25)
                  setCurrentPage(1)
                }}
              >
                25
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  setRecordsPerPage(50)
                  setCurrentPage(1)
                }}
              >
                50
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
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
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              title="Página anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="hidden sm:flex items-center gap-1">
              <Button className="h-8 w-8 bg-blue-600 text-white hover:bg-blue-700">{currentPage}</Button>
            </div>
            <span className="text-sm text-gray-500 sm:hidden px-1">
              {currentPage}/{totalPages}
            </span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              title="Página siguiente"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 hidden sm:flex"
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              title="Última página"
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </nav>
        </div>
      </div>

      {/* Modales de aprobación */}
      {selectedSolicitud && (
        <>
          <ApprovalModal
            open={showApprovalModal}
            onOpenChange={setShowApprovalModal}
            onConfirm={handleApprovalConfirm}
            solicitudTipo={selectedSolicitud.tipo}
            empleado={selectedSolicitud.empleado}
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
        </>
      )}

      {/* Modales de rechazo */}
      {selectedSolicitud && (
        <>
          <RechazoModal
            open={showRechazoModal}
            onOpenChange={setShowRechazoModal}
            onConfirm={handleRechazoConfirm}
            tipoSolicitud={selectedSolicitud.tipo}
            empleado={selectedSolicitud.empleado}
          />

          <ConfirmacionRechazoModal
            open={showRechazoConfirmModal}
            onOpenChange={setShowRechazoConfirmModal}
            onConfirm={processRechazo}
            isProcessing={isProcessing}
          />

          <RechazoExitosoModal
            open={showRechazoSuccessModal}
            onOpenChange={setShowRechazoSuccessModal}
            onAccept={handleRechazoComplete}
          />
        </>
      )}
    </>
  )
}
