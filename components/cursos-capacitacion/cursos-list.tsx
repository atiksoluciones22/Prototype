"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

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

// Componente para la barra de progreso
function ProgressBar({ value }: { value: number }) {
  // Determinar el color basado en el valor
  const getColor = () => {
    if (value < 30) return "bg-red-500"
    if (value < 70) return "bg-yellow-500"
    return "bg-green-500"
  }

  return (
    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
      <div className={`h-full ${getColor()}`} style={{ width: `${value}%` }}></div>
    </div>
  )
}

export function CursosList({ cursos = cursosMock }: { cursos?: any[] }) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Código</TableHead>
            <TableHead>Nombre del curso</TableHead>
            <TableHead>Instructor</TableHead>
            <TableHead>Duración</TableHead>
            <TableHead>Fecha Inicio</TableHead>
            <TableHead>Fecha Fin</TableHead>
            <TableHead>Progreso</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {cursos.map((curso) => (
            <TableRow key={curso.id}>
              <TableCell className="font-medium">{String(curso.id).padStart(3, "0")}</TableCell>
              <TableCell className="font-medium">{curso.nombre}</TableCell>
              <TableCell>{curso.instructor}</TableCell>
              <TableCell>{curso.duracion}</TableCell>
              <TableCell>{new Date(curso.fechaInicio).toLocaleDateString()}</TableCell>
              <TableCell>{new Date(curso.fechaFin).toLocaleDateString()}</TableCell>
              <TableCell>
                <div className="flex items-center">
                  <span>{curso.progreso}%</span>
                  <ProgressBar value={curso.progreso} />
                </div>
              </TableCell>
              <TableCell>
                <Badge className={getEstadoColor(curso.estado)}>{getEstadoText(curso.estado)}</Badge>
              </TableCell>
              <TableCell className="text-right">
                <Button variant="outline" size="sm" asChild>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    Ir al curso
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
