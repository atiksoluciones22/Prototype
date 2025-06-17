"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  Calendar,
  Check,
  X,
  ArrowRight,
  AlertCircle,
  Plus,
  FileText,
  ArrowUp,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Download,
} from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { ReclutamientoFilters } from "./reclutamiento-filters"

interface ReclutamientoTableProps {
  activeTab: string
  filters: ReclutamientoFilters
  itemsPerPage: number
  setItemsPerPage: (itemsPerPage: number) => void
}

export default function ReclutamientoTable({
  activeTab,
  filters,
  itemsPerPage,
  setItemsPerPage,
}: ReclutamientoTableProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [mounted, setMounted] = useState(false)
  const [sortColumn, setSortColumn] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")

  // Estados para el modal de rechazo
  const [showRejectionModal, setShowRejectionModal] = useState(false)
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null)
  const [rejectionReason, setRejectionReason] = useState("")
  const [showConfirmation, setShowConfirmation] = useState(false)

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
      fechaCierre: "30/04/2025",
      estado: "Pendiente",
      email: "maria.rodriguez@example.com",
      telefono: "+1234567890",
      matchPercentage: Math.floor(Math.random() * 100) + 1, // Valor aleatorio entre 1 y 100
      vacante: "Recepcionista Hotel Punta Cana",
      pruebaPsicometrica: "Completada",
      entrevista: "Pendiente",
      tipo: "Interno"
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
      fechaCierre: "15/04/2025",
      estado: "En Proceso",
      email: "luis.morales@example.com",
      telefono: "+1234567891",
      matchPercentage: Math.floor(Math.random() * 100) + 1, // Valor aleatorio entre 1 y 100
      vacante: "Chef Ejecutivo Restaurante Principal",
      pruebaPsicometrica: "Pendiente",
      entrevista: "Completada",
      tipo: "Interno"
    },
    {
      id: "3",
      nombre: "Pedro Almonte",
      iniciales: "PA",
      puesto: "Camarero",
      departamento: "Servicio",
      empresa: "Grupo Puntacana",
      sucursal: "The Westin Puntacana",
      fecha: "16/03/2025",
      fechaCierre: "10/04/2025",
      estado: "Entrevistado",
      email: "pedro.almonte@example.com",
      telefono: "+1234567892",
      matchPercentage: Math.floor(Math.random() * 100) + 1, // Valor aleatorio entre 1 y 100
      vacante: "Camarero Restaurante Italiano",
      pruebaPsicometrica: "Completada",
      entrevista: "Completada",
      tipo: "Interno"
    },
    {
      id: "",
      nombre: "Julia Hernández",
      iniciales: "JH",
      puesto: "Gerente",
      departamento: "Administración",
      empresa: "Grupo Puntacana",
      sucursal: "Four Points by Sheraton",
      fecha: "15/03/2025",
      fechaCierre: "05/04/2025",
      estado: "Seleccionado",
      email: "julia.hernandez@example.com",
      telefono: "+1234567893",
      matchPercentage: Math.floor(Math.random() * 100) + 1, // Valor aleatorio entre 1 y 100
      vacante: "Gerente de Operaciones",
      pruebaPsicometrica: "Completada",
      entrevista: "Completada",
      tipo: "Externo"
    },
    {
      id: "",
      nombre: "Roberto Sánchez",
      iniciales: "RS",
      puesto: "Técnico de Mantenimiento",
      departamento: "Mantenimiento",
      empresa: "Grupo Puntacana",
      sucursal: "Puntacana Resort & Club",
      fecha: "14/03/2025",
      fechaCierre: "20/04/2025",
      estado: "Rechazado",
      email: "roberto.sanchez@example.com",
      telefono: "+1234567894",
      matchPercentage: Math.floor(Math.random() * 100) + 1, // Valor aleatorio entre 1 y 100
      vacante: "Técnico de Mantenimiento Senior",
      pruebaPsicometrica: "No realizada",
      entrevista: "Pendiente",
      tipo: "Externo"
    },
    {
      id: "6",
      nombre: "Ana Martínez",
      iniciales: "AM",
      puesto: "Recepcionista",
      departamento: "Recepción",
      empresa: "Grupo Puntacana",
      sucursal: "Tortuga Bay Hotel",
      fecha: "13/03/2025",
      fechaCierre: "25/04/2025",
      estado: "Pendiente",
      email: "ana.martinez@example.com",
      telefono: "+1234567895",
      matchPercentage: Math.floor(Math.random() * 100) + 1, // Valor aleatorio entre 1 y 100
      vacante: "Recepcionista Hotel Santo Domingo",
      pruebaPsicometrica: "Pendiente",
      entrevista: "Pendiente",
      tipo: "Interno"
    },
    {
      id: "7",
      nombre: "Carlos Jiménez",
      iniciales: "CJ",
      puesto: "Chef",
      departamento: "Cocina",
      empresa: "Grupo Puntacana",
      sucursal: "The Westin Puntacana",
      fecha: "12/03/2025",
      fechaCierre: "18/04/2025",
      estado: "En Proceso",
      email: "carlos.jimenez@example.com",
      telefono: "+1234567896",
      matchPercentage: Math.floor(Math.random() * 100) + 1, // Valor aleatorio entre 1 y 100
      vacante: "Chef de Partida",
      pruebaPsicometrica: "Completada",
      entrevista: "Pendiente",
      tipo: "Interno"
    },
    {
      id: "8",
      nombre: "Laura Gómez",
      iniciales: "LG",
      puesto: "Camarera",
      departamento: "Servicio",
      empresa: "Grupo Puntacana",
      sucursal: "Four Points by Sheraton",
      fecha: "11/03/2025",
      fechaCierre: "22/04/2025",
      estado: "Entrevistado",
      email: "laura.gomez@example.com",
      telefono: "+1234567897",
      matchPercentage: Math.floor(Math.random() * 100) + 1, // Valor aleatorio entre 1 y 100
      vacante: "Camarera Restaurante Principal",
      pruebaPsicometrica: "Completada",
      entrevista: "Pendiente",
      tipo: "Interno"
    },
    {
      id: "",
      nombre: "Miguel Torres",
      iniciales: "MT",
      puesto: "Gerente",
      departamento: "Administración",
      empresa: "Grupo Puntacana",
      sucursal: "Puntacana Resort & Club",
      fecha: "10/03/2025",
      fechaCierre: "15/04/2025",
      estado: "En Proceso", // Cambiado de "Rechazado" a "En Proceso"
      email: "miguel.torres@example.com",
      telefono: "+1234567898",
      matchPercentage: Math.floor(Math.random() * 100) + 1,
      vacante: "Gerente de Recursos Humanos",
      pruebaPsicometrica: "Completada",
      entrevista: "Pendiente",
      tipo: "Externo"
    },
    {
      id: "10",
      nombre: "Carmen López",
      iniciales: "CL",
      puesto: "Técnico de Mantenimiento",
      departamento: "Mantenimiento",
      empresa: "Grupo Puntacana",
      sucursal: "Tortuga Bay Hotel",
      fecha: "09/03/2025",
      fechaCierre: "12/04/2025",
      estado: "Rechazado",
      email: "carmen.lopez@example.com",
      telefono: "+1234567899",
      matchPercentage: Math.floor(Math.random() * 100) + 1, // Valor aleatorio entre 1 y 100
      vacante: "Técnico de Mantenimiento Junior",
      pruebaPsicometrica: "No realizada",
      entrevista: "Completada",
      tipo: "Interno"
    },
  ]

  // Set mounted state to true after component mounts
  useEffect(() => {
    setMounted(true)
    return () => {
      setMounted(false)
    }
  }, [])

  // Función para abrir el modal de rechazo
  const handleOpenRejectionModal = (candidato: any) => {
    setSelectedCandidate(candidato)
    setRejectionReason("")
    setShowRejectionModal(true)
  }

  // Función para confirmar el rechazo
  const handleConfirmRejection = () => {
    // Aquí iría la lógica para rechazar al candidato en la base de datos
    console.log(`Candidato ${selectedCandidate?.nombre} rechazado por: ${rejectionReason}`)

    // Cerrar el modal
    setShowRejectionModal(false)

    // Mostrar mensaje de confirmación
    setShowConfirmation(true)

    // Ocultar mensaje después de 3 segundos
    setTimeout(() => {
      setShowConfirmation(false)
    }, 3000)
  }

  // Función para manejar el ordenamiento
  const handleSort = (column: string) => {
    if (sortColumn === column) {
      // Si ya estamos ordenando por esta columna, cambiamos la dirección
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      // Si es una nueva columna, la establecemos como columna de ordenamiento y dirección ascendente
      setSortColumn(column)
      setSortDirection("asc")
    }
  }

  // Filtrar candidatos según el tab activo
  const filteredCandidatos = candidatos.filter((candidato) => {
    // Filtro por tab
    if (activeTab !== "todos") {
      const tabMapping: Record<string, string> = {
        nuevos: "Pendiente",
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
    if (filters.searchTerm) {
      const searchTermLower = filters.searchTerm.toLowerCase()
      const codigoVacante = candidato.id.padStart(4, "0")

      // Buscar en nombre de empleado, nombre de vacante, sucursal y código de vacante
      const matchesSearch =
        candidato.nombre.toLowerCase().includes(searchTermLower) ||
        candidato.vacante.toLowerCase().includes(searchTermLower) ||
        candidato.sucursal.toLowerCase().includes(searchTermLower) ||
        candidato.tipo.toLowerCase().includes(searchTermLower) ||
        codigoVacante.includes(searchTermLower)

      if (!matchesSearch) {
        return false
      }
    }

    // Filtro por puesto (vacante)
    if (
      filters.puestoSeleccionado &&
      filters.puestoSeleccionado.length > 0 &&
      !filters.puestoSeleccionado.includes(candidato.puesto)
    ) {
      return false
    }

    // Filtro por estado
    if (
      filters.estadoSeleccionado &&
      filters.estadoSeleccionado.length > 0 &&
      !filters.estadoSeleccionado.includes(candidato.estado)
    ) {
      return false
    }

    // Filtro por tipo candidato
    if (
      filters.tiposCandidato &&
      filters.tiposCandidato.length > 0 &&
      !filters.tiposCandidato.includes(candidato.estado)
    ) {
      return false
    }

    // Filtro por departamento (ahora empresa)
    if (
      filters.departamentoSeleccionado &&
      filters.departamentoSeleccionado.length > 0 &&
      !filters.departamentoSeleccionado.includes(candidato.empresa)
    ) {
      return false
    }

    return true
  })

  // Ordenar candidatos
  const sortedCandidatos = [...filteredCandidatos].sort((a, b) => {
    if (!sortColumn) return 0

    const factor = sortDirection === "asc" ? 1 : -1

    switch (sortColumn) {
      case "nombre":
        return a.nombre.localeCompare(b.nombre) * factor
      case "vacante":
        return a.vacante.localeCompare(b.vacante) * factor
      case "departamento":
        return a.empresa.localeCompare(b.empresa) * factor
      case "fecha":
        // Convertir fechas en formato DD/MM/YYYY a objetos Date para comparación
        const [diaA, mesA, anioA] = a.fecha.split("/")
        const [diaB, mesB, anioB] = b.fecha.split("/")
        const fechaA = new Date(`${anioA}-${mesA}-${diaA}`)
        const fechaB = new Date(`${anioB}-${mesB}-${diaB}`)
        return (fechaA.getTime() - fechaB.getTime()) * factor
      case "fechaCierre":
        // Convertir fechas en formato DD/MM/YYYY a objetos Date para comparación
        const [diaCierreA, mesCierreA, anioCierreA] = a.fechaCierre.split("/")
        const [diaCierreB, mesCierreB, anioCierreB] = b.fechaCierre.split("/")
        const fechaCierreA = new Date(`${anioCierreA}-${mesCierreA}-${diaCierreA}`)
        const fechaCierreB = new Date(`${anioCierreB}-${mesCierreB}-${diaCierreB}`)
        return (fechaCierreA.getTime() - fechaCierreB.getTime()) * factor
      case "estado":
        return a.estado.localeCompare(b.estado) * factor
      case "matchPercentage":
        return (a.matchPercentage - b.matchPercentage) * factor
      default:
        return 0
    }
  })

  // Paginación
  const totalPages = Math.ceil(sortedCandidatos.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedCandidatos = sortedCandidatos.slice(startIndex, startIndex + itemsPerPage)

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
      case "Interno":
        return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800"
      case "Externo":
        return "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700"
    }
  }

  // Renderizar indicador de ordenamiento
  const renderSortIndicator = (column: string) => {
    if (sortColumn !== column) return null
    return sortDirection === "asc" ? <ArrowUp className="h-4 w-4 ml-1" /> : <ArrowDown className="h-4 w-4 ml-1" />
  }

  if (!mounted) return null

  return (
    <div className="space-y-4">
      <div className="rounded-md border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="cursor-pointer hover:bg-gray-50" onClick={() => handleSort("nombre")}>
                <div className="flex items-center">
                  Candidato
                  {renderSortIndicator("nombre")}
                </div>
              </TableHead>
              <TableHead>Contacto</TableHead>
              <TableHead className="cursor-pointer hover:bg-gray-50 w-[350px]" onClick={() => handleSort("vacante")}>
                <div className="flex items-center">
                  Vacante
                  {renderSortIndicator("vacante")}
                </div>
              </TableHead>
              <TableHead className="cursor-pointer hover:bg-gray-50" onClick={() => handleSort("departamento")}>
                <div className="flex items-center">
                  Empresa/Sucursal
                  {renderSortIndicator("departamento")}
                </div>
              </TableHead>
              <TableHead className="cursor-pointer hover:bg-gray-50" onClick={() => handleSort("fecha")}>
                <div className="flex items-center">
                  F. Postulación
                  {renderSortIndicator("fecha")}
                </div>
              </TableHead>
              <TableHead className="cursor-pointer hover:bg-gray-50" onClick={() => handleSort("fechaCierre")}>
                <div className="flex items-center">
                  F. Cierre
                  {renderSortIndicator("fechaCierre")}
                </div>
              </TableHead>
              <TableHead className="cursor-pointer hover:bg-gray-50" onClick={() => handleSort("estado")}>
                <div className="flex items-center">
                  Estado
                  {renderSortIndicator("estado")}
                </div>
              </TableHead>
              <TableHead className="text-center">Entrevista y Prueba Psicométrica</TableHead>
              <TableHead className="cursor-pointer hover:bg-gray-50" onClick={() => handleSort("matchPercentage")}>
                <div className="flex items-center">
                  % Match
                  {renderSortIndicator("matchPercentage")}
                </div>
              </TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedCandidatos.length === 0 ? (
              <TableRow>
                <TableCell colSpan={10} className="text-center py-8 text-muted-foreground">
                  No se encontraron candidatos con los filtros seleccionados
                </TableCell>
              </TableRow>
            ) : (
              paginatedCandidatos.map((candidato) => (
                <TableRow key={candidato.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-200">
                          {candidato.iniciales}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{candidato.nombre}</div>
                        <div className="text-xs text-gray-400">Código {candidato.id.padStart(4, "0")}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{candidato.email}</div>
                    <div className="text-sm text-muted-foreground">{candidato.telefono}</div>
                    <Badge variant="outline" className={getBadgeStyles(candidato.tipo)}>
                      {candidato.tipo}
                    </Badge>
                  </TableCell>
                  <TableCell className="w-[350px]" title={candidato.vacante}>
                    <div className="line-clamp-2">{candidato.vacante}</div>
                    <div className="text-xs text-gray-400 mt-1">Cód. vacante {candidato.id.padStart(4, "0")}</div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{candidato.empresa}</div>
                      <div className="text-xs text-gray-400">{candidato.sucursal}</div>
                    </div>
                  </TableCell>
                  <TableCell>{candidato.fecha}</TableCell>
                  <TableCell>{candidato.fechaCierre}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getBadgeStyles(candidato.estado)}>
                      {candidato.estado}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <p className="flex items-center gap-2">
                      Prueba:
                      {candidato.pruebaPsicometrica === "Completada" ? (
                        <Check className="h-5 w-5 text-green-600" />
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </p>
                    <p className="flex items-center gap-2">
                      Entrevista:
                      {candidato.entrevista === "Completada" ? (
                        <Check className="h-5 w-5 text-green-600" />
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </p>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col items-center">
                      <span className="text-sm font-medium">{candidato.matchPercentage}%</span>
                      <div className="w-full h-2 bg-gray-200 rounded-full mt-1">
                        <div
                          className={`h-full rounded-full ${
                            candidato.matchPercentage < 34
                              ? "bg-red-500"
                              : candidato.matchPercentage < 67
                                ? "bg-amber-500"
                                : "bg-green-500"
                          }`}
                          style={{ width: `${candidato.matchPercentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="flex items-center gap-1 px-3 py-1 h-8 text-sm font-medium bg-gray-50 hover:bg-gray-100 border-gray-200"
                      >
                        <Link href={`/reclutamiento/candidatos/${candidato.id}`}>
                          Ver detalles <ArrowRight className="h-3.5 w-3.5 ml-1" />
                        </Link>
                      </Button>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="sm" className="h-8 w-8 [&_svg]:size-3">
                            <Plus className="h-3 w-3" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                          <DropdownMenuItem>
                            <Calendar className="mr-2 h-4 w-4" />
                            Programar entrevista
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <FileText className="mr-2 h-4 w-4" />
                            Aplicar prueba psicométrica
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-green-600">
                            <Check className="mr-2 h-4 w-4" />
                            Aprobar candidato
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => handleOpenRejectionModal(candidato)}
                          >
                            <X className="mr-2 h-4 w-4" />
                            Rechazar candidato
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Download className="mr-2 h-4 w-4" />
                            Descargar CV
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {filteredCandidatos.length > 0 && (
        <div className="flex flex-col sm:flex-row items-center mt-4 gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">
              Mostrando {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredCandidatos.length)} de{" "}
              {filteredCandidatos.length} candidatos
            </span>
            <Select
              value={itemsPerPage.toString()}
              onValueChange={(value) => {
                setCurrentPage(1)
                setItemsPerPage(Number.parseInt(value))
              }}
            >
              <SelectTrigger className="w-[80px] h-8 text-xs">
                <SelectValue placeholder={itemsPerPage} />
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
                className="h-8 w-9"
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
                title="Primera página"
              >
                <ChevronsLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                title="Página anterior"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              <div className="hidden sm:flex items-center gap-1">
                {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
                  // Calcular qué páginas mostrar
                  let pageToShow
                  if (totalPages <= 5) {
                    // Si hay 5 o menos páginas, mostrar todas
                    pageToShow = i + 1
                  } else if (currentPage <= 3) {
                    // Si estamos en las primeras páginas
                    pageToShow = i + 1
                  } else if (currentPage >= totalPages - 2) {
                    // Si estamos en las últimas páginas
                    pageToShow = totalPages - 4 + i
                  } else {
                    // Si estamos en el medio
                    pageToShow = currentPage - 2 + i
                  }

                  return (
                    <Button
                      key={pageToShow}
                      variant={currentPage === pageToShow ? "default" : "outline"}
                      size="icon"
                      className={`h-8 w-8 ${currentPage === pageToShow ? "bg-blue-600 text-white hover:bg-blue-700" : ""}`}
                      onClick={() => setCurrentPage(pageToShow)}
                    >
                      {pageToShow}
                    </Button>
                  )
                })}
              </div>

              <span className="text-sm text-gray-500 sm:hidden px-1">
                {currentPage}/{totalPages}
              </span>

              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                title="Página siguiente"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 hidden sm:flex"
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
                title="Última página"
              >
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </nav>
          </div>
        </div>
      )}

      {/* Modal de confirmación de rechazo */}
      <Dialog open={showRejectionModal} onOpenChange={setShowRejectionModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Rechazar candidato</DialogTitle>
            <DialogDescription>
              Estás a punto de rechazar a {selectedCandidate?.nombre} para el puesto de {selectedCandidate?.puesto}. Por
              favor, selecciona el motivo del rechazo.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Select value={rejectionReason} onValueChange={setRejectionReason}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Selecciona un motivo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="no_requisitos">No cumple con los requisitos</SelectItem>
                <SelectItem value="falta_experiencia">Falta de experiencia</SelectItem>
                <SelectItem value="falta_habilidades">Falta de habilidades técnicas</SelectItem>
                <SelectItem value="no_cultura">No se ajusta a la cultura de la empresa</SelectItem>
                <SelectItem value="mejor_candidato">Se seleccionó un mejor candidato</SelectItem>
                <SelectItem value="expectativas_salariales">Expectativas salariales fuera de rango</SelectItem>
                <SelectItem value="otro">Otro motivo</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRejectionModal(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleConfirmRejection} disabled={!rejectionReason}>
              Confirmar rechazo
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Mensaje de confirmación */}
      {showConfirmation && (
        <Alert className="fixed bottom-4 right-4 w-96 border-green-500 bg-green-50 text-green-800 shadow-lg animate-in slide-in-from-right">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Candidato rechazado</AlertTitle>
          <AlertDescription>{selectedCandidate?.nombre} ha sido rechazado correctamente.</AlertDescription>
        </Alert>
      )}
    </div>
  )
}
