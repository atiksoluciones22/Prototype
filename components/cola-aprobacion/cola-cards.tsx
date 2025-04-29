"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Calendar,
  Home,
  Shirt,
  Clock,
  Stethoscope,
  Eye,
  CheckCircle,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Plus,
  FileText,
  ChevronsLeft,
  ChevronsRight,
  ArrowRight,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { DateRange } from "react-day-picker"

// Importar el utilitario de íconos al principio del archivo
import { getSolicitudIcon } from "@/utils/solicitud-icons"

// Primero, necesitamos importar los componentes de modales correctos
import {
  AprobacionModal,
  ConfirmacionAprobacionModal,
  AprobacionExitosaModal,
} from "@/components/solicitudes/modals/aprobacion-modals"
import {
  RechazoModal,
  ConfirmacionRechazoModal,
  RechazoExitosoModal,
} from "@/components/solicitudes/modals/rechazo-modals"

// Datos de ejemplo - Ampliados a 17 registros
const solicitudesData = [
  {
    id: "1",
    tipo: "Ausencias",
    icon: Calendar,
    empleado: "María Rodríguez",
    departamento: "Recepción",
    fecha: "15/03/2025",
    fechaInicio: "01/04/2025",
    fechaFin: "15/04/2025",
    empresa: "Grupo Puntacana",
    sucursal: "Puntacana Resort & Club",
    estado: "Pendiente",
    prioridad: "Alta",
    nivelAprobacion: "2 de 3",
    solicitadoHace: "Hace 2 días",
  },
  {
    id: "2",
    tipo: "Cambio de posición",
    icon: Home,
    empleado: "Luis Morales",
    departamento: "Mantenimiento",
    fecha: "10/03/2025",
    fechaInicio: "01/04/2025",
    fechaFin: "N/A",
    empresa: "Grupo Barceló",
    sucursal: "Barceló Bávaro Palace",
    estado: "Aprobada",
    prioridad: "Media",
    nivelAprobacion: "3 de 3",
    solicitadoHace: "Hace 5 días",
  },
  {
    id: "3",
    tipo: "Suspensiones",
    icon: Shirt,
    empleado: "Pedro Almonte",
    departamento: "Restaurante",
    fecha: "14/03/2025",
    fechaInicio: "N/A",
    fechaFin: "N/A",
    empresa: "Meliá Hotels",
    sucursal: "Meliá Caribe Beach",
    estado: "Rechazada",
    prioridad: "Baja",
    nivelAprobacion: "1 de 3",
    solicitadoHace: "Hace 1 semana",
  },
  {
    id: "4",
    tipo: "Cambio de horario",
    icon: Clock,
    empleado: "Julia Hernández",
    departamento: "Spa",
    fecha: "13/03/2025",
    fechaInicio: "20/03/2025",
    fechaFin: "22/03/2025",
    empresa: "AM Resorts",
    sucursal: "Secrets Cap Cana",
    estado: "Pendiente",
    prioridad: "Alta",
    nivelAprobacion: "1 de 3",
    solicitadoHace: "Hace 3 días",
  },
  {
    id: "5",
    tipo: "Amonestación",
    icon: Stethoscope,
    empleado: "Roberto Sánchez",
    departamento: "Atención al Cliente",
    fecha: "16/03/2025",
    fechaInicio: "18/03/2025",
    fechaFin: "25/03/2025",
    empresa: "Grupo Piñero",
    sucursal: "Bahia Principe Grand La Romana",
    estado: "Pendiente",
    prioridad: "Media",
    nivelAprobacion: "2 de 3",
    solicitadoHace: "Ayer",
  },
  {
    id: "6",
    tipo: "Salida",
    icon: Calendar,
    empleado: "Carlos Jiménez",
    departamento: "Cocina",
    fecha: "12/03/2025",
    fechaInicio: "05/04/2025",
    fechaFin: "20/04/2025",
    empresa: "Hard Rock Hotels",
    sucursal: "Hard Rock Punta Cana",
    estado: "Pendiente",
    prioridad: "Baja",
    nivelAprobacion: "1 de 3",
    solicitadoHace: "Hace 4 días",
  },
  {
    id: "7",
    tipo: "Cambio de propina",
    icon: Clock,
    empleado: "Ana Martínez",
    departamento: "Administración",
    fecha: "08/03/2025",
    fechaInicio: "15/03/2025",
    fechaFin: "16/03/2025",
    empresa: "Grupo Coral Hospitality",
    sucursal: "Coral Hospitality Santo Domingo",
    estado: "Aprobada",
    prioridad: "Media",
    nivelAprobacion: "3 de 3",
    solicitadoHace: "Hace 1 semana",
  },
  {
    id: "8",
    tipo: "Transferencia",
    icon: Calendar,
    empleado: "Jorge Pérez",
    departamento: "Seguridad",
    fecha: "05/03/2025",
    fechaInicio: "10/04/2025",
    fechaFin: "25/04/2025",
    empresa: "RIU Hotels & Resorts",
    sucursal: "RIU Palace Punta Cana",
    estado: "Pendiente",
    prioridad: "Alta",
    nivelAprobacion: "2 de 3",
    solicitadoHace: "Hace 2 semanas",
  },
  {
    id: "9",
    tipo: "Licencia Médica",
    icon: Stethoscope,
    empleado: "Laura Gómez",
    departamento: "Recepción",
    fecha: "18/03/2025",
    fechaInicio: "20/03/2025",
    fechaFin: "27/03/2025",
    empresa: "Grupo Puntacana",
    sucursal: "Puntacana Resort & Club",
    estado: "Rechazada",
    prioridad: "Alta",
    nivelAprobacion: "1 de 3",
    solicitadoHace: "Hace 1 día",
  },
  {
    id: "10",
    tipo: "Uniformes",
    icon: Shirt,
    empleado: "Miguel Torres",
    departamento: "Restaurante",
    fecha: "20/03/2025",
    fechaInicio: "N/A",
    fechaFin: "N/A",
    empresa: "Grupo Barceló",
    sucursal: "Barceló Bávaro Palace",
    estado: "Pendiente",
    prioridad: "Baja",
    nivelAprobacion: "2 de 3",
    solicitadoHace: "Hace 3 días",
  },
  {
    id: "11",
    tipo: "Cambio Alojamiento",
    icon: Home,
    empleado: "Carmen Díaz",
    departamento: "Spa",
    fecha: "22/03/2025",
    fechaInicio: "01/04/2025",
    fechaFin: "N/A",
    empresa: "Meliá Hotels",
    sucursal: "Meliá Caribe Beach",
    estado: "Aprobada",
    prioridad: "Media",
    nivelAprobacion: "3 de 3",
    solicitadoHace: "Hace 6 días",
  },
  {
    id: "12",
    tipo: "Permiso",
    icon: Clock,
    empleado: "Daniel Ruiz",
    departamento: "Mantenimiento",
    fecha: "25/03/2025",
    fechaInicio: "28/03/2025",
    fechaFin: "29/03/2025",
    empresa: "AM Resorts",
    sucursal: "Secrets Cap Cana",
    estado: "Rechazada",
    prioridad: "Baja",
    nivelAprobacion: "1 de 3",
    solicitadoHace: "Hace 1 semana",
  },
  {
    id: "13",
    tipo: "Vacaciones",
    icon: Calendar,
    empleado: "Luisa Fernández",
    departamento: "Animación",
    fecha: "02/04/2025",
    fechaInicio: "15/05/2025",
    fechaFin: "30/05/2025",
    empresa: "Grupo Piñero",
    sucursal: "Bahia Principe Grand La Romana",
    estado: "Pendiente",
    prioridad: "Alta",
    nivelAprobacion: "2 de 3",
    solicitadoHace: "Hace 2 días",
  },
  {
    id: "14",
    tipo: "Licencia Médica",
    icon: Stethoscope,
    empleado: "Ramón Guzmán",
    departamento: "Jardinería",
    fecha: "05/04/2025",
    fechaInicio: "10/04/2025",
    fechaFin: "20/04/2025",
    empresa: "Hard Rock Hotels",
    sucursal: "Hard Rock Punta Cana",
    estado: "Aprobada",
    prioridad: "Alta",
    nivelAprobacion: "3 de 3",
    solicitadoHace: "Hace 4 días",
  },
  {
    id: "15",
    tipo: "Uniformes",
    icon: Shirt,
    empleado: "Patricia Mejía",
    departamento: "Housekeeping",
    fecha: "08/04/2025",
    fechaInicio: "N/A",
    fechaFin: "N/A",
    empresa: "Grupo Coral Hospitality",
    sucursal: "Coral Hospitality Santo Domingo",
    estado: "Rechazada",
    prioridad: "Baja",
    nivelAprobacion: "1 de 3",
    solicitadoHace: "Hace 5 días",
  },
  {
    id: "16",
    tipo: "Cambio Alojamiento",
    icon: Home,
    empleado: "Francisco Medina",
    departamento: "Recepción",
    fecha: "10/04/2025",
    fechaInicio: "01/05/2025",
    fechaFin: "N/A",
    empresa: "RIU Hotels & Resorts",
    sucursal: "RIU Palace Punta Cana",
    estado: "Pendiente",
    prioridad: "Media",
    nivelAprobacion: "2 de 3",
    solicitadoHace: "Hace 1 semana",
  },
  {
    id: "17",
    tipo: "Permiso",
    icon: Clock,
    empleado: "Elena Castillo",
    departamento: "Contabilidad",
    fecha: "12/04/2025",
    fechaInicio: "18/04/2025",
    fechaFin: "19/04/2025",
    empresa: "Grupo Puntacana",
    sucursal: "Puntacana Resort & Club",
    estado: "Aprobada",
    prioridad: "Media",
    nivelAprobacion: "3 de 3",
    solicitadoHace: "Hace 3 días",
  },
]

