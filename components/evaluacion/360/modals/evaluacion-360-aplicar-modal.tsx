"use client"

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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"

interface Evaluacion360AplicarModalProps {
  evaluacion: any
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function Evaluacion360AplicarModal({ evaluacion, open, onOpenChange }: Evaluacion360AplicarModalProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 5
  const progress = (currentStep / totalSteps) * 100

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    } else {
      // Submit form
      onOpenChange(false)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Aplicar Evaluación 360°</DialogTitle>
          <DialogDescription>
            Evaluación para {evaluacion.empleado} - {evaluacion.unidad}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <div className="flex justify-between text-sm mb-2">
            <span>
              Pregunta {currentStep} de {totalSteps}
            </span>
            <span>{Math.round(progress)}% completado</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="py-4">
          {currentStep === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium">¿Cómo calificaría la capacidad de liderazgo del evaluado?</h3>
              <p className="text-sm text-muted-foreground">Evalúe del 1 al 5, donde 5 es excelente.</p>
              <RadioGroup defaultValue="4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="1" id="r1" />
                  <Label htmlFor="r1">1 - Deficiente</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="2" id="r2" />
                  <Label htmlFor="r2">2 - Regular</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="3" id="r3" />
                  <Label htmlFor="r3">3 - Bueno</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="4" id="r4" />
                  <Label htmlFor="r4">4 - Muy Bueno</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="5" id="r5" />
                  <Label htmlFor="r5">5 - Excelente</Label>
                </div>
              </RadioGroup>
              <div className="mt-4">
                <Label htmlFor="comentario1">Comentarios (opcional)</Label>
                <Textarea id="comentario1" placeholder="Ingrese sus comentarios aquí..." className="mt-2" />
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium">¿El evaluado comunica efectivamente sus ideas y expectativas?</h3>
              <p className="text-sm text-muted-foreground">Evalúe del 1 al 5, donde 5 es excelente.</p>
              <RadioGroup defaultValue="4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="1" id="r1" />
                  <Label htmlFor="r1">1 - Deficiente</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="2" id="r2" />
                  <Label htmlFor="r2">2 - Regular</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="3" id="r3" />
                  <Label htmlFor="r3">3 - Bueno</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="4" id="r4" />
                  <Label htmlFor="r4">4 - Muy Bueno</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="5" id="r5" />
                  <Label htmlFor="r5">5 - Excelente</Label>
                </div>
              </RadioGroup>
              <div className="mt-4">
                <Label htmlFor="comentario2">Comentarios (opcional)</Label>
                <Textarea id="comentario2" placeholder="Ingrese sus comentarios aquí..." className="mt-2" />
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium">¿El evaluado demuestra habilidades para resolver problemas?</h3>
              <p className="text-sm text-muted-foreground">Evalúe del 1 al 5, donde 5 es excelente.</p>
              <RadioGroup defaultValue="5">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="1" id="r1" />
                  <Label htmlFor="r1">1 - Deficiente</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="2" id="r2" />
                  <Label htmlFor="r2">2 - Regular</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="3" id="r3" />
                  <Label htmlFor="r3">3 - Bueno</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="4" id="r4" />
                  <Label htmlFor="r4">4 - Muy Bueno</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="5" id="r5" />
                  <Label htmlFor="r5">5 - Excelente</Label>
                </div>
              </RadioGroup>
              <div className="mt-4">
                <Label htmlFor="comentario3">Comentarios (opcional)</Label>
                <Textarea id="comentario3" placeholder="Ingrese sus comentarios aquí..." className="mt-2" />
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium">¿El evaluado trabaja bien en equipo?</h3>
              <p className="text-sm text-muted-foreground">Evalúe del 1 al 5, donde 5 es excelente.</p>
              <RadioGroup defaultValue="4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="1" id="r1" />
                  <Label htmlFor="r1">1 - Deficiente</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="2" id="r2" />
                  <Label htmlFor="r2">2 - Regular</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="3" id="r3" />
                  <Label htmlFor="r3">3 - Bueno</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="4" id="r4" />
                  <Label htmlFor="r4">4 - Muy Bueno</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="5" id="r5" />
                  <Label htmlFor="r5">5 - Excelente</Label>
                </div>
              </RadioGroup>
              <div className="mt-4">
                <Label htmlFor="comentario4">Comentarios (opcional)</Label>
                <Textarea id="comentario4" placeholder="Ingrese sus comentarios aquí..." className="mt-2" />
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div className="space-y-4">
              <h3 className="text-lg font-medium">¿El evaluado cumple con los plazos establecidos?</h3>
              <p className="text-sm text-muted-foreground">Evalúe del 1 al 5, donde 5 es excelente.</p>
              <RadioGroup defaultValue="3">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="1" id="r1" />
                  <Label htmlFor="r1">1 - Deficiente</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="2" id="r2" />
                  <Label htmlFor="r2">2 - Regular</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="3" id="r3" />
                  <Label htmlFor="r3">3 - Bueno</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="4" id="r4" />
                  <Label htmlFor="r4">4 - Muy Bueno</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="5" id="r5" />
                  <Label htmlFor="r5">5 - Excelente</Label>
                </div>
              </RadioGroup>
              <div className="mt-4">
                <Label htmlFor="comentario5">Comentarios (opcional)</Label>
                <Textarea id="comentario5" placeholder="Ingrese sus comentarios aquí..." className="mt-2" />
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="flex flex-col sm:flex-row gap-2">
          {currentStep > 1 && (
            <Button variant="outline" onClick={handlePrevious} className="sm:mr-auto">
              Anterior
            </Button>
          )}
          <Button onClick={handleNext}>{currentStep < totalSteps ? "Siguiente" : "Finalizar"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
