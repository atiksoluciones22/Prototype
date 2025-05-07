"use client"

import { DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  Calendar,
  Home,
  Shirt,
  Clock,
  Stethoscope,
  CheckCircle,
  XCircle,
  Plus,
  Download,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ChevronsLeft,
  ChevronsRight,
  FileText,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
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

// Importar el utilitario de íconos al principio del archivo
import { getSolicitudIcon } from "@/utils/solicitud-icons"
import { useMobile } from "@/hooks/use-mobile"
import { useUserRole } from "../sidebar"

// Modificar los datos de ejemplo para que solo usen los estados permitidos
const solicitudesData = [
  {
    id: "1",
    tipo: "Vacaciones",
    icon: Calendar,
    empleado: "María Rodríguez",
    codigoEmpleado: "001", // Agregar esta línea
    departamento: "Recepción",
    fecha: "15/03/2025",
    periodo: "01/04/2025 - 15/04/2025",
    sucursal: "Punta Cana",
    estado: "Pendiente",
  },
  {
    id: "2",
    tipo: "Cambio Alojamiento",
    icon: Home,
    empleado: "Luis Morales",
    codigoEmpleado: "002", // Agregar esta línea
    departamento: "Mantenimiento",
    fecha: "10/03/2025",
    periodo: "01/04/2025 - N/A",
    sucursal: "Punta Cana",
    estado: "Aprobada",
  },
  {
    id: "3",
    tipo: "Uniformes",
    icon: Shirt,
    empleado: "Pedro Almonte",
    codigoEmpleado: "003", // Agregar esta línea
    departamento: "Restaurante",
    fecha: "14/03/2025",
    periodo: "N/A",
    sucursal: "Punta Cana",
    estado: "Rechazada",
  },
  {
    id: "4",
    tipo: "Permiso",
    icon: Clock,
    empleado: "Julia Hernández",
    codigoEmpleado: "004", // Agregar esta línea
    departamento: "Spa",
    fecha: "13/03/2025",
    periodo: "20/03/2025 - 22/03/2025",
    sucursal: "Bávaro",
    estado: "Pendiente",
  },
  {
    id: "5",
    tipo: "Licencia Médica",
    icon: Stethoscope,
    empleado: "Roberto Sánchez",
    codigoEmpleado: "005", // Agregar esta línea
    departamento: "Atención al Cliente",
    fecha: "16/03/2025",
    periodo: "18/03/2025 - 25/03/2025",
    sucursal: "Punta Cana",
    estado: "Pendiente",
  },
  {
    id: "6",
    tipo: "Vacaciones",
    icon: Calendar,
    empleado: "Carlos Jiménez",
    codigoEmpleado: "006", // Agregar esta línea
    departamento: "Cocina",
    fecha: "12/03/2025",
    periodo: "05/04/2025 - 20/04/2025",
    sucursal: "Punta Cana",
    estado: "Rechazada",
  },
  {
    id: "7",
    tipo: "Permiso",
    icon: Clock,
    empleado: "Ana Martínez",
    codigoEmpleado: "007", // Agregar esta línea
    departamento: "Administración",
    fecha: "08/03/2025",
    periodo: "15/03/2025 - 16/03/2025",
    sucursal: "Bávaro",
    estado: "Aprobada",
  },
  {
    id: "8",
    tipo: "Vacaciones",
    icon: Calendar,
    empleado: "Jorge Pérez",
    codigoEmpleado: "008", // Agregar esta línea
    departamento: "Seguridad",
    fecha: "05/03/2025",
    periodo: "10/04/2025 - 25/04/2025",
    sucursal: "Punta Cana",
    estado: "Aprobada",
  },
  {
    id: "9",
    tipo: "Licencia Médica",
    icon: Stethoscope,
    empleado: "Laura Gómez",
    codigoEmpleado: "009", // Agregar esta línea
    departamento: "Recepción",
    fecha: "18/03/2025",
    periodo: "20/03/2025 - 27/03/2025",
    sucursal: "Bávaro",
    estado: "Rechazada",
  },
  {
    id: "10",
    tipo: "Uniformes",
    icon: Shirt,
    empleado: "Miguel Torres",
    codigoEmpleado: "010", // Agregar esta línea
    departamento: "Restaurante",
    fecha: "20/03/2025",
    periodo: "N/A",
    sucursal: "Punta Cana",
    estado: "Pendiente",
  },
  {
    id: "11",
    tipo: "Cambio Alojamiento",
    icon: Home,
    empleado: "Carmen Díaz",
    codigoEmpleado: "011", // Agregar esta línea
    departamento: "Spa",
    fecha: "22/03/2025",
    periodo: "01/04/2025 - N/A",
    sucursal: "Bávaro",
    estado: "Aprobada",
  },
  {
    id: "12",
    tipo: "Permiso",
    icon: Clock,
    empleado: "Daniel Ruiz",
    codigoEmpleado: "012", // Agregar esta línea
    departamento: "Mantenimiento",
    fecha: "25/03/2025",
    periodo: "28/03/2025 - 29/03/2025",
    sucursal: "Punta Cana",
    estado: "Rechazada",
  },
  {
    id: "13",
    tipo: "Vacaciones",
    icon: Calendar,
    empleado: "Luisa Fernández",
    codigoEmpleado: "013", // Agregar esta línea
    departamento: "Animación",
    fecha: "02/04/2025",
    periodo: "15/05/2025 - 30/05/2025",
    sucursal: "Bávaro",
    estado: "Pendiente",
  },
  {
    id: "14",
    tipo: "Licencia Médica",
    icon: Stethoscope,
    empleado: "Ramón Guzmán",
    codigoEmpleado: "014", // Agregar esta línea
    departamento: "Jardinería",
    fecha: "05/04/2025",
    periodo: "10/04/2025 - 20/04/2025",
    sucursal: "Punta Cana",
    estado: "Aprobada",
  },
  {
    id: "15",
    tipo: "Uniformes",
    icon: Shirt,
    empleado: "Patricia Mejía",
    codigoEmpleado: "015", // Agregar esta línea
    departamento: "Housekeeping",
    fecha: "08/04/2025",
    periodo: "N/A",
    sucursal: "Bávaro",
    estado: "Rechazada",
  },
  {
    id: "16",
    tipo: "Cambio Alojamiento",
    icon: Home,
    empleado: "Francisco Medina",
    codigoEmpleado: "016", // Agregar esta línea
    departamento: "Recepción",
    fecha: "10/04/2025",
    periodo: "01/05/2025 - N/A",
    sucursal: "Punta Cana",
    estado: "Pendiente",
  },
  {
    id: "17",
    tipo: "Permiso",
    icon: Clock,
    empleado: "Elena Castillo",
    codigoEmpleado: "017", // Agregar esta línea
    departamento: "Contabilidad",
    fecha: "12/04/2025",
    periodo: "18/04/2025 - 19/04/2025",
    sucursal: "Bávaro",
    estado: "Aprobada",
  },
]

const solicitudesEmpleado = [
  {
    id: "1",
    tipo: "Vacaciones",
    icon: Calendar,
    empleado: "María Rodríguez",
    codigoEmpleado: "001", // Agregar esta línea
    departamento: "Recepción",
    fecha: "15/03/2025",
    periodo: "01/04/2025 - 15/04/2025",
    sucursal: "Punta Cana",
    estado: "Pendiente",
  }
]


// Actualizar la interfaz para incluir paginación
interface SolicitudesCardsProps {
  activeTab: string
  filters?: {
    searchTerm: string
    tipoSeleccionado: string[]
    estadoSeleccionado: string[]
  }
  itemsPerPage?: number
  allowedStates?: string[]
}

export default function SolicitudesCards({
  activeTab,
  filters = { searchTerm: "", tipoSeleccionado: [], estadoSeleccionado: [] },
  itemsPerPage = 10,
  allowedStates = ["Pendiente", "Aprobada", "Rechazada"],
}: SolicitudesCardsProps) {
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
  const [comentario, setComentario] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const { toast } = useToast()
  const { isAdmin } = useUserRole()
  const [currentPage, setCurrentPage] = useState(1)
  const [showRejectSuccessMessage, setShowRejectSuccessMessage] = useState(false)
  const [itemsPerPageState, setItemsPerPage] = useState(isMobile ? 3 : itemsPerPage)

  // Modificar la función de filtrado para incluir los nuevos filtros
  const filteredSolicitudes = (isAdmin ? solicitudesData : solicitudesEmpleado).filter((solicitud) => {
    // Asegurar que solo se muestren los estados permitidos
    if (!allowedStates.includes(solicitud.estado)) {
      return false
    }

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

  // Actualizar el número de elementos por página cuando cambia el tamaño de la pantalla
  useEffect(() => {
    setItemsPerPage(isMobile ? 3 : itemsPerPage)
  }, [isMobile, itemsPerPage])

  // Paginación
  const totalPages = Math.ceil(filteredSolicitudes.length / itemsPerPageState)
  const indexOfLastItem = currentPage * itemsPerPageState
  const indexOfFirstItem = indexOfLastItem - itemsPerPageState
  const currentItems = filteredSolicitudes.slice(indexOfFirstItem, indexOfLastItem)

  // Efecto para resetear la página actual cuando cambia el número de elementos por página
  useEffect(() => {
    if (currentPage > Math.ceil(filteredSolicitudes.length / itemsPerPageState)) {
      setCurrentPage(1)
    }
  }, [itemsPerPageState, filteredSolicitudes.length, currentPage])

  // Replace the handleAction function with this new implementation
  const handleAction = (action: "aprobar" | "rechazar", solicitud: (typeof solicitudesData)[0]) => {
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

  // Remove the confirmAction function as it's no longer needed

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

  return (
    <>
      {currentItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentItems.map((solicitud) => (
            <Card
              key={solicitud.id}
              className="border shadow-sm hover:shadow-md transition-shadow duration-200 bg-white overflow-hidden"
            >
              <CardContent className="p-3 sm:p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="bg-blue-50 p-2 rounded-full">
                      {(() => {
                        const IconComponent = getSolicitudIcon(solicitud.tipo)
                        return <IconComponent size={18} className="text-blue-600" />
                      })()}
                    </div>
                    <span className="font-medium text-sm">{solicitud.tipo}</span>
                  </div>
                  <Badge variant="outline" className={getBadgeStyles(solicitud.estado)}>
                    {solicitud.estado}
                  </Badge>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Empleado:</span>
                    <span className="font-medium w-full sm:w-auto text-right sm:text-left block">
                      <span className="block sm:inline">{solicitud.empleado}</span>
                      <span className="block sm:inline text-gray-400 text-xs sm:ml-1">
                        (Código {solicitud.codigoEmpleado || "N/A"})
                      </span>
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Departamento:</span>
                    <span>{solicitud.departamento}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Fecha Solicitud:</span>
                    <span>{solicitud.fecha}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Período:</span>
                    <span>{solicitud.periodo}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Empresa:</span>
                    <span>{solicitud.empresa || "Grupo Puntacana"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Sucursal:</span>
                    <span>{solicitud.sucursal}</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-gray-500">Solicitado:</span>
                    <span className="font-bold text-gray-800">hace 3 días</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between items-center py-3 px-3 sm:py-4 sm:px-4 border-t mt-2 bg-white">
                <Button variant="outline" size="sm" asChild className="text-xs sm:text-sm">
                  <Link href={`/solicitudes/${solicitud.id}`}>
                    Ver detalles
                    <ArrowRight size={16} className="ml-1" />
                  </Link>
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="text-xs sm:text-sm">
                      Acciones
                      <Plus size={16} className="ml-1" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {solicitud.estado === "Pendiente" ? (
                      <>
                        {
                          isAdmin ?
                          <></>: 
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
                          className="flex items-center"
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
                              className="text-green-600 flex items-center"
                            >
                              <CheckCircle size={16} className="mr-2" />
                              Aprobar solicitud
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleAction("rechazar", solicitud)}
                              className="text-red-600 flex items-center"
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
                        className="flex items-center"
                      >
                        <Download size={16} className="mr-2" />
                        Descargar PDF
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

      {/* Información sobre registros y paginación en una sola fila */}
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
              <option value={isMobile ? "3" : "6"}>{isMobile ? "3" : "6"}</option>
              <option value={isMobile ? "6" : "12"}>{isMobile ? "6" : "12"}</option>
              <option value={isMobile ? "9" : "18"}>{isMobile ? "9" : "18"}</option>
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
    </>
  )
}
