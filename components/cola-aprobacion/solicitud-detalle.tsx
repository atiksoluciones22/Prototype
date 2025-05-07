"use client"

import { useState } from "react"
import {
  Calendar,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Check,
  MessageSquare,
  Send,
  AlertTriangle,
  Download,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface SolicitudDetalleProps {
  id: string
}

export default function SolicitudDetalle({ id }: SolicitudDetalleProps) {
  const [showCancelDialog, setShowCancelDialog] = useState(false)
  const [showApproveDialog, setShowApproveDialog] = useState(false)
  const [showReturnToPreviousDialog, setShowReturnToPreviousDialog] = useState(false)
  const [showConfirmReturnToPreviousModal, setShowConfirmReturnToPreviousModal] = useState(false)
  const [isReturnToPreviousProcessing, setIsReturnToPreviousProcessing] = useState(false)
  const [showReturnToPreviousSuccessMessage, setShowReturnToPreviousSuccessMessage] = useState(false)
  const [comentarioReturnToPrevious, setComentarioReturnToPrevious] = useState("")
  const { toast } = useToast()

  const [comentarioOpcional, setComentarioOpcional] = useState("")
  const [showConfirmationModal, setShowConfirmationModal] = useState(false)

  const [isRejecting, setIsRejecting] = useState(false)
  const [rejectSuccess, setRejectSuccess] = useState(false)
  const [isApproving, setIsApproving] = useState(false)
  const [approveSuccess, setApproveSuccess] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccessMessage, setShowSuccessMessage] = useState(false)
  const [comentario, setComentario] = useState("")
  const [diasAprobar, setDiasAprobar] = useState("")
  const [showValidationModal, setShowValidationModal] = useState(false)
  const diasDisponibles = 20

  // Datos de ejemplo - En una aplicación real, estos datos vendrían de una API
  const solicitud = {
    id: "REQ-000001",
    tipo: "Permiso",
    empleado: "María Rodríguez",
    departamento: "Recepción",
    fecha: "15/03/2025",
    periodo: "01/04/2025 - 15/04/2025",
    motivo: "Vacaciones anuales programadas",
    comentarios: "Solicito mis vacaciones anuales para visitar a mi familia en Santiago.",
    estado: "Pendiente",
    prioridad: "Alta",
    nivelAprobacion: "2 de 3",
    progreso: 33,
    documentos: [
      {
        nombre: "Justificación.pdf",
        tamaño: "1.2 MB",
        fecha: "15/03/2025",
      },
    ],
    historial: [
      {
        nivel: 1,
        titulo: "Solicitud Creada",
        fecha: "15/03/2025 10:30",
        usuario: "María Rodríguez",
        iniciales: "MR",
        estado: "completado",
        descripcion: "Solicitud creada",
      },
      {
        nivel: 2,
        titulo: "Firmado",
        fecha: "16/03/2025 02:40",
        usuario: "José Romero",
        iniciales: "JR",
        departamento: "Recursos Humanos",
        estado: "completado",
        descripcion: "Firmado por supervisor",
      },
      {
        nivel: 2,
        titulo: "En Espera de Aprobación",
        fecha: "",
        usuario: "",
        iniciales: "",
        estado: "en-proceso",
        descripcion: "En proceso de aprobación",
      },
      {
        nivel: 3,
        titulo: "Pendiente de Firma",
        fecha: "",
        usuario: "",
        iniciales: "",
        estado: "pendiente",
        descripcion: "Pendiente de firma final",
      },
      {
        nivel: 0,
        titulo: "Aprobado",
        fecha: "",
        usuario: "",
        iniciales: "",
        estado: "pendiente",
        descripcion: "Pendiente de aprobación final",
      },
    ],
    indicadores: {
      tiempoAtencion: {
        dias: 2,
        promedio: 3,
      },
      cantidadSolicitudes: {
        mes: 4,
        promedio: 2,
      },
    },
  }

  const handleAprobar = () => {
    setIsApproving(true)

    // Simulación de proceso
    setTimeout(() => {
      setApproveSuccess(true)

      // Mostrar toast después de un tiempo
      setTimeout(() => {
        toast({
          title: "Solicitud aprobada",
          description: "La solicitud ha sido aprobada y notificada al solicitante.",
          variant: "success",
        })
      }, 1000)
    }, 1000)
  }

  const [showConfirmationRejectModal, setShowConfirmationRejectModal] = useState(false)
  const [isRejectProcessing, setIsRejectProcessing] = useState(false)
  const [showRejectSuccessMessage, setShowRejectSuccessMessage] = useState(false)

  const handleRechazar = () => {
    setIsRejecting(true)

    // Simulación de proceso
    setTimeout(() => {
      setRejectSuccess(true)

      // Mostrar toast después de un tiempo
      setTimeout(() => {
        toast({
          title: "Solicitud rechazada",
          description: "La solicitud ha sido rechazada y se ha notificado al solicitante el motivo.",
          variant: "destructive",
        })
      }, 1000)
    }, 1000)
  }

  const handleReturnToPrevious = () => {
    setIsReturnToPreviousProcessing(true)

    // Simulación de proceso
    setTimeout(() => {
      setShowReturnToPreviousSuccessMessage(true)

      // Mostrar toast después de un tiempo
      setTimeout(() => {
        toast({
          title: "Solicitud devuelta",
          description: "La solicitud ha sido devuelta al nivel anterior y se ha notificado al aprobador previo.",
          variant: "default",
        })
      }, 1000)
    }, 1000)
  }

  const getIconForEstado = (estado: string) => {
    switch (estado) {
      case "completado":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "en-proceso":
        return <Clock className="h-5 w-5 text-amber-500" />
      case "pendiente":
        return <AlertCircle className="h-5 w-5 text-gray-400" />
      default:
        return <AlertCircle className="h-5 w-5 text-gray-400" />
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
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 [&_p]:text-[14px]">
      {/* Columna Principal */}
      <div className="lg:col-span-2 space-y-6">
        {/* Información Principal */}
        <Card className="p-6 [&_p]:text-[14px]">
          {/* ENCABEZADO */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-xl font-semibold">Solicitud de {solicitud.tipo}</h1>
                <p className="text-gray-600 break-words">
                  Código 999 • {solicitud.empleado} • {solicitud.departamento}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-start sm:items-end gap-1">
              <Badge className="rounded-full text-xs font-semibold px-2.5 py-0.5 border border-gray-200 transition-colors bg-amber-50 text-amber-700">
                {solicitud.estado}
              </Badge>
              <span className="text-sm text-gray-500">Nivel {solicitud.historial.length}</span>
            </div>
          </div>

          {/* DETALLES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Fecha de Solicitud</h3>
              <p>{solicitud.fecha}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Período</h3>
              <p>{solicitud.periodo}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Días Solicitados</h3>
              <p>15 días</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Días Disponibles</h3>
              <p>20 días</p>
            </div>
          </div>

          {/* MOTIVO + SELECT OCULTO */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
            <div className="col-span-full">
              <h3 className="text-sm font-medium text-gray-500 mb-1">Motivo</h3>
              <p className="break-words">{solicitud.motivo}</p>
            </div>
            <div className="hidden">
              <h3 className="text-sm font-medium text-gray-500 mb-1">Días a Aprobar</h3>
              <Select
                value={diasAprobar}
                onValueChange={(value) => {
                  if (Number.parseInt(value) > diasDisponibles) {
                    setShowValidationModal(true)
                  } else {
                    setDiasAprobar(value)
                  }
                }}
              >
                <SelectTrigger id="area" className="w-full">
                  <SelectValue placeholder="Seleccione días" />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 30 }, (_, i) => i + 1).map((num) => (
                    <SelectItem key={num} value={num.toString()}>
                      {num} {num === 1 ? "día" : "días"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* COMENTARIOS */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-500 mb-1">Comentarios</h3>
            <p className="break-words">{solicitud.comentarios}</p>
          </div>

          {/* DOCUMENTOS ADJUNTOS */}
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-3">Documentos adjuntos</h3>
            {solicitud.documentos.map((doc) => (
              <div
                key={doc.nombre}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-blue-600" />
                  <span className="text-sm font-medium break-words">{doc.nombre}</span>
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 text-sm">
                  <span className="text-xs text-gray-500">{doc.tamaño} • {doc.fecha}</span>
                  <Button variant="ghost" size="sm">Descargar</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>


        {/* Seguimiento de la Solicitud */}
        <Card className="p-4 sm:p-6 [&_p]:text-[14px] max-w-full overflow-x-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-3 sm:gap-2">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-600" />
              <h2 className="text-lg font-semibold">Seguimiento de la Solicitud</h2>
            </div>
            <span className="text-blue-600 font-semibold text-sm sm:text-base">20%</span>
          </div>

          {/* Barra de progreso */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
            <div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: `20%` }} />
          </div>

          {/* Timeline de aprobación adaptado a móviles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Columna izquierda */}
            <div className="space-y-6">
              {/* Solicitud Creada */}
              <div className="flex items-start gap-4">
                <div className="mt-1 shrink-0">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center bg-green-100">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  </div>
                </div>
                <div className="min-w-0">
                  <h3 className="font-medium leading-tight">Solicitud Creada</h3>
                  <div className="flex items-center text-sm text-gray-500 mt-1">
                    <Clock className="h-3.5 w-3.5 mr-1" />
                    <span>15/03/2025 10:30</span>
                  </div>
                  <div className="flex items-center mt-1">
                    <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-blue-100 text-xs font-medium text-blue-700 mr-2">
                      MR
                    </span>
                    <span className="text-sm text-wrap">María Rodríguez</span>
                  </div>
                </div>
              </div>

              {/* En Espera de Aprobación */}
              <div className="flex items-start gap-4">
                <div className="mt-1 shrink-0">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center bg-amber-100">
                    <AlertCircle className="h-4 w-4 text-amber-600" />
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-medium">En Espera de Aprobación</h3>
                    <Badge variant="outline" className="text-xs py-0 h-5">Nivel 2</Badge>
                  </div>
                </div>
              </div>

              {/* Aprobado */}
              <div className="flex items-start gap-4">
                <div className="mt-1 shrink-0">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center bg-gray-100">
                    <Clock className="h-4 w-4 text-gray-400" />
                  </div>
                </div>
                <div className="min-w-0">
                  <h3 className="font-medium">Aprobado</h3>
                </div>
              </div>
            </div>

            {/* Columna derecha */}
            <div className="space-y-6">
              {/* Corregido */}
              <div className="flex items-start gap-4">
                <div className="mt-1 shrink-0">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center bg-blue-100">
                    <CheckCircle className="h-4 w-4 text-blue-600" />
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-medium">Corregido</h3>
                    <Badge variant="outline" className="text-xs py-0 h-5">Nivel 1</Badge>
                  </div>
                  <div className="flex items-center text-sm text-gray-500 mt-1">
                    <Clock className="h-3.5 w-3.5 mr-1" />
                    <span>16/03/2025 14:20</span>
                  </div>
                  <div className="flex items-center mt-1">
                    <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-blue-100 text-xs font-medium text-blue-700 mr-2">
                      JR
                    </span>
                    <span className="text-sm text-wrap">José Romero • Recursos Humanos</span>
                  </div>
                </div>
              </div>

              {/* Pendiente de Firma */}
              <div className="flex items-start gap-4">
                <div className="mt-1 shrink-0">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center bg-gray-100">
                    <Clock className="h-4 w-4 text-gray-400" />
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-medium">Pendiente de Firma</h3>
                    <Badge variant="outline" className="text-xs py-0 h-5">Nivel 3</Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>



        {/* Comentarios */}
        <Card className="p-6 [&_p]:text-[14px]">
          <div className="flex items-center gap-2 mb-6">
            <MessageSquare className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-semibold">Comentarios</h2>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4">
              <Avatar className="h-10 w-10">
                <AvatarFallback>MG</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">María González</span>
                  <span className="text-sm text-gray-500">12/03/2025 09:20</span>
                </div>
                <p className="mt-1">Solicito vacaciones según lo acordado con mi supervisor.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Avatar className="h-10 w-10">
                <AvatarFallback>JP</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">Juan Pérez</span>
                  <span className="text-sm text-gray-500">12/03/2025 10:35</span>
                </div>
                <p className="mt-1">Revisado y aprobado a nivel de supervisión directa.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Avatar className="h-10 w-10">
                <AvatarFallback>JP</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium">Juan Pérez</span>
                  <span className="text-sm text-gray-500">12/03/2025 14:50</span>
                </div>
                <p className="mt-1">Confirmada la disponibilidad para las fechas solicitadas.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Avatar className="h-10 w-10">
                <AvatarFallback>UA</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <Textarea placeholder="Escriba un comentario..." className="resize-none" />
                <Button className="mt-2" size="sm">
                  <Send className="h-4 w-4 mr-2" />
                  Enviar comentario
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Columna Lateral */}
      <div className="space-y-6">
        {/* Acciones */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Acciones</h2>
          <div className="space-y-3">
            <Button
              className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
              onClick={() => {
                setComentarioOpcional("")
                setShowApproveDialog(true)
              }}
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              Aprobar Solicitud
            </Button>
            <Button
              variant="outline"
              className="w-full bg-white border-red-600 text-red-600 hover:bg-red-50"
              onClick={() => {
                setComentario("")
                setShowCancelDialog(true)
              }}
            >
              <XCircle className="mr-2 h-4 w-4" />
              Rechazar Solicitud
            </Button>
            <Button
              variant="outline"
              className="w-full mt-3 bg-white border-amber-600 text-amber-600 hover:bg-amber-50"
              onClick={() => {
                setComentarioReturnToPrevious("")
                setShowReturnToPreviousDialog(true)
              }}
            >
              <AlertTriangle className="mr-2 h-4 w-4" />
              Rechazar y volver al nivel anterior
            </Button>
            <Button
              variant="outline"
              className="w-full bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
              onClick={() => {
                // Download logic would go here
                toast({
                  title: "Descarga iniciada",
                  description: "El documento se está descargando.",
                  variant: "default",
                })
              }}
            >
              <Download className="mr-2 h-4 w-4" />
              Descargar PDF
            </Button>
          </div>
        </Card>

        {/* Información Adicional */}
        <Card className="p-6 [&_span]:text-[14px] [&_p]:text-[14px]">
          <h2 className="text-lg font-semibold mb-4">Información Adicional</h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">ID de Solicitud</p>
              <p className="font-medium">SOL-000001</p>
            </div>
            <Separator />
            <div>
              <p className="text-sm text-gray-500 mb-1">Creada por</p>
              <p className="font-medium">{solicitud.empleado}</p>
            </div>
            <Separator />
            <div>
              <p className="text-sm text-gray-500 mb-1">Departamento</p>
              <p className="font-medium">{solicitud.departamento}</p>
            </div>
          </div>
        </Card>

        {/* Historial de Solicitudes */}
        <Card className="p-6 [&_p]:text-[14px]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Historial de Solicitudes</h2>
            <Badge className="bg-blue-50 text-blue-700 border-blue-200">Últimos 3 meses</Badge>
          </div>

          <p className="text-sm text-gray-500 mb-4">Solicitudes de {solicitud.tipo.toLowerCase()} del empleado</p>

          <div className="space-y-2 text-[14px]">
            <div className="flex justify-between items-center p-3 border rounded-md">
              <div className="flex gap-4">
                <span className="text-gray-500">16/03/2025</span>
                <span>{solicitud.tipo.charAt(0).toUpperCase() + solicitud.tipo.slice(1).toLowerCase()}</span>
              </div>
              <Badge className="bg-blue-50 text-blue-700 border-blue-200">Aprobada</Badge>
            </div>

            <div className="flex justify-between items-center p-3 border rounded-md">
              <div className="flex gap-4">
                <span className="text-gray-500">16/03/2025</span>
                <span>{solicitud.tipo.charAt(0).toUpperCase() + solicitud.tipo.slice(1).toLowerCase()}</span>
              </div>
              <Badge className="bg-blue-50 text-blue-700 border-blue-200">Rechazada</Badge>
            </div>

            <div className="flex justify-between items-center p-3 border rounded-md">
              <div className="flex gap-4">
                <span className="text-gray-500">10/02/2025</span>
                <span>{solicitud.tipo.charAt(0).toUpperCase() + solicitud.tipo.slice(1).toLowerCase()}</span>
              </div>
              <Badge className="bg-blue-50 text-blue-700 border-blue-200">Aprobada</Badge>
            </div>

            <div className="flex justify-between items-center p-3 border rounded-md">
              <div className="flex gap-4">
                <span className="text-gray-500">20/12/2024</span>
                <span>{solicitud.tipo.charAt(0).toUpperCase() + solicitud.tipo.slice(1).toLowerCase()}</span>
              </div>
              <Badge className="bg-blue-50 text-blue-700 border-blue-200">Aprobada</Badge>
            </div>
          </div>
        </Card>
      </div>

      {/* Diálogo de Rechazo */}
      <Dialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <DialogContent className="sm:max-w-[600px] w-[95vw] max-h-[90vh] overflow-y-auto px-4 sm:px-6">
          <DialogHeader>
            <DialogTitle>Rechazar solicitud</DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea RECHAZAR la solicitud de {solicitud.tipo.toLowerCase()} de {solicitud.empleado}?
            </DialogDescription>
          </DialogHeader>

          <div className="py-2">
            <Label htmlFor="comentario">Motivo del rechazo</Label>
            <Textarea
              id="comentario"
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              placeholder="Indique el motivo del rechazo..."
              className="mt-2"
              required
              showCount
              maxCount={200}
            />
          </div>

          <DialogFooter className="flex flex-col sm:flex-row gap-4 sm:gap-2">
            <Button variant="outline" onClick={() => setShowCancelDialog(false)}>
              Cancelar
            </Button>
            <Button
              onClick={() => setShowConfirmationRejectModal(true)}
              variant="destructive"
              disabled={!comentario.trim()}
            >
              Rechazar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Diálogo de Aprobación */}
      <Dialog open={showApproveDialog} onOpenChange={setShowApproveDialog}>
        <DialogContent className="sm:max-w-[600px] w-[95vw] max-h-[90vh] overflow-y-auto px-4 sm:px-6">
          <DialogHeader>
            <DialogTitle>Aprobar solicitud</DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea APROBAR la solicitud de {solicitud.tipo.toLowerCase()} de {solicitud.empleado}?
            </DialogDescription>
          </DialogHeader>

          <div className="py-2">
            <Label htmlFor="comentarioOpcional">Comentarios (opcional)</Label>
            <Textarea
              id="comentarioOpcional"
              value={comentarioOpcional}
              onChange={(e) => setComentarioOpcional(e.target.value)}
              placeholder="Añada comentarios adicionales si lo desea..."
              className="mt-2"
              showCount
              maxCount={200}
            />
          </div>
          <DialogFooter className="flex flex-col sm:flex-row gap-4 sm:gap-2">
            <Button variant="outline" onClick={() => setShowApproveDialog(false)}>
              Cancelar
            </Button>
            <Button
              onClick={() => {
                setShowConfirmationModal(true)
                setShowApproveDialog(false)
              }}
              className="bg-green-600 hover:bg-green-700"
            >
              Aprobar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showConfirmationModal} onOpenChange={setShowConfirmationModal}>
        <DialogContent className="sm:max-w-[425px]">
          {!showSuccessMessage && (
            <DialogHeader>
              <DialogTitle>Confirmar acción</DialogTitle>
              <DialogDescription>
                ¿Está completamente seguro de que desea aprobar esta solicitud? Esta acción no se puede deshacer.
              </DialogDescription>
            </DialogHeader>
          )}

          {showSuccessMessage ? (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
                <Check className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-medium text-green-700 mb-2">¡Aprobación exitosa!</h3>
              <p className="text-gray-500">La solicitud ha sido aprobada correctamente.</p>
            </div>
          ) : (
            <DialogFooter className="mt-4">
              <Button variant="outline" onClick={() => setShowConfirmationModal(false)} disabled={isApproving}>
                Cancelar
              </Button>
              <Button
                onClick={() => {
                  setIsApproving(true)
                  setShowSuccessMessage(true)

                  // Ejecutar la acción
                  handleAprobar()

                  // Mostrar mensaje por 2 segundos y luego cerrar los modales
                  setTimeout(() => {
                    setIsApproving(false)
                    setShowSuccessMessage(false)
                    setShowConfirmationModal(false)

                    // Mostrar toast después de cerrar los modales
                    toast({
                      title: "Acción completada",
                      description: "La solicitud ha sido aprobada exitosamente.",
                      variant: "success",
                    })
                  }, 2000)
                }}
                className="bg-green-600 hover:bg-green-700"
                disabled={isApproving}
              >
                {isApproving ? (
                  <>
                    <Clock className="mr-2 h-4 w-4 animate-spin" />
                    Procesando...
                  </>
                ) : (
                  "Confirmar"
                )}
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={showConfirmationRejectModal} onOpenChange={setShowConfirmationRejectModal}>
        <DialogContent className="sm:max-w-[425px]">
          {!showRejectSuccessMessage && (
            <DialogHeader>
              <DialogTitle>Confirmar acción</DialogTitle>
              <DialogDescription>
                ¿Está completamente seguro de que desea rechazar esta solicitud? Esta acción no se puede deshacer.
              </DialogDescription>
            </DialogHeader>
          )}

          {showRejectSuccessMessage ? (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-4">
                <Check className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg font-medium text-red-700 mb-2">¡Rechazo exitoso!</h3>
              <p className="text-gray-500">La solicitud ha sido rechazada correctamente.</p>
            </div>
          ) : (
            <DialogFooter className="mt-4">
              <Button
                variant="outline"
                onClick={() => setShowConfirmationRejectModal(false)}
                disabled={isRejectProcessing}
              >
                Cancelar
              </Button>
              <Button
                onClick={() => {
                  // Validar comentario para rechazo
                  if (!comentario.trim()) {
                    toast({
                      title: "Se requiere un comentario",
                      description: "Por favor, indique el motivo del rechazo.",
                      variant: "destructive",
                    })
                    return
                  }

                  setIsRejectProcessing(true)
                  setShowRejectSuccessMessage(true)

                  // Ejecutar la acción
                  handleRechazar()

                  // Mostrar mensaje por 2 segundos y luego cerrar los modales
                  setTimeout(() => {
                    setIsRejectProcessing(false)
                    setShowRejectSuccessMessage(false)
                    setShowConfirmationRejectModal(false)
                    setShowCancelDialog(false)

                    // Mostrar toast después de cerrar los modales
                    toast({
                      title: "Acción completada",
                      description: "La solicitud ha sido rechazada exitosamente.",
                      variant: "destructive",
                    })
                  }, 2000)
                }}
                variant="destructive"
                disabled={isRejectProcessing}
              >
                {isRejectProcessing ? (
                  <>
                    <Clock className="mr-2 h-4 w-4 animate-spin" />
                    Procesando...
                  </>
                ) : (
                  "Confirmar"
                )}
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>

      {/* Modal de Validación de Días */}
      <Dialog open={showValidationModal} onOpenChange={setShowValidationModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Límite de días excedido</DialogTitle>
          </DialogHeader>
          <div className="py-3">
            <p>No es posible aprobar más días de los disponibles ({diasDisponibles} días).</p>
            <p className="mt-2">Por favor, seleccione un número de días igual o menor a los disponibles.</p>
          </div>
          <DialogFooter>
            <Button onClick={() => setShowValidationModal(false)}>Entendido</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Diálogo de Retorno al Nivel Anterior */}
      <Dialog open={showReturnToPreviousDialog} onOpenChange={setShowReturnToPreviousDialog}>
        <DialogContent className="sm:max-w-[600px] w-[95vw] max-h-[90vh] overflow-y-auto px-4 sm:px-6">
          <DialogHeader>
            <DialogTitle>Devolver solicitud al nivel anterior</DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea DEVOLVER la solicitud de {solicitud.tipo.toLowerCase()} de {solicitud.empleado} al
              nivel anterior?
            </DialogDescription>
          </DialogHeader>

          <div className="py-2">
            <Label htmlFor="comentarioReturnToPrevious">Motivo de la devolución</Label>
            <Textarea
              id="comentarioReturnToPrevious"
              value={comentarioReturnToPrevious}
              onChange={(e) => setComentarioReturnToPrevious(e.target.value)}
              placeholder="Indique el motivo por el que devuelve la solicitud al nivel anterior..."
              className="mt-2"
              required
              showCount
              maxCount={200}
            />
          </div>

          <DialogFooter className="flex flex-col sm:flex-row gap-4 sm:gap-2">
            <Button variant="outline" onClick={() => setShowReturnToPreviousDialog(false)}>
              Cancelar
            </Button>
            <Button
              onClick={() => {
                setShowConfirmReturnToPreviousModal(true)
                setShowReturnToPreviousDialog(false)
              }}
              className="bg-amber-600 hover:bg-amber-700 text-white"
              disabled={!comentarioReturnToPrevious.trim()}
            >
              Devolver al nivel anterior
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showConfirmReturnToPreviousModal} onOpenChange={setShowConfirmReturnToPreviousModal}>
        <DialogContent className="sm:max-w-[425px]">
          {!showReturnToPreviousSuccessMessage && (
            <DialogHeader>
              <DialogTitle>Confirmar acción</DialogTitle>
              <DialogDescription>
                ¿Está completamente seguro de que desea devolver esta solicitud al nivel anterior? Esta acción no se
                puede deshacer.
              </DialogDescription>
            </DialogHeader>
          )}

          {showReturnToPreviousSuccessMessage ? (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mb-4">
                <Check className="h-6 w-6 text-amber-600" />
              </div>
              <h3 className="text-lg font-medium text-amber-700 mb-2">¡Devolución exitosa!</h3>
              <p className="text-gray-500">La solicitud ha sido devuelta al nivel anterior correctamente.</p>
            </div>
          ) : (
            <DialogFooter className="mt-4">
              <Button
                variant="outline"
                onClick={() => setShowConfirmReturnToPreviousModal(false)}
                disabled={isReturnToPreviousProcessing}
              >
                Cancelar
              </Button>
              <Button
                onClick={() => {
                  // Validar comentario para devolución
                  if (!comentarioReturnToPrevious.trim()) {
                    toast({
                      title: "Se requiere un comentario",
                      description: "Por favor, indique el motivo de la devolución.",
                      variant: "destructive",
                    })
                    return
                  }

                  setIsReturnToPreviousProcessing(true)
                  setShowReturnToPreviousSuccessMessage(true)

                  // Ejecutar la acción
                  handleReturnToPrevious()

                  // Mostrar mensaje por 2 segundos y luego cerrar los modales
                  setTimeout(() => {
                    setIsReturnToPreviousProcessing(false)
                    setShowReturnToPreviousSuccessMessage(false)
                    setShowConfirmReturnToPreviousModal(false)

                    // Mostrar toast después de cerrar los modales
                    toast({
                      title: "Acción completada",
                      description: "La solicitud ha sido devuelta al nivel anterior exitosamente.",
                      variant: "default",
                    })
                  }, 2000)
                }}
                className="bg-amber-600 hover:bg-amber-700 text-white"
                disabled={isReturnToPreviousProcessing}
              >
                {isReturnToPreviousProcessing ? (
                  <>
                    <Clock className="mr-2 h-4 w-4 animate-spin" />
                    Procesando...
                  </>
                ) : (
                  "Confirmar"
                )}
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
