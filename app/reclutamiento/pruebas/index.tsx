"use client"

import { useState } from "react"
import PruebasPsicometricasTable from "@/components/reclutamiento/pruebas/pruebas-table"
import PruebasPsicometricasFilters from "@/components/reclutamiento/pruebas/pruebas-filters"
import PruebasPsicometricasStats from "@/components/reclutamiento/pruebas/pruebas-stats"

export interface PruebasPsicometricasFilterType {
  searchTerm: string
  responsableSeleccionado: string[]
  sortBy: "fecha-desc" | "fecha-asc" | "titulo-asc" | "titulo-desc"
}

export default function PruebasPsicometricasContent() {
  const [currentPage, setCurrentPage] = useState(1)
  const [filters, setFilters] = useState<PruebasPsicometricasFilterType>({
    searchTerm: "",
    responsableSeleccionado: [],
    sortBy: "fecha-desc",
  })

  const handleSearchChange = (value: string) => {
    setFilters((prev) => ({ ...prev, searchTerm: value }))
    setCurrentPage(1)
  }

  const handleSortChange = (value: string) => {
    setFilters((prev) => ({ ...prev, sortBy: value as any }))
  }

  return (
    <div className="space-y-6">
      <PruebasPsicometricasStats />

      <div>
        <h2 className="text-xl font-semibold mb-4">Pruebas Disponibles</h2>
        <PruebasPsicometricasFilters
          filters={filters}
          onSearchChange={handleSearchChange}
          onSortChange={handleSortChange}
        />
        <div className="mt-4">
          <div className="flex justify-between items-center mb-4">
            <div className="text-sm text-muted-foreground">
              Mostrando <span className="font-medium">5</span> de <span className="font-medium">5</span> pruebas
            </div>
          </div>
          <PruebasPsicometricasTable filters={filters} currentPage={currentPage} onPageChange={setCurrentPage} />
        </div>
      </div>
    </div>
  )
}
