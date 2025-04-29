"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

interface NuevaEvaluacionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function NuevaEvaluacionModal({ open, onOpenChange }: NuevaEvaluacionModalProps) {
  const [tipoEvaluacion, setTipoEvaluacion] = useState("360")

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Nueva Evaluación</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="360" className="w-full" onValueChange={setTipoEvaluacion}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="360">Evaluación 360°</TabsTrigger>
            <TabsTrigger value="competencias">Por Competencias</TabsTrigger>
            <TabsTrigger value="objetivos">Por Objetivos</TabsTrigger>
          </TabsList>

          <TabsContent value="360" className="mt-4 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="empleado">Empleado</Label>
                <Select>
                  <SelectTrigger id="empleado">
                    <SelectValue placeholder="Seleccionar empleado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="roberto">Roberto Sánchez</SelectItem>
                    <SelectItem value="diana">Diana Torres</SelectItem>
                    <SelectItem value="carlos">Carlos Méndez</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="departamento">Departamento</Label>
                <Select>
                  <SelectTrigger id="departamento">
                    <SelectValue placeholder="Seleccionar departamento" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="atencion">Atención al Cliente</SelectItem>
                    <SelectItem value="recepcion">Recepción</SelectItem>
                    <SelectItem value="restaurante">Restaurante</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fecha">Fecha de Evaluación</Label>
                <Input id="fecha" type="date" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="evaluador">Evaluador</Label>
                <Select>
                  <SelectTrigger id="evaluador">
                    <SelectValue placeholder="Seleccionar evaluador" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="maria">María López</SelectItem>
                    <SelectItem value="carlos">Carlos Méndez</SelectItem>
                    <SelectItem value="javier">Javier Rodríguez</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="plantilla">Plantilla de Evaluación</Label>
              <Select>
                <SelectTrigger id="plantilla">
                  <SelectValue placeholder="Seleccionar plantilla" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="estandar">Evaluación Estándar 360°</SelectItem>
                  <SelectItem value="gerentes">Evaluación para Gerentes</SelectItem>
                  <SelectItem value="operativos">Evaluación para Personal Operativo</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </TabsContent>

          <TabsContent value="competencias" className="mt-4 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="empleado-comp">Empleado</Label>
                <Select>
                  <SelectTrigger id="empleado-comp">
                    <SelectValue placeholder="Seleccionar empleado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="roberto">Roberto Sánchez</SelectItem>
                    <SelectItem value="diana">Diana Torres</SelectItem>
                    <SelectItem value="carlos">Carlos Méndez</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="departamento-comp">Departamento</Label>
                <Select>
                  <SelectTrigger id="departamento-comp">
                    <SelectValue placeholder="Seleccionar departamento" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="atencion">Atención al Cliente</SelectItem>
                    <SelectItem value="recepcion">Recepción</SelectItem>
                    <SelectItem value="restaurante">Restaurante</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fecha-comp">Fecha de Evaluación</Label>
                <Input id="fecha-comp" type="date" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tipo-evaluador">Tipo de Evaluador</Label>
                <Select>
                  <SelectTrigger id="tipo-evaluador">
                    <SelectValue placeholder="Seleccionar tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="supervisor">Supervisor</SelectItem>
                    <SelectItem value="companero">Compañero de trabajo</SelectItem>
                    <SelectItem value="autoevaluacion">Auto-evaluación</SelectItem>
                    <SelectItem value="externo">Evaluador externo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="competencias">Competencias a Evaluar</Label>
              <Select>
                <SelectTrigger id="competencias">
                  <SelectValue placeholder="Seleccionar competencias" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="liderazgo">Liderazgo</SelectItem>
                  <SelectItem value="comunicacion">Comunicación</SelectItem>
                  <SelectItem value="trabajo-equipo">Trabajo en Equipo</SelectItem>
                  <SelectItem value="todas">Todas las competencias</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </TabsContent>

          <TabsContent value="objetivos" className="mt-4 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="empleado-obj">Empleado</Label>
                <Select>
                  <SelectTrigger id="empleado-obj">
                    <SelectValue placeholder="Seleccionar empleado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="roberto">Roberto Sánchez</SelectItem>
                    <SelectItem value="diana">Diana Torres</SelectItem>
                    <SelectItem value="carlos">Carlos Méndez</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="departamento-obj">Departamento</Label>
                <Select>
                  <SelectTrigger id="departamento-obj">
                    <SelectValue placeholder="Seleccionar departamento" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="atencion">Atención al Cliente</SelectItem>
                    <SelectItem value="recepcion">Recepción</SelectItem>
                    <SelectItem value="restaurante">Restaurante</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fecha-obj">Fecha de Evaluación</Label>
                <Input id="fecha-obj" type="date" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="frecuencia">Frecuencia de Evaluación</Label>
                <Select>
                  <SelectTrigger id="frecuencia">
                    <SelectValue placeholder="Seleccionar frecuencia" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mensual">Mensual</SelectItem>
                    <SelectItem value="trimestral">Trimestral</SelectItem>
                    <SelectItem value="semestral">Semestral</SelectItem>
                    <SelectItem value="anual">Anual</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="objetivos">Objetivos a Evaluar</Label>
              <Select>
                <SelectTrigger id="objetivos">
                  <SelectValue placeholder="Seleccionar objetivos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ventas">Objetivos de Ventas</SelectItem>
                  <SelectItem value="calidad">Objetivos de Calidad</SelectItem>
                  <SelectItem value="productividad">Objetivos de Productividad</SelectItem>
                  <SelectItem value="personalizados">Objetivos Personalizados</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button type="submit">Crear Evaluación</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
