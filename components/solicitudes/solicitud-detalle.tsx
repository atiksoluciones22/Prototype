"use client"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Calendar, FileText, XCircle, Trash, Edit, CircleCheckBig, Check, Clock, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import SolicitudFormModal from "@/components/solicitudes/solicitud-form-modal"

interface SolicitudDetalleProps {
  id: string
}

export default function SolicitudDetalle({ id }: SolicitudDetalleProps) {
  const { toast } = useToast()
  const router = useRouter()
  const [showApproveModal, setShowApproveModal] = useState(false)
  const [showConfirmApproveModal, setShowConfirmApproveModal] = useState(false)
  const [showApproveSuccessModal, setShowApproveSuccessModal] = useState(false)
  const [isApproving, setIsApproving] = useState(false)

  const [showRejectModal, setShowRejectModal] = useState(false)
  const [showConfirmRejectModal, setShowConfirmRejectModal] = useState(false)
  const [showRejectSuccessModal, setShowRejectSuccessModal] = useState(false)
  const [isRejecting, setIsRejecting] = useState(false)

  // Estados para el modal de eliminación
  const [showDeleteConfirmModal, setShowDeleteConfirmModal] = useState(false)
  const [showDeleteSuccessModal, setShowDeleteSuccessModal] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const [comentario, setComentario] = useState("")
  const [showEditModal, setShowEditModal] = useState(false)

  const handleApproveConfirm = (comentario: string) => {
    setComentario(comentario)
    setShowApproveModal(false)
    setShowConfirmApproveModal(true)
  }

  const handleRejectConfirm = (comentario: string) => {
    setComentario(comentario)
    setShowRejectModal(false)
    setShowConfirmRejectModal(true)
  }

  const executeApprove = () => {
    setIsApproving(true)

    // Simulación de proceso de aprobación
    setTimeout(() => {
      setIsApproving(false)
      setShowConfirmApproveModal(false)
      setShowApproveSuccessModal(true)
    }, 1500)
  }

  const executeReject = () => {
    setIsRejecting(true)

    // Simulación de proceso de rechazo
    setTimeout(() => {
      setIsRejecting(false)
      setShowConfirmRejectModal(false)
      setShowRejectSuccessModal(true)
    }, 1500)
  }

  const closeApproveSuccess = () => {
    setShowApproveSuccessModal(false)
    setComentario("")
    // Aquí podrías redirigir o actualizar la página
    toast({
      title: "Solicitud aprobada",
      description: "La solicitud ha sido aprobada correctamente.",
    })
  }

  const closeRejectSuccess = () => {
    setShowRejectSuccessModal(false)
    setComentario("")
    // Aquí podrías redirigir o actualizar la página
    toast({
      title: "Solicitud rechazada",
      description: "La solicitud ha sido rechazada correctamente.",
    })
  }

  const handleEdit = () => {
    router.push(`/solicitudes/editar/${id}`)
  }

  // Funciones para el modal de eliminación
  const handleDelete = () => {
    setShowDeleteConfirmModal(true)
  }

  const executeDelete = () => {
    setIsDeleting(true)
    // Simulación de proceso de eliminación
    setTimeout(() => {
      setIsDeleting(false)
      setShowDeleteConfirmModal(false)
      setShowDeleteSuccessModal(true)
    }, 1500)
  }

  const handleDeleteCancel = () => {
    if (!isDeleting) {
      setShowDeleteConfirmModal(false)
    }
  }

  const handleDeleteSuccess = () => {
    setShowDeleteSuccessModal(false)
    toast({
      title: "Solicitud eliminada",
      description: "La solicitud ha sido eliminada correctamente.",
    })
    router.push("/solicitudes")
  }

  const handleDownloadPDF = () => {
    toast({
      title: "Descarga iniciada",
      description: "El documento se está descargando.",
    })
  }

  // Datos de ejemplo - En una aplicación real, estos datos vendrían de una API
  const solicitud = {
    id,
    codigo: "999",
    tipo: "Vacaciones",
    empleado: "María Rodríguez",
    departamento: "Recepción",
    fecha: "15/03/2025",
    periodo: "01/04/2025 - 15/04/2025",
    diasSolicitados: "15 días",
    diasDisponibles: "20 días",
    motivo: "Vacaciones anuales programadas",
    comentarios: "Solicito mis vacaciones anuales para visitar a mi familia en Santiago.",
    estado: "Pendiente",
    nivel: "8",
    documento: {
      nombre: "Justificación.pdf",
      tamaño: "1.2 MB",
      fecha: "15/03/2025",
    },
    seguimiento: {
      porcentaje: 20,
      estados: [
        {
          estado: "Solicitud Creada",
          fecha: "15/03/2025 10:30",
          usuario: "María Rodríguez",
          iniciales: "MR",
          nivel: null,
          completado: true,
        },
        {
          estado: "Corregido",
          fecha: "18/03/2025 14:20",
          usuario: "José Romero",
          iniciales: "JR",
          departamento: "Recursos Humanos",
          nivel: "1",
          completado: true,
        },
        { estado: "En Espera de Aprobación", nivel: "2", completado: false },
        { estado: "Pendiente de Firma", nivel: "3", completado: false },
        { estado: "Aprobado", completado: false },
      ],
    },
    indicadores: {
      tiempoAtencion: { dias: 2, promedio: 3 },
      cantidadSolicitudes: { cantidad: 4, periodo: "último mes", promedio: 2 },
    },
    informacionAdicional: {
      id: "SOL-000001",
      creadaPor: "María Rodríguez",
    },
    historial: [
      { fecha: "16/03/2025", tipo: "Vacaciones", estado: "Aprobada" },
      { fecha: "16/03/2025", tipo: "Vacaciones", estado: "Rechazada" },
      { fecha: "10/02/2025", tipo: "Vacaciones", estado: "Aprobada" },
      { fecha: "20/12/2024", tipo: "Vacaciones", estado: "Aprobada" },
    ],
  }

  return (
    <div className="space-y-6">
      {/* Header with Back Button */}
      <div className="mb-6">
        <div className="flex items-center gap-6">
          <Button variant="outline" size="sm" className="gap-2 px-3 bg-white" asChild>
            <Link href="/solicitudes">
              <ChevronLeft className="h-5 w-5" />
              Volver
            </Link>
          </Button>
          <h1 className="text-2xl font-semibold">Detalle de Solicitud</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Request Details */}
        <div className="lg:col-span-2">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              {/* Request Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div className="flex items-start">
                  <div className="bg-blue-50 p-3 rounded-lg mr-4">
                    <Calendar className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold">Solicitud de {solicitud.tipo}</h2>
                    <p className="text-sm text-gray-500">
                      Código {solicitud.codigo} • {solicitud.empleado} • {solicitud.departamento}
                    </p>
                  </div>
                </div>

                <div className="flex flex-row sm:flex-col items-start sm:items-end gap-2">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 flex items-center gap-1 text-xs"
                      onClick={handleDownloadPDF}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-download"
                      >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" x2="12" y1="15" y2="3" />
                      </svg>
                      Descargar
                    </Button>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                      {solicitud.estado}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 mt-2">Nivel {solicitud.nivel}</span>
                </div>
              </div>


              {/* Request Details */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Fecha de Solicitud</h3>
                  <p className="text-sm">{solicitud.fecha}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Período</h3>
                  <p className="text-sm">{solicitud.periodo}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Días Solicitados</h3>
                  <p className="text-sm">{solicitud.diasSolicitados}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Días Disponibles</h3>
                  <p className="text-sm">{solicitud.diasDisponibles}</p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-500 mb-1">Motivo</h3>
                <p className="text-sm">{solicitud.motivo}</p>
              </div>

              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-500 mb-1">Comentarios</h3>
                <p className="text-sm">{solicitud.comentarios}</p>
              </div>

              {/* Attached Document */}
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-2">Documento adjunto</h3>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border rounded-md gap-2 sm:gap-0">
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 text-blue-600 mr-2" />
                    <span className="text-sm">{solicitud.documento.nombre}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500 justify-between sm:justify-end">
                    <span className="mr-3">
                      {solicitud.documento.tamaño} • {solicitud.documento.fecha}
                    </span>
                    <Button variant="outline" size="sm" className="h-8 px-3 py-1 text-sm">
                      Descargar
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Request Tracking */}
          <div className="mt-6">
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6 [&_span]:text-[14px]">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-timer h-5 w-5 text-blue-600"
                    >
                      <line x1="10" x2="14" y1="2" y2="2"></line>
                      <line x1="12" x2="15" y1="14" y2="11"></line>
                      <circle cx="12" cy="14" r="8"></circle>
                    </svg>
                    <h2 className="text-lg font-semibold">Seguimiento de la Solicitud</h2>
                  </div>
                  <span className="text-2xl font-semibold text-blue-600">20%</span>
                </div>

                <div
                  aria-valuemax="100"
                  aria-valuemin="0"
                  role="progressbar"
                  data-state="indeterminate"
                  data-max="100"
                  className="relative w-full overflow-hidden rounded-full bg-secondary h-2 mb-8"
                >
                  <div
                    data-state="indeterminate"
                    data-max="100"
                    className="h-full w-full flex-1 bg-primary transition-all"
                    style={{ transform: "translateX(-80%)" }}
                  ></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex gap-3">
                    <div className="relative z-10 w-8 h-8 rounded-full flex items-center justify-center bg-green-100 text-green-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-circle-check-big h-5 w-5"
                      >
                        <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                        <path d="m9 11 3 3L22 4"></path>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">Solicitud Creada</h3>
                      <div className="mt-1">
                        <span className="text-gray-500 flex items-center text-xs">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-clock h-3 w-3 mr-1"
                          >
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                          </svg>
                          15/03/2025 10:30
                        </span>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-500 mr-2">Cód. 999</span>
                          <span className="text-sm">María Rodríguez</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="relative z-10 w-8 h-8 rounded-full flex items-center justify-center bg-blue-100 text-blue-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-circle-check-big h-5 w-5"
                      >
                        <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                        <path d="m9 11 3 3L22 4"></path>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium">Corregido</h3>
                        <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground text-xs">
                          Nivel 1
                        </div>
                      </div>
                      <div className="mt-1">
                        <span className="text-gray-500 flex items-center text-xs">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-clock h-3 w-3 mr-1"
                          >
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                          </svg>
                          18/03/2025 14:20
                        </span>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-500 mr-2">Cód. 888</span>
                          <span className="text-sm">José Romero • Recursos Humanos</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="relative z-10 w-8 h-8 rounded-full flex items-center justify-center bg-amber-100 text-amber-600">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-clock h-5 w-5"
                      >
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium">En Espera de Aprobación</h3>
                        <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground text-xs">
                          Nivel 2
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="relative z-10 w-8 h-8 rounded-full flex items-center justify-center bg-gray-100 text-gray-400">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-circle-alert h-5 w-5"
                      >
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" x2="12" y1="8" y2="12"></line>
                        <line x1="12" x2="12.01" y1="16" y2="16"></line>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium">Pendiente de Firma</h3>
                        <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground text-xs">
                          Nivel 3
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="relative z-10 w-8 h-8 rounded-full flex items-center justify-center bg-gray-100 text-gray-400">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-circle-alert h-5 w-5"
                      >
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" x2="12" y1="8" y2="12"></line>
                        <line x1="12" x2="12.01" y1="16" y2="16"></line>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">Aprobado</h3>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right Column - Actions and Info */}
        <div className="space-y-6">
          {/* Actions */}
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4">Acciones</h2>
              <div className="space-y-3">
                <Button
                  className="w-full justify-center bg-green-600 hover:bg-green-700"
                  onClick={() => setShowApproveModal(true)}
                >
                  <CircleCheckBig className="mr-2 h-4 w-4" />
                  Aprobar Solicitud
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-center text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700 bg-white"
                  onClick={() => setShowRejectModal(true)}
                >
                  <XCircle className="mr-2 h-4 w-4" />
                  Rechazar Solicitud
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-center bg-white"
                  onClick={() => setShowEditModal(true)}
                >
                  <Edit className="mr-2 h-4 w-4" />
                  Editar Solicitud
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-center text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700 bg-white"
                  onClick={handleDelete}
                >
                  <Trash className="mr-2 h-4 w-4" />
                  Eliminar
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Indicators */}
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4">Indicadores</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Tiempo de Atención</h3>
                  <p className="text-sm">
                    2 días <span className="text-gray-500">(promedio: 3 días)</span>
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Cantidad de Solicitudes</h3>
                  <p className="text-sm">
                    4 en el último mes <span className="text-gray-500">(promedio: 2)</span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4">Información Adicional</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">ID de Solicitud</h3>
                  <p className="text-sm">SOL-000001</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Creada por</h3>
                  <p className="text-sm">María Rodríguez</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Departamento</h3>
                  <p className="text-sm">Recepción</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Request History */}
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6 [&_span]:text-[14px] [&_p]:text-[14px]">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Historial de Solicitudes</h2>
                <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-xs font-normal bg-blue-50 text-blue-700 border-blue-200">
                  Últimos 3 meses
                </div>
              </div>

              <p className="text-sm text-gray-500 mb-3">Solicitudes de {solicitud.tipo.toLowerCase()} del empleado</p>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-2.5 rounded-md border border-gray-200 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">16/03/2025</span>
                    <span className="font-medium">{solicitud.tipo}</span>
                  </div>
                  <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-blue-50 text-blue-700 border-blue-200">
                    Aprobada
                  </div>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-md border border-gray-200 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">16/03/2025</span>
                    <span className="font-medium">{solicitud.tipo}</span>
                  </div>
                  <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-blue-50 text-blue-700 border-blue-200">
                    Rechazada
                  </div>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-md border border-gray-200 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">10/02/2025</span>
                    <span className="font-medium">{solicitud.tipo}</span>
                  </div>
                  <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-blue-50 text-blue-700 border-blue-200">
                    Aprobada
                  </div>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-md border border-gray-200 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">20/12/2024</span>
                    <span className="font-medium">{solicitud.tipo}</span>
                  </div>
                  <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-blue-50 text-blue-700 border-blue-200">
                    Aprobada
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Modales de Aprobación */}
      <AprobacionModal
        open={showApproveModal}
        onOpenChange={setShowApproveModal}
        onConfirm={handleApproveConfirm}
        tipoSolicitud={solicitud.tipo}
        empleado={solicitud.empleado}
      />

      <ConfirmacionAprobacionModal
        open={showConfirmApproveModal}
        onOpenChange={setShowConfirmApproveModal}
        onConfirm={executeApprove}
        isProcessing={isApproving}
      />

      <AprobacionExitosaModal
        open={showApproveSuccessModal}
        onOpenChange={setShowApproveSuccessModal}
        onAccept={closeApproveSuccess}
      />

      {/* Modales de Rechazo */}
      <RechazoModal
        open={showRejectModal}
        onOpenChange={setShowRejectModal}
        onConfirm={handleRejectConfirm}
        tipoSolicitud={solicitud.tipo}
        empleado={solicitud.empleado}
      />

      <ConfirmacionRechazoModal
        open={showConfirmRejectModal}
        onOpenChange={setShowConfirmRejectModal}
        onConfirm={executeReject}
        isProcessing={isRejecting}
      />

      <RechazoExitosoModal
        open={showRejectSuccessModal}
        onOpenChange={setShowRejectSuccessModal}
        onAccept={closeRejectSuccess}
      />

      {/* Modal de confirmación de eliminación */}
      {showDeleteConfirmModal && (
        <Dialog open={showDeleteConfirmModal} onOpenChange={setShowDeleteConfirmModal}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Eliminar solicitud</DialogTitle>
              <DialogDescription>
                ¿Está seguro que desea eliminar esta solicitud? Esta acción no se puede deshacer.
              </DialogDescription>
            </DialogHeader>

            <DialogFooter className="mt-4">
              <Button className="flex-1" variant="outline" onClick={handleDeleteCancel} disabled={isDeleting}>
                Cancelar
              </Button>
              <Button className="flex-1" onClick={executeDelete} variant="destructive" disabled={isDeleting}>
                {isDeleting ? (
                  <>
                    <Clock className="mr-2 h-4 w-4 animate-spin" />
                    Procesando...
                  </>
                ) : (
                  "Eliminar"
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Modal de éxito de eliminación */}
      {showDeleteSuccessModal && (
        <Dialog open={showDeleteSuccessModal} onOpenChange={setShowDeleteSuccessModal}>
          <DialogContent className="sm:max-w-[425px]">
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-4">
                <Check className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg font-medium text-red-700 mb-2">¡Eliminación exitosa!</h3>
              <p className="text-gray-500">La solicitud ha sido eliminada correctamente.</p>
            </div>

            <DialogFooter>
              <Button onClick={handleDeleteSuccess} className="w-full bg-blue-600 hover:bg-blue-700">
                Aceptar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Modal de Edición */}
      <SolicitudFormModal
        open={showEditModal}
        onClose={() => setShowEditModal(false)}
        tipo={solicitud.tipo.toLowerCase()}
      />
    </div>
  )
}
