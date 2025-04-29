"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Edit, CheckCircle, XCircle, Ban, Trash, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

interface SolicitudAccionesProps {
  id: string
}

export default function SolicitudAcciones({ id }: SolicitudAccionesProps) {
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean
    action: "aprobar" | "rechazar" | "cancelar" | "eliminar" | null
    title: string
    description: string
    buttonText: string
    buttonVariant: "default" | "destructive"
    showComments: boolean
  }>({
    open: false,
    action: null,
    title: "",
    description: "",
    buttonText: "",
    buttonVariant: "default",
    showComments: false,
  })

  const [comentario, setComentario] = useState("")
  const { toast } = useToast()
  const router = useRouter()

  const handleAction = (action: "aprobar" | "rechazar" | "cancelar" | "eliminar") => {
    const dialogConfig = {
      open: true,
      action,
      title: "",
      description: "",
      buttonText: "",
      buttonVariant: "default" as "default" | "destructive",
      showComments: action === "rechazar", // Solo mostrar comentarios al rechazar
    }

    switch (action) {
      case "aprobar":
        dialogConfig.title = "Aprobar solicitud"
        dialogConfig.description = "¿Está seguro que desea APROBAR la solicitud de vacaciones?"
        dialogConfig.buttonText = "Aprobar"
        dialogConfig.buttonVariant = "default"
        break
      case "rechazar":
        dialogConfig.title = "Rechazar solicitud"
        dialogConfig.description = "¿Está seguro que desea RECHAZAR la solicitud de vacaciones?"
        dialogConfig.buttonText = "Rechazar"
        dialogConfig.buttonVariant = "destructive"
        break
      case "cancelar":
        dialogConfig.title = "Cancelar solicitud"
        dialogConfig.description = "¿Está seguro que desea CANCELAR la solicitud de vacaciones?"
        dialogConfig.buttonText = "Cancelar"
        dialogConfig.buttonVariant = "destructive"
        break
      case "eliminar":
        dialogConfig.title = "Eliminar solicitud"
        dialogConfig.description =
          "¿Está seguro que desea ELIMINAR la solicitud de vacaciones? Esta acción no se puede deshacer."
        dialogConfig.buttonText = "Eliminar"
        dialogConfig.buttonVariant = "destructive"
        break
    }

    setConfirmDialog(dialogConfig)
  }

  const handleEdit = () => {
    // Redirigir a la página de edición
    router.push(`/solicitudes/editar/${id}`)
  }

  const handleDownload = () => {
    // Simulación de descarga
    toast({
      title: "Descargando solicitud",
      description: "Preparando archivo PDF...",
    })

    setTimeout(() => {
      toast({
        title: "Descarga completada",
        description: "La solicitud se ha descargado correctamente.",
      })
    }, 1500)
  }

  const confirmAction = () => {
    // Aquí iría la lógica para realizar la acción
    console.log(`Solicitud ${id} - Acción: ${confirmDialog.action}`)

    if (confirmDialog.action === "rechazar" && !comentario.trim() && confirmDialog.showComments) {
      toast({
        title: "Se requiere un comentario",
        description: "Por favor, indique el motivo del rechazo.",
        variant: "destructive",
      })
      return
    }

    // Mensaje personalizado según la acción
    let title = ""
    let description = ""

    switch (confirmDialog.action) {
      case "aprobar":
        title = "Solicitud aprobada"
        description = "La solicitud ha sido aprobada correctamente."
        break
      case "rechazar":
        title = "Solicitud rechazada"
        description = "La solicitud ha sido rechazada correctamente."
        break
      case "cancelar":
        title = "Solicitud cancelada"
        description = "La solicitud ha sido cancelada correctamente."
        break
      case "eliminar":
        title = "Solicitud eliminada"
        description = "La solicitud ha sido eliminada correctamente."
        break
    }

    toast({ title, description })

    // Si es eliminar, redirigir al listado
    if (confirmDialog.action === "eliminar") {
      setTimeout(() => {
        router.push("/solicitudes")
      }, 1500)
    }

    // Cerrar el diálogo
    setConfirmDialog((prev) => ({ ...prev, open: false }))
    setComentario("")
  }

  return (
    <>
      <Card className="hover:shadow-md transition-shadow duration-200">
        <CardHeader>
          <CardTitle className="text-lg">Acciones</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button className="w-full justify-start" variant="outline" onClick={handleEdit}>
            <Edit className="mr-2 h-4 w-4" />
            Editar Solicitud
          </Button>
          <Button className="w-full justify-start" onClick={() => handleAction("aprobar")}>
            <CheckCircle className="mr-2 h-4 w-4" />
            Aprobar Solicitud
          </Button>
          <Button className="w-full justify-start" variant="destructive" onClick={() => handleAction("rechazar")}>
            <XCircle className="mr-2 h-4 w-4" />
            Rechazar Solicitud
          </Button>
          <Button className="w-full justify-start" variant="outline" onClick={() => handleAction("cancelar")}>
            <Ban className="mr-2 h-4 w-4" />
            Cancelar Solicitud
          </Button>
          <Button className="w-full justify-start" variant="outline" onClick={() => handleAction("eliminar")}>
            <Trash className="mr-2 h-4 w-4" />
            Eliminar Solicitud
          </Button>
          <Button className="w-full justify-start" variant="outline" onClick={handleDownload}>
            <Download className="mr-2 h-4 w-4" />
            Descargar PDF
          </Button>
        </CardContent>
      </Card>

      <Dialog
        open={confirmDialog.open}
        onOpenChange={(open) => {
          if (!open) {
            setConfirmDialog((prev) => ({ ...prev, open }))
            setComentario("")
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{confirmDialog.title}</DialogTitle>
            <DialogDescription>{confirmDialog.description}</DialogDescription>
          </DialogHeader>

          {confirmDialog.showComments && (
            <div className="py-2">
              <Label htmlFor="comentario">Motivo del rechazo</Label>
              <Textarea
                id="comentario"
                value={comentario}
                onChange={(e) => setComentario(e.target.value)}
                placeholder="Indique el motivo del rechazo..."
                className="mt-2"
                required
              />
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmDialog((prev) => ({ ...prev, open: false }))}>
              Cancelar
            </Button>
            <Button onClick={confirmAction} variant={confirmDialog.buttonVariant}>
              {confirmDialog.buttonText}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
