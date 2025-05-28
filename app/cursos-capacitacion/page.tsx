"use client"

import { useState } from "react"
import { CursosHeader } from "@/components/cursos-capacitacion/cursos-header"
import { CursosTabs } from "@/components/cursos-capacitacion/cursos-tabs"
import { CursosFilters } from "@/components/cursos-capacitacion/cursos-filters"
import { List, LayoutGrid } from "lucide-react"
import { CustomButton } from "@/components/cursos-capacitacion/cursos-content"

export default function CursosCapacitacionPage() {
  const [viewMode, setViewMode] = useState<"list" | "grid">("list")
  const [searchTerm, setSearchTerm] = useState("")
  const [dateFilter, setDateFilter] = useState("todos")
  const [statusFilter, setStatusFilter] = useState("todos")

  return (
    <div className="container mx-auto px-4 py-6">
      <CursosHeader />

      {/* Filtros y selector de vista */}
      <div className="md:flex justify-between items-center sm:grid-cols-1 bg-white p-4 rounded-md border mt-4 mb-6">
        <CursosFilters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          dateFilter={dateFilter}
          setDateFilter={setDateFilter}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />
        <div className="flex gap-2 border-0 border-none ml-8 justify-end md:mt-0">
          <CustomButton active={viewMode === "list"} onClick={() => setViewMode("list")}>
            <List size={16} />
            <span className="sr-only">Vista de lista</span>
          </CustomButton>
          <CustomButton active={viewMode === "grid"} onClick={() => setViewMode("grid")}>
            <LayoutGrid size={16} />
            <span className="sr-only">Vista de cuadrícula</span>
          </CustomButton>
        </div>
      </div>

      <div className="mt-2">
        <CursosTabs
          defaultValue="cursos"
          viewMode={viewMode}
          searchTerm={searchTerm}
          dateFilter={dateFilter}
          statusFilter={statusFilter}
        />
      </div>
    </div>
  )
}
