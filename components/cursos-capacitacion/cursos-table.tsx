"use client"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, ChevronDown } from "lucide-react"
import { useState } from "react"

// Datos de ejemplo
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
    return "bg-blue-600"
  }

  return (
    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden ml-2">
      <div className={`h-full ${getColor()}`} style={{ width: `${value}%` }}></div>
    </div>
  )
}

export function CursosTable({ cursos = cursosMock }: { cursos?: any[] }) {
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)

  // Calculate pagination
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = cursos.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(cursos.length / itemsPerPage)

  // Handle page changes
  const goToPage = (pageNumber: number) => {
    setCurrentPage(pageNumber)
  }

  const goToFirstPage = () => setCurrentPage(1)
  const goToLastPage = () => setCurrentPage(totalPages)
  const goToPreviousPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1))
  const goToNextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages))

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader className="bg-gray-50">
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
        <TableBody className="bg-white">
          {currentItems.map((curso) => (
            <TableRow key={curso.id}>
              <TableCell className="font-medium">{String(curso.id).padStart(3, "0")}</TableCell>
              <TableCell className="font-medium">{curso.nombre}</TableCell>
              <TableCell>{curso.instructor}</TableCell>
              <TableCell>{curso.duracion}</TableCell>
              <TableCell>{new Date(curso.fechaInicio).toLocaleDateString()}</TableCell>
              <TableCell>{new Date(curso.fechaFin).toLocaleDateString()}</TableCell>
              <TableCell>
                <div className="flex items-center justify-between">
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

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-center mt-4 gap-4 p-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">
            Mostrando {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, cursos.length)} de {cursos.length} resultados
          </span>
          <button
            type="button"
            role="combobox"
            aria-expanded="false"
            aria-autocomplete="none"
            dir="ltr"
            data-state="closed"
            className="flex items-center justify-between rounded-md border border-input bg-background px-3 py-2 ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1 w-[80px] h-8 text-xs"
          >
            <span style={{ pointerEvents: "none" }}>{itemsPerPage}</span>
            <ChevronDown className="h-4 w-4 opacity-50" aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1"></div>
        <div className="flex items-center gap-2 ml-auto">
          <nav className="flex items-center gap-1">
            <button
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 w-9"
              disabled={currentPage === 1}
              onClick={goToFirstPage}
              title="Primera página"
            >
              <ChevronsLeft className="h-4 w-4" />
            </button>
            <button
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 w-8"
              disabled={currentPage === 1}
              onClick={goToPreviousPage}
              title="Página anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="hidden sm:flex items-center gap-1">
              {Array.from({ length: Math.min(3, totalPages) }, (_, i) => (
                <button
                  key={i + 1}
                  className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-8 w-8 ${
                    currentPage === i + 1
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "border border-input bg-background hover:bg-accent hover:text-accent-foreground"
                  }`}
                  onClick={() => goToPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <span className="text-sm text-gray-500 sm:hidden px-1">
              {currentPage}/{totalPages}
            </span>
            <button
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 w-8"
              disabled={currentPage === totalPages}
              onClick={goToNextPage}
              title="Página siguiente"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              className="items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 w-8 hidden sm:flex"
              disabled={currentPage === totalPages}
              onClick={goToLastPage}
              title="Última página"
            >
              <ChevronsRight className="h-4 w-4" />
            </button>
          </nav>
        </div>
      </div>
    </div>
  )
}
