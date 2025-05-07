"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CursosTable } from "@/components/cursos-capacitacion/cursos-table"
import { CursosGrid } from "@/components/cursos-capacitacion/cursos-grid"
import { AvisosTable } from "@/components/cursos-capacitacion/avisos-table"
import { AvisosList } from "@/components/cursos-capacitacion/avisos-list"
import { useState, useEffect } from "react"
import { CustomButton } from "./cursos-content"
import { LayoutGrid, List } from "lucide-react"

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

// Datos de ejemplo para los avisos
const avisosMock = [
  {
    id: 1,
    titulo: "Nuevos cursos disponibles",
    descripcion: "Se han añadido nuevos cursos de desarrollo web y gestión de proyectos",
    fecha: "2023-11-15",
    tipo: "informativo",
    leido: false,
  },
  {
    id: 2,
    titulo: "Recordatorio: Completar curso de Excel",
    descripcion: "El curso de Excel Avanzado vence en 5 días. Por favor complete las actividades pendientes.",
    fecha: "2023-11-10",
    tipo: "recordatorio",
    leido: true,
  },
  {
    id: 3,
    titulo: "Certificado disponible",
    descripcion: "Su certificado del curso 'Gestión del Tiempo' ya está disponible para descarga",
    fecha: "2023-10-30",
    tipo: "logro",
    leido: false,
  },
]

interface CursosTabsProps {
  defaultValue: string
  viewMode: "list" | "grid"
  setViewMode: React.Dispatch<React.SetStateAction<"list" | "grid">> // Añadido aquí
  searchTerm: string
  dateFilter: string
  statusFilter: string
}

export function CursosTabs({ defaultValue, viewMode, setViewMode, searchTerm, dateFilter, statusFilter }: CursosTabsProps) {
  const [filteredCursos, setFilteredCursos] = useState(cursosMock)
  const [filteredAvisos, setFilteredAvisos] = useState(avisosMock)

  // Función para filtrar cursos basados en los criterios
  useEffect(() => {
    // Filtrar por término de búsqueda
    let filtered = cursosMock.filter(
      (curso) =>
        curso.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        curso.descripcion.toLowerCase().includes(searchTerm.toLowerCase()) ||
        curso.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    )

    // Filtrar por estado
    if (statusFilter !== "todos") {
      filtered = filtered.filter((curso) => curso.estado === statusFilter)
    }

    // Filtrar por fecha
    if (dateFilter !== "todos") {
      const now = new Date()
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
      const startOfWeek = new Date(today)
      startOfWeek.setDate(today.getDate() - today.getDay())
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
      const startOfQuarter = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1)
      const startOfYear = new Date(now.getFullYear(), 0, 1)

      filtered = filtered.filter((curso) => {
        const fechaInicio = new Date(curso.fechaInicio)

        switch (dateFilter) {
          case "hoy":
            return fechaInicio.toDateString() === today.toDateString()
          case "semana":
            return fechaInicio >= startOfWeek
          case "mes":
            return fechaInicio >= startOfMonth
          case "trimestre":
            return fechaInicio >= startOfQuarter
          case "anio":
            return fechaInicio >= startOfYear
          default:
            return true
        }
      })
    }

    setFilteredCursos(filtered)
  }, [searchTerm, dateFilter, statusFilter])

  // También filtramos los avisos por término de búsqueda
  useEffect(() => {
    const filtered = avisosMock.filter(
      (aviso) =>
        aviso.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        aviso.descripcion.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredAvisos(filtered)
  }, [searchTerm])

  return (
    <Tabs defaultValue={defaultValue} className="w-full">
  <div className="flex flex-wrap justify-between items-center mb-8">
    <TabsList className="grid grid-cols-2 sm:w-1/3 w-full mb-4 sm:mb-0">
      <TabsTrigger value="cursos" className="data-[state=active]:bg-white">
        Mis Cursos
      </TabsTrigger>
      <TabsTrigger value="avisos" className="data-[state=active]:bg-white">
        Avisos
      </TabsTrigger>
    </TabsList>

    <div className="flex gap-2 border-0 border-none ml-8 sm:ml-0 w-full sm:w-auto justify-end">
      <CustomButton active={viewMode === "list"} onClick={() => setViewMode("list")}>
        <List size={16} />
        <span className="sr-only">Vista de lista</span>
      </CustomButton>
      <CustomButton active={viewMode === "grid"} onClick={() => setViewMode("grid")}>
        <LayoutGrid size={16} />
        <span className="sr-only">Vista de cuadrícula</span>
      </CustomButton>
    </div>
  </div>

  <TabsContent value="cursos">
    {viewMode === "list" ? <CursosTable cursos={filteredCursos} /> : <CursosGrid cursos={filteredCursos} />}
  </TabsContent>
  <TabsContent value="avisos">
    {viewMode === "list" ? <AvisosTable avisos={filteredAvisos} /> : <AvisosList avisos={filteredAvisos} />}
  </TabsContent>
</Tabs>

  )
}
