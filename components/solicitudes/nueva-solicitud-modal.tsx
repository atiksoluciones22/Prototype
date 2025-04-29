"use client"

import type React from "react"

import { useState } from "react"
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
import { useToast } from "@/hooks/use-toast"

interface NuevaSolicitudModalProps {
  open: boolean
  onClose: () => void
}

export default function NuevaSolicitudModal({ open, onClose }: NuevaSolicitudModalProps) {
  const [suggestion, setSuggestion] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()
  const maxLength = 200

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!suggestion.trim()) {
      toast({
        title: "Campo requerido",
        description: "Por favor, ingresa una descripción para tu sugerencia.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    // Simulación de envío al servidor
    setTimeout(() => {
      console.log("Sugerencia enviada:", suggestion)

      toast({
        title: "Sugerencia enviada",
        description: "Gracias por tu sugerencia. La revisaremos pronto.",
      })

      setIsSubmitting(false)
      setSuggestion("")
      onClose()
    }, 1000)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(open) => {
        if (!open && !isSubmitting) {
          onClose()
        }
      }}
    >
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Sugerir nueva solicitud</DialogTitle>
          <DialogDescription>
            Cuéntanos qué tipo de solicitud te gustaría que añadiéramos al sistema. Tu sugerencia será revisada por el
            equipo de Ho-tech.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="suggestion">Descripción de la solicitud</Label>
              <Textarea
                id="suggestion"
                value={suggestion}
                onChange={(e) => setSuggestion(e.target.value)}
                placeholder="Describe el tipo de solicitud que te gustaría añadir..."
                className="resize-none"
                maxLength={maxLength}
                required
                disabled={isSubmitting}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Enviando..." : "Enviar sugerencia"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
