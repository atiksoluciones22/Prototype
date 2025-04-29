"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Search, FilterX } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export type PruebasPsicometricasFilterType = {
  searchTerm: string
  responsableSeleccionado: string[]
  tipoPrueba: string[]
  fechaInicio: Date | null
  fechaFin: Date | null
}

interface PruebasPsicometricasFiltersProps {
  filters: PruebasPsicometricasFilterType
  onFiltersChange: (filters: PruebasPsicometricasFilterType) => void
  onClearFilters: () => void
}

export default function PruebasPsicometricasFilters({
  filters,
  onFiltersChange,
  onClearFilters,
}: PruebasPsicometricasFiltersProps) {
  const [searchTerm, setSearchTerm] = useState(filters.searchTerm)
  const [responsableSeleccionado, setResponsableSeleccionado] = useState<string[]>(filters.responsableSeleccionado)
  const [tipoPrueba, setTipoPrueba] = useState<string[]>(filters.tipoPrueba)

  // Actualizar estados locales cuando cambian los filtros externos
  useEffect(() => {
    setSearchTerm(filters.searchTerm)
    setResponsableSeleccionado(filters.responsableSeleccionado)
    setTipoPrueba(filters.tipoPrueba)
  }, [filters])

  // Opciones para los filtros
  const responsables = ["Carlos Méndez", "Laura Sánchez", "Miguel Rodríguez", "Ana Gómez", "Juan Pérez"]
  const tiposPrueba = ["Test de Wonderlic", "Test 16PF", "Test de Inteligencia emocional"]

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchTerm(value)
    onFiltersChange({
      ...filters,
      searchTerm: value,
    })
  }

  const handleResponsableChange = (value: string) => {
    if (!responsableSeleccionado.includes(value)) {
      const newResponsables = [...responsableSeleccionado, value]
      setResponsableSeleccionado(newResponsables)
      onFiltersChange({
        ...filters,
        responsableSeleccionado: newResponsables,
      })
    }
  }

  const handleTipoPruebaChange = (value: string) => {
    if (!tipoPrueba.includes(value)) {
      const newTipos = [...tipoPrueba, value]
      setTipoPrueba(newTipos)
      onFiltersChange({
        ...filters,
        tipoPrueba: newTipos,
      })
    }
  }

  return (
    <div className="space-y-4 mb-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg border shadow-sm p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar pruebas..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="pl-9 bg-white border-gray-200"
            />
          </div>

          <Select onValueChange={handleResponsableChange}>
            <SelectTrigger className="bg-white border-gray-200">
              <SelectValue placeholder="Todos los responsables" />
            </SelectTrigger>
            <SelectContent>
              {responsables.map((responsable) => (
                <SelectItem key={responsable} value={responsable}>
                  {responsable}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex gap-2">
            <Select onValueChange={handleTipoPruebaChange} className="flex-1">
              <SelectTrigger className="bg-white border-gray-200">
                <SelectValue placeholder="Tipos de prueba" />
              </SelectTrigger>
              <SelectContent>
                {tiposPrueba.map((tipo) => (
                  <SelectItem key={tipo} value={tipo}>
                    {tipo}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              size="icon"
              onClick={onClearFilters}
              className="bg-white border-gray-200 text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              title="Limpiar filtros"
            >
              <FilterX className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
