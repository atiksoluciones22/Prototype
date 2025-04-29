"use client"

import { useState } from "react"
import {
  Briefcase,
  Mail,
  Phone,
  Calendar,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  TimerIcon as Timeline,
  XCircle,
  Download,
  Edit,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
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

interface CandidatoDetalleProps {
  id: string
}

export default function CandidatoDetalle({ id }: CandidatoDetalleProps) {
  const [showSeleccionarDialog, setShowSeleccionarDialog] = useState(false)
  const [showRechazarDialog, setShowRechazarDialog] = useState(false)
  const { toast } = useToast()

  const [comentario, setComentario] = useState("")
  const [showConfirmationModal, setShowConfirmationModal] = useState(false)

  const [isRejecting, setIsRejecting] = useState(false)
  const [rejectSuccess, setRejectSuccess] = useState(false)
  const [isSelecting, setIsSelecting] = useState(false)
  const [selectSuccess, setSelectSuccess] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccessMessage, setShowSuccessMessage] = useState(false)

  // Datos de ejemplo - En una aplicación real, estos datos vendrían de una API
  const candidato = {
    id,
    nombre: "María Rodríguez",
    puesto: "Recepcionista",
    departamento: "Recepción",
    email: "maria.rodriguez@example.com",
    telefono: "+1 (555) 123-4567",
    fechaAplicacion: "15/03/2025",
    experiencia: "3 años",
    empresa: "Grupo Puntacana",
    sucursal: "Puntacana Resort & Club",
    estado: "Nuevo",
    iniciales: "MR",
    comentarios: "Candidata con experiencia previa en hoteles de lujo. Habla inglés y francés con fluidez.",
    progreso: 33,
    documentos: [
      {
        nombre: "CV_MariaRodriguez.pdf",
        tamaño: "1.2 MB",
        fecha: "15/03/2025",
      },
      {
        nombre: "Certificado_Idiomas.pdf",
        tamaño: "0.8 MB",
        fecha: "15/03/2025",
      },
    ],
    historial: [
      {
        nivel: 1,
        titulo: "Aplicación Recibida",
        fecha: "15/03/2025 10:30",
        usuario: "Sistema",
        iniciales: "S",
        estado: "completado",
        descripcion: "Aplicación recibida a través del portal de empleo",
      },
      {
        nivel: 2,
        titulo: "Revisión de CV",
        fecha: "16/03/2025 14:45",
        usuario: "Carlos Méndez",
        iniciales: "CM",
        estado: "completado",
        descripcion: "CV revisado y aprobado para entrevista",
      },
      {
        nivel: 3,
        titulo: "Entrevista Programada",
        estado: "en-proceso",
        fecha: "20/03/2025 09:00",
        usuario: "Ana Jiménez",
        iniciales: "AJ",
        descripcion: "Entrevista programada con el departamento de RRHH",
      },
    ],
  }

  const handleSeleccionar = () => {
    setIsSelecting(true)

    // Simulación de proceso
    setTimeout(() => {
      setSelectSuccess(true)

      // Mostrar toast después de un tiempo
      setTimeout(() => {
        toast({
          title: "Candidato seleccionado",
          description: "El candidato ha sido seleccionado y se ha notificado al departamento correspondiente.",
          variant: "success",
        })
      }, 1000)
    }, 1000)
  }

  const handleRechazar = () => {
    setIsRejecting(true)

    // Simulación de proceso
    setTimeout(() => {
      setRejectSuccess(true)

      // Mostrar toast después de un tiempo
      setTimeout(() => {
        toast({
          title: "Candidato rechazado",
          description: "El candidato ha sido rechazado y se ha notificado el motivo.",
          variant: "destructive",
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

  const getBadgeStyles = (estado: string) => {
    switch (estado) {
      case "Nuevo":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "En Proceso":
        return "bg-amber-50 text-amber-700 border-amber-200"
      case "Entrevistado":
        return "bg-purple-50 text-purple-700 border-purple-200"
      case "Seleccionado":
        return "bg-green-50 text-green-700 border-green-200"
      case "Rechazado":
        return "bg-red-50 text-red-700 border-red-200"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Columna Principal */}
      <div className="lg:col-span-2 space-y-6">
        {/* Información Principal */}
        <Card className="p-6 text-[14px]">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="bg-blue-100 text-blue-600 text-xl">{candidato.iniciales}</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-xl font-semibold">{candidato.nombre}</h1>
                <p className="text-gray-600">
                  {candidato.puesto} • {candidato.departamento}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <Badge variant="outline" className={getBadgeStyles(candidato.estado)}>
                {candidato.estado}
              </Badge>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Información de contacto</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <p>{candidato.email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <p>{candidato.telefono}</p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Detalles profesionales</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-gray-400" />
                    <p>Experiencia: {candidato.experiencia}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <p>Aplicación: {candidato.fechaAplicacion}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Comentarios</h3>
              <p>{candidato.comentarios}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-3">Documentos adjuntos</h3>
              {candidato.documentos.map((doc) => (
                <div
                  key={doc.nombre}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors mb-2"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <span className="text-sm font-medium">{doc.nombre}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-gray-500">
                      {doc.tamaño} • {doc.fecha}
                    </span>
                    <Button variant="ghost" size="sm">
                      Descargar
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Seguimiento */}
        <Card className="p-6 [&_span]:text-[14px]">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Timeline className="h-5 w-5 text-blue-600" />
              <h2 className="text-lg font-semibold">Proceso de Selección</h2>
            </div>
            <span className="text-2xl font-semibold text-blue-600">{candidato.progreso}%</span>
          </div>

          <Progress value={candidato.progreso} className="h-2 mb-8" />

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
              {candidato.historial.map((item, index) => (
                <div key={item.nivel} className="relative">
                  <div className="flex gap-3">
                    <div
                      className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center
                      ${
                        item.estado === "completado"
                          ? "bg-green-100 text-green-600"
                          : item.estado === "en-proceso"
                            ? "bg-amber-100 text-amber-600"
                            : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {getIconForEstado(item.estado)}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium">{item.titulo}</h3>
                        <Badge variant="outline" className="text-xs">
                          Nivel {item.nivel}
                        </Badge>
                      </div>

                      {item.fecha && (
                        <div className="flex flex-wrap items-center gap-4 text-sm">
                          <span className="text-gray-500 flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {item.fecha}
                          </span>

                          {item.usuario && (
                            <div className="flex items-center gap-2">
                              <Avatar className="h-[20px] w-[20px]">
                                <AvatarFallback style={{ fontSize: "10px" }}>{item.iniciales}</AvatarFallback>
                              </Avatar>
                              <span>{item.usuario}</span>
                            </div>
                          )}
                        </div>
                      )}

                      {item.descripcion && <p className="text-sm text-gray-500 mt-1">{item.descripcion}</p>}
                    </div>
                  </div>

                  {index < candidato.historial.length - 1 &&
                    index % 2 === 0 &&
                    index + 1 < candidato.historial.length && (
                      <div className="absolute left-4 top-8 bottom-0 w-[1px] bg-gray-200 hidden md:block" />
                    )}

                  {index < candidato.historial.length - 2 && (
                    <div className="absolute left-4 top-8 h-[calc(100%+1.5rem)] w-[1px] bg-gray-200 md:hidden" />
                  )}
                </div>
              ))}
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
              onClick={() => setShowSeleccionarDialog(true)}
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              Seleccionar Candidato
            </Button>
            <Button
              variant="outline"
              className="w-full bg-white border-red-600 text-red-600 hover:bg-red-50"
              onClick={() => setShowRechazarDialog(true)}
            >
              <XCircle className="mr-2 h-4 w-4" />
              Rechazar Candidato
            </Button>
            <Button
              variant="outline"
              className="w-full bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
              onClick={() => {
                toast({
                  title: "Programando entrevista",
                  description: "Abriendo calendario para programar entrevista...",
                })
              }}
            >
              <Calendar className="mr-2 h-4 w-4" />
              Programar Entrevista
            </Button>
            <Button
              variant="outline"
              className="w-full bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
              onClick={() => {
                toast({
                  title: "Descargando CV",
                  description: "Preparando archivo PDF...",
                })
                setTimeout(() => {
                  toast({
                    title: "Descarga completada",
                    description: "El CV se ha descargado correctamente.",
                  })
                }, 1500)
              }}
            >
              <Download className="mr-2 h-4 w-4" />
              Descargar CV
            </Button>
            <Button
              variant="outline"
              className="w-full bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
              onClick={() => {
                toast({
                  title: "Editando candidato",
                  description: "Abriendo formulario de edición...",
                })
              }}
            >
              <Edit className="mr-2 h-4 w-4" />
              Editar Candidato
            </Button>
          </div>
        </Card>

        {/* Información Adicional */}
        <Card className="p-6 [&_span]:text-[14px] [&_p]:text-[14px]">
          <h2 className="text-lg mb-4">Información Adicional</h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">Código de Candidato</p>
              <p className="font-medium">CAND-{id.padStart(6, "0")}</p>
            </div>
            <Separator />
            <div>
              <p className="text-sm text-gray-500 mb-1">Empresa</p>
              <p className="font-medium">{candidato.empresa}</p>
            </div>
            <Separator />
            <div>
              <p className="text-sm text-gray-500 mb-1">Sucursal</p>
              <p className="font-medium">{candidato.sucursal}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Diálogo de Selección */}
      <Dialog open={showSeleccionarDialog} onOpenChange={setShowSeleccionarDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Seleccionar candidato</DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea SELECCIONAR a {candidato.nombre} para el puesto de {candidato.puesto}?
            </DialogDescription>
          </DialogHeader>

          <div className="py-2">
            <Label htmlFor="comentarioSeleccion">Comentarios (opcional)</Label>
            <Textarea
              id="comentarioSeleccion"
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              placeholder="Añada comentarios adicionales si lo desea..."
              className="mt-2"
              showCount
              maxCount={200}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSeleccionarDialog(false)}>
              Cancelar
            </Button>
            <Button
              onClick={() => {
                setShowConfirmationModal(true)
                setShowSeleccionarDialog(false)
              }}
              className="bg-green-600 hover:bg-green-700"
            >
              Seleccionar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Diálogo de Rechazo */}
      <Dialog open={showRechazarDialog} onOpenChange={setShowRechazarDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rechazar candidato</DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea RECHAZAR a {candidato.nombre} para el puesto de {candidato.puesto}?
            </DialogDescription>
          </DialogHeader>

          <div className="py-2">
            <Label htmlFor="comentarioRechazo">Motivo del rechazo</Label>
            <Textarea
              id="comentarioRechazo"
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              placeholder="Indique el motivo del rechazo..."
              className="mt-2"
              required
              showCount
              maxCount={200}
            />
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRechazarDialog(false)}>
              Cancelar
            </Button>
            <Button onClick={handleRechazar} variant="destructive" disabled={!comentario.trim()}>
              Rechazar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showConfirmationModal} onOpenChange={setShowConfirmationModal}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Confirmar acción</DialogTitle>
            <DialogDescription>
              ¿Está completamente seguro de que desea seleccionar a este candidato? Esta acción notificará al
              departamento correspondiente.
            </DialogDescription>
          </DialogHeader>

          {showSuccessMessage ? (
            <div className="flex flex-col items-center justify-center py-6 text-center">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-medium text-green-700 mb-2">¡Selección exitosa!</h3>
              <p className="text-gray-500">El candidato ha sido seleccionado correctamente.</p>
            </div>
          ) : (
            <DialogFooter className="mt-4">
              <Button variant="outline" onClick={() => setShowConfirmationModal(false)} disabled={isSelecting}>
                Cancelar
              </Button>
              <Button
                onClick={() => {
                  setIsSelecting(true)
                  setShowSuccessMessage(true)

                  // Ejecutar la acción
                  handleSeleccionar()

                  // Mostrar mensaje por 2 segundos y luego cerrar los modales
                  setTimeout(() => {
                    setIsSelecting(false)
                    setShowSuccessMessage(false)
                    setShowConfirmationModal(false)

                    // Mostrar toast después de cerrar los modales
                    toast({
                      title: "Acción completada",
                      description: "El candidato ha sido seleccionado exitosamente.",
                      variant: "success",
                    })
                  }, 2000)
                }}
                className="bg-green-600 hover:bg-green-700"
                disabled={isSelecting}
              >
                {isSelecting ? (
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
