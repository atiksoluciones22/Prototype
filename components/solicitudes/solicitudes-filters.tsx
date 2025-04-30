"use client"

import type React from "react"

import { Search, ChevronDown, FilterX } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState, useEffect, useRef } from "react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import type { DateRange } from "react-day-picker"

// Definir la interfaz para los filtros
export interface SolicitudesFilters {
  searchTerm: string
  tipoSeleccionado: string[]
  estadoSeleccionado: string[]
  fechaRango?: {
    from: Date | undefined
    to: Date | undefined
  }
}

// Agregar la prop onFiltersChange para comunicar los cambios de filtros
interface SolicitudesFiltersProps {
  onFiltersChange?: (filters: SolicitudesFilters) => void
}

export default function SolicitudesFilters({ onFiltersChange }: SolicitudesFiltersProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [tipoSeleccionado, setTipoSeleccionado] = useState<string[]>([])
  const [estadoSeleccionado, setEstadoSeleccionado] = useState<string[]>([])
  const [filtrosActivos, setFiltrosActivos] = useState(false)
  const [fechaInicio, setFechaInicio] = useState<Date | undefined>(undefined)
  const [fechaFin, setFechaFin] = useState<Date | undefined>(undefined)

  // Usar una referencia para evitar actualizaciones infinitas
  const isInitialMount = useRef(true)
  const prevFilters = useRef<SolicitudesFilters>({
    searchTerm: "",
    tipoSeleccionado: [],
    estadoSeleccionado: [],
  })

  // Efecto para notificar cambios solo cuando los filtros realmente cambian
  useEffect(() => {
    // Omitir la primera renderización
    if (isInitialMount.current) {
      isInitialMount.current = false
      return
    }

    const currentFilters = {
      searchTerm,
      tipoSeleccionado,
      estadoSeleccionado,
    }

    // Verificar si los filtros realmente cambiaron
    const filtersChanged =
      searchTerm !== prevFilters.current.searchTerm ||
      JSON.stringify(tipoSeleccionado) !== JSON.stringify(prevFilters.current.tipoSeleccionado) ||
      JSON.stringify(estadoSeleccionado) !== JSON.stringify(prevFilters.current.estadoSeleccionado)

    if (filtersChanged && onFiltersChange) {
      // Actualizar la referencia a los filtros previos
      prevFilters.current = currentFilters
      onFiltersChange(currentFilters)
    }
  }, [searchTerm, tipoSeleccionado, estadoSeleccionado, onFiltersChange])

  // Actualizar la lógica de filtros activos
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSearchTerm = e.target.value
    setSearchTerm(newSearchTerm)
    setFiltrosActivos(
      !!newSearchTerm || tipoSeleccionado.length > 0 || estadoSeleccionado.length > 0 || !!fechaInicio || !!fechaFin,
    )
  }

  // Actualizar los manejadores para trabajar con arrays
  const handleTipoChange = (value: string) => {
    setTipoSeleccionado((prev) => {
      const newTipoSeleccionado = prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]

      setFiltrosActivos(
        !!searchTerm || newTipoSeleccionado.length > 0 || estadoSeleccionado.length > 0 || !!fechaInicio || !!fechaFin,
      )
      return newTipoSeleccionado
    })
  }

  const handleEstadoChange = (value: string) => {
    setEstadoSeleccionado((prev) => {
      const newEstadoSeleccionado = prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]

      setFiltrosActivos(
        !!searchTerm || tipoSeleccionado.length > 0 || newEstadoSeleccionado.length > 0 || !!fechaInicio || !!fechaFin,
      )
      return newEstadoSeleccionado
    })
  }

  const clearDateFilters = () => {
    setFechaInicio(undefined)
    setFechaFin(undefined)
    // Actualizar filtros si es necesario
    setFiltrosActivos(!!searchTerm || tipoSeleccionado.length > 0 || estadoSeleccionado.length > 0)
  }

  const handleDateRangeChange = (range: DateRange | undefined) => {
    setFechaInicio(range?.from)
    setFechaFin(range?.to)
    setFiltrosActivos(
      !!searchTerm || tipoSeleccionado.length > 0 || estadoSeleccionado.length > 0 || !!range?.from || !!range?.to,
    )
  }

  const clearFilters = () => {
    setSearchTerm("")
    setTipoSeleccionado([])
    setEstadoSeleccionado([])
    setFechaInicio(undefined)
    setFechaFin(undefined)
    setFiltrosActivos(false)
  }

  // Reemplazar los componentes Select con DropdownMenu y Checkbox para selección múltiple
  return (
    <div className="space-y-4 bg-white p-6 rounded-lg border shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div className="relative sm:col-span-2">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <Input
            placeholder="Buscar solicitudes..."
            className="pl-10 bg-white h-10"
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>

        <div className="sm:col-span-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full justify-between bg-white h-10 text-sm">
                <span className="truncate">
                  {tipoSeleccionado.length === 0 ? "Todas las solicitudes" : `${tipoSeleccionado.length} seleccionadas`}
                </span>
                <ChevronDown className="ml-1 h-4 w-4 opacity-50 flex-shrink-0" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64 p-0 border border-gray-200 shadow-lg rounded-md overflow-hidden">
              <div className="bg-blue-50 px-4 py-2 border-b border-blue-100">
                <h4 className="text-sm font-medium text-blue-700">Tipos de solicitud</h4>
              </div>
              <div className="p-2 max-h-[280px] overflow-y-auto">
                {[
                  "Cambio Alojamiento",
                  "Cambio de horario",
                  "Cambio de posición",
                  "Cambio de propina",
                  "Cartas",
                  "Licencias Médicas",
                  "Permisos",
                  "Salida",
                  "Suspensión",
                  "Uniformes",
                  "Vacaciones",
                ].map((tipo) => (
                  <div
                    key={tipo}
                    className={`flex items-center space-x-3 p-2 mb-1 rounded-md transition-colors ${
                      tipoSeleccionado.includes(tipo) ? "bg-blue-50 text-blue-700" : "hover:bg-gray-50"
                    }`}
                  >
                    <Checkbox
                      id={`tipo-${tipo}`}
                      checked={tipoSeleccionado.includes(tipo)}
                      onCheckedChange={() => handleTipoChange(tipo)}
                      className={tipoSeleccionado.includes(tipo) ? "border-blue-500 text-blue-500" : ""}
                    />
                    <Label htmlFor={`tipo-${tipo}`} className="flex-grow cursor-pointer font-medium">
                      {tipo}
                    </Label>
                  </div>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="sm:col-span-1 flex items-center gap-2">
          <div className="flex-1">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full justify-between bg-white h-10">
                  <span className="truncate">
                    {estadoSeleccionado.length === 0
                      ? "Todos los estados"
                      : `${estadoSeleccionado.length} seleccionados`}
                  </span>
                  <ChevronDown className="ml-1 h-4 w-4 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64 p-0 border border-gray-200 shadow-lg rounded-md overflow-hidden">
                <div className="bg-blue-50 px-4 py-2 border-b border-blue-100">
                  <h4 className="text-sm font-medium text-blue-700">Estado de solicitud</h4>
                </div>
                <div className="p-2">
                  {[
                    { value: "Pendiente", color: "amber" },
                    { value: "Aprobada", color: "green" },
                    { value: "Rechazada", color: "red" },
                  ].map((estado) => (
                    <div
                      key={estado.value}
                      className={`flex items-center space-x-3 p-2 mb-1 rounded-md transition-colors ${
                        estadoSeleccionado.includes(estado.value)
                          ? `bg-${estado.color}-50 text-${estado.color}-700`
                          : "hover:bg-gray-50"
                      }`}
                    >
                      <Checkbox
                        id={`estado-${estado.value}`}
                        checked={estadoSeleccionado.includes(estado.value)}
                        onCheckedChange={() => handleEstadoChange(estado.value)}
                        className={
                          estadoSeleccionado.includes(estado.value)
                            ? `border-${estado.color}-500 text-${estado.color}-500`
                            : ""
                        }
                      />
                      <Label htmlFor={`estado-${estado.value}`} className="flex-grow cursor-pointer font-medium">
                        {estado.value}
                      </Label>
                    </div>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          {/* El filtro por fecha se ha eliminado para evitar duplicidad */}
          <Button
            variant="ghost"
            size="icon"
            onClick={clearFilters}
            className="h-10 w-10 text-gray-500 hover:text-gray-700 hover:bg-gray-100"
            title="Limpiar filtros"
            disabled={!filtrosActivos}
          >
            <FilterX className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
