"use client"

import { useState } from "react"
import { CursosHeader } from "@/components/cursos-capacitacion/cursos-header"
import { CursosTabs } from "@/components/cursos-capacitacion/cursos-tabs"
import { CursosFilters } from "@/components/cursos-capacitacion/cursos-filters"

export default function CursosCapacitacionPage() {
  const [viewMode, setViewMode] = useState<"list" | "grid">("list")
  const [searchTerm, setSearchTerm] = useState("")
  const [dateFilter, setDateFilter] = useState("todos")
  const [statusFilter, setStatusFilter] = useState("todos")

  return (
    <div className="container mx-auto px-4 py-6">
      <CursosHeader />

      {/* Filtros */}
      <div className="flex justify-between items-center bg-white p-4 rounded-md border mt-4 mb-6">
        <CursosFilters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          dateFilter={dateFilter}
          setDateFilter={setDateFilter}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />
      </div>

      {/* Tabs y Contenido */}
      <CursosTabs
        defaultValue="cursos"
        viewMode={viewMode}
        setViewMode={setViewMode}
        searchTerm={searchTerm}
        dateFilter={dateFilter}
        statusFilter={statusFilter}
      />
    </div>
  )
}
