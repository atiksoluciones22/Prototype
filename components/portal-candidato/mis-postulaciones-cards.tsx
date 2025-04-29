"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { MapPin, Briefcase, Clock, ArrowRight, Calendar } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import type { PostulacionFilters } from "./mis-postulaciones"

interface MisPostulacionesCardsProps {
  filters: PostulacionFilters
  itemsPerPage: number
}

// Datos de ejemplo para las postulaciones
const postulacionesData = [
  {
    id: "1",
    vacante: "Chef Ejecutivo Hotel",
    codigoVacante: "VAC-001",
    empresa: "Ho-Tech",
    sucursal: "Puntacana Resort & Club",
    ubicacion: "Punta Cana",
    departamento: "Cocina",
    modalidad: "Presencial",
    fechaPostulacion: "15/03/2025",
    fechaCierre: "30/04/2025",
    descripcion:
      "Buscamos un Chef Ejecutivo con experiencia en cocina internacional y gestión de equipos para nuestro resort de lujo en Punta Cana.",
    status: "Activa",
  },
  {
    id: "2",
    vacante: "Marketing Hotelero",
    codigoVacante: "VAC-002",
    empresa: "Ho-Tech",
    sucursal: "Oficina Central",
    ubicacion: "Santo Domingo",
    departamento: "Marketing",
    modalidad: "Híbrido",
    fechaPostulacion: "10/03/2025",
    fechaCierre: "15/04/2025",
    descripcion:
      "Buscamos un especialista en marketing con experiencia en el sector turístico para desarrollar estrategias de promoción de nuestros resorts.",
    status: "En revisión",
  },
  {
    id: "3",
    vacante: "Recepcionista Hotel Turístico",
    codigoVacante: "VAC-003",
    empresa: "Ho-Tech",
    sucursal: "Tortuga Bay Hotel",
    ubicacion: "Punta Cana",
    departamento: "Recepción",
    modalidad: "Presencial",
    fechaPostulacion: "05/03/2025",
    fechaCierre: "20/04/2025",
    descripcion:
      "Buscamos un recepcionista profesional para nuestro hotel de lujo en Punta Cana. El candidato ideal debe tener excelentes habilidades de comunicación.",
    status: "Entrevista",
  },
  {
    id: "4",
    vacante: "Coordinador de Eventos Hoteleros",
    codigoVacante: "VAC-004",
    empresa: "Ho-Tech",
    sucursal: "Puntacana Resort & Club",
    ubicacion: "Punta Cana",
    departamento: "Eventos",
    modalidad: "Presencial",
    fechaPostulacion: "01/03/2025",
    fechaCierre: "10/04/2025",
    descripcion:
      "Buscamos un Coordinador de Eventos para planificar y ejecutar bodas, conferencias y eventos corporativos en nuestro resort de lujo en Punta Cana.",
    status: "Prueba técnica",
  },
  {
    id: "5",
    vacante: "Gerente de Recursos Humanos",
    codigoVacante: "VAC-005",
    empresa: "Ho-Tech",
    sucursal: "Oficina Central",
    ubicacion: "Santo Domingo",
    departamento: "Recursos Humanos",
    modalidad: "Presencial",
    fechaPostulacion: "25/02/2025",
    fechaCierre: "05/04/2025",
    descripcion:
      "Buscamos un Gerente de Recursos Humanos para liderar los procesos de selección, capacitación y desarrollo del personal en nuestra cadena hotelera.",
    status: "Finalizada",
  },
  {
    id: "6",
    vacante: "Camarero Resort Exclusivo",
    codigoVacante: "VAC-006",
    empresa: "Ho-Tech",
    sucursal: "The Westin Puntacana",
    ubicacion: "Punta Cana",
    departamento: "Servicio",
    modalidad: "Presencial",
    fechaPostulacion: "20/02/2025",
    fechaCierre: "01/04/2025",
    descripcion:
      "Buscamos camarero con experiencia en restaurantes de alta categoría para nuestro hotel en Punta Cana.",
    status: "Rechazada",
  },
]

