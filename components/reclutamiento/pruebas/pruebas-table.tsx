"use client"

import Link from "next/link"
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Edit, Copy, Trash2 } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { PruebasPsicometricasFilterType } from "@/components/reclutamiento/pruebas/pruebas-filters"
import { useState } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface PruebasPsicometricasTableProps {
  filters: PruebasPsicometricasFilterType
  currentPage: number
  onPageChange: (page: number) => void
}

export default function PruebasPsicometricasTable({
  filters,
  currentPage,
  onPageChange,
}: PruebasPsicometricasTableProps) {
  const [itemsPerPage, setItemsPerPage] = useState(10)
  // En un caso real, estos datos vendrían de una API
  const allPruebas = [
    {
      id: "1",
      codigo: "WON-001",
      titulo: "Evaluación de Competencias Gerenciales",
      fechaCreacion: "15/01/2023",
      ultimaModificacion: "20/02/2023",
      responsable: "Carlos Méndez",
      ofertasVinculadas: 3,
      evaluacionesPresentadas: 42,
      promedioCalificacion: 85,
      tipo: "Test de Wonderlic",
      estado: "Activa",
    },
    {
      id: "2",
      codigo: "16PF-002",
      titulo: "Prueba de Aptitudes Culinarias",
      fechaCreacion: "10/02/2023",
      ultimaModificacion: "12/03/2023",
      responsable: "Laura Sánchez",
      ofertasVinculadas: 2,
      evaluacionesPresentadas: 28,
      promedioCalificacion: 78,
      tipo: "Test 16PF",
      estado: "Activa",
    },
    {
      id: "3",
      codigo: "IE-003",
      titulo: "Evaluación de Habilidades de Marketing",
      fechaCreacion: "05/03/2023",
      ultimaModificacion: "15/03/2023",
      responsable: "Miguel Rodríguez",
      ofertasVinculadas: 1,
      evaluacionesPresentadas: 15,
      promedioCalificacion: 82,
      tipo: "Test de Inteligencia emocional",
      estado: "Activa",
    },
    {
      id: "4",
      codigo: "WON-004",
      titulo: "Test de Aptitudes Administrativas",
      fechaCreacion: "20/03/2023",
      ultimaModificacion: "25/03/2023",
      responsable: "Ana Gómez",
      ofertasVinculadas: 0,
      evaluacionesPresentadas: 0,
      promedioCalificacion: 0,
      tipo: "Test de Wonderlic",
      estado: "Inactiva",
    },
    {
      id: "5",
      codigo: "16PF-005",
      titulo: "Evaluación de Competencias Técnicas IT",
      fechaCreacion: "01/04/2023",
      ultimaModificacion: "10/04/2023",
      responsable: "Juan Pérez",
      ofertasVinculadas: 4,
      evaluacionesPresentadas: 37,
      promedioCalificacion: 76,
      tipo: "Test 16PF",
      estado: "Activa",
    },
  ]

  // Convertir fechas de string a Date para comparación
  const convertStringToDate = (dateString: string) => {
    const [day, month, year] = dateString.split("/").map(Number)
    return new Date(year, month - 1, day)
  }

  // Aplicar filtros
  const filteredPruebas = allPruebas.filter((prueba) => {
    // Filtro por término de búsqueda
    const matchesSearch =
      filters.searchTerm === "" ||
      prueba.titulo.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
      prueba.responsable.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
      prueba.codigo.toLowerCase().includes(filters.searchTerm.toLowerCase())

    // Filtro por responsable
    const matchesResponsable =
      filters.responsableSeleccionado.length === 0 || filters.responsableSeleccionado.includes(prueba.responsable)

    // Filtro por tipo de prueba
    const matchesTipo = filters.tipoPrueba.length === 0 || filters.tipoPrueba.includes(prueba.tipo)

    // Filtro por rango de fecha
    const pruebaDate = convertStringToDate(prueba.fechaCreacion)
    const matchesFechaInicio = !filters.fechaInicio || pruebaDate >= filters.fechaInicio
    const matchesFechaFin = !filters.fechaFin || pruebaDate <= filters.fechaFin

    return matchesSearch && matchesResponsable && matchesTipo && matchesFechaInicio && matchesFechaFin
  })

  // Ordenar resultados (mantenemos el orden por fecha de modificación por defecto)
  const sortedPruebas = [...filteredPruebas].sort((a, b) => {
    return (
      new Date(b.ultimaModificacion.split("/").reverse().join("-")).getTime() -
      new Date(a.ultimaModificacion.split("/").reverse().join("-")).getTime()
    )
  })

  // Paginación
  const totalPages = Math.ceil(sortedPruebas.length / itemsPerPage)
  const paginatedPruebas = sortedPruebas.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  return (
    <div className="bg-white rounded-lg border shadow-sm">
      <div className="p-4 border-b">
        <h3 className="text-lg font-semibold">Listado de Pruebas Psicométricas</h3>
      </div>

      <div className="rounded-md">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50 hover:bg-gray-50">
              <TableHead className="font-semibold">Código</TableHead>
              <TableHead className="font-semibold">Título</TableHead>
              <TableHead className="font-semibold">Tipo</TableHead>
              <TableHead className="font-semibold">Fecha Creación</TableHead>
              <TableHead className="font-semibold">Responsable</TableHead>
              <TableHead className="font-semibold">Ofertas Vinculadas</TableHead>
              <TableHead className="font-semibold">Estado</TableHead>
              <TableHead className="text-right font-semibold">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedPruebas.length > 0 ? (
              paginatedPruebas.map((prueba) => (
                <TableRow
                  key={prueba.id}
                  className="hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-colors border-b"
                >
                  <TableCell className="font-medium">{prueba.codigo}</TableCell>
                  <TableCell>{prueba.titulo}</TableCell>
                  <TableCell>{prueba.tipo}</TableCell>
                  <TableCell>{prueba.fechaCreacion}</TableCell>
                  <TableCell>{prueba.responsable}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-medium">
                      {prueba.ofertasVinculadas}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={prueba.estado === "Activa" ? "default" : "secondary"}
                      className={`${prueba.estado === "Activa" ? "bg-green-100 text-green-800 hover:bg-green-200" : "bg-gray-100 text-gray-800 hover:bg-gray-200"}`}
                    >
                      {prueba.estado}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="outline" size="sm" asChild className="h-9 px-4 py-2">
                        <Link href={`/reclutamiento/pruebas/${prueba.id}/detalle`}>
                          Ver detalles <ChevronRight className="ml-1 h-4 w-4" />
                        </Link>
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="sm" className="h-9 w-9 p-0">
                            <span className="text-lg font-normal">+</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/reclutamiento/pruebas/${prueba.id}/editar`}>
                              <Edit className="mr-2 h-4 w-4" />
                              Editar
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Copy className="mr-2 h-4 w-4" />
                            Clonar
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={8} className="h-24 text-center">
                  No se encontraron resultados.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col sm:flex-row items-center mt-4 gap-4 p-4 border-t">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">
            Mostrando {(currentPage - 1) * itemsPerPage + 1}-
            {Math.min(currentPage * itemsPerPage, sortedPruebas.length)} de {sortedPruebas.length} resultados
          </span>
          <Select
            value={itemsPerPage.toString()}
            onValueChange={(value) => {
              const newItemsPerPage = Number.parseInt(value)
              onPageChange(1) // Reset to first page when changing items per page
              setItemsPerPage(newItemsPerPage)
            }}
          >
            <SelectTrigger className="w-[80px] h-8 text-xs">
              <SelectValue placeholder={itemsPerPage.toString()} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex-1"></div>
        <div className="flex items-center gap-2 ml-auto">
          <nav className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon"
              onClick={() => onPageChange(1)}
              disabled={currentPage === 1}
              className="h-8 w-9"
              title="Primera página"
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="h-8 w-8"
              title="Página anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <div className="hidden sm:flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                // Mostrar páginas alrededor de la página actual
                let pageToShow = currentPage - 2 + i
                if (currentPage < 3) {
                  pageToShow = i + 1
                } else if (currentPage > totalPages - 2) {
                  pageToShow = totalPages - 4 + i
                }

                // Asegurarse de que las páginas estén dentro del rango
                if (pageToShow > 0 && pageToShow <= totalPages) {
                  return (
                    <Button
                      key={pageToShow}
                      variant={currentPage === pageToShow ? "default" : "outline"}
                      size="icon"
                      onClick={() => onPageChange(pageToShow)}
                      className={`h-8 w-8 ${currentPage === pageToShow ? "bg-blue-600 hover:bg-blue-700" : ""}`}
                    >
                      {pageToShow}
                    </Button>
                  )
                }
                return null
              })}
            </div>

            <span className="text-sm text-gray-500 sm:hidden px-1">
              {currentPage}/{totalPages}
            </span>

            <Button
              variant="outline"
              size="icon"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="h-8 w-8"
              title="Página siguiente"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => onPageChange(totalPages)}
              disabled={currentPage === totalPages}
              className="h-8 w-8 hidden sm:flex"
              title="Última página"
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </nav>
        </div>
      </div>
    </div>
  )
}
