"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Calendar, Clock, FileText, Upload, Check, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface SolicitudFormWizardProps {
  tipo: string
  isEditing?: boolean
  solicitudId?: string
}

export default function SolicitudFormWizard({ tipo, isEditing = false, solicitudId }: SolicitudFormWizardProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    tipo,
    motivo: "",
    fechaInicio: undefined as Date | undefined,
    fechaFin: undefined as Date | undefined,
    comentarios: "",
    tipoPermiso: "",
    documentos: [] as File[],
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [showSuccessDialog, setShowSuccessDialog] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  // Si estamos editando, cargar datos de la solicitud
  useEffect(() => {
    if (isEditing && solicitudId) {
      // En una aplicación real, aquí se haría una petición para obtener los datos
      // Simulamos datos pre-cargados para el ejemplo
      setFormData({
        tipo,
        motivo: "Vacaciones anuales programadas",
        fechaInicio: new Date("2023-04-01"),
        fechaFin: new Date("2023-04-15"),
        comentarios: "Solicito mis vacaciones anuales para visitar a mi familia en Santiago.",
        tipoPermiso: "",
        documentos: [],
      })
    }
  }, [isEditing, solicitudId, tipo])

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {}

    if (currentStep === 1) {
      if (!formData.motivo.trim()) {
        newErrors.motivo = "El motivo de la solicitud es obligatorio"
      }

      if ((tipo === "Vacaciones" || tipo === "Permiso" || tipo === "Licencia Médica") && !formData.fechaInicio) {
        newErrors.fechaInicio = "La fecha de inicio es obligatoria"
      }

      if (tipo === "Permiso" && !formData.tipoPermiso) {
        newErrors.tipoPermiso = "El tipo de permiso es obligatorio"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    // Validación antes de avanzar
    if (!validateStep(step)) {
      toast({
        title: "Campos requeridos",
        description: "Por favor, complete todos los campos obligatorios.",
        variant: "destructive",
      })
      return
    }

    setStep(step + 1)
  }

  const handlePrev = () => {
    setStep(step - 1)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFormData({
        ...formData,
        documentos: [...formData.documentos, ...Array.from(e.target.files)],
      })
    }
  }

  const removeFile = (index: number) => {
    const newFiles = [...formData.documentos]
    newFiles.splice(index, 1)
    setFormData({
      ...formData,
      documentos: newFiles,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validación final antes de mostrar el diálogo de confirmación
    if (!validateStep(step)) {
      toast({
        title: "Campos requeridos",
        description: "Por favor, complete todos los campos obligatorios.",
        variant: "destructive",
      })
      return
    }

    // Mostrar diálogo de confirmación
    setShowConfirmDialog(true)
  }

  const confirmSubmit = () => {
    setIsSubmitting(true)
    setShowConfirmDialog(false)

    // Simulación de envío
    setTimeout(() => {
      console.log("Formulario enviado:", formData)
      setIsSubmitting(false)
      setShowSuccessDialog(true)
    }, 1500)
  }

  const handleSuccessClose = () => {
    setShowSuccessDialog(false)

    // Redirigir según si estamos editando o creando
    if (isEditing && solicitudId) {
      router.push(`/solicitudes/${solicitudId}`)
    } else {
      router.push("/solicitudes")
    }
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <>
            <CardHeader>
              <CardTitle>Información básica</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="motivo" className="flex items-center">
                  Motivo de la solicitud <span className="text-red-500 ml-1">*</span>
                </Label>
                <Input
                  id="motivo"
                  value={formData.motivo}
                  onChange={(e) => setFormData({ ...formData, motivo: e.target.value })}
                  placeholder="Ingrese el motivo de su solicitud"
                  required
                  className={errors.motivo ? "border-red-500" : ""}
                />
                {errors.motivo && <p className="text-red-500 text-sm mt-1">{errors.motivo}</p>}
              </div>

              {(tipo === "Vacaciones" || tipo === "Permiso" || tipo === "Licencia Médica") && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="flex items-center">
                        {tipo === "Cambio de Horario" ||
                        tipo === "Cambio de Posición" ||
                        tipo === "Cambio de Propina" ||
                        tipo === "Avances" ||
                        tipo === "Cartas" ||
                        tipo === "Uniforme" ||
                        tipo === "Cambio de Alojamiento" ||
                        tipo === "Renuncia"
                          ? "Fecha de efectividad"
                          : "Fecha de inicio"}{" "}
                        <span className="text-red-500 ml-1">*</span>
                      </Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={`w-full justify-start text-left font-normal ${
                              errors.fechaInicio ? "border-red-500" : ""
                            }`}
                          >
                            <Calendar className="mr-2 h-4 w-4" />
                            {formData.fechaInicio ? (
                              format(formData.fechaInicio, "PPP", {
                                locale: es,
                              })
                            ) : (
                              <span>Seleccionar fecha</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <div>
                            <CalendarComponent
                              mode="single"
                              selected={formData.fechaInicio}
                              onSelect={(date) => setFormData({ ...formData, fechaInicio: date })}
                              initialFocus
                              locale={es}
                            />
                          </div>
                        </PopoverContent>
                      </Popover>
                      {errors.fechaInicio && <p className="text-red-500 text-sm mt-1">{errors.fechaInicio}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label className="flex items-center">
                        Fecha de fin <span className="text-red-500 ml-1">*</span>
                      </Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={`w-full justify-start text-left font-normal ${
                              errors.fechaFin ? "border-red-500" : ""
                            }`}
                          >
                            <Calendar className="mr-2 h-4 w-4" />
                            {formData.fechaFin ? (
                              format(formData.fechaFin, "PPP", { locale: es })
                            ) : (
                              <span>Seleccionar fecha</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <div>
                            <CalendarComponent
                              mode="single"
                              selected={formData.fechaFin}
                              onSelect={(date) => setFormData({ ...formData, fechaFin: date })}
                              initialFocus
                              locale={es}
                              disabled={(date) => (formData.fechaInicio ? date < formData.fechaInicio : false)}
                            />
                          </div>
                        </PopoverContent>
                      </Popover>
                      {errors.fechaFin && <p className="text-red-500 text-sm mt-1">{errors.fechaFin}</p>}
                    </div>
                  </div>
                </>
              )}

              {tipo === "Permiso" && (
                <div className="space-y-2">
                  <Label className="flex items-center">
                    Tipo de permiso <span className="text-red-500 ml-1">*</span>
                  </Label>
                  <RadioGroup
                    value={formData.tipoPermiso}
                    onValueChange={(value) => setFormData({ ...formData, tipoPermiso: value })}
                    className={errors.tipoPermiso ? "border border-red-500 p-3 rounded-md" : ""}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="personal" id="personal" />
                      <Label htmlFor="personal">Personal</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="familiar" id="familiar" />
                      <Label htmlFor="familiar">Familiar</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="medico" id="medico" />
                      <Label htmlFor="medico">Médico</Label>
                    </div>
                  </RadioGroup>
                  {errors.tipoPermiso && <p className="text-red-500 text-sm mt-1">{errors.tipoPermiso}</p>}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="comentarios">Comentarios adicionales</Label>
                <Textarea
                  id="comentarios"
                  value={formData.comentarios}
                  onChange={(e) => setFormData({ ...formData, comentarios: e.target.value })}
                  placeholder="Ingrese comentarios adicionales si es necesario"
                  rows={4}
                />
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => router.push(isEditing && solicitudId ? `/solicitudes/${solicitudId}` : "/solicitudes")}
              >
                Cancelar
              </Button>
              <Button onClick={handleNext}>Siguiente</Button>
            </CardFooter>
          </>
        )
      case 2:
        return (
          <>
            <CardHeader>
              <CardTitle>Documentos de respaldo</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="documentos">Adjuntar documentos</Label>
                <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center">
                  <Upload className="mx-auto h-8 w-8 text-gray-400" />
                  <p className="mt-2 text-sm text-gray-500">Arrastre y suelte archivos aquí o</p>
                  <Input id="documentos" type="file" className="hidden" onChange={handleFileChange} multiple />
                  <Button
                    variant="outline"
                    className="mt-2"
                    onClick={() => document.getElementById("documentos")?.click()}
                  >
                    Seleccionar archivos
                  </Button>
                </div>
              </div>

              {formData.documentos.length > 0 && (
                <div className="space-y-2">
                  <Label>Archivos seleccionados</Label>
                  <div className="space-y-2">
                    {formData.documentos.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-blue-600" />
                          <span>{file.name}</span>
                          <span className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          Eliminar
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tipo === "Licencia Médica" && formData.documentos.length === 0 && (
                <Alert variant="warning" className="bg-amber-50 text-amber-800 border-amber-200">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Para solicitudes de licencia médica, es recomendable adjuntar documentación que respalde su
                    solicitud.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={handlePrev}>
                Anterior
              </Button>
              <Button onClick={handleNext}>Siguiente</Button>
            </CardFooter>
          </>
        )
      case 3:
        return (
          <>
            <CardHeader>
              <CardTitle>Confirmar solicitud</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-gray-500">Tipo de solicitud</h3>
                <p>{formData.tipo}</p>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium text-gray-500">Motivo</h3>
                <p>{formData.motivo}</p>
              </div>

              {(tipo === "Vacaciones" || tipo === "Permiso" || tipo === "Licencia Médica") && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h3 className="text-sm font-medium text-gray-500">
                      {tipo === "Cambio de Horario" ||
                      tipo === "Cambio de Posición" ||
                      tipo === "Cambio de Propina" ||
                      tipo === "Avances" ||
                      tipo === "Cartas" ||
                      tipo === "Uniforme" ||
                      tipo === "Cambio de Alojamiento" ||
                      tipo === "Renuncia"
                        ? "Fecha de efectividad"
                        : "Fecha de inicio"}
                    </h3>
                    <p>
                      {formData.fechaInicio ? format(formData.fechaInicio, "PPP", { locale: es }) : "No seleccionada"}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-sm font-medium text-gray-500">Fecha de fin</h3>
                    <p>{formData.fechaFin ? format(formData.fechaFin, "PPP", { locale: es }) : "No seleccionada"}</p>
                  </div>
                </div>
              )}

              {tipo === "Permiso" && formData.tipoPermiso && (
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-gray-500">Tipo de permiso</h3>
                  <p>{formData.tipoPermiso}</p>
                </div>
              )}

              {formData.comentarios && (
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-gray-500">Comentarios</h3>
                  <p>{formData.comentarios}</p>
                </div>
              )}

              {formData.documentos.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-gray-500">Documentos adjuntos</h3>
                  <ul className="list-disc pl-5 space-y-1">
                    {formData.documentos.map((file, index) => (
                      <li key={index}>{file.name}</li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={handlePrev}>
                Anterior
              </Button>
              <Button onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Clock className="mr-2 h-4 w-4 animate-spin" />
                    {isEditing ? "Actualizando..." : "Enviando..."}
                  </>
                ) : (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    {isEditing ? "Actualizar solicitud" : "Enviar solicitud"}
                  </>
                )}
              </Button>
            </CardFooter>
          </>
        )
      default:
        return null
    }
  }

  return (
    <>
      <Card className="max-w-2xl mx-auto">
        <div className="relative">
          <div className="absolute top-0 left-0 right-0 h-2 bg-gray-200 rounded-t-lg overflow-hidden">
            <div className="h-full bg-blue-600 transition-all duration-300" style={{ width: `${(step / 3) * 100}%` }} />
          </div>
          <div className="pt-6">{renderStep()}</div>
        </div>
      </Card>

      {/* Diálogo de confirmación */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="sm:max-w-[425px]" onInteractOutside={(e) => e.preventDefault()}>
          <DialogHeader>
            <DialogTitle>Confirmar {isEditing ? "actualización" : "envío"}</DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea {isEditing ? "actualizar" : "enviar"} esta solicitud de {tipo.toLowerCase()}?
              {!isEditing && " Una vez enviada, no podrá modificarla."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setShowConfirmDialog(false)} disabled={isSubmitting}>
              Cancelar
            </Button>
            <Button onClick={confirmSubmit} disabled={isSubmitting} className="bg-blue-600 hover:bg-blue-700">
              {isSubmitting ? (
                <>
                  <Clock className="mr-2 h-4 w-4 animate-spin" />
                  {isEditing ? "Actualizando..." : "Enviando..."}
                </>
              ) : (
                "Confirmar"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Diálogo de éxito */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="sm:max-w-[425px]" onInteractOutside={(e) => e.preventDefault()}>
          <DialogHeader>
            <DialogTitle>{isEditing ? "Actualización exitosa" : "Solicitud enviada"}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
              <Check className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-lg font-medium text-green-700 mb-2">
              {isEditing ? "¡Actualización exitosa!" : "¡Solicitud enviada con éxito!"}
            </h3>
            <p className="text-gray-500">
              {isEditing
                ? "Su solicitud ha sido actualizada correctamente."
                : "Su solicitud ha sido enviada y será procesada a la brevedad."}
            </p>
          </div>
          <DialogFooter>
            <Button onClick={handleSuccessClose} className="w-full bg-blue-600 hover:bg-blue-700">
              Aceptar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
