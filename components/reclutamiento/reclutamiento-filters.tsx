"use client"

import { useState, useEffect } from "react"
import { Search, FilterX } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { DateRange } from "react-day-picker"
import { AdvancedFilterDropdown } from "../ui/AdvancedFilterDropdown"

export type ReclutamientoFilters = {
  searchTerm: string
  puestoSeleccionado: string[]
  estadoSeleccionado: string[]
  departamentoSeleccionado: string[]
  tipoSeleccionado: string[]
  tiposCandidato: string[]
}

interface ReclutamientoFiltersProps {
  onFiltersChange: (filters: ReclutamientoFilters) => void
}

// Datos de ejemplo para las vacantes disponibles
const vacantesDisponibles = [
  { id: "1", titulo: "Recepcionista", departamento: "Recepción" },
  { id: "2", titulo: "Chef", departamento: "Cocina" },
  { id: "3", titulo: "Camarero", departamento: "Servicio" },
  { id: "4", titulo: "Gerente de Operaciones", departamento: "Administración" },
  { id: "5", titulo: "Técnico de Mantenimiento", departamento: "Mantenimiento" },
]

export default function ReclutamientoFilters({ onFiltersChange }: ReclutamientoFiltersProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [puestoSeleccionado, setPuestoSeleccionado] = useState<string[]>([])
  const [estadoSeleccionado, setEstadoSeleccionado] = useState<string[]>([])
  const [tiposCandidato, setTiposCandidato] = useState<string[]>([])
  const [departamentoSeleccionado, setDepartamentoSeleccionado] = useState<string[]>([])
  const [tipoSeleccionado, setTipoSeleccionado] = useState<string[]>([])
  const [fechaInicio, setFechaInicio] = useState<Date | undefined>(undefined)
  const [fechaFin, setFechaFin] = useState<Date | undefined>(undefined)
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined)

  // Opciones para los filtros
  const estados = ["Nuevo", "En Proceso", "Entrevistado", "Seleccionado", "Rechazado"]
  const tipoCandidato = ["Interno", "Externo"]
  const departamentos = ["Recepción", "Cocina", "Servicio", "Administración", "Mantenimiento"]
  const tipos = ["Tiempo completo", "Medio tiempo", "Temporal", "Por proyecto", "Prácticas"]

   const [isOpen, setIsOpen] = useState(false)



  const toggleItem = (selected: string[], set: (val: string[]) => void, item: string) => {
    set(selected.includes(item) ? selected.filter((i) => i !== item) : [...selected, item])
  }

  useEffect(() => {
    onFiltersChange({
      searchTerm,
      puestoSeleccionado,
      estadoSeleccionado,
      departamentoSeleccionado,
      tipoSeleccionado,
      tiposCandidato
    })
  }, [searchTerm, puestoSeleccionado, estadoSeleccionado, departamentoSeleccionado, tipoSeleccionado, onFiltersChange])

  const handlePuestoChange = (value: string) => {
    if (!puestoSeleccionado.includes(value)) {
      setPuestoSeleccionado((prev) => [...prev, value])

      // Opcionalmente, también podemos filtrar automáticamente por el departamento de la vacante seleccionada
      const vacante = vacantesDisponibles.find((v) => v.titulo === value)
      if (vacante && !departamentoSeleccionado.includes(vacante.departamento)) {
        setDepartamentoSeleccionado((prev) => [...prev, vacante.departamento])
      }
    }
  }

  const handleEstadoChange = (value: string) => {
    if (!estadoSeleccionado.includes(value)) {
      setEstadoSeleccionado((prev) => [...prev, value])
    }
  }

  const handleDepartamentoChange = (value: string) => {
    if (!departamentoSeleccionado.includes(value)) {
      setDepartamentoSeleccionado((prev) => [...prev, value])
    }
  }

  const handleTipoChange = (value: string) => {
    if (!tipoSeleccionado.includes(value)) {
      setTipoSeleccionado((prev) => [...prev, value])
    }
  }

  const removeFilter = (type: string, value: string) => {
    switch (type) {
      case "puesto":
        setPuestoSeleccionado(puestoSeleccionado.filter((p) => p !== value))
        break
      case "estado":
        setEstadoSeleccionado(estadoSeleccionado.filter((e) => e !== value))
        break
      case "departamento":
        setDepartamentoSeleccionado(departamentoSeleccionado.filter((d) => d !== value))
        break
      case "tipo":
        setTipoSeleccionado(tipoSeleccionado.filter((t) => t !== value))
        break
    }
  }

  const clearDateFilters = () => {
    setFechaInicio(undefined)
    setFechaFin(undefined)
    setDateRange(undefined)

    // Actualizar filtros principales
    onFiltersChange({
      searchTerm,
      puestoSeleccionado,
      estadoSeleccionado,
      departamentoSeleccionado,
      tipoSeleccionado,
      tiposCandidato
    })
  }

  // Añadir esta función para actualizar filtros cuando cambian las fechas
  const handleDateRangeChange = (range: DateRange | undefined) => {
    setDateRange(range)
    setFechaInicio(range?.from)
    setFechaFin(range?.to)

    // Actualizar filtros principales
    onFiltersChange({
      searchTerm,
      puestoSeleccionado,
      estadoSeleccionado,
      departamentoSeleccionado,
      tipoSeleccionado,
      tiposCandidato
    })
  }

  const clearFilters = () => {
    setSearchTerm("")
    setPuestoSeleccionado([])
    setEstadoSeleccionado([])
    setDepartamentoSeleccionado([])
    setTipoSeleccionado([])
    setFechaInicio(undefined)
    setFechaFin(undefined)
    setDateRange(undefined)
  }

  const hasActiveFilters =
    searchTerm !== "" ||
    puestoSeleccionado.length > 0 ||
    estadoSeleccionado.length > 0 ||
    departamentoSeleccionado.length > 0 ||
    tipoSeleccionado.length > 0 ||
    tiposCandidato.length > 0

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg border shadow-sm p-4">
        <div className="flex flex-nowrap overflow-x-auto gap-4 pb-2">
          <div className="relative w-full min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre, vacante, sucursal o código..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 bg-white border-gray-200"
            />
          </div>

          

          <div className="min-w-[150px] w-full max-w-[200px]">
            
            <AdvancedFilterDropdown
              open={isOpen}
              onOpenChange={setIsOpen}
              onClear={() => {
                setTipoSeleccionado([])
                setEstadoSeleccionado([])
              }}
              onApply={() => console.log("Aplicar filtros")}
              sections={[
                {
                  id: "tipos",
                  title: "Tipos de solicitud",
                  items: [
                    "Tiempo completo",
                    "Medio tiempo",
                    "Temporal",
                    "Por proyecto",
                    "Prácticas", 
                  ],
                  selected: tipoSeleccionado,
                  onChange: (item) => toggleItem(tipoSeleccionado, setTipoSeleccionado, item),
                  onSelectAll: () => {
                    setTipoSeleccionado((prev) =>
                      prev.length === 5 ? [] : [
                        "Tiempo completo",
                        "Medio tiempo",
                        "Temporal",
                        "Por proyecto",
                        "Prácticas", 
                      ]
                    )
                  },
                  maxCount: 5,
                },
                {
                  id: "estados",
                  title: "Estados",
                  items: ["Nuevo", "En Proceso", "Entrevistado", "Seleccionado", "Rechazado"],
                  selected: estadoSeleccionado,
                  onChange: (item) => toggleItem(estadoSeleccionado, setEstadoSeleccionado, item),
                  onSelectAll: () => {
                    setEstadoSeleccionado((prev) =>
                      prev.length === 5 ? [] : ["Nuevo", "En Proceso", "Entrevistado", "Seleccionado", "Rechazado"]
                    )
                  },
                  maxCount: 5,
                },
                {
                  id: "tiposCandidato",
                  title: "Tipo Candidato",
                  items: ["Interno", "Externo"],
                  selected: tiposCandidato,
                  onChange: (item) => toggleItem(tiposCandidato, setTiposCandidato, item),
                  onSelectAll: () => {
                    setTiposCandidato((prev) =>
                      prev.length === 2 ? [] : ["Interno", "Externo"]
                    )
                  },
                  maxCount: 2,
                },
              ]}
            />
          </div>

          <div className="flex gap-2">
            

            {/* Filtro por fecha eliminado para evitar duplicidad */}

            <Button
              variant="outline"
              size="icon"
              onClick={clearFilters}
              disabled={!hasActiveFilters}
              className="bg-white border-gray-200 text-gray-500 hover:text-gray-700 hover:bg-gray-50 flex-shrink-0"
              title="Limpiar filtros"
            >
              <FilterX className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Sección de filtros activos (oculta) */}
        {false && (
          <div className="mt-4 flex flex-wrap gap-2">
            {puestoSeleccionado.map((puesto) => (
              <Badge
                key={`puesto-${puesto}`}
                variant="secondary"
                className="px-3 py-1 bg-blue-50 text-blue-700 hover:bg-blue-100"
              >
                Vacante: {puesto}
                <button
                  className="ml-2 text-blue-700 hover:text-blue-900"
                  onClick={() => removeFilter("puesto", puesto)}
                >
                  ×
                </button>
              </Badge>
            ))}
            {estadoSeleccionado.map((estado) => (
              <Badge
                key={`estado-${estado}`}
                variant="secondary"
                className={cn(
                  "px-3 py-1",
                  estado === "Nuevo" && "bg-blue-50 text-blue-700 hover:bg-blue-100",
                  estado === "En Proceso" && "bg-amber-50 text-amber-700 hover:bg-amber-100",
                  estado === "Entrevistado" && "bg-purple-50 text-purple-700 hover:bg-purple-100",
                  estado === "Seleccionado" && "bg-green-50 text-green-700 hover:bg-green-100",
                  estado === "Rechazado" && "bg-red-50 text-red-700 hover:bg-red-100",
                )}
              >
                {estado}
                <button
                  className={cn(
                    "ml-2 hover:text-opacity-80",
                    estado === "Nuevo" && "text-blue-700",
                    estado === "En Proceso" && "text-amber-700",
                    estado === "Entrevistado" && "text-purple-700",
                    estado === "Seleccionado" && "text-green-700",
                    estado === "Rechazado" && "text-red-700",
                  )}
                  onClick={() => removeFilter("estado", estado)}
                >
                  ×
                </button>
              </Badge>
            ))}
            {departamentoSeleccionado.map((departamento) => (
              <Badge
                key={`departamento-${departamento}`}
                variant="secondary"
                className="px-3 py-1 bg-gray-50 text-gray-700 hover:bg-gray-100"
              >
                {departamento}
                <button
                  className="ml-2 text-gray-700 hover:text-gray-900"
                  onClick={() => removeFilter("departamento", departamento)}
                >
                  ×
                </button>
              </Badge>
            ))}
            {tipoSeleccionado.map((tipo) => (
              <Badge
                key={`tipo-${tipo}`}
                variant="secondary"
                className="px-3 py-1 bg-teal-50 text-teal-700 hover:bg-teal-100"
              >
                Tipo: {tipo}
                <button className="ml-2 text-teal-700 hover:text-teal-900" onClick={() => removeFilter("tipo", tipo)}>
                  ×
                </button>
              </Badge>
            ))}
            {searchTerm && (
              <Badge variant="secondary" className="px-3 py-1 bg-gray-50 text-gray-700 hover:bg-gray-100">
                Búsqueda: {searchTerm}
                <button className="ml-2 text-gray-700 hover:text-gray-900" onClick={() => setSearchTerm("")}>
                  ×
                </button>
              </Badge>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
