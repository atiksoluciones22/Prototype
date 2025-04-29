"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ExternalLink, Clock, Calendar, Award } from "lucide-react"
import { useState } from "react"

// Datos de ejemplo para los cursos
const cursosMock = [
  {
    id: 1,
    nombre: "Gestión de Recepción Hotelera",
    descripcion:
      "Aprende las mejores prácticas para gestionar la recepción de un hotel y brindar una experiencia excepcional al huésped",
    fechaInicio: "2025-01-15",
    fechaFin: "2025-03-15",
    progreso: 75,
    estado: "en-progreso",
    categoria: "operaciones",
    plataforma: "Escuela de Hotelería",
    enlace: "#",
    instructor: "María Rodríguez",
    duracion: "20 horas",
  },
  {
    id: 2,
    nombre: "Revenue Management para Hoteles",
    descripcion: "Estrategias avanzadas de Revenue Management para maximizar los ingresos y la ocupación de tu hotel",
    fechaInicio: "2025-02-01",
    fechaFin: "2025-03-01",
    progreso: 30,
    estado: "en-progreso",
    categoria: "administracion",
    plataforma: "Cornell University",
    enlace: "#",
    instructor: "John Smith",
    duracion: "15 horas",
  },
  {
    id: 3,
    nombre: "Housekeeping Profesional",
    descripcion: "Técnicas y estándares internacionales para el departamento de housekeeping en hoteles de lujo",
    fechaInicio: "2025-01-01",
    fechaFin: "2025-02-15",
    progreso: 100,
    estado: "completado",
    categoria: "operaciones",
    plataforma: "Plataforma Interna",
    enlace: "#",
    instructor: "Carlos Gómez",
    duracion: "12 horas",
  },
  {
    id: 4,
    nombre: "Atención al Cliente en Hotelería",
    descripcion: "Desarrolla habilidades excepcionales de servicio al cliente para la industria hotelera",
    fechaInicio: "2025-03-01",
    fechaFin: "2025-04-15",
    progreso: 0,
    estado: "pendiente",
    categoria: "servicio",
    plataforma: "Hospitality Academy",
    enlace: "#",
    instructor: "Ana Martínez",
    duracion: "10 horas",
  },
]

// Función para obtener el color del badge según el estado
function getEstadoColor(estado: string) {
  switch (estado) {
    case "en-progreso":
      return "bg-blue-100 text-blue-800 border-blue-200"
    case "completado":
      return "bg-green-100 text-green-800 border-green-200"
    case "pendiente":
      return "bg-yellow-100 text-yellow-800 border-yellow-200"
    case "vencido":
      return "bg-red-100 text-red-800 border-red-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

// Función para obtener el texto del estado
function getEstadoText(estado: string) {
  switch (estado) {
    case "en-progreso":
      return "En Progreso"
    case "completado":
      return "Completado"
    case "pendiente":
      return "Pendiente"
    case "vencido":
      return "Vencido"
    default:
      return estado
  }
}

export function CursosGrid() {
  const [cursos] = useState(cursosMock)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cursos.map((curso) => (
        <Card
          key={curso.id}
          className="overflow-hidden border shadow-sm hover:shadow-md transition-shadow duration-200"
        >
          <CardHeader className="pb-2">
            <div className="flex justify-between items-start">
              <CardTitle className="text-lg font-semibold">{curso.nombre}</CardTitle>
              <Badge className={`${getEstadoColor(curso.estado)} border`}>{getEstadoText(curso.estado)}</Badge>
            </div>
            <CardDescription className="line-clamp-2 mt-1">{curso.descripcion}</CardDescription>
          </CardHeader>
          <CardContent className="pb-2">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
              <Calendar size={14} />
              <span>
                {new Date(curso.fechaInicio).toLocaleDateString()} - {new Date(curso.fechaFin).toLocaleDateString()}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
              <Clock size={14} />
              <span>{curso.duracion}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <Award size={14} />
              <span>{curso.instructor}</span>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>Progreso</span>
                <span>{curso.progreso}%</span>
              </div>
              <Progress value={curso.progreso} className="h-2" />
            </div>
          </CardContent>
          <CardFooter className="pt-2 flex justify-between">
            <Badge variant="outline">{curso.plataforma}</Badge>
            <Button variant="outline" size="sm" className="flex items-center gap-1" asChild>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <span>Ir al curso</span>
                <ExternalLink size={14} />
              </a>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