// Modificar la interfaz ColaCardsProps para incluir el rango de fechas
interface ColaCardsProps {
  activeTab: string
  filters: any
  itemsPerPage: number
  allowedStates: string[]
  dateRange?: DateRange // Añadir esta propiedad
}

// Actualizar la desestructuración de props para incluir dateRange
export default function ColaCards({ activeTab, filters, itemsPerPage, allowedStates, dateRange }: ColaCardsProps) {
  const [currentSolicitud, setCurrentSolicitud] = useState<(typeof solicitudesData)[0] | null>(null)
  const [showAprobacionModal, setShowAprobacionModal] = useState(false)
  const [showRechazoModal, setShowRechazoModal] = useState(false)
  const [showConfirmacionAprobacionModal, setShowConfirmacionAprobacionModal] = useState(false)
  const [showConfirmacionRechazoModal, setShowConfirmacionRechazoModal] = useState(false)
  const [showAprobacionExitosaModal, setShowAprobacionExitosaModal] = useState(false)
  const [showRechazoExitosoModal, setShowRechazoExitosoModal] = useState(false)
  const [comentario, setComentario] = useState("")
  const { toast } = useToast()
  const [currentPage, setCurrentPage] = useState(1)
  const [isProcessing, setIsProcessing] = useState(false)
  const [itemsPerPageState, setItemsPerPage] = useState(itemsPerPage)

  // Filtrar solicitudes
  const filteredSolicitudes = solicitudesData.filter((solicitud) => {
    // Asegurar que solo se muestren los estados permitidos
    if (!allowedStates.includes(solicitud.estado)) {
      return false
    }

    // Filtro por pestaña activa
    const tabMatch =
      activeTab === "pendientes"
        ? solicitud.estado === "Pendiente"
        : activeTab === "recientes"
          ? ["Aprobada", "Rechazada"].includes(solicitud.estado)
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

    // Modificar la función filteredSolicitudes para incluir el filtro por fecha (similar a la implementación en cola-table.tsx)
    // Nota: Si este componente tiene una implementación similar de filtrado, asegúrate de añadir la misma lógica de filtro por fecha
    const dateMatch =
      !dateRange?.from || !dateRange?.to
        ? true
        : new Date(solicitud.fecha) >= dateRange.from && new Date(solicitud.fecha) <= dateRange.to

    // Combinar todos los filtros
    return tabMatch && searchMatch && tipoMatch && estadoMatch && prioridadMatch && dateMatch
  })

  // Paginación
  const totalPages = Math.ceil(filteredSolicitudes.length / itemsPerPageState)
  const indexOfLastItem = currentPage * itemsPerPageState
  const indexOfFirstItem = indexOfLastItem - itemsPerPageState
  const currentItems = filteredSolicitudes.slice(indexOfFirstItem, indexOfLastItem)

  const handleAction = (action: "aprobar" | "rechazar", solicitud: (typeof solicitudesData)[0]) => {
    setCurrentSolicitud(solicitud)
    if (action === "aprobar") {
      setShowAprobacionModal(true)
    } else {
      setShowRechazoModal(true)
    }
    setComentario("")
  }

  const handleAprobacionConfirm = (comentario: string) => {
    setComentario(comentario)
    setShowAprobacionModal(false)
    setShowConfirmacionAprobacionModal(true)
  }

  const handleRechazoConfirm = (comentario: string) => {
    setComentario(comentario)
    setShowRechazoModal(false)
    setShowConfirmacionRechazoModal(true)
  }

  const handleConfirmacionAprobacion = () => {
    setIsProcessing(true)

    // Aquí iría la lógica para aprobar la solicitud
    console.log(`Solicitud ${currentSolicitud?.id} aprobada con comentario: ${comentario}`)

    setTimeout(() => {
      setIsProcessing(false)
      setShowConfirmacionAprobacionModal(false)
      setShowAprobacionExitosaModal(true)
    }, 1000)
  }

  const handleConfirmacionRechazo = () => {
    setIsProcessing(true)

    // Aquí iría la lógica para rechazar la solicitud
    console.log(`Solicitud ${currentSolicitud?.id} rechazada con comentario: ${comentario}`)

    setTimeout(() => {
      setIsProcessing(false)
      setShowConfirmacionRechazoModal(false)
      setShowRechazoExitosoModal(true)
    }, 1000)
  }

  const handleModalClose = () => {
    // Cerrar todos los modales
    setShowAprobacionModal(false)
    setShowRechazoModal(false)
    setShowConfirmacionAprobacionModal(false)
    setShowConfirmacionRechazoModal(false)
    setShowAprobacionExitosaModal(false)
    setShowRechazoExitosoModal(false)
    setCurrentSolicitud(null)
    setComentario("")
  }

  // Actualizar la función getBadgeStyles para que solo maneje los tres estados permitidos
  const getBadgeStyles = (estado: string) => {
    switch (estado) {
      case "Pendiente":
        return "bg-amber-50 text-amber-700 border-amber-200"
      case "Aprobada":
        return "bg-green-50 text-green-700 border-green-200"
      case "Rechazada":
        return "bg-red-50 text-red-700 border-red-200"
      default:
        return "bg-amber-50 text-amber-700 border-amber-200"
    }
  }

  const getPriorityStyles = (prioridad: string) => {
    switch (prioridad) {
      case "Alta":
        return "bg-red-50 text-red-700 border-red-200"
      case "Media":
        return "bg-amber-50 text-amber-700 border-amber-200"
      case "Baja":
        return "bg-blue-50 text-blue-700 border-blue-200"
      default:
        return "bg-blue-50 text-blue-700 border-blue-200"
    }
  }

  return (
    <>
      {currentItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentItems.map((solicitud) => (
            <Card
              key={solicitud.id}
              className="overflow-hidden hover:shadow-md transition-shadow duration-200 bg-white border"
            >
              <CardContent className="p-0">
                <div className="px-4 pt-4 pb-1">
                  {/* Reemplazar la parte donde se define el ícono en las tarjetas */}
                  {/* Buscar la sección donde se renderiza el ícono en las tarjetas y reemplazar con: */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="bg-blue-50 p-2 rounded-full">
                        {(() => {
                          const IconComponent = getSolicitudIcon(solicitud.tipo)
                          return <IconComponent size={18} className="text-blue-600" />
                        })()}
                      </div>
                      <span className="font-medium">{solicitud.tipo}</span>
                    </div>
                    <Badge variant="outline" className={getBadgeStyles(solicitud.estado)}>
                      {solicitud.estado}
                    </Badge>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Empleado:</span>
                      <div className="flex items-center">
                        <span className="font-medium">{solicitud.empleado}</span>
                        <span className="ml-1.5 text-xs text-gray-400">{`Código (${solicitud.id.padStart(3, "0")})`}</span>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Departamento:</span>
                      <span>{solicitud.departamento}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Fecha:</span>
                      <span>{solicitud.fecha}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Período:</span>
                      <span>
                        {solicitud.fechaInicio} - {solicitud.fechaFin}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Nivel:</span>
                      <span>{solicitud.nivelAprobacion}</span>
                    </div>
                    {/* Add "Solicitado hace" field */}
                    <div className="flex justify-between">
                      <span className="text-gray-500">Solicitado:</span>
                      <span className="font-bold text-gray-800">{solicitud.solicitadoHace}</span>
                    </div>
                    {/* Empresa/Sucursal information hidden in card mode */}
                    {/* <div className="flex justify-between">
                      <span className="text-gray-500">Empresa/Sucursal:</span>
                      <span>{solicitud.empresa} / {solicitud.sucursal}</span>
                    </div> */}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between items-center py-4 px-4 border-t mt-2 bg-white">
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/cola-aprobacion/${solicitud.id}`}>
                    Ver detalles
                    <ArrowRight size={16} className="ml-1" />
                  </Link>
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="flex items-center justify-center gap-2">
                      Acciones
                      <Plus size={16} className="ml-1" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {solicitud.estado === "Pendiente" ? (
                      <>
                        <DropdownMenuItem asChild className="cursor-pointer">
                          <Link href={`/cola-aprobacion/${solicitud.id}`} className="flex items-center">
                            <Eye size={16} className="mr-2" />
                            Editar solicitud
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild className="cursor-pointer">
                          <Link href={`/cola-aprobacion/${solicitud.id}/pdf`} className="flex items-center">
                            <FileText size={16} className="mr-2" />
                            Descargar PDF
                          </Link>
                        </DropdownMenuItem>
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
                      </>
                    ) : (
                      <DropdownMenuItem asChild className="cursor-pointer">
                        <Link href={`/cola-aprobacion/${solicitud.id}/pdf`} className="flex items-center">
                          <FileText size={16} className="mr-2" />
                          Descargar PDF
                        </Link>
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="py-8 text-center text-gray-500">No hay solicitudes {activeTab} para mostrar</div>
      )}

      {/* Nueva paginación que coincide con la imagen de referencia */}
      <div className="flex flex-col sm:flex-row justify-between items-center mt-6 mb-2">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 mb-4 sm:mb-0">
          <span className="text-sm text-gray-500">
            Mostrando {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredSolicitudes.length)} de{" "}
            {filteredSolicitudes.length} resultados
          </span>
          <div className="flex items-center gap-2 sm:ml-4 mt-2 sm:mt-0">
            <span className="text-sm text-gray-500">Registros por página:</span>
            <select
              className="border rounded px-2 py-1 text-sm"
              value={itemsPerPageState}
              onChange={(e) => {
                const newItemsPerPage = Number.parseInt(e.target.value)
                setItemsPerPage(newItemsPerPage)
                setCurrentPage(1)
              }}
            >
              <option value="6">6</option>
              <option value="12">12</option>
              <option value="18">18</option>
            </select>
          </div>
        </div>

        {/* Botones de paginación simplificados */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
            title="Primera página"
          >
            <ChevronsLeft size={16} />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            title="Página anterior"
          >
            <ChevronLeft size={16} />
          </Button>

          <span className="text-sm text-gray-500 px-2">
            {currentPage} / {Math.max(1, totalPages)}
          </span>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages || totalPages === 0}
            title="Página siguiente"
          >
            <ChevronRight size={16} />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(totalPages)}
            disabled={currentPage === totalPages || totalPages === 0}
            title="Última página"
          >
            <ChevronsRight size={16} />
          </Button>
        </div>
      </div>

      {currentSolicitud && (
        <>
          <AprobacionModal
            open={showAprobacionModal}
            onOpenChange={setShowAprobacionModal}
            onConfirm={handleAprobacionConfirm}
            tipoSolicitud={currentSolicitud.tipo}
            empleado={currentSolicitud.empleado}
          />

          <ConfirmacionAprobacionModal
            open={showConfirmacionAprobacionModal}
            onOpenChange={setShowConfirmacionAprobacionModal}
            onConfirm={handleConfirmacionAprobacion}
            isProcessing={isProcessing}
          />

          <AprobacionExitosaModal
            open={showAprobacionExitosaModal}
            onOpenChange={handleModalClose}
            onAccept={handleModalClose}
          />

          <RechazoModal
            open={showRechazoModal}
            onOpenChange={setShowRechazoModal}
            onConfirm={handleRechazoConfirm}
            tipoSolicitud={currentSolicitud.tipo}
            empleado={currentSolicitud.empleado}
          />

          <ConfirmacionRechazoModal
            open={showConfirmacionRechazoModal}
            onOpenChange={setShowConfirmacionRechazoModal}
            onConfirm={handleConfirmacionRechazo}
            isProcessing={isProcessing}
          />

          <RechazoExitosoModal
            open={showRechazoExitosoModal}
            onOpenChange={handleModalClose}
            onAccept={handleModalClose}
          />
        </>
      )}
    </>
  )
}
