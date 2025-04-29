"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { es } from "date-fns/locale"
import { format } from "date-fns"
import { useRouter } from "next/navigation"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon } from "lucide-react"

export function ProgramarEvaluacionesForm() {
  const [date, setDate] = useState<Date>()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const handleSubmit = () => {
    setIsSubmitting(true)
    // Simulación de envío
    setTimeout(() => {
      setIsSubmitting(false)
      router.push("/evaluacion/calendario")
    }, 1500)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <Card className="mb-6">
          <CardContent className="pt-6">
            <h3 className="text-xl font-semibold mb-6">Información General</h3>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tipo">Tipo de Evaluación</Label>
                  <Select>
                    <SelectTrigger id="tipo">
                      <SelectValue placeholder="Seleccionar tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="360">Evaluación 360°</SelectItem>
                      <SelectItem value="competencias">Por Competencias</SelectItem>
                      <SelectItem value="objetivos">Por Objetivos</SelectItem>
                    </SelectContent>
                  </Select>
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
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fecha">Fecha de Inicio</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant={"outline"} className="w-full justify-start text-left font-normal">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP", { locale: es }) : <span>Seleccionar fecha</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={date} onSelect={setDate} initialFocus locale={es} />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="periodo">Periodo de Evaluación</Label>
                  <Select>
                    <SelectTrigger id="periodo">
                      <SelectValue placeholder="Seleccionar periodo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="q1-2023">Q1 2023</SelectItem>
                      <SelectItem value="q2-2023">Q2 2023</SelectItem>
                      <SelectItem value="q3-2023">Q3 2023</SelectItem>
                      <SelectItem value="q4-2023">Q4 2023</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="responsable">Responsable</Label>
                <Select>
                  <SelectTrigger id="responsable">
                    <SelectValue placeholder="Seleccionar responsable" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="maria">María López</SelectItem>
                    <SelectItem value="carlos">Carlos Méndez</SelectItem>
                    <SelectItem value="javier">Javier Rodríguez</SelectItem>
                    <SelectItem value="supervisor">Supervisor directo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardContent className="pt-6">
            <h3 className="text-xl font-semibold mb-6">Filtrar Empleados</h3>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="departamento">Departamento</Label>
                <Select>
                  <SelectTrigger id="departamento">
                    <SelectValue placeholder="Seleccionar departamento" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos los departamentos</SelectItem>
                    <SelectItem value="atencion">Atención al Cliente</SelectItem>
                    <SelectItem value="recepcion">Recepción</SelectItem>
                    <SelectItem value="restaurante">Restaurante</SelectItem>
                    <SelectItem value="limpieza">Limpieza</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="sucursal">Sucursal</Label>
                <Select>
                  <SelectTrigger id="sucursal">
                    <SelectValue placeholder="Seleccionar sucursal" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todas">Todas las sucursales</SelectItem>
                    <SelectItem value="central">Central</SelectItem>
                    <SelectItem value="norte">Norte</SelectItem>
                    <SelectItem value="sur">Sur</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <Label>Empleados</Label>
                <div className="border rounded-md p-4 max-h-60 overflow-y-auto">
                  <div className="space-y-2">
                    {[
                      "Roberto Sánchez",
                      "Diana Torres",
                      "Carlos Méndez",
                      "Ana Jiménez",
                      "Luis Ramírez",
                      "María González",
                      "Javier López",
                      "Patricia Morales",
                    ].map((empleado) => (
                      <div key={empleado} className="flex items-center space-x-2">
                        <Checkbox id={`empleado-${empleado}`} />
                        <label
                          htmlFor={`empleado-${empleado}`}
                          className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {empleado}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox id="seleccionar-todos" />
                <label
                  htmlFor="seleccionar-todos"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Seleccionar todos los empleados
                </label>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 flex justify-end gap-4">
          <Button variant="outline" onClick={() => router.push("/evaluacion/calendario")}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? "Programando..." : "Programar Evaluaciones"}
          </Button>
        </div>
      </div>

      <div>
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-4">Información</h3>
            <div className="space-y-4 text-sm">
              <p>
                <strong>Programación Masiva:</strong> Esta función le permite programar evaluaciones para múltiples
                empleados a la vez.
              </p>
              <p>
                <strong>Notificaciones:</strong> Los empleados y evaluadores recibirán notificaciones automáticas sobre
                las evaluaciones programadas.
              </p>
              <p>
                <strong>Calendario:</strong> Las evaluaciones programadas aparecerán en el calendario de evaluaciones.
              </p>
              <p>
                <strong>Sincronización:</strong> Puede sincronizar las evaluaciones con Google Calendar para un mejor
                seguimiento.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
