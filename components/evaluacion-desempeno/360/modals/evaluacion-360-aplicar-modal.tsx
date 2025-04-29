"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2 } from "lucide-react"

interface Evaluacion360AplicarModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  evaluacion: any
}

export function Evaluacion360AplicarModal({ open, onOpenChange, evaluacion }: Evaluacion360AplicarModalProps) {
  const [activeTab, setActiveTab] = useState("seccion1")
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!evaluacion) return null

  const handleSubmit = () => {
    setIsSubmitting(true)
    // Simular envío
    setTimeout(() => {
      setIsSubmitting(false)
      onOpenChange(false)
    }, 1500)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Aplicar Evaluación 360°</DialogTitle>
          <DialogDescription>
            Evaluando a: {evaluacion.empleado} | ID: {evaluacion.id}
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="seccion1" className="mt-4" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="seccion1">Comunicación</TabsTrigger>
            <TabsTrigger value="seccion2">Trabajo en Equipo</TabsTrigger>
            <TabsTrigger value="seccion3">Liderazgo</TabsTrigger>
          </TabsList>

          <TabsContent value="seccion1" className="space-y-4 pt-4">
            <div className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium">1. ¿El empleado comunica ideas de manera clara y efectiva?</h4>
                <Slider defaultValue={[3]} max={5} step={1} className="w-full" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>1 - Nunca</span>
                  <span>2</span>
                  <span>3</span>
                  <span>4</span>
                  <span>5 - Siempre</span>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">2. ¿El empleado escucha activamente a los demás?</h4>
                <RadioGroup defaultValue="3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="1" id="r1" />
                      <Label htmlFor="r1">1 - Nunca</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="2" id="r2" />
                      <Label htmlFor="r2">2</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="3" id="r3" />
                      <Label htmlFor="r3">3</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="4" id="r4" />
                      <Label htmlFor="r4">4</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="5" id="r5" />
                      <Label htmlFor="r5">5 - Siempre</Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">3. ¿El empleado proporciona retroalimentación constructiva?</h4>
                <RadioGroup defaultValue="4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="1" id="r6" />
                      <Label htmlFor="r6">1 - Nunca</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="2" id="r7" />
                      <Label htmlFor="r7">2</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="3" id="r8" />
                      <Label htmlFor="r8">3</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="4" id="r9" />
                      <Label htmlFor="r9">4</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="5" id="r10" />
                      <Label htmlFor="r10">5 - Siempre</Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="comentarios1">Comentarios adicionales (opcional)</Label>
                <Textarea id="comentarios1" placeholder="Ingrese sus comentarios aquí..." />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancelar
              </Button>
              <Button onClick={() => setActiveTab("seccion2")}>Siguiente</Button>
            </div>
          </TabsContent>

          <TabsContent value="seccion2" className="space-y-4 pt-4">
            <div className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium">4. ¿El empleado colabora efectivamente con los miembros del equipo?</h4>
                <Slider defaultValue={[4]} max={5} step={1} className="w-full" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>1 - Nunca</span>
                  <span>2</span>
                  <span>3</span>
                  <span>4</span>
                  <span>5 - Siempre</span>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">5. ¿El empleado contribuye positivamente al ambiente de trabajo?</h4>
                <RadioGroup defaultValue="4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="1" id="r11" />
                      <Label htmlFor="r11">1 - Nunca</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="2" id="r12" />
                      <Label htmlFor="r12">2</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="3" id="r13" />
                      <Label htmlFor="r13">3</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="4" id="r14" />
                      <Label htmlFor="r14">4</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="5" id="r15" />
                      <Label htmlFor="r15">5 - Siempre</Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="comentarios2">Comentarios adicionales (opcional)</Label>
                <Textarea id="comentarios2" placeholder="Ingrese sus comentarios aquí..." />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setActiveTab("seccion1")}>
                Anterior
              </Button>
              <Button onClick={() => setActiveTab("seccion3")}>Siguiente</Button>
            </div>
          </TabsContent>

          <TabsContent value="seccion3" className="space-y-4 pt-4">
            <div className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium">6. ¿El empleado demuestra iniciativa?</h4>
                <Slider defaultValue={[4]} max={5} step={1} className="w-full" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>1 - Nunca</span>
                  <span>2</span>
                  <span>3</span>
                  <span>4</span>
                  <span>5 - Siempre</span>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">7. ¿El empleado inspira a otros con su ejemplo?</h4>
                <RadioGroup defaultValue="3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="1" id="r16" />
                      <Label htmlFor="r16">1 - Nunca</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="2" id="r17" />
                      <Label htmlFor="r17">2</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="3" id="r18" />
                      <Label htmlFor="r18">3</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="4" id="r19" />
                      <Label htmlFor="r19">4</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="5" id="r20" />
                      <Label htmlFor="r20">5 - Siempre</Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="comentarios3">Comentarios generales</Label>
                <Textarea id="comentarios3" placeholder="Ingrese sus comentarios generales aquí..." />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setActiveTab("seccion2")}>
                Anterior
              </Button>
              <Button onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? "Enviando..." : "Enviar Evaluación"}
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter className="flex items-center justify-between border-t pt-4 mt-4">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              Evaluando a: {evaluacion.empleado}
            </Badge>
            <Badge variant="outline">
              Progreso: {activeTab === "seccion1" ? "1/3" : activeTab === "seccion2" ? "2/3" : "3/3"}
            </Badge>
          </div>
          {activeTab === "seccion3" && (
            <Button variant="outline" className="gap-1" onClick={handleSubmit} disabled={isSubmitting}>
              <CheckCircle2 className="h-4 w-4" />
              {isSubmitting ? "Enviando..." : "Finalizar y Enviar"}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
