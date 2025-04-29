"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Bell, AlertCircle } from "lucide-react"
import { useState } from "react"
import { AvisoDetalleModal } from "./modals/aviso-detalle-modal"

// Datos de ejemplo para los avisos
const avisosMock = [
  {
    id: 1,
    titulo: "Nuevo curso disponible: Certificación en Gestión de Propiedades Hoteleras",
    contenido:
      "Te invitamos a participar en nuestro nuevo curso de Certificación en Gestión de Propiedades Hoteleras que estará disponible a partir del 15 de enero. Este curso te permitirá adquirir conocimientos fundamentales sobre administración hotelera, servicio al cliente y optimización de operaciones.",
    fechaPublicacion: "2025-01-05",
    tipo: "nuevo-curso",
    prioridad: "normal",
    detalles: {
      fechaInicio: "2025-01-15",
      fechaFin: "2025-03-15",
      instructor: "Lic. Carlos Ramírez (Ex-Gerente de Cadena Hotelera)",
      plataforma: "Escuela de Hotelería",
      enlace: "#",
      requisitos: "Experiencia básica en el sector hotelero",
      cupos: 25,
    },
  },
  {
    id: 2,
    titulo: "Recordatorio: Fecha límite para completar curso obligatorio de Higiene Alimentaria",
    contenido:
      "Te recordamos que el curso obligatorio de 'Higiene Alimentaria' debe ser completado antes del 31 de enero. Este curso es un requisito para todo el personal de alimentos y bebidas según las regulaciones sanitarias vigentes.",
    fechaPublicacion: "2025-01-10",
    tipo: "recordatorio",
    prioridad: "alta",
    detalles: {
      fechaLimite: "2025-01-31",
      curso: "Higiene Alimentaria",
      progreso: "60%",
      enlace: "#",
      consecuencias: "No completar el curso puede resultar en la suspensión temporal de funciones en áreas de A&B",
    },
  },
  {
    id: 3,
    titulo: "Webinar: Tendencias en Hospitalidad 2025",
    contenido:
      "Te invitamos a participar en nuestro webinar sobre las tendencias en hospitalidad para el 2025. Expertos de la industria hotelera compartirán sus perspectivas sobre experiencia del huésped, sostenibilidad y nuevas tecnologías aplicadas al sector.",
    fechaPublicacion: "2025-01-15",
    tipo: "evento",
    prioridad: "normal",
    detalles: {
      fecha: "2025-01-22",
      hora: "15:00 - 17:00",
      ponentes: ["Ana Martínez (Directora de Hospitalidad)", "Roberto Sánchez (Consultor Hotelero)"],
      plataforma: "Zoom",
      enlaceRegistro: "#",
      certificado: "Se otorgará certificado de asistencia",
    },
  },
  {
    id: 4,
    titulo: "Certificación obligatoria: Seguridad contra incendios en establecimientos hoteleros",
    contenido:
      "Informamos que todo el personal debe completar la certificación obligatoria en seguridad contra incendios antes del 15 de febrero. Esta certificación es un requisito legal para todos los establecimientos hoteleros según la normativa actualizada.",
    fechaPublicacion: "2025-01-20",
    tipo: "alerta",
    prioridad: "alta",
    detalles: {
      fechaLimite: "2025-02-15",
      modalidad: "Presencial y práctica",
      duración: "8 horas",
      lugar: "Instalaciones del hotel",
      contacto: "Departamento de Seguridad",
      consecuencias: "Incumplimiento puede resultar en sanciones para el establecimiento",
    },
  },
  {
    id: 5,
    titulo: "Nueva normativa: Protocolos de limpieza y desinfección para hoteles",
    contenido:
      "Se ha publicado una nueva normativa sobre protocolos de limpieza y desinfección para establecimientos hoteleros. Todo el personal de housekeeping debe familiarizarse con estos nuevos procedimientos y completar la capacitación correspondiente.",
    fechaPublicacion: "2025-01-25",
    tipo: "alerta",
    prioridad: "media",
    detalles: {
      implementación: "Inmediata",
      capacitación: "Disponible en plataforma online",
      duración: "4 horas",
      departamentos: "Housekeeping, Áreas públicas, Alimentos y Bebidas",
      recursos: "Manuales disponibles en intranet",
      contacto: "Jefe de Housekeeping",
    },
  },
]

// Función para obtener el color del badge según el tipo
function getTipoBadge(tipo: string) {
  switch (tipo) {
    case "nuevo-curso":
      return "bg-green-100 text-green-800 border-green-200"
    case "recordatorio":
      return "bg-yellow-100 text-yellow-800 border-yellow-200"
    case "evento":
      return "bg-blue-100 text-blue-800 border-blue-200"
    case "alerta":
      return "bg-red-100 text-red-800 border-red-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

// Función para obtener el texto del tipo
function getTipoText(tipo: string) {
  switch (tipo) {
    case "nuevo-curso":
      return "Nuevo Curso"
    case "recordatorio":
      return "Recordatorio"
    case "evento":
      return "Evento"
    case "alerta":
      return "Alerta"
    default:
      return tipo
  }
}

// Función para obtener el icono según el tipo
function getTipoIcon(tipo: string) {
  switch (tipo) {
    case "nuevo-curso":
      return <Bell size={16} className="text-green-600" />
    case "recordatorio":
      return <Calendar size={16} className="text-yellow-600" />
    case "evento":
      return <Calendar size={16} className="text-blue-600" />
    case "alerta":
      return <AlertCircle size={16} className="text-red-600" />
    default:
      return <Bell size={16} className="text-gray-600" />
  }
}

export function AvisosList() {
  const [avisos] = useState(avisosMock)
  const [selectedAviso, setSelectedAviso] = useState<(typeof avisosMock)[0] | null>(null)
  const [showModal, setShowModal] = useState(false)

  const handleOpenModal = (aviso: (typeof avisosMock)[0]) => {
    setSelectedAviso(aviso)
    setShowModal(true)
  }

  return (
    <>
      <div className="space-y-4">
        {avisos.map((aviso) => (
          <Card
            key={aviso.id}
            className="overflow-hidden border shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  {getTipoIcon(aviso.tipo)}
                  <CardTitle className="text-lg font-semibold">{aviso.titulo}</CardTitle>
                </div>
                <Badge className={`${getTipoBadge(aviso.tipo)} border`}>{getTipoText(aviso.tipo)}</Badge>
              </div>
              <CardDescription className="flex items-center gap-1 mt-1">
                <Calendar size={14} />
                <span>{new Date(aviso.fechaPublicacion).toLocaleDateString()}</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 line-clamp-2 mb-3">{aviso.contenido}</p>
              <Button variant="outline" size="sm" onClick={() => handleOpenModal(aviso)}>
                Ver detalles
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedAviso && <AvisoDetalleModal aviso={selectedAviso} open={showModal} onOpenChange={setShowModal} />}
    </>
  )
}
