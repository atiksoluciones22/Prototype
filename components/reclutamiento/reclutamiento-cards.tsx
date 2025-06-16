"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import Link from "next/link"
import {
  Edit,
  Calendar,
  Check,
  X,
  Mail,
  Phone,
  ArrowRight,
  FileDown,
  Plus,
  ClipboardList,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Checkbox } from "@/components/ui/checkbox"
import type { ReclutamientoFilters } from "./reclutamiento-filters"

interface ReclutamientoCardsProps {
  activeTab: string
  filters: ReclutamientoFilters
  itemsPerPage: number
}

export default function ReclutamientoCards({ activeTab, filters, itemsPerPage }: ReclutamientoCardsProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPageState, setItemsPerPage] = useState(itemsPerPage)
  const [selectedCandidates, setSelectedCandidates] = useState<string[]>([])
  const [mounted, setMounted] = useState(false)

  // Set mounted state to true after component mounts
  useEffect(() => {
    setMounted(true)
    return () => {
      setMounted(false)
    }
  }, [])

  // Datos de ejemplo
  const candidatos = [
    {
      id: "1",
      nombre: "María Rodríguez",
      iniciales: "MR",
      puesto: "Recepcionista",
      departamento: "Recepción",
      empresa: "Grupo Puntacana",
      sucursal: "Puntacana Resort & Club",
      fecha: "18/03/2025",
      estado: "Nuevo",
      email: "maria.rodriguez@example.com",
      telefono: "+1234567890",
    },
    {
      id: "2",
      nombre: "Luis Morales",
      iniciales: "LM",
      puesto: "Chef",
      departamento: "Cocina",
      empresa: "Grupo Puntacana",
      sucursal: "Tortuga Bay Hotel",
      fecha: "17/03/2025",
      estado: "En Proceso",
      email: "luis.morales@example.com",
      telefono: "+1234567891",
    },
    {
      id: "3",
      nombre: "Pedro Almonte",
      iniciales: "PA",
      puesto: "Camarero",
      departamento: "Servicio",
      empresa: "Grupo Puntacana",
      sucursal: "Four Points by Sheraton",
      fecha: "16/03/2025",
      estado: "Entrevistado",
      email: "pedro.almonte@example.com",
      telefono: "+1234567892",
    },
    {
      id: "4",
      nombre: "Julia Hernández",
      iniciales: "JH",
      puesto: "Gerente",
      departamento: "Administración",
      empresa: "Grupo Puntacana",
      sucursal: "Westin Puntacana",
      fecha: "15/03/2025",
      estado: "Seleccionado",
      email: "julia.hernandez@example.com",
      telefono: "+1234567893",
    },
    {
      id: "5",
      nombre: "Roberto Sánchez",
      iniciales: "RS",
      puesto: "Técnico de Mantenimiento",
      departamento: "Mantenimiento",
      empresa: "Grupo Puntacana",
      sucursal: "Oficinas Corporativas",
      fecha: "14/03/2025",
      estado: "Rechazado",
      email: "roberto.sanchez@example.com",
      telefono: "+1234567894",
    },
    {
      id: "6",
      nombre: "Ana Martínez",
      iniciales: "AM",
      puesto: "Recepcionista",
      departamento: "Recepción",
      empresa: "Grupo Puntacana",
      sucursal: "Puntacana Resort & Club",
      fecha: "13/03/2025",
      estado: "Nuevo",
      email: "ana.martinez@example.com",
      telefono: "+1234567895",
    },
  ]

  // Filtrar candidatos según el tab activo
  const filteredCandidatos = useMemo(() => {
    if (!mounted) return []

    return candidatos.filter((candidato) => {
      // Filtro por tab
      if (activeTab !== "todos") {
        const tabMapping: Record<string, string> = {
          nuevos: "Nuevo",
          "en-proceso": "En Proceso",
          entrevistados: "Entrevistado",
          seleccionados: "Seleccionado",
          rechazados: "Rechazado",
        }
        if (candidato.estado !== tabMapping[activeTab]) {
          return false
        }
      }

      // Filtro por búsqueda
      if (
        filters.searchTerm &&
        !candidato.nombre.toLowerCase().includes(filters.searchTerm.toLowerCase()) &&
        !candidato.puesto.toLowerCase().includes(filters.searchTerm.toLowerCase()) &&
        !candidato.email.toLowerCase().includes(filters.searchTerm.toLowerCase())
      ) {
        return false
      }

      // Filtro por puesto
      if (filters.puestoSeleccionado.length > 0 && !filters.puestoSeleccionado.includes(candidato.puesto)) {
        return false
      }

      // Filtro por estado
      if (filters.estadoSeleccionado.length > 0 && !filters.estadoSeleccionado.includes(candidato.estado)) {
        return false
      }

      // Filtro por departamento
      if (
        filters.departamentoSeleccionado.length > 0 &&
        !filters.departamentoSeleccionado.includes(candidato.empresa)
      ) {
        return false
      }

      return true
    })
  }, [activeTab, filters, mounted])

  // Paginación
  const totalPages = Math.ceil(filteredCandidatos.length / itemsPerPageState)
  const startIndex = (currentPage - 1) * itemsPerPageState
  const paginatedCandidatos = filteredCandidatos.slice(startIndex, startIndex + itemsPerPageState)

  const getBadgeStyles = (estado: string) => {
    switch (estado) {
      case "Nuevo":
        return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800"
      case "En Proceso":
        return "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-300 dark:border-amber-800"
      case "Entrevistado":
        return "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-800"
      case "Seleccionado":
        return "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800"
      case "Rechazado":
        return "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700"
    }
  }

  const toggleSelectCandidate = useCallback(
    (id: string) => {
      if (!mounted) return

      setSelectedCandidates((prev) => {
        if (prev.includes(id)) {
          return prev.filter((c) => c !== id)
        } else {
          return [...prev, id]
        }
      })
    },
    [mounted],
  )

  if (!mounted) return null

  return (
    <div className="space-y-4">
      {selectedCandidates.length > 0 && (
        <div className="bg-primary/5 p-2 rounded-md flex items-center justify-between">
          <span className="text-sm font-medium">
            {selectedCandidates.length} candidato{selectedCandidates.length !== 1 ? "s" : ""} seleccionado
            {selectedCandidates.length !== 1 ? "s" : ""}
          </span>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              <Calendar className="h-4 w-4 mr-2" />
              Programar entrevista
            </Button>
            <Button size="sm" variant="outline" className="text-green-600">
              <Check className="h-4 w-4 mr-2" />
              Aprobar
            </Button>
            <Button size="sm" variant="outline" className="text-red-600">
              <X className="h-4 w-4 mr-2" />
              Rechazar
            </Button>
          </div>
        </div>
      )}

      {paginatedCandidatos.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          No se encontraron candidatos con los filtros seleccionados
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginatedCandidatos.map((candidato) => (
            <Card key={candidato.id} className="overflow-hidden hover:shadow-md transition-shadow duration-200 border">
              <CardContent className="p-0">
                <div className="p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {/* Checkbox oculto pero manteniendo la funcionalidad */}
                      <div className="hidden">
                        <Checkbox
                          checked={selectedCandidates.includes(candidato.id)}
                          onCheckedChange={() => toggleSelectCandidate(candidato.id)}
                          aria-label={`Seleccionar a ${candidato.nombre}`}
                        />
                      </div>
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-200">
                          {candidato.iniciales}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{candidato.nombre}</div>
                        <div className="text-sm text-muted-foreground">{candidato.puesto}</div>
                      </div>
                    </div>
                    <Badge variant="outline" className={getBadgeStyles(candidato.estado)}>
                      {candidato.estado}
                    </Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{candidato.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{candidato.telefono}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Empresa/Sucursal:</span>
                      <div className="text-right">
                        <div>{candidato.empresa}</div>
                        <div className="text-xs text-muted-foreground">{candidato.sucursal}</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Fecha:</span>
                      <span>{candidato.fecha}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between p-4 bg-gray-50 border-t">
                <div className="flex w-full gap-2">
                  <Link
                    href={`/reclutamiento/candidatos/${candidato.id}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 rounded-md px-3"
                  >
                    Ver detalles
                    <ArrowRight className="ml-1" />
                  </Link>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="flex-1 h-9 px-3">
                        Acciones
                        <Plus className="ml-1 h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/reclutamiento/candidatos/editar/${candidato.id}`}>
                          <Edit className="mr-2 h-4 w-4" />
                          Editar candidato
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Calendar className="mr-2 h-4 w-4" />
                        Programar entrevista
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <ClipboardList className="mr-2 h-4 w-4" />
                        Enviar Prueba Psicométrica
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-green-600">
                        <Check className="mr-2 h-4 w-4" />
                        Aprobar candidato
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">
                        <X className="mr-2 h-4 w-4" />
                        Rechazar candidato
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <FileDown className="mr-2 h-4 w-4" />
                        Descargar CV
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {filteredCandidatos.length > 0 && (
        <div className="flex flex-col sm:flex-row justify-between items-center mt-6 mb-2">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 mb-4 sm:mb-0">
            <span className="text-sm text-gray-500">
              Mostrando {startIndex + 1}-{Math.min(startIndex + itemsPerPageState, filteredCandidatos.length)} de{" "}
              {filteredCandidatos.length} resultados
            </span>
            <div className="flex items-center gap-2 sm:ml-4 mt-2 sm:mt-0">
              <span className="text-sm text-gray-500">Registros por página:</span>
              <select
                className="border rounded px-2 py-1 text-sm"
                value={itemsPerPageState}
                onChange={(e) => {
                  const newItemsPerPage = Number.parseInt(e.target.value)
                  setItemsPerPage(newItemsPerPage)
                  setCurrentPage(1)
                }}
              >
                <option value="6">6</option>
                <option value="12">12</option>
                <option value="18">18</option>
              </select>
            </div>
          </div>

          {/* Botones de paginación estandarizados */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              title="Primera página"
            >
              <ChevronsLeft size={16} />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              title="Página anterior"
            >
              <ChevronLeft size={16} />
            </Button>

            <span className="text-sm text-gray-500 px-2">
              {currentPage} / {Math.max(1, totalPages)}
            </span>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages || totalPages === 0}
              title="Página siguiente"
            >
              <ChevronRight size={16} />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages || totalPages === 0}
              title="Última página"
            >
              <ChevronsRight size={16} />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
