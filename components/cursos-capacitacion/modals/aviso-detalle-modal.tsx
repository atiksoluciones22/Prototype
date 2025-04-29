"use client"

import { DialogFooter } from "@/components/ui/dialog"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface AvisoDetalleModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  aviso: {
    id: number
    titulo: string
    contenido: string
    fechaPublicacion: string
    tipo: string
    prioridad: string
    detalles: any
  } | null
}

export function AvisoDetalleModal({ aviso, open, onOpenChange }: AvisoDetalleModalProps) {
  if (!aviso) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{aviso.titulo}</DialogTitle>
          <DialogDescription>Publicado el {new Date(aviso.fechaPublicacion).toLocaleDateString()}</DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <p>{aviso.contenido}</p>

          {/* Aquí puedes agregar más detalles del aviso */}
          {/* Por ejemplo, si el aviso tiene una fecha límite, puedes mostrarla aquí */}
          {aviso.detalles && (
            <div className="mt-4">
              <h3 className="text-sm font-medium">Detalles adicionales</h3>
              {Object.entries(aviso.detalles).map(([key, value]) => (
                <p key={key} className="text-sm">
                  {key}: {value}
                </p>
              ))}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button onClick={() => onOpenChange(false)}>Cerrar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
