"use client"

import { useState } from "react"
import { Calendar, Views, momentLocalizer } from "react-big-calendar"
import moment from "moment"
import "moment/locale/es"
import "react-big-calendar/lib/css/react-big-calendar.css"
import { Card } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

// Configurar el localizador para español
moment.locale("es")
const localizer = momentLocalizer(moment)

// Datos de ejemplo
const entrevistasData = [
  {
    id: 1,
    title: "Entrevista: María Rodríguez - Recepcionista",
    start: new Date(2025, 2, 20, 9, 0), // 20/03/2025 9:00 AM
    end: new Date(2025, 2, 20, 9, 45), // 20/03/2025 9:45 AM
    candidato: "María Rodríguez",
    puesto: "Recepcionista",
    tipo: "Presencial",
    ubicacion: "Oficina Principal, Punta Cana",
    entrevistador: "Carlos Méndez",
  },
  {
    id: 2,
    title: "Entrevista: Luis Morales - Chef",
    start: new Date(2025, 2, 21, 10, 30), // 21/03/2025 10:30 AM
    end: new Date(2025, 2, 21, 11, 30), // 21/03/2025 11:30 AM
    candidato: "Luis Morales",
    puesto: "Chef",
    tipo: "Presencial",
    ubicacion: "Cocina Central, Bávaro",
    entrevistador: "Ana Jiménez",
  },
  {
    id: 3,
    title: "Entrevista: Pedro Almonte - Camarero",
    start: new Date(2025, 2, 19, 11, 0), // 19/03/2025 11:00 AM
    end: new Date(2025, 2, 19, 11, 30), // 19/03/2025 11:30 AM
    candidato: "Pedro Almonte",
    puesto: "Camarero",
    tipo: "Virtual",
    ubicacion: "Zoom",
    entrevistador: "Roberto Sánchez",
  },
  {
    id: 4,
    title: "Entrevista: Julia Hernández - Gerente",
    start: new Date(2025, 2, 22, 14, 0), // 22/03/2025 2:00 PM
    end: new Date(2025, 2, 22, 15, 30), // 22/03/2025 3:30 PM
    candidato: "Julia Hernández",
    puesto: "Gerente",
    tipo: "Presencial",
    ubicacion: "Sala de Juntas, Santo Domingo",
    entrevistador: "Miguel Torres",
  },
  {
    id: 5,
    title: "Entrevista: Roberto Sánchez - Mantenimiento",
    start: new Date(2025, 2, 18, 10, 0), // 18/03/2025 10:00 AM
    end: new Date(2025, 2, 18, 10, 45), // 18/03/2025 10:45 AM
    candidato: "Roberto Sánchez",
    puesto: "Mantenimiento",
    tipo: "Virtual",
    ubicacion: "Google Meet",
    entrevistador: "Carlos Méndez",
  },
]

export default function EntrevistasCalendario() {
  const [selectedEvent, setSelectedEvent] = useState<any | null>(null)
  const [showEventDetails, setShowEventDetails] = useState(false)
  const { toast } = useToast()

  const handleSelectEvent = (event: any) => {
    setSelectedEvent(event)
    setShowEventDetails(true)
  }

  const handleSelectSlot = ({ start, end }: { start: Date; end: Date }) => {
    toast({
      title: "Nuevo espacio seleccionado",
      description: `Has seleccionado: ${moment(start).format("DD/MM/YYYY HH:mm")} - ${moment(end).format("HH:mm")}`,
    })
  }

  // Personalizar la apariencia de los eventos
  const eventStyleGetter = (event: any) => {
    let backgroundColor = "#3b82f6" // blue-500
    const textColor = "white"
    let borderColor = "#2563eb" // blue-600

    if (event.tipo === "Virtual") {
      backgroundColor = "#8b5cf6" // purple-500
      borderColor = "#7c3aed" // purple-600
    }

    return {
      style: {
        backgroundColor,
        color: textColor,
        borderColor,
        borderWidth: "1px",
        borderStyle: "solid",
        borderRadius: "4px",
        display: "block",
        padding: "2px 5px",
        fontSize: "0.85em",
      },
    }
  }

  // Personalizar los formatos de fecha/hora
  const formats = {
    dayFormat: "dddd D",
    dayHeaderFormat: "dddd D [de] MMMM",
    dayRangeHeaderFormat: ({ start, end }: { start: Date; end: Date }) =>
      `${moment(start).format("D [de] MMMM")} - ${moment(end).format("D [de] MMMM YYYY")}`,
    timeGutterFormat: "HH:mm",
    eventTimeRangeFormat: ({ start, end }: { start: Date; end: Date }) =>
      `${moment(start).format("HH:mm")} - ${moment(end).format("HH:mm")}`,
  }

  return (
    <>
      <Card className="p-4 bg-white">
        <div className="h-[600px]">
          <Calendar
            localizer={localizer}
            events={entrevistasData}
            startAccessor="start"
            endAccessor="end"
            style={{ height: "100%" }}
            views={[Views.MONTH, Views.WEEK, Views.DAY, Views.AGENDA]}
            defaultView={Views.WEEK}
            defaultDate={new Date(2025, 2, 20)} // 20/03/2025
            selectable
            onSelectEvent={handleSelectEvent}
            onSelectSlot={handleSelectSlot}
            eventPropGetter={eventStyleGetter}
            formats={formats as any}
            messages={{
              today: "Hoy",
              previous: "Anterior",
              next: "Siguiente",
              month: "Mes",
              week: "Semana",
              day: "Día",
              agenda: "Agenda",
              date: "Fecha",
              time: "Hora",
              event: "Evento",
              noEventsInRange: "No hay entrevistas en este rango de fechas.",
            }}
          />
        </div>
      </Card>

      <Dialog open={showEventDetails} onOpenChange={setShowEventDetails}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Detalles de la Entrevista</DialogTitle>
            <DialogDescription>Información completa sobre la entrevista programada.</DialogDescription>
          </DialogHeader>

          {selectedEvent && (
            <div className="space-y-4 py-2">
              <div>
                <h3 className="font-medium">Candidato</h3>
                <p>{selectedEvent.candidato}</p>
              </div>
              <div>
                <h3 className="font-medium">Puesto</h3>
                <p>{selectedEvent.puesto}</p>
              </div>
              <div>
                <h3 className="font-medium">Fecha y Hora</h3>
                <p>
                  {moment(selectedEvent.start).format("DD/MM/YYYY HH:mm")} - {moment(selectedEvent.end).format("HH:mm")}
                </p>
              </div>
              <div>
                <h3 className="font-medium">Tipo</h3>
                <p>{selectedEvent.tipo}</p>
              </div>
              <div>
                <h3 className="font-medium">Ubicación</h3>
                <p>{selectedEvent.ubicacion}</p>
              </div>
              <div>
                <h3 className="font-medium">Entrevistador</h3>
                <p>{selectedEvent.entrevistador}</p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                toast({
                  title: "Editando entrevista",
                  description: "Abriendo formulario de edición...",
                })
                setShowEventDetails(false)
              }}
            >
              Editar
            </Button>
            <Button onClick={() => setShowEventDetails(false)}>Cerrar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
