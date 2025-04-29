"use client"

import { useState, useEffect } from "react"
import { Search, FilterX, List, LayoutGrid, CalendarIcon } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import MisPostulacionesCards from "./mis-postulaciones-cards"
import MisPostulacionesList from "./mis-postulaciones-list"

export type PostulacionFilters = {
  searchTerm: string
  modalidad: string
  status: string
  fechaInicio?: Date
  fechaFin?: Date
}

export default function MisPostulaciones() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [filters, setFilters] = useState<PostulacionFilters>({
    searchTerm: "",
    modalidad: "",
    status: "",
  })
  const [fechaInicio, setFechaInicio] = useState<Date | undefined>(undefined)
  const [fechaFin, setFechaFin] = useState<Date | undefined>(undefined)
  const [itemsPerPage, setItemsPerPage] = useState(6)
  const [calendarOpen, setCalendarOpen] = useState(false)

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      fechaInicio,
      fechaFin,
    }))
  }, [fechaInicio, fechaFin])

  const handleFilterChange = (key: keyof PostulacionFilters, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const clearFilters = () => {
    setFilters({
      searchTerm: "",
      modalidad: "",
      status: "",
    })
    setFechaInicio(undefined)
    setFechaFin(undefined)
  }

  const clearDateFilters = () => {
    setFechaInicio(undefined)
    setFechaFin(undefined)
  }

  const hasActiveFilters =
    filters.searchTerm !== "" ||
    filters.modalidad !== "" ||
    filters.status !== "" ||
    filters.fechaInicio !== undefined ||
    filters.fechaFin !== undefined

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6 w-full">
          <div className="relative flex-grow w-full md:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por código, nombre, empresa o sucursal..."
              value={filters.searchTerm}
              onChange={(e) => handleFilterChange("searchTerm", e.target.value)}
              className="pl-9 bg-white w-full"
            />
          </div>
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            <Select value={filters.modalidad} onValueChange={(value) => handleFilterChange("modalidad", value)}>
              <SelectTrigger className="bg-white w-full md:w-[140px]">
                <SelectValue placeholder="Modalidad" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las modalidades</SelectItem>
                <SelectItem value="Presencial">Presencial</SelectItem>
                <SelectItem value="Remoto">Remoto</SelectItem>
                <SelectItem value="Híbrido">Híbrido</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filters.status} onValueChange={(value) => handleFilterChange("status", value)}>
              <SelectTrigger className="bg-white w-full md:w-[140px]">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="Activa">Activa</SelectItem>
                <SelectItem value="En revisión">En revisión</SelectItem>
                <SelectItem value="Entrevista">Entrevista</SelectItem>
                <SelectItem value="Prueba técnica">Prueba técnica</SelectItem>
                <SelectItem value="Finalizada">Finalizada</SelectItem>
                <SelectItem value="Rechazada">Rechazada</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="icon"
              onClick={clearFilters}
              disabled={!hasActiveFilters}
              className="bg-white text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              title="Limpiar filtros"
            >
              <FilterX className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex justify-between items-center gap-4 mb-6">
          <h2 className="text-xl font-bold">Mis Postulaciones</h2>
          <div className="flex items-center gap-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 bg-white border-gray-200 hover:bg-gray-50"
                >
                  <CalendarIcon className="h-4 w-4" />
                  <span className="hidden sm:inline">Filtrar por fecha</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-4" align="start">
                <div className="space-y-4">
                  <Calendar
                    mode="range"
                    selected={{
                      from: fechaInicio,
                      to: fechaFin,
                    }}
                    onSelect={(range) => {
                      setFechaInicio(range?.from)
                      setFechaFin(range?.to)
                    }}
                    numberOfMonths={2}
                    defaultMonth={new Date()}
                  />
                  {(fechaInicio || fechaFin) && (
                    <Button variant="outline" size="sm" className="w-full mt-2" onClick={clearDateFilters}>
                      <FilterX className="h-4 w-4 mr-2" />
                      Limpiar fechas
                    </Button>
                  )}
                </div>
              </PopoverContent>
            </Popover>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("list")}
              className="flex items-center justify-center"
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className="flex items-center justify-center"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {viewMode === "grid" ? (
          <MisPostulacionesCards filters={filters} itemsPerPage={itemsPerPage} />
        ) : (
          <MisPostulacionesList filters={filters} itemsPerPage={itemsPerPage} />
        )}
      </div>
    </div>
  )
}
