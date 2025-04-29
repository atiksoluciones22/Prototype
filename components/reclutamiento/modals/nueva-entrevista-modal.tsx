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
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, Calendar, MapPin, Video } from "lucide-react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { preventOutsideClose } from "@/utils/prevent-outside-close"

interface NuevaEntrevistaModalProps {
  open: boolean
  onClose: () => void
}

export default function NuevaEntrevistaModal({ open, onClose }: NuevaEntrevistaModalProps) {
  const [formData, setFormData] = useState({
    candidato: "",
    puesto: "",
    departamento: "",
    fecha: "",
    hora: "",
    duracion: "45",
    tipo: "presencial",
    ubicacion: "",
    entrevistador: "",
    notas: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validación básica
    if (!formData.candidato || !formData.puesto || !formData.fecha || !formData.hora) {
      toast({
        title: "Campos requeridos",
        description: "Por favor, complete todos los campos obligatorios.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    // Simulación de envío
    setTimeout(() => {
      console.log("Formulario enviado:", formData)

      toast({
        title: "Entrevista programada",
        description: "La entrevista ha sido programada correctamente.",
      })

      setIsSubmitting(false)
      onClose()
    }, 1500)
  }

  return (
    <Dialog {...preventOutsideClose(open, (newOpen) => !isSubmitting && !newOpen && onClose())}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Programar nueva entrevista</DialogTitle>
          <DialogDescription>
            Complete el formulario para programar una nueva entrevista con un candidato.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="candidato">Candidato *</Label>
                <Select
                  value={formData.candidato}
                  onValueChange={(value) => setFormData({ ...formData, candidato: value })}
                  required
                >
                  <SelectTrigger id="candidato">
                    <SelectValue placeholder="Seleccionar candidato" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="María Rodríguez">María Rodríguez</SelectItem>
                    <SelectItem value="Luis Morales">Luis Morales</SelectItem>
                    <SelectItem value="Pedro Almonte">Pedro Almonte</SelectItem>
                    <SelectItem value="Julia Hernández">Julia Hernández</SelectItem>
                    <SelectItem value="Roberto Sánchez">Roberto Sánchez</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="puesto">Puesto *</Label>
                <Select
                  value={formData.puesto}
                  onValueChange={(value) => setFormData({ ...formData, puesto: value })}
                  required
                >
                  <SelectTrigger id="puesto">
                    <SelectValue placeholder="Seleccionar puesto" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Recepcionista">Recepcionista</SelectItem>
                    <SelectItem value="Chef">Chef</SelectItem>
                    <SelectItem value="Camarero">Camarero</SelectItem>
                    <SelectItem value="Gerente">Gerente</SelectItem>
                    <SelectItem value="Mantenimiento">Mantenimiento</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="departamento">Departamento</Label>
                <Select
                  value={formData.departamento}
                  onValueChange={(value) => setFormData({ ...formData, departamento: value })}
                >
                  <SelectTrigger id="departamento">
                    <SelectValue placeholder="Seleccionar departamento" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Recepción">Recepción</SelectItem>
                    <SelectItem value="Cocina">Cocina</SelectItem>
                    <SelectItem value="Servicio">Servicio</SelectItem>
                    <SelectItem value="Administración">Administración</SelectItem>
                    <SelectItem value="Mantenimiento">Mantenimiento</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="entrevistador">Entrevistador *</Label>
                <Select
                  value={formData.entrevistador}
                  onValueChange={(value) => setFormData({ ...formData, entrevistador: value })}
                  required
                >
                  <SelectTrigger id="entrevistador">
                    <SelectValue placeholder="Seleccionar entrevistador" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Carlos Méndez">Carlos Méndez</SelectItem>
                    <SelectItem value="Ana Jiménez">Ana Jiménez</SelectItem>
                    <SelectItem value="Roberto Sánchez">Roberto Sánchez</SelectItem>
                    <SelectItem value="Miguel Torres">Miguel Torres</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fecha">Fecha *</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                  <Input
                    id="fecha"
                    type="date"
                    value={formData.fecha}
                    onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="hora">Hora *</Label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                  <Input
                    id="hora"
                    type="time"
                    value={formData.hora}
                    onChange={(e) => setFormData({ ...formData, hora: e.target.value })}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="duracion">Duración</Label>
                <Select
                  value={formData.duracion}
                  onValueChange={(value) => setFormData({ ...formData, duracion: value })}
                >
                  <SelectTrigger id="duracion">
                    <SelectValue placeholder="Seleccionar duración" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 minutos</SelectItem>
                    <SelectItem value="30">30 minutos</SelectItem>
                    <SelectItem value="45">45 minutos</SelectItem>
                    <SelectItem value="60">1 hora</SelectItem>
                    <SelectItem value="90">1 hora 30 minutos</SelectItem>
                    <SelectItem value="120">2 horas</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Tipo de entrevista *</Label>
              <RadioGroup
                value={formData.tipo}
                onValueChange={(value) => setFormData({ ...formData, tipo: value })}
                className="flex space-x-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="presencial" id="presencial" />
                  <Label htmlFor="presencial" className="flex items-center">
                    <MapPin className="mr-1 h-4 w-4 text-gray-500" />
                    Presencial
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="virtual" id="virtual" />
                  <Label htmlFor="virtual" className="flex items-center">
                    <Video className="mr-1 h-4 w-4 text-gray-500" />
                    Virtual
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="ubicacion">Ubicación *</Label>
              <Input
                id="ubicacion"
                value={formData.ubicacion}
                onChange={(e) => setFormData({ ...formData, ubicacion: e.target.value })}
                placeholder={
                  formData.tipo === "presencial" ? "Ej: Oficina Principal, Punta Cana" : "Ej: Zoom, Google Meet"
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notas">Notas adicionales</Label>
              <Textarea
                id="notas"
                value={formData.notas}
                onChange={(e) => setFormData({ ...formData, notas: e.target.value })}
                placeholder="Información adicional sobre la entrevista"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Clock className="mr-2 h-4 w-4 animate-spin" />
                  Programando...
                </>
              ) : (
                "Programar entrevista"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
