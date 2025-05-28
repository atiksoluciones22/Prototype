"use client"

import type React from "react"

import { Search, ChevronDown, FilterX } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState, useRef, useEffect } from "react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import type { DateRange } from "react-day-picker"

// Definir la interfaz para los filtros
export interface SolicitudesFilters {
  searchTerm: string
  tipoSeleccionado: string[]
  estadoSeleccionado: string[]
  empresaSeleccionada: string[]
  sucursalSeleccionada: string[]
  departamentoSeleccionado: string[]
  seccionSeleccionada: string[]
}

// Agregar la prop onFiltersChange para comunicar los cambios de filtros
interface SolicitudesFiltersProps {
  onFiltersChange?: (filters: SolicitudesFilters) => void
}

export default function SolicitudesFilters({ onFiltersChange }: SolicitudesFiltersProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [tipoSeleccionado, setTipoSeleccionado] = useState<string[]>([])
  const [estadoSeleccionado, setEstadoSeleccionado] = useState<string[]>([])
  const [empresaSeleccionada, setEmpresaSeleccionada] = useState<string[]>([])
  const [sucursalSeleccionada, setSucursalSeleccionada] = useState<string[]>([])
  const [departamentoSeleccionado, setDepartamentoSeleccionado] = useState<string[]>([])
  const [seccionSeleccionada, setSeccionSeleccionada] = useState<string[]>([])
  const [filtrosActivos, setFiltrosActivos] = useState(false)
  const [fechaInicio, setFechaInicio] = useState<Date | undefined>(undefined)
  const [fechaFin, setFechaFin] = useState<Date | undefined>(undefined)
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    tipos: false,
    estados: false,
    empresas: false,
    sucursales: false,
    departamentos: false,
    secciones: false,
  })
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  // Usar una referencia para evitar actualizaciones infinitas
  const isInitialMount = useRef(true)
  const prevFilters = useRef<SolicitudesFilters>({
    searchTerm: "",
    tipoSeleccionado: [],
    estadoSeleccionado: [],
    empresaSeleccionada: [],
    sucursalSeleccionada: [],
    departamentoSeleccionado: [],
    seccionSeleccionada: [],
  })

  // Efecto para notificar cambios solo cuando los filtros realmente cambian

  // Actualizar la lógica de filtros activos
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSearchTerm = e.target.value
    setSearchTerm(newSearchTerm)
    setFiltrosActivos(
      !!newSearchTerm ||
        tipoSeleccionado.length > 0 ||
        estadoSeleccionado.length > 0 ||
        empresaSeleccionada.length > 0 ||
        sucursalSeleccionada.length > 0 ||
        departamentoSeleccionado.length > 0 ||
        seccionSeleccionada.length > 0 ||
        !!fechaInicio ||
        !!fechaFin,
    )

    // Aplicar solo el filtro de búsqueda inmediatamente
    if (onFiltersChange) {
      onFiltersChange({
        searchTerm: newSearchTerm,
        tipoSeleccionado: prevFilters.current.tipoSeleccionado,
        estadoSeleccionado: prevFilters.current.estadoSeleccionado,
        empresaSeleccionada: prevFilters.current.empresaSeleccionada,
        sucursalSeleccionada: prevFilters.current.sucursalSeleccionada,
        departamentoSeleccionado: prevFilters.current.departamentoSeleccionado,
        seccionSeleccionada: prevFilters.current.seccionSeleccionada,
      })
    }
  }

  // Actualizar los manejadores para trabajar con arrays
  const handleTipoChange = (value: string) => {
    setTipoSeleccionado((prev) => {
      const newTipoSeleccionado = prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]

      setFiltrosActivos(
        !!searchTerm ||
          newTipoSeleccionado.length > 0 ||
          estadoSeleccionado.length > 0 ||
          empresaSeleccionada.length > 0 ||
          sucursalSeleccionada.length > 0 ||
          departamentoSeleccionado.length > 0 ||
          seccionSeleccionada.length > 0 ||
          !!fechaInicio ||
          !!fechaFin,
      )
      return newTipoSeleccionado
    })
  }

  const handleEstadoChange = (value: string) => {
    setEstadoSeleccionado((prev) => {
      const newEstadoSeleccionado = prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]

      setFiltrosActivos(
        !!searchTerm ||
          tipoSeleccionado.length > 0 ||
          newEstadoSeleccionado.length > 0 ||
          empresaSeleccionada.length > 0 ||
          sucursalSeleccionada.length > 0 ||
          departamentoSeleccionado.length > 0 ||
          seccionSeleccionada.length > 0 ||
          !!fechaInicio ||
          !!fechaFin,
      )
      return newEstadoSeleccionado
    })
  }

  const handleEmpresaChange = (value: string) => {
    setEmpresaSeleccionada((prev) => {
      const newEmpresaSeleccionada = prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]

      setFiltrosActivos(
        !!searchTerm ||
          tipoSeleccionado.length > 0 ||
          estadoSeleccionado.length > 0 ||
          newEmpresaSeleccionada.length > 0 ||
          sucursalSeleccionada.length > 0 ||
          departamentoSeleccionado.length > 0 ||
          seccionSeleccionada.length > 0 ||
          !!fechaInicio ||
          !!fechaFin,
      )
      return newEmpresaSeleccionada
    })
  }

  const handleSucursalChange = (value: string) => {
    setSucursalSeleccionada((prev) => {
      const newSucursalSeleccionada = prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]

      setFiltrosActivos(
        !!searchTerm ||
          tipoSeleccionado.length > 0 ||
          estadoSeleccionado.length > 0 ||
          empresaSeleccionada.length > 0 ||
          newSucursalSeleccionada.length > 0 ||
          departamentoSeleccionado.length > 0 ||
          seccionSeleccionada.length > 0 ||
          !!fechaInicio ||
          !!fechaFin,
      )
      return newSucursalSeleccionada
    })
  }

  const handleDepartamentoChange = (value: string) => {
    setDepartamentoSeleccionado((prev) => {
      const newDepartamentoSeleccionado = prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]

      setFiltrosActivos(
        !!searchTerm ||
          tipoSeleccionado.length > 0 ||
          estadoSeleccionado.length > 0 ||
          empresaSeleccionada.length > 0 ||
          sucursalSeleccionada.length > 0 ||
          newDepartamentoSeleccionado.length > 0 ||
          seccionSeleccionada.length > 0 ||
          !!fechaInicio ||
          !!fechaFin,
      )
      return newDepartamentoSeleccionado
    })
  }

  const handleSeccionChange = (value: string) => {
    setSeccionSeleccionada((prev) => {
      const newSeccionSeleccionada = prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]

      setFiltrosActivos(
        !!searchTerm ||
          tipoSeleccionado.length > 0 ||
          estadoSeleccionado.length > 0 ||
          empresaSeleccionada.length > 0 ||
          sucursalSeleccionada.length > 0 ||
          departamentoSeleccionado.length > 0 ||
          newSeccionSeleccionada.length > 0 ||
          !!fechaInicio ||
          !!fechaFin,
      )
      return newSeccionSeleccionada
    })
  }

  const clearDateFilters = () => {
    setFechaInicio(undefined)
    setFechaFin(undefined)
    // Actualizar filtros si es necesario
    setFiltrosActivos(
      !!searchTerm ||
        tipoSeleccionado.length > 0 ||
        estadoSeleccionado.length > 0 ||
        empresaSeleccionada.length > 0 ||
        sucursalSeleccionada.length > 0 ||
        departamentoSeleccionado.length > 0 ||
        seccionSeleccionada.length > 0,
    )
  }

  const handleDateRangeChange = (range: DateRange | undefined) => {
    setFechaInicio(range?.from)
    setFechaFin(range?.to)
    setFiltrosActivos(
      !!searchTerm ||
        tipoSeleccionado.length > 0 ||
        estadoSeleccionado.length > 0 ||
        empresaSeleccionada.length > 0 ||
        sucursalSeleccionada.length > 0 ||
        departamentoSeleccionado.length > 0 ||
        seccionSeleccionada.length > 0 ||
        !!range?.from ||
        !!range?.to,
    )
  }

  const clearFilters = () => {
    setSearchTerm("")
    setTipoSeleccionado([])
    setEstadoSeleccionado([])
    setEmpresaSeleccionada([])
    setSucursalSeleccionada([])
    setDepartamentoSeleccionado([])
    setSeccionSeleccionada([])
    setFechaInicio(undefined)
    setFechaFin(undefined)
    setFiltrosActivos(false)

    // Aplicar inmediatamente el reseteo de filtros
    const clearedFilters = {
      searchTerm: "",
      tipoSeleccionado: [],
      estadoSeleccionado: [],
      empresaSeleccionada: [],
      sucursalSeleccionada: [],
      departamentoSeleccionado: [],
      seccionSeleccionada: [],
    }
    prevFilters.current = clearedFilters
    if (onFiltersChange) {
      onFiltersChange(clearedFilters)
    }
  }

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const selectAllTipos = () => {
    const allTipos = [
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
    ]
    setTipoSeleccionado(tipoSeleccionado.length === allTipos.length ? [] : allTipos)
  }

  const selectAllEstados = () => {
    const allEstados = ["Pendiente", "Aprobada", "Rechazada"]
    setEstadoSeleccionado(estadoSeleccionado.length === allEstados.length ? [] : allEstados)
  }

  const selectAllEmpresas = () => {
    const allEmpresas = ["Empresa A", "Empresa B", "Empresa C"]
    setEmpresaSeleccionada(empresaSeleccionada.length === allEmpresas.length ? [] : allEmpresas)
  }

  const selectAllSucursales = () => {
    const allSucursales = ["Sucursal 1", "Sucursal 2", "Sucursal 3"]
    setSucursalSeleccionada(sucursalSeleccionada.length === allSucursales.length ? [] : allSucursales)
  }

  const selectAllDepartamentos = () => {
    const allDepartamentos = ["Departamento A", "Departamento B", "Departamento C"]
    setDepartamentoSeleccionado(departamentoSeleccionado.length === allDepartamentos.length ? [] : allDepartamentos)
  }

  const selectAllSecciones = () => {
    const allSecciones = ["Sección 1", "Sección 2", "Sección 3"]
    setSeccionSeleccionada(seccionSeleccionada.length === allSecciones.length ? [] : allSecciones)
  }

  const applyFilters = () => {
    const currentFilters = {
      searchTerm,
      tipoSeleccionado,
      estadoSeleccionado,
      empresaSeleccionada,
      sucursalSeleccionada,
      departamentoSeleccionado,
      seccionSeleccionada,
    }
    prevFilters.current = currentFilters
    if (onFiltersChange) {
      onFiltersChange(currentFilters)
    }
    setIsDropdownOpen(false)
  }

  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const isMobile = window.innerWidth < 640

  useEffect(() => {
    const handleResize = () => {
      setShowMobileFilters(false)
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const filtroAvanzadoContent = (
    <div className="p-2 max-h-[450px] overflow-y-auto">
                {/* Tipos de Solicitud */}
                <div className="mb-2">
                  <div
                    className="bg-gray-50 px-4 py-2 border-b border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors flex justify-between items-center"
                    onClick={() => toggleSection("tipos")}
                  >
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="select-all-tipos"
                        checked={tipoSeleccionado.length === 11}
                        ref={(el) => {
                          if (el && tipoSeleccionado.length > 0 && tipoSeleccionado.length < 11) {
                            el.indeterminate = true
                          }
                        }}
                        onCheckedChange={(checked) => {
                          selectAllTipos()
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="border-gray-400"
                      />
                      <h5 className="text-xs font-semibold text-gray-700 uppercase">Tipos de solicitud</h5>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${expandedSections.tipos ? "rotate-180" : ""}`}
                    />
                  </div>
                  {expandedSections.tipos && (
                    <div className="p-2">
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
                          <Label htmlFor={`tipo-${tipo}`} className="flex-grow cursor-pointer font-medium text-sm">
                            {tipo}
                          </Label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Estados */}
                <div className="mb-2">
                  <div
                    className="bg-gray-50 px-4 py-2 border-b border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors flex justify-between items-center"
                    onClick={() => toggleSection("estados")}
                  >
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="select-all-estados"
                        checked={estadoSeleccionado.length === 3}
                        ref={(el) => {
                          if (el && estadoSeleccionado.length > 0 && estadoSeleccionado.length < 3) {
                            el.indeterminate = true
                          }
                        }}
                        onCheckedChange={(checked) => {
                          selectAllEstados()
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="border-gray-400"
                      />
                      <h5 className="text-xs font-semibold text-gray-700 uppercase">Estados</h5>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${expandedSections.estados ? "rotate-180" : ""}`}
                    />
                  </div>
                  {expandedSections.estados && (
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
                          <Label
                            htmlFor={`estado-${estado.value}`}
                            className="flex-grow cursor-pointer font-medium text-sm"
                          >
                            {estado.value}
                          </Label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Empresas */}
                <div className="mb-2">
                  <div
                    className="bg-gray-50 px-4 py-2 border-b border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors flex justify-between items-center"
                    onClick={() => toggleSection("empresas")}
                  >
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="select-all-empresas"
                        checked={empresaSeleccionada.length === 3}
                        ref={(el) => {
                          if (el && empresaSeleccionada.length > 0 && empresaSeleccionada.length < 3) {
                            el.indeterminate = true
                          }
                        }}
                        onCheckedChange={(checked) => {
                          selectAllEmpresas()
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="border-gray-400"
                      />
                      <h5 className="text-xs font-semibold text-gray-700 uppercase">Empresas</h5>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${expandedSections.empresas ? "rotate-180" : ""}`}
                    />
                  </div>
                  {expandedSections.empresas && (
                    <div className="p-2">
                      {["Empresa A", "Empresa B", "Empresa C"].map((empresa) => (
                        <div
                          key={empresa}
                          className={`flex items-center space-x-3 p-2 mb-1 rounded-md transition-colors ${
                            empresaSeleccionada.includes(empresa) ? "bg-blue-50 text-blue-700" : "hover:bg-gray-50"
                          }`}
                        >
                          <Checkbox
                            id={`empresa-${empresa}`}
                            checked={empresaSeleccionada.includes(empresa)}
                            onCheckedChange={() => handleEmpresaChange(empresa)}
                            className={empresaSeleccionada.includes(empresa) ? "border-blue-500 text-blue-500" : ""}
                          />
                          <Label
                            htmlFor={`empresa-${empresa}`}
                            className="flex-grow cursor-pointer font-medium text-sm"
                          >
                            {empresa}
                          </Label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Sucursales */}
                <div className="mb-2">
                  <div
                    className="bg-gray-50 px-4 py-2 border-b border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors flex justify-between items-center"
                    onClick={() => toggleSection("sucursales")}
                  >
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="select-all-sucursales"
                        checked={sucursalSeleccionada.length === 3}
                        ref={(el) => {
                          if (el && sucursalSeleccionada.length > 0 && sucursalSeleccionada.length < 3) {
                            el.indeterminate = true
                          }
                        }}
                        onCheckedChange={(checked) => {
                          selectAllSucursales()
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="border-gray-400"
                      />
                      <h5 className="text-xs font-semibold text-gray-700 uppercase">Sucursales</h5>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${expandedSections.sucursales ? "rotate-180" : ""}`}
                    />
                  </div>
                  {expandedSections.sucursales && (
                    <div className="p-2">
                      {["Sucursal 1", "Sucursal 2", "Sucursal 3"].map((sucursal) => (
                        <div
                          key={sucursal}
                          className={`flex items-center space-x-3 p-2 mb-1 rounded-md transition-colors ${
                            sucursalSeleccionada.includes(sucursal) ? "bg-blue-50 text-blue-700" : "hover:bg-gray-50"
                          }`}
                        >
                          <Checkbox
                            id={`sucursal-${sucursal}`}
                            checked={sucursalSeleccionada.includes(sucursal)}
                            onCheckedChange={() => handleSucursalChange(sucursal)}
                            className={sucursalSeleccionada.includes(sucursal) ? "border-blue-500 text-blue-500" : ""}
                          />
                          <Label
                            htmlFor={`sucursal-${sucursal}`}
                            className="flex-grow cursor-pointer font-medium text-sm"
                          >
                            {sucursal}
                          </Label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Departamentos */}
                <div className="mb-2">
                  <div
                    className="bg-gray-50 px-4 py-2 border-b border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors flex justify-between items-center"
                    onClick={() => toggleSection("departamentos")}
                  >
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="select-all-departamentos"
                        checked={departamentoSeleccionado.length === 3}
                        ref={(el) => {
                          if (el && departamentoSeleccionado.length > 0 && departamentoSeleccionado.length < 3) {
                            el.indeterminate = true
                          }
                        }}
                        onCheckedChange={(checked) => {
                          selectAllDepartamentos()
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="border-gray-400"
                      />
                      <h5 className="text-xs font-semibold text-gray-700 uppercase">Departamentos</h5>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${expandedSections.departamentos ? "rotate-180" : ""}`}
                    />
                  </div>
                  {expandedSections.departamentos && (
                    <div className="p-2">
                      {["Departamento A", "Departamento B", "Departamento C"].map((departamento) => (
                        <div
                          key={departamento}
                          className={`flex items-center space-x-3 p-2 mb-1 rounded-md transition-colors ${
                            departamentoSeleccionado.includes(departamento)
                              ? "bg-blue-50 text-blue-700"
                              : "hover:bg-gray-50"
                          }`}
                        >
                          <Checkbox
                            id={`departamento-${departamento}`}
                            checked={departamentoSeleccionado.includes(departamento)}
                            onCheckedChange={() => handleDepartamentoChange(departamento)}
                            className={
                              departamentoSeleccionado.includes(departamento) ? "border-blue-500 text-blue-500" : ""
                            }
                          />
                          <Label
                            htmlFor={`departamento-${departamento}`}
                            className="flex-grow cursor-pointer font-medium text-sm"
                          >
                            {departamento}
                          </Label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Secciones */}
                <div className="mb-2">
                  <div
                    className="bg-gray-50 px-4 py-2 border-b border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors flex justify-between items-center"
                    onClick={() => toggleSection("secciones")}
                  >
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="select-all-secciones"
                        checked={seccionSeleccionada.length === 3}
                        ref={(el) => {
                          if (el && seccionSeleccionada.length > 0 && seccionSeleccionada.length < 3) {
                            el.indeterminate = true
                          }
                        }}
                        onCheckedChange={(checked) => {
                          selectAllSecciones()
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="border-gray-400"
                      />
                      <h5 className="text-xs font-semibold text-gray-700 uppercase">Secciones</h5>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${expandedSections.secciones ? "rotate-180" : ""}`}
                    />
                  </div>
                  {expandedSections.secciones && (
                    <div className="p-2">
                      {["Sección 1", "Sección 2", "Sección 3"].map((seccion) => (
                        <div
                          key={seccion}
                          className={`flex items-center space-x-3 p-2 mb-1 rounded-md transition-colors ${
                            seccionSeleccionada.includes(seccion) ? "bg-blue-50 text-blue-700" : "hover:bg-gray-50"
                          }`}
                        >
                          <Checkbox
                            id={`seccion-${seccion}`}
                            checked={seccionSeleccionada.includes(seccion)}
                            onCheckedChange={() => handleSeccionChange(seccion)}
                            className={seccionSeleccionada.includes(seccion) ? "border-blue-500 text-blue-500" : ""}
                          />
                          <Label
                            htmlFor={`seccion-${seccion}`}
                            className="flex-grow cursor-pointer font-medium text-sm"
                          >
                            {seccion}
                          </Label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
  )


  // Reemplazar los componentes Select con DropdownMenu y Checkbox para selección múltiple
  return (
    <div className="space-y-4 bg-white p-6 rounded-lg border shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="relative sm:col-span-2">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <Input
            placeholder="Buscar solicitudes..."
            className="pl-10 bg-white h-10"
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>
        
        {/* Botones Filtro */}
        <div className=" grid sm:col-span-1 flex items-center gap-2">
          {!isMobile ? (
<DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full justify-between bg-white h-10 text-sm">
                <span className="truncate">Filtro avanzado</span>
                <ChevronDown className="ml-1 h-4 w-4 opacity-50 flex-shrink-0" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="w-[300px] p-0 border border-gray-200 shadow-lg rounded-md overflow-hidden"
              style={{ maxHeight: "600px" }}
            >
              <div className="bg-blue-50 px-4 py-2 border-b border-blue-100 flex justify-between items-center">
                <h4 className="text-sm font-medium text-blue-700">Filtros avanzados</h4>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                  title="Limpiar filtros"
                >
                  Limpiar
                </Button>
              </div>
              <div className="p-2 max-h-[450px] overflow-y-auto">
                {/* Tipos de Solicitud */}
                <div className="mb-2">
                  <div
                    className="bg-gray-50 px-4 py-2 border-b border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors flex justify-between items-center"
                    onClick={() => toggleSection("tipos")}
                  >
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="select-all-tipos"
                        checked={tipoSeleccionado.length === 11}
                        ref={(el) => {
                          if (el && tipoSeleccionado.length > 0 && tipoSeleccionado.length < 11) {
                            el.indeterminate = true
                          }
                        }}
                        onCheckedChange={(checked) => {
                          selectAllTipos()
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="border-gray-400"
                      />
                      <h5 className="text-xs font-semibold text-gray-700 uppercase">Tipos de solicitud</h5>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${expandedSections.tipos ? "rotate-180" : ""}`}
                    />
                  </div>
                  {expandedSections.tipos && (
                    <div className="p-2">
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
                          <Label htmlFor={`tipo-${tipo}`} className="flex-grow cursor-pointer font-medium text-sm">
                            {tipo}
                          </Label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Estados */}
                <div className="mb-2">
                  <div
                    className="bg-gray-50 px-4 py-2 border-b border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors flex justify-between items-center"
                    onClick={() => toggleSection("estados")}
                  >
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="select-all-estados"
                        checked={estadoSeleccionado.length === 3}
                        ref={(el) => {
                          if (el && estadoSeleccionado.length > 0 && estadoSeleccionado.length < 3) {
                            el.indeterminate = true
                          }
                        }}
                        onCheckedChange={(checked) => {
                          selectAllEstados()
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="border-gray-400"
                      />
                      <h5 className="text-xs font-semibold text-gray-700 uppercase">Estados</h5>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${expandedSections.estados ? "rotate-180" : ""}`}
                    />
                  </div>
                  {expandedSections.estados && (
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
                          <Label
                            htmlFor={`estado-${estado.value}`}
                            className="flex-grow cursor-pointer font-medium text-sm"
                          >
                            {estado.value}
                          </Label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Empresas */}
                <div className="mb-2">
                  <div
                    className="bg-gray-50 px-4 py-2 border-b border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors flex justify-between items-center"
                    onClick={() => toggleSection("empresas")}
                  >
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="select-all-empresas"
                        checked={empresaSeleccionada.length === 3}
                        ref={(el) => {
                          if (el && empresaSeleccionada.length > 0 && empresaSeleccionada.length < 3) {
                            el.indeterminate = true
                          }
                        }}
                        onCheckedChange={(checked) => {
                          selectAllEmpresas()
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="border-gray-400"
                      />
                      <h5 className="text-xs font-semibold text-gray-700 uppercase">Empresas</h5>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${expandedSections.empresas ? "rotate-180" : ""}`}
                    />
                  </div>
                  {expandedSections.empresas && (
                    <div className="p-2">
                      {["Empresa A", "Empresa B", "Empresa C"].map((empresa) => (
                        <div
                          key={empresa}
                          className={`flex items-center space-x-3 p-2 mb-1 rounded-md transition-colors ${
                            empresaSeleccionada.includes(empresa) ? "bg-blue-50 text-blue-700" : "hover:bg-gray-50"
                          }`}
                        >
                          <Checkbox
                            id={`empresa-${empresa}`}
                            checked={empresaSeleccionada.includes(empresa)}
                            onCheckedChange={() => handleEmpresaChange(empresa)}
                            className={empresaSeleccionada.includes(empresa) ? "border-blue-500 text-blue-500" : ""}
                          />
                          <Label
                            htmlFor={`empresa-${empresa}`}
                            className="flex-grow cursor-pointer font-medium text-sm"
                          >
                            {empresa}
                          </Label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Sucursales */}
                <div className="mb-2">
                  <div
                    className="bg-gray-50 px-4 py-2 border-b border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors flex justify-between items-center"
                    onClick={() => toggleSection("sucursales")}
                  >
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="select-all-sucursales"
                        checked={sucursalSeleccionada.length === 3}
                        ref={(el) => {
                          if (el && sucursalSeleccionada.length > 0 && sucursalSeleccionada.length < 3) {
                            el.indeterminate = true
                          }
                        }}
                        onCheckedChange={(checked) => {
                          selectAllSucursales()
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="border-gray-400"
                      />
                      <h5 className="text-xs font-semibold text-gray-700 uppercase">Sucursales</h5>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${expandedSections.sucursales ? "rotate-180" : ""}`}
                    />
                  </div>
                  {expandedSections.sucursales && (
                    <div className="p-2">
                      {["Sucursal 1", "Sucursal 2", "Sucursal 3"].map((sucursal) => (
                        <div
                          key={sucursal}
                          className={`flex items-center space-x-3 p-2 mb-1 rounded-md transition-colors ${
                            sucursalSeleccionada.includes(sucursal) ? "bg-blue-50 text-blue-700" : "hover:bg-gray-50"
                          }`}
                        >
                          <Checkbox
                            id={`sucursal-${sucursal}`}
                            checked={sucursalSeleccionada.includes(sucursal)}
                            onCheckedChange={() => handleSucursalChange(sucursal)}
                            className={sucursalSeleccionada.includes(sucursal) ? "border-blue-500 text-blue-500" : ""}
                          />
                          <Label
                            htmlFor={`sucursal-${sucursal}`}
                            className="flex-grow cursor-pointer font-medium text-sm"
                          >
                            {sucursal}
                          </Label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Departamentos */}
                <div className="mb-2">
                  <div
                    className="bg-gray-50 px-4 py-2 border-b border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors flex justify-between items-center"
                    onClick={() => toggleSection("departamentos")}
                  >
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="select-all-departamentos"
                        checked={departamentoSeleccionado.length === 3}
                        ref={(el) => {
                          if (el && departamentoSeleccionado.length > 0 && departamentoSeleccionado.length < 3) {
                            el.indeterminate = true
                          }
                        }}
                        onCheckedChange={(checked) => {
                          selectAllDepartamentos()
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="border-gray-400"
                      />
                      <h5 className="text-xs font-semibold text-gray-700 uppercase">Departamentos</h5>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${expandedSections.departamentos ? "rotate-180" : ""}`}
                    />
                  </div>
                  {expandedSections.departamentos && (
                    <div className="p-2">
                      {["Departamento A", "Departamento B", "Departamento C"].map((departamento) => (
                        <div
                          key={departamento}
                          className={`flex items-center space-x-3 p-2 mb-1 rounded-md transition-colors ${
                            departamentoSeleccionado.includes(departamento)
                              ? "bg-blue-50 text-blue-700"
                              : "hover:bg-gray-50"
                          }`}
                        >
                          <Checkbox
                            id={`departamento-${departamento}`}
                            checked={departamentoSeleccionado.includes(departamento)}
                            onCheckedChange={() => handleDepartamentoChange(departamento)}
                            className={
                              departamentoSeleccionado.includes(departamento) ? "border-blue-500 text-blue-500" : ""
                            }
                          />
                          <Label
                            htmlFor={`departamento-${departamento}`}
                            className="flex-grow cursor-pointer font-medium text-sm"
                          >
                            {departamento}
                          </Label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Secciones */}
                <div className="mb-2">
                  <div
                    className="bg-gray-50 px-4 py-2 border-b border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors flex justify-between items-center"
                    onClick={() => toggleSection("secciones")}
                  >
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="select-all-secciones"
                        checked={seccionSeleccionada.length === 3}
                        ref={(el) => {
                          if (el && seccionSeleccionada.length > 0 && seccionSeleccionada.length < 3) {
                            el.indeterminate = true
                          }
                        }}
                        onCheckedChange={(checked) => {
                          selectAllSecciones()
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="border-gray-400"
                      />
                      <h5 className="text-xs font-semibold text-gray-700 uppercase">Secciones</h5>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${expandedSections.secciones ? "rotate-180" : ""}`}
                    />
                  </div>
                  {expandedSections.secciones && (
                    <div className="p-2">
                      {["Sección 1", "Sección 2", "Sección 3"].map((seccion) => (
                        <div
                          key={seccion}
                          className={`flex items-center space-x-3 p-2 mb-1 rounded-md transition-colors ${
                            seccionSeleccionada.includes(seccion) ? "bg-blue-50 text-blue-700" : "hover:bg-gray-50"
                          }`}
                        >
                          <Checkbox
                            id={`seccion-${seccion}`}
                            checked={seccionSeleccionada.includes(seccion)}
                            onCheckedChange={() => handleSeccionChange(seccion)}
                            className={seccionSeleccionada.includes(seccion) ? "border-blue-500 text-blue-500" : ""}
                          />
                          <Label
                            htmlFor={`seccion-${seccion}`}
                            className="flex-grow cursor-pointer font-medium text-sm"
                          >
                            {seccion}
                          </Label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="p-3 border-t border-gray-200">
                <Button className="w-full" onClick={applyFilters}>
                  Aplicar filtros
                </Button>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
          ):(<div className="w-full flex items-center gap-x-2">
            <Button
                variant="outline"
                className="w-full bg-white h-10 text-sm"
                onClick={() => setShowMobileFilters(!showMobileFilters)}
              >
                Filtro avanzado
              </Button>
              <Button
                variant="ghost"
                className="h-10 text-sm text-gray-500 hover:text-gray-700"
                onClick={clearFilters}
              >
                Limpiar
              </Button>
          </div>)
}
{/* Filtros avanzados visibles solo en móvil */}
      {isMobile && showMobileFilters && (
        <div className="border-t border-gray-200 pt-4">
          <div className="mb-4">
            <h4 className="text-sm font-medium text-blue-700 mb-2">Filtros avanzados</h4>
            {filtroAvanzadoContent}
            <Button className="w-full mt-2" onClick={applyFilters}>
              Aplicar filtros
            </Button>
          </div>
        </div>
      )}
    

        </div>
      </div>
    </div>
  )
}
