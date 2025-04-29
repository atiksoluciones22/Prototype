"use client"

import type React from "react"

import { useState } from "react"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import { preventOutsideClose } from "@/utils/prevent-outside-close"

interface NuevaVacanteModalProps {
  open: boolean
  onClose: () => void
}

export default function NuevaVacanteModal({ open, onClose }: NuevaVacanteModalProps) {
  const [formData, setFormData] = useState({
    titulo: "",
    departamento: "",
    ubicacion: "",
    modalidad: "",
    salario: "",
    fechaInicio: new Date(),
    fechaFin: null as Date | null,
    descripcion: "",
    requisitos: "",
    beneficios: "",
    publicarPortal: true,
    pruebaPsicometrica: false,
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleCheckboxChange = (name: string, checked: boolean) => {
    setFormData((prev) => ({ ...prev, [name]: checked }))
  }

  const handleDateChange = (name: string, date: Date | null) => {
    setFormData((prev) => ({ ...prev, [name]: date }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulación de envío de datos
    setTimeout(() => {
      setIsSubmitting(false)
      toast.success("Vacante creada correctamente")
      onClose()
    }, 1500)
  }

  return (
    <Dialog
      {...preventOutsideClose(open, (isOpen) => {
        if (!isOpen && !isSubmitting) {
          onClose()
        }
      })}
    >
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Nueva Vacante</DialogTitle>
          <DialogDescription>Completa el formulario para crear una nueva vacante en el sistema.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="titulo">Título de la vacante</Label>
              <Input id="titulo" name="titulo" value={formData.titulo} onChange={handleInputChange} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="departamento">Departamento</Label>
                <Select
                  value={formData.departamento}
                  onValueChange={(value) => handleSelectChange("departamento", value)}
                >
                  <SelectTrigger id="departamento">
                    <SelectValue placeholder="Seleccionar departamento" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recepcion">Recepción</SelectItem>
                    <SelectItem value="cocina">Cocina</SelectItem>
                    <SelectItem value="servicio">Servicio</SelectItem>
                    <SelectItem value="administracion">Administración</SelectItem>
                    <SelectItem value="mantenimiento">Mantenimiento</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="ubicacion">Ubicación</Label>
                <Select value={formData.ubicacion} onValueChange={(value) => handleSelectChange("ubicacion", value)}>
                  <SelectTrigger id="ubicacion">
                    <SelectValue placeholder="Seleccionar ubicación" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="santo-domingo">Santo Domingo</SelectItem>
                    <SelectItem value="punta-cana">Punta Cana</SelectItem>
                    <SelectItem value="la-romana">La Romana</SelectItem>
                    <SelectItem value="santiago">Santiago</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="modalidad">Modalidad</Label>
                <Select value={formData.modalidad} onValueChange={(value) => handleSelectChange("modalidad", value)}>
                  <SelectTrigger id="modalidad">
                    <SelectValue placeholder="Seleccionar modalidad" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="presencial">Presencial</SelectItem>
                    <SelectItem value="remoto">Remoto</SelectItem>
                    <SelectItem value="hibrido">Híbrido</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="salario">Rango salarial</Label>
                <Input
                  id="salario"
                  name="salario"
                  value={formData.salario}
                  onChange={handleInputChange}
                  placeholder="Ej: 30,000 - 45,000 DOP"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fechaInicio">Fecha de publicación</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !formData.fechaInicio && "text-muted-foreground",
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.fechaInicio ? (
                        format(formData.fechaInicio, "PPP", { locale: es })
                      ) : (
                        <span>Seleccionar fecha</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.fechaInicio}
                      onSelect={(date) => handleDateChange("fechaInicio", date)}
                      initialFocus
                      locale={es}
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <Label htmlFor="fechaFin">Fecha de cierre</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !formData.fechaFin && "text-muted-foreground",
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.fechaFin ? (
                        format(formData.fechaFin, "PPP", { locale: es })
                      ) : (
                        <span>Seleccionar fecha</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.fechaFin || undefined}
                      onSelect={(date) => handleDateChange("fechaFin", date)}
                      initialFocus
                      locale={es}
                      fromDate={formData.fechaInicio}
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="descripcion">Descripción del puesto</Label>
              <Textarea
                id="descripcion"
                name="descripcion"
                value={formData.descripcion}
                onChange={handleInputChange}
                rows={3}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="requisitos">Requisitos</Label>
              <Textarea
                id="requisitos"
                name="requisitos"
                value={formData.requisitos}
                onChange={handleInputChange}
                rows={3}
                required
              />
              <p className="text-xs text-muted-foreground">
                Enumera los requisitos necesarios para el puesto (experiencia, habilidades, etc.)
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="beneficios">Beneficios</Label>
              <Textarea
                id="beneficios"
                name="beneficios"
                value={formData.beneficios}
                onChange={handleInputChange}
                rows={3}
              />
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="publicarPortal"
                  checked={formData.publicarPortal}
                  onCheckedChange={(checked) => handleCheckboxChange("publicarPortal", checked as boolean)}
                />
                <Label htmlFor="publicarPortal">Publicar en el portal de empleos</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="pruebaPsicometrica"
                  checked={formData.pruebaPsicometrica}
                  onCheckedChange={(checked) => handleCheckboxChange("pruebaPsicometrica", checked as boolean)}
                />
                <Label htmlFor="pruebaPsicometrica">Requerir prueba psicométrica</Label>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Guardando..." : "Crear vacante"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
