"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { es } from "date-fns/locale"
import { Badge } from "@/components/ui/badge"
import { Plus } from "lucide-react"
import { useRouter } from "next/navigation"

// Datos de ejemplo
const evaluacionesProgramadas = [
  {
    id: "1",
    tipo: "Evaluación 360",
    empleado: "Roberto Sánchez",
    departamento: "Atención al Cliente",
    fecha: new Date(2023, 2, 20), // 20/03/2023
  },
  {
    id: "2",
    tipo: "Evaluación 360",
    empleado: "Diana Torres",
    departamento: "Recepción",
    fecha: new Date(2023, 2, 22), // 22/03/2023
  },
  {
    id: "5",
    tipo: "Por Competencias",
    empleado: "Luis Ramírez",
    departamento: "Recursos Humanos",
    fecha: new Date(2023, 2, 25), // 25/03/2023
  },
  {
    id: "7",
    tipo: "Por Objetivos",
    empleado: "Javier López",
    departamento: "Ventas",
    fecha: new Date(2023, 2, 30), // 30/03/2023
  },
]

export function CalendarioEvaluaciones() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const router = useRouter()

  const evaluacionesDelDia = evaluacionesProgramadas.filter(
    (ev) => selectedDate && ev.fecha.toDateString() === selectedDate.toDateString(),
  )

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <Card>
          <CardContent className="pt-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Calendario</h3>
              <Button variant="outline" onClick={() => router.push("/evaluacion/programar")}>
                <Plus className="h-4 w-4 mr-2" />
                Programar Evaluaciones
              </Button>
            </div>

            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={handleDateSelect}
              locale={es}
              className="rounded-md border"
              modifiers={{
                booked: evaluacionesProgramadas.map((ev) => ev.fecha),
              }}
              modifiersStyles={{
                booked: {
                  fontWeight: "bold",
                  backgroundColor: "#e0f2fe",
                  color: "#0369a1",
                },
              }}
            />
          </CardContent>
        </Card>
      </div>

      <div>
        <Card>
          <CardContent className="pt-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">
                Evaluaciones{" "}
                {selectedDate &&
                  new Intl.DateTimeFormat("es-ES", {
                    day: "numeric",
                    month: "long",
                  }).format(selectedDate)}
              </h3>
            </div>

            {evaluacionesDelDia.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No hay evaluaciones programadas para este día
              </div>
            ) : (
              <div className="space-y-4">
                {evaluacionesDelDia.map((evaluacion) => (
                  <div
                    key={evaluacion.id}
                    className="p-3 border rounded-md hover:bg-gray-50 cursor-pointer"
                    onClick={() => router.push(`/evaluacion/${evaluacion.id}`)}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-purple-500">
                            {evaluacion.tipo === "Evaluación 360" && <span className="inline-block w-4">↗</span>}
                            {evaluacion.tipo === "Por Competencias" && <span className="inline-block w-4">⬆</span>}
                            {evaluacion.tipo === "Por Objetivos" && <span className="inline-block w-4">→</span>}
                          </span>
                          <span className="font-medium">{evaluacion.tipo}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {evaluacion.empleado} • {evaluacion.departamento}
                        </p>
                      </div>
                      <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                        Pendiente
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6">
              <Button variant="outline" className="w-full" onClick={() => router.push("/evaluacion/sincronizar")}>
                Sincronizar con Google Calendar
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
