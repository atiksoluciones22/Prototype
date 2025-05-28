"use client"

import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search } from "lucide-react"
import type { Dispatch, SetStateAction } from "react"

interface CursosFiltersProps {
  searchTerm: string
  setSearchTerm: Dispatch<SetStateAction<string>>
  dateFilter: string
  setDateFilter: Dispatch<SetStateAction<string>>
  statusFilter: string
  setStatusFilter: Dispatch<SetStateAction<string>>
}

export function CursosFilters({
  searchTerm,
  setSearchTerm,
  dateFilter,
  setDateFilter,
  statusFilter,
  setStatusFilter,
}: CursosFiltersProps) {
  return (
    <div className="sm:grid-cols-1 w-full flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 mb-1">
  {/* Buscador */}
  <div className="relative w-full sm:w-1/2">
    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
    <Input
      type="search"
      placeholder="Buscar cursos..."
      className="pl-9 py-2 w-full bg-white rounded-md shadow-sm text-sm"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </div>

  {/* Filtros */}
  <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-1/2">
    {/* Filtro por fecha */}
    <Select value={dateFilter} onValueChange={setDateFilter}>
      <SelectTrigger className="w-full bg-white text-sm shadow-sm">
        <SelectValue placeholder="Filtrar por Fecha" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="todos">Todas las fechas</SelectItem>
        <SelectItem value="hoy">Hoy</SelectItem>
        <SelectItem value="semana">Esta semana</SelectItem>
        <SelectItem value="mes">Este mes</SelectItem>
        <SelectItem value="trimestre">Último trimestre</SelectItem>
        <SelectItem value="anio">Este año</SelectItem>
      </SelectContent>
    </Select>

    {/* Filtro por estado */}
    <Select value={statusFilter} onValueChange={setStatusFilter}>
      <SelectTrigger className="w-full bg-white text-sm shadow-sm">
        <SelectValue placeholder="Filtro Estado" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="todos">Todos los estados</SelectItem>
        <SelectItem value="en-progreso">En Progreso</SelectItem>
        <SelectItem value="completado">Completado</SelectItem>
        <SelectItem value="pendiente">Pendiente</SelectItem>
        <SelectItem value="vencido">Vencido</SelectItem>
      </SelectContent>
    </Select>
  </div>
</div>


  )
}
