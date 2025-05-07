"use client"

import type React from "react"

import { useState } from "react"
import { Check, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface AprobacionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: (comentario: string) => void
  tipoSolicitud: string
  empleado: string
}

export function AprobacionModal({ open, onOpenChange, onConfirm, tipoSolicitud, empleado }: AprobacionModalProps) {
  const [comentario, setComentario] = useState("")
  const [charCount, setCharCount] = useState(0)
  const maxChars = 200

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value
    if (text.length <= maxChars) {
      setComentario(text)
      setCharCount(text.length)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] w-[95vw] max-h-[90vh] overflow-y-auto px-4 sm:px-6">
        <DialogHeader>
          <DialogTitle>Aprobar solicitud</DialogTitle>
          <DialogDescription>
            ¿Está seguro que desea APROBAR la solicitud de {tipoSolicitud?.toLowerCase()} de {empleado}?
          </DialogDescription>
        </DialogHeader>

        <div className="py-2">
          <Label htmlFor="comentario">Comentarios (opcional)</Label>
          <Textarea
            id="comentario"
            value={comentario}
            onChange={handleTextChange}
            placeholder="Añada comentarios adicionales si lo desea..."
            className="mt-2 border-blue-200 focus:border-blue-400"
          />
          <div className="text-xs text-gray-500 text-right mt-1 hidden">
            {charCount}/{maxChars} caracteres
          </div>
        </div>

        <DialogFooter className="flex flex-col sm:flex-row gap-4 sm:gap-2">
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

interface ConfirmacionAprobacionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
  isProcessing: boolean
}

export function ConfirmacionAprobacionModal({
  open,
  onOpenChange,
  onConfirm,
  isProcessing,
}: ConfirmacionAprobacionModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl md:max-w-2xl">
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

interface AprobacionExitosaModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAccept: () => void
}

export function AprobacionExitosaModal({ open, onOpenChange, onAccept }: AprobacionExitosaModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl md:max-w-2xl">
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
