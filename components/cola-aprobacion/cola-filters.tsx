"use client"

import type React from "react"

import { Search, ChevronDown, FilterX } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import type { DateRange } from "react-day-picker"

// Definir la interfaz para los filtros
export interface ColaFilters {
  searchTerm: string
  tipoSeleccionado: string[]
  estadoSeleccionado: string[]
  prioridadSeleccionada: string[]
  fechaInicio?: Date
  fechaFin?: Date
}

// Agregar la prop onFiltersChange para comunicar los cambios de filtros
interface ColaFiltersProps {
  onFiltersChange?: (filters: ColaFilters) => void
}

export default function ColaFilters({ onFiltersChange }: ColaFiltersProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [tipoSeleccionado, setTipoSeleccionado] = useState<string[]>([])
  const [estadoSeleccionado, setEstadoSeleccionado] = useState<string[]>([])
  const [prioridadSeleccionada, setPrioridadSeleccionada] = useState<string[]>([])
  const [filtrosActivos, setFiltrosActivos] = useState(false)
  const [fechaInicio, setFechaInicio] = useState<Date | undefined>(undefined)
  const [fechaFin, setFechaFin] = useState<Date | undefined>(undefined)

  const updateFilters = () => {
    if (onFiltersChange) {
      onFiltersChange({
        searchTerm,
        tipoSeleccionado,
        estadoSeleccionado,
        prioridadSeleccionada,
      })
    }
  }

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSearchTerm = e.target.value
    setSearchTerm(newSearchTerm)
    setFiltrosActivos(
      !!newSearchTerm ||
        tipoSeleccionado.length > 0 ||
        estadoSeleccionado.length > 0 ||
        prioridadSeleccionada.length > 0,
    )

    // Notificar cambios después de actualizar el estado
    setTimeout(() => {
      if (onFiltersChange) {
        onFiltersChange({
          searchTerm: newSearchTerm,
          tipoSeleccionado,
          estadoSeleccionado,
          prioridadSeleccionada,
        })
      }
    }, 0)
  }

  const handleTipoChange = (value: string) => {
    const newTipoSeleccionado = tipoSeleccionado.includes(value)
      ? tipoSeleccionado.filter((item) => item !== value)
      : [...tipoSeleccionado, value]

    setTipoSeleccionado(newTipoSeleccionado)
    setFiltrosActivos(!!searchTerm || newTipoSeleccionado.length > 0 || estadoSeleccionado.length > 0)

    // Notificar cambios después de actualizar el estado
    setTimeout(() => {
      if (onFiltersChange) {
        onFiltersChange({
          searchTerm,
          tipoSeleccionado: newTipoSeleccionado,
          estadoSeleccionado,
          prioridadSeleccionada,
        })
      }
    }, 0)
  }

  const handleEstadoChange = (value: string) => {
    const newEstadoSeleccionado = estadoSeleccionado.includes(value)
      ? estadoSeleccionado.filter((item) => item !== value)
      : [...estadoSeleccionado, value]

    setEstadoSeleccionado(newEstadoSeleccionado)
    setFiltrosActivos(
      !!searchTerm ||
        tipoSeleccionado.length > 0 ||
        newEstadoSeleccionado.length > 0 ||
        prioridadSeleccionada.length > 0,
    )

    // Notificar cambios después de actualizar el estado
    setTimeout(() => {
      if (onFiltersChange) {
        onFiltersChange({
          searchTerm,
          tipoSeleccionado,
          estadoSeleccionado: newEstadoSeleccionado,
          prioridadSeleccionada,
        })
      }
    }, 0)
  }

  const handlePrioridadChange = (value: string) => {
    const newPrioridadSeleccionada = prioridadSeleccionada.includes(value)
      ? prioridadSeleccionada.filter((item) => item !== value)
      : [...prioridadSeleccionada, value]

    setPrioridadSeleccionada(newPrioridadSeleccionada)
    setFiltrosActivos(
      !!searchTerm ||
        tipoSeleccionado.length > 0 ||
        estadoSeleccionado.length > 0 ||
        newPrioridadSeleccionada.length > 0,
    )

    // Notificar cambios después de actualizar el estado
    setTimeout(() => {
      if (onFiltersChange) {
        onFiltersChange({
          searchTerm,
          tipoSeleccionado,
          estadoSeleccionado,
          prioridadSeleccionada: newPrioridadSeleccionada,
        })
      }
    }, 0)
  }

  const clearDateFilters = () => {
    setFechaInicio(undefined)
    setFechaFin(undefined)
    // Actualizar filtros si es necesario
    setFiltrosActivos(
      !!searchTerm || tipoSeleccionado.length > 0 || estadoSeleccionado.length > 0 || prioridadSeleccionada.length > 0,
    )

    // Notificar cambios después de actualizar el estado
    setTimeout(() => {
      if (onFiltersChange) {
        onFiltersChange({
          searchTerm,
          tipoSeleccionado,
          estadoSeleccionado,
          prioridadSeleccionada,
        })
      }
    }, 0)
  }

  // Añadir esta función para actualizar filtros cuando cambian las fechas
  const handleDateRangeChange = (range: DateRange | undefined) => {
    setFechaInicio(range?.from)
    setFechaFin(range?.to)
    setFiltrosActivos(
      !!searchTerm ||
        tipoSeleccionado.length > 0 ||
        estadoSeleccionado.length > 0 ||
        prioridadSeleccionada.length > 0 ||
        !!range?.from ||
        !!range?.to,
    )

    // Notificar cambios después de actualizar el estado
    setTimeout(() => {
      if (onFiltersChange) {
        onFiltersChange({
          searchTerm,
          tipoSeleccionado,
          estadoSeleccionado,
          prioridadSeleccionada,
        })
      }
    }, 0)
  }

  const clearFilters = () => {
    setSearchTerm("")
    setTipoSeleccionado([])
    setEstadoSeleccionado([])
    setPrioridadSeleccionada([])
    setFechaInicio(undefined)
    setFechaFin(undefined)
    setFiltrosActivos(false)
  
    setTimeout(() => {
      if (onFiltersChange) {
        onFiltersChange({
          searchTerm: "",
          tipoSeleccionado: [],
          estadoSeleccionado: [],
          prioridadSeleccionada: [],
          fechaInicio: undefined,
          fechaFin: undefined,
        })
      }
    }, 0)
  }
  const clearTypeAndStateFilters = () => {
    setTipoSeleccionado([])
    setEstadoSeleccionado([])
    setFiltrosActivos(!!searchTerm)

    // Notificar cambios después de actualizar el estado
    setTimeout(() => {
      if (onFiltersChange) {
        onFiltersChange({
          searchTerm,
          tipoSeleccionado: [],
          estadoSeleccionado: [],
          prioridadSeleccionada: [],
          fechaInicio: undefined,
          fechaFin: undefined,
        })
      }
    }, 0)
  }

  // Lista de tipos de solicitudes ordenada alfabéticamente
  const tiposSolicitud = [
    "Acción de alta",
    "Amonestación",
    "Ausencias",
    "Cambio de horario",
    "Cambio de posición",
    "Cambio de propina",
    "Cambio de salarios",
    "Salida",
    "Suspensiones",
    "Transferencia",
    "Vacaciones",
  ].sort()

  return (
    <div className="space-y-4 bg-white p-6 rounded-lg border shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-center">
        <div className="relative sm:col-span-2">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <Input
            placeholder="Buscar por nombre, código o descripción..."
            className="pl-10 bg-white"
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>

        <div className="sm:col-span-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full justify-between bg-white h-10">
                <span className="truncate">
                  {estadoSeleccionado.length === 0 ? "Todos los estados" : `${estadoSeleccionado.length} seleccionados`}
                </span>
                <ChevronDown className="ml-1 h-4 w-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <div className="p-2">
                {["Pendiente", "Aprobada", "Rechazada"].map((estado) => (
                  <div key={estado} className="flex items-center space-x-2 p-1.5 hover:bg-gray-100 rounded">
                    <Checkbox
                      id={`estado-${estado}`}
                      checked={estadoSeleccionado.includes(estado)}
                      onCheckedChange={() => handleEstadoChange(estado)}
                    />
                    <Label htmlFor={`estado-${estado}`} className="flex-grow cursor-pointer">
                      {estado}
                    </Label>
                  </div>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="sm:col-span-1 flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full justify-between bg-white h-10">
                <span className="truncate">
                  {tipoSeleccionado.length === 0 ? "Todos los tipos" : `${tipoSeleccionado.length} seleccionados`}
                </span>
                <ChevronDown className="ml-1 h-4 w-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <div className="p-2">
                {tiposSolicitud.map((tipo) => (
                  <div key={tipo} className="flex items-center space-x-2 p-1.5 hover:bg-gray-100 rounded">
                    <Checkbox
                      id={`tipo-${tipo}`}
                      checked={tipoSeleccionado.includes(tipo)}
                      onCheckedChange={() => handleTipoChange(tipo)}
                    />
                    <Label htmlFor={`tipo-${tipo}`} className="flex-grow cursor-pointer">
                      {tipo}
                    </Label>
                  </div>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="ghost"
            size="icon"
            onClick={clearTypeAndStateFilters}
            className={`h-10 w-10 ${
              tipoSeleccionado.length > 0 || estadoSeleccionado.length > 0
                ? "text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
            }`}
            title="Limpiar filtros"
            disabled={tipoSeleccionado.length === 0 && estadoSeleccionado.length === 0}
          >
            <FilterX className="h-4 w-4" />
          </Button>
          {/* Filtro por fecha eliminado para evitar duplicidad */}
        </div>
      </div>
    </div>
  )
}
