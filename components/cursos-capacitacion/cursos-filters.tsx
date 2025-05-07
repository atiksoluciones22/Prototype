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
    <div className="w-full grid grid-cols-1 sm:grid-cols-4 gap-3">
      {/* Buscador: en móvil ocupa toda la fila, en escritorio sigue en una columna */}
      <div className="relative sm:col-span-2">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
        <Input
          type="search"
          placeholder="Buscar cursos..."
          className="pl-8 w-full bg-white"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Filtros: en móvil se colocan en la fila siguiente, en escritorio se dividen en 2 columnas */}
      <div className="sm:col-span-1">
        <Select value={dateFilter} onValueChange={setDateFilter}>
          <SelectTrigger className="w-full bg-white">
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
      </div>

      <div className="sm:col-span-1 flex items-center gap-2">
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full bg-white">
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
