"use client"

import { useState } from "react"
import { Check, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { preventOutsideClose } from "@/utils/prevent-outside-close"

// Initial approval modal
export function ApprovalModal({
  open,
  onOpenChange,
  onConfirm,
  solicitudTipo,
  empleado,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: (comentario: string) => void
  solicitudTipo: string
  empleado: string
}) {
  const [comentario, setComentario] = useState("")

  return (
    <Dialog {...preventOutsideClose(open, onOpenChange)}>
      <DialogContent className="sm:max-w-[600px] w-[95vw] max-h-[90vh] overflow-y-auto px-4 sm:px-6">
        <DialogHeader>
          <DialogTitle>Aprobar solicitud</DialogTitle>
          <DialogDescription>
            ¿Está seguro que desea APROBAR la solicitud de {solicitudTipo.toLowerCase()} de {empleado}?
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <Label htmlFor="comentario">Comentarios (opcional)</Label>
          <Textarea
            id="comentario"
            value={comentario}
            onChange={(e) => setComentario(e.target.value)}
            placeholder="Añada comentarios adicionales si lo desea..."
            className="mt-2"
            maxCount={200}
            showCount
          />
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={() => onConfirm(comentario)} className="bg-green-600 hover:bg-green-700">
            Aprobar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Confirmation dialog for approval
export function ApprovalConfirmationModal({
  open,
  onOpenChange,
  onConfirm,
  isProcessing,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
  isProcessing: boolean
}) {
  return (
    <Dialog {...preventOutsideClose(open, onOpenChange)}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Confirmar acción</DialogTitle>
          <DialogDescription>
            ¿Está completamente seguro de que desea aprobar esta solicitud? Esta acción no se puede deshacer.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="mt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isProcessing}>
            Cancelar
          </Button>
          <Button onClick={onConfirm} className="bg-green-600 hover:bg-green-700" disabled={isProcessing}>
            {isProcessing ? (
              <>
                <Clock className="mr-2 h-4 w-4 animate-spin" />
                Procesando...
              </>
            ) : (
              "Confirmar"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Success modal for approval
export function ApprovalSuccessModal({
  open,
  onOpenChange,
  onAccept,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAccept: () => void
}) {
  return (
    <Dialog {...preventOutsideClose(open, onOpenChange)}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Aprobación exitosa</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center justify-center py-6 text-center">
          <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
            <Check className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="text-lg font-medium text-green-700 mb-2">¡Aprobación exitosa!</h3>
          <p className="text-gray-500">La solicitud ha sido aprobada correctamente.</p>
        </div>

        <DialogFooter>
          <Button onClick={onAccept} className="w-full bg-blue-600 hover:bg-blue-700">
            Aceptar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Initial rejection modal
export function RejectionModal({
  open,
  onOpenChange,
  onConfirm,
  solicitudTipo,
  empleado,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: (comentario: string) => void
  solicitudTipo: string
  empleado: string
}) {
  const [comentario, setComentario] = useState("")

  return (
    <Dialog {...preventOutsideClose(open, onOpenChange)}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Rechazar solicitud</DialogTitle>
          <DialogDescription>
            ¿Está seguro que desea RECHAZAR la solicitud de {solicitudTipo.toLowerCase()} de {empleado}?
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <Label htmlFor="motivo">Motivo del rechazo</Label>
          <Textarea
            id="motivo"
            value={comentario}
            onChange={(e) => setComentario(e.target.value)}
            placeholder="Indique el motivo del rechazo..."
            className="mt-2"
            required
            maxCount={200}
            showCount
          />
        </div>

        <DialogFooter className="flex flex-col sm:flex-row gap-4 sm:gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={() => onConfirm(comentario)} variant="destructive">
            Rechazar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Confirmation dialog for rejection
export function RejectionConfirmationModal({
  open,
  onOpenChange,
  onConfirm,
  isProcessing,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
  isProcessing: boolean
}) {
  return (
    <Dialog {...preventOutsideClose(open, onOpenChange)}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Confirmar acción</DialogTitle>
          <DialogDescription>
            ¿Está completamente seguro de que desea rechazar esta solicitud? Esta acción no se puede deshacer.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="mt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isProcessing}>
            Cancelar
          </Button>
          <Button onClick={onConfirm} variant="destructive" disabled={isProcessing}>
            {isProcessing ? (
              <>
                <Clock className="mr-2 h-4 w-4 animate-spin" />
                Procesando...
              </>
            ) : (
              "Confirmar"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Success modal for rejection
export function RejectionSuccessModal({
  open,
  onOpenChange,
  onAccept,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAccept: () => void
}) {
  return (
    <Dialog {...preventOutsideClose(open, onOpenChange)}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Rechazo exitoso</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center justify-center py-6 text-center">
          <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-4">
            <Check className="h-6 w-6 text-red-600" />
          </div>
          <h3 className="text-lg font-medium text-red-700 mb-2">¡Rechazo exitoso!</h3>
          <p className="text-gray-500">La solicitud ha sido rechazada correctamente.</p>
        </div>

        <DialogFooter>
          <Button onClick={onAccept} className="w-full bg-blue-600 hover:bg-blue-700">
            Aceptar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
