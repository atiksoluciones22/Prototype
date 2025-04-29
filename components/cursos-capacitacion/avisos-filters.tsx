"use client"

import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search } from "lucide-react"

export function AvisosFilters() {
  return (
    <div className="flex items-center gap-2 flex-1">
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
        <Input type="search" placeholder="Buscar avisos..." className="pl-8 w-full" />
      </div>

      <Select defaultValue="todos">
        <SelectTrigger className="w-[140px] bg-white">
          <SelectValue placeholder="Tipo" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="todos">Todos los tipos</SelectItem>
          <SelectItem value="nuevo-curso">Nuevo Curso</SelectItem>
          <SelectItem value="recordatorio">Recordatorio</SelectItem>
          <SelectItem value="evento">Evento</SelectItem>
          <SelectItem value="alerta">Alerta</SelectItem>
        </SelectContent>
      </Select>

      <Select defaultValue="todos">
        <SelectTrigger className="w-[160px] bg-white">
          <SelectValue placeholder="Departamento" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="todos">Todos</SelectItem>
          <SelectItem value="recepcion">Recepción</SelectItem>
          <SelectItem value="housekeeping">Housekeeping</SelectItem>
          <SelectItem value="alimentos">Alimentos y Bebidas</SelectItem>
          <SelectItem value="mantenimiento">Mantenimiento</SelectItem>
          <SelectItem value="administracion">Administración</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
