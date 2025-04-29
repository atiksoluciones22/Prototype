"use client"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { ChevronLeft, FileText, Calendar, Check, Clock, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import SolicitudDetalle from "@/components/solicitudes/solicitud-detalle"
import PermisoSeguimiento from "@/components/solicitudes/permiso-seguimiento"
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

export default function SolicitudDetallePage({ params }: { params: { id: string } }) {
  const { id } = params
  const [showApproveModal, setShowApproveModal] = useState(false)
  const [showConfirmApproveModal, setShowConfirmApproveModal] = useState(false)
  const [showApproveSuccessModal, setShowApproveSuccessModal] = useState(false)
  const [isApproving, setIsApproving] = useState(false)

  const [showRejectModal, setShowRejectModal] = useState(false)
  const [showConfirmRejectModal, setShowConfirmRejectModal] = useState(false)
  const [showRejectSuccessModal, setShowRejectSuccessModal] = useState(false)
  const [isRejecting, setIsRejecting] = useState(false)

  const [comentario, setComentario] = useState("")

  const [showDeleteConfirmModal, setShowDeleteConfirmModal] = useState(false)
  const [showDeleteSuccessModal, setShowDeleteSuccessModal] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const router = useRouter()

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
  }

  const closeRejectSuccess = () => {
    setShowRejectSuccessModal(false)
    setComentario("")
  }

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
    router.push("/solicitudes")
  }

  // Si el ID es 4, mostramos la vista específica para Permiso
  if (id === "4") {
    return (
      <main className="p-6">
        <div className="mb-6">
          <div className="flex items-center gap-6">
            <Button variant="outline" size="sm" className="gap-2 px-3 bg-white" asChild>
              <Link href="/solicitudes">
                <ChevronLeft className="h-5 w-5" />
                Volver
              </Link>
            </Button>
            <h1 className="text-2xl font-semibold">Detalle de Permiso</h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Request Details */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6">
                {/* Request Header */}
                <div className="flex items-start mb-6">
                  <div className="bg-blue-50 p-3 rounded-lg mr-4">
                    <Calendar className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold">Solicitud de Permiso</h2>
                    <p className="text-sm text-gray-500">Código 004 • Julia Hernández • Spa</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" className="h-7 px-2 py-1 text-xs flex items-center gap-1">
                        <Download className="h-3 w-3" />
                        Descargar
                      </Button>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                        Pendiente
                      </span>
                    </div>
                    <span className="text-xs text-gray-500 mt-1">Nivel 2</span>
                  </div>
                </div>

                {/* Request Details */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Fecha de Solicitud</h3>
                    <p className="text-sm">15/03/2025</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Período</h3>
                    <p className="text-sm">20/03/2025 - 22/03/2025</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Días Solicitados</h3>
                    <p className="text-sm">3 días</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Días Disponibles</h3>
                    <p className="text-sm">15 días</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Motivo</h3>
                  <p className="text-sm">Asuntos personales</p>
                </div>

                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Comentarios</h3>
                  <p className="text-sm">Necesito ausentarme por asuntos personales urgentes.</p>
                </div>

                {/* Empresa y Sucursal */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Empresa</h3>
                    <p className="text-sm">AM Resorts</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Sucursal</h3>
                    <p className="text-sm">Secrets Cap Cana</p>
                  </div>
                </div>

                {/* Attached Document */}
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Documento adjunto</h3>
                  <div className="flex items-center justify-between p-3 border rounded-md">
                    <div className="flex items-center">
                      <FileText className="h-5 w-5 text-blue-600 mr-2" />
                      <span className="text-sm">Justificación.pdf</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <span className="mr-3">0.8 MB • 15/03/2025</span>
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
              <PermisoSeguimiento />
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
                    className="gap-2 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full bg-gradient-to-r from-green-600 to-green-800 hover:from-green-700 hover:to-green-900"
                    onClick={() => setShowApproveModal(true)}
                  >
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
                      className="lucide lucide-circle-check-big mr-2 h-4 w-4"
                    >
                      <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                      <path d="m9 11 3 3L22 4"></path>
                    </svg>
                    Aprobar Solicitud
                  </Button>
                  <Button
                    variant="outline"
                    className="gap-2 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border bg-white h-10 px-4 py-2 w-full text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700 dark:border-red-900 dark:hover:bg-red-950"
                    onClick={() => setShowRejectModal(true)}
                  >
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
                      className="lucide lucide-circle-x mr-2 h-4 w-4"
                    >
                      <circle cx="12" cy="12" r="10"></circle>
                      <path d="m15 9-6 6"></path>
                      <path d="m9 9 6 6"></path>
                    </svg>
                    Rechazar Solicitud
                  </Button>
                  <Button
                    variant="outline"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border hover:text-accent-foreground h-10 px-4 py-2 w-full bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                  >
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
                      className="lucide lucide-square-pen mr-2 h-4 w-4"
                    >
                      <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                      <path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"></path>
                    </svg>
                    Editar Solicitud
                  </Button>
                  <Button
                    variant="outline"
                    className="gap-2 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border bg-white h-10 px-4 py-2 w-full text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700 dark:border-red-900 dark:hover:bg-red-950"
                    onClick={handleDelete}
                  >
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
                      className="lucide lucide-trash mr-2 h-4 w-4"
                    >
                      <path d="M3 6h18"></path>
                      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                    </svg>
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
                      2 en el último mes <span className="text-gray-500">(promedio: 1)</span>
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
                    <p className="text-sm">SOL-000004</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Creada por</h3>
                    <p className="text-sm">Julia Hernández</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">Departamento</h3>
                    <p className="text-sm">Spa</p>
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

                <p className="text-sm text-gray-500 mb-3">Solicitudes de permiso del empleado</p>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-2.5 rounded-md border border-gray-200 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">16/03/2025</span>
                      <span className="font-medium">Permiso</span>
                    </div>
                    <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-blue-50 text-blue-700 border-blue-200">
                      Aprobada
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-md border border-gray-200 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">10/02/2025</span>
                      <span className="font-medium">Permiso</span>
                    </div>
                    <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-blue-50 text-blue-700 border-blue-200">
                      Rechazada
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-md border border-gray-200 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">20/12/2024</span>
                      <span className="font-medium">Permiso</span>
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
          tipoSolicitud={id === "4" ? "Permiso" : "Vacaciones"}
          empleado={id === "4" ? "Julia Hernández" : "María Rodríguez"}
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
          tipoSolicitud={id === "4" ? "Permiso" : "Vacaciones"}
          empleado={id === "4" ? "Julia Hernández" : "María Rodríguez"}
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
                <Button variant="outline" onClick={handleDeleteCancel} disabled={isDeleting}>
                  Cancelar
                </Button>
                <Button onClick={executeDelete} variant="destructive" disabled={isDeleting}>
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
      </main>
    )
  }

  // Para otros IDs, mostramos el componente genérico
  return <SolicitudDetalle id={id} />
}
