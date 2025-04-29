"use client"

import { useState } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CalendarIcon, Users, ExternalLink } from "lucide-react"

export function Evaluacion360Calendar() {
  const [date, setDate] = useState<Date | undefined>(new Date())

  // Datos de ejemplo para eventos en el calendario
  const events = [
    {
      id: "ev1",
      title: "Evaluación 360° - Equipo de Ventas",
      date: new Date(2025, 2, 15), // 15 de marzo de 2025
      type: "360",
      participants: 8,
    },
    {
      id: "ev2",
      title: "Evaluación 360° - Nuevos empleados",
      date: new Date(2025, 3, 15), // 15 de abril de 2025
      type: "360",
      participants: 5,
    },
    {
      id: "ev3",
      title: "Evaluación 360° - Departamento de TI",
      date: new Date(2025, 2, 22), // 22 de marzo de 2025
      type: "360",
      participants: 12,
    },
  ]

  // Filtrar eventos para la fecha seleccionada
  const selectedDateEvents = events.filter((event) => date && event.date.toDateString() === date.toDateString())

  // Función para resaltar días con eventos
  const dayHasEvents = (day: Date) => {
    return events.some((event) => event.date.toDateString() === day.toDateString())
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="md:col-span-1">
        <CardHeader>
          <CardTitle className="flex items-center">
            <CalendarIcon className="mr-2 h-5 w-5" /> Calendario
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md border"
            modifiers={{
              hasEvent: (date) => dayHasEvents(date),
            }}
            modifiersStyles={{
              hasEvent: {
                fontWeight: "bold",
                backgroundColor: "rgba(59, 130, 246, 0.1)",
                borderRadius: "100%",
              },
            }}
          />
          <div className="mt-4 flex items-center justify-between">
            <Button variant="outline" size="sm">
              Hoy
            </Button>
            <Button variant="outline" size="sm">
              <ExternalLink className="mr-2 h-4 w-4" /> Sincronizar con Google
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>
            {date
              ? date.toLocaleDateString("es-ES", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : "Eventos"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {selectedDateEvents.length === 0 ? (
            <div className="flex h-[300px] items-center justify-center text-muted-foreground">
              No hay evaluaciones programadas para esta fecha
            </div>
          ) : (
            <div className="space-y-4">
              {selectedDateEvents.map((event) => (
                <div key={event.id} className="rounded-lg border p-4 transition-colors hover:bg-muted/50">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-medium">{event.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {event.date.toLocaleTimeString("es-ES", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                    <Badge variant="secondary" className="flex items-center">
                      <Users className="mr-1 h-3 w-3" /> {event.participants} participantes
                    </Badge>
                  </div>
                  <div className="mt-4 flex items-center justify-end gap-2">
                    <Button variant="outline" size="sm">
                      Ver detalles
                    </Button>
                    <Button size="sm">Aplicar ahora</Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