export default function MisPostulacionesCards({ filters, itemsPerPage }: MisPostulacionesCardsProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [filteredPostulaciones, setFilteredPostulaciones] = useState(postulacionesData)

  useEffect(() => {
    // Filtrar postulaciones según los filtros aplicados
    const filtered = postulacionesData.filter((postulacion) => {
      // Filtro por término de búsqueda
      if (filters.searchTerm) {
        const searchTermLower = filters.searchTerm.toLowerCase()
        const matchesSearch =
          postulacion.vacante.toLowerCase().includes(searchTermLower) ||
          postulacion.codigoVacante.toLowerCase().includes(searchTermLower) ||
          postulacion.empresa.toLowerCase().includes(searchTermLower) ||
          postulacion.sucursal.toLowerCase().includes(searchTermLower)

        if (!matchesSearch) return false
      }

      // Filtro por modalidad
      if (filters.modalidad && postulacion.modalidad !== filters.modalidad) {
        return false
      }

      // Filtro por status
      if (filters.status && postulacion.status !== filters.status) {
        return false
      }

      // Filtro por fecha de inicio
      if (filters.fechaInicio) {
        const fechaPostulacion = parseDate(postulacion.fechaPostulacion)
        if (fechaPostulacion < filters.fechaInicio) return false
      }

      // Filtro por fecha de fin
      if (filters.fechaFin) {
        const fechaPostulacion = parseDate(postulacion.fechaPostulacion)
        if (fechaPostulacion > filters.fechaFin) return false
      }

      return true
    })

    setFilteredPostulaciones(filtered)
    setCurrentPage(1) // Resetear a la primera página cuando cambian los filtros
  }, [filters])

  // Función para convertir fecha en formato DD/MM/YYYY a objeto Date
  const parseDate = (dateString: string) => {
    const [day, month, year] = dateString.split("/").map(Number)
    return new Date(year, month - 1, day)
  }

  // Paginación
  const totalPages = Math.ceil(filteredPostulaciones.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedPostulaciones = filteredPostulaciones.slice(startIndex, startIndex + itemsPerPage)

  const getBadgeStyles = (status: string) => {
    switch (status) {
      case "Activa":
        return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800"
      case "En revisión":
        return "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-300 dark:border-amber-800"
      case "Entrevista":
        return "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-800"
      case "Prueba técnica":
        return "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-900/20 dark:text-indigo-300 dark:border-indigo-800"
      case "Finalizada":
        return "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800"
      case "Rechazada":
        return "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700"
    }
  }

  return (
    <div className="space-y-6">
      {filteredPostulaciones.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          No se encontraron postulaciones con los filtros seleccionados
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedPostulaciones.map((postulacion) => (
              <Card key={postulacion.id} className="overflow-hidden hover:shadow-md transition-shadow duration-200">
                <div className="h-1.5 bg-blue-600" />
                <CardContent className="p-4 pb-2">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold line-clamp-1" title={postulacion.vacante}>
                      {postulacion.vacante}
                    </h3>
                    <Badge
                      variant="outline"
                      className={`whitespace-nowrap overflow-hidden text-ellipsis max-w-[120px] ${getBadgeStyles(postulacion.status)}`}
                    >
                      {postulacion.status}
                    </Badge>
                  </div>
                  <p className="text-sm font-medium mb-2">{postulacion.empresa}</p>
                  <div className="space-y-1 mb-2">
                    <div className="flex items-center text-sm">
                      <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                      <span>{postulacion.ubicacion}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Briefcase className="h-4 w-4 mr-2 text-blue-600" />
                      <span>{postulacion.sucursal}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Clock className="h-4 w-4 mr-2 text-blue-600" />
                      <span>{postulacion.modalidad}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Calendar className="h-4 w-4 mr-2 text-blue-600" />
                      <span>Postulación: {postulacion.fechaPostulacion}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2" title={postulacion.descripcion}>
                    {postulacion.descripcion}
                  </p>
                  <div className="mt-2 text-xs text-muted-foreground">
                    Código: {postulacion.codigoVacante} | Cierre: {postulacion.fechaCierre}
                  </div>
                </CardContent>
                <CardFooter className="bg-white dark:bg-gray-800/50 p-4 pt-3">
                  <Button
                    variant="outline"
                    className="w-full font-medium text-sm bg-gray-50 hover:bg-gray-100 text-black border-gray-200 h-9"
                    asChild
                  >
                    <Link
                      href={
                        postulacion.status === "Finalizada" || postulacion.status === "Rechazada"
                          ? `/portal-candidato/postulaciones/${postulacion.id}/detalles`
                          : `/portal-candidato/postulaciones/${postulacion.id}/seguimiento`
                      }
                    >
                      {postulacion.status === "Finalizada" || postulacion.status === "Rechazada"
                        ? "Ver Detalles"
                        : "Ver Seguimiento"}
                      <ArrowRight className="ml-1 h-4 w-4 flex-shrink-0" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* Paginación */}
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Mostrando {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredPostulaciones.length)} de{" "}
              {filteredPostulaciones.length} postulaciones
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Anterior
              </Button>
              <span className="text-sm font-medium">
                Página {currentPage} de {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Siguiente
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
