"use client"

import { useState } from "react"
import PruebasPsicometricasStats from "./pruebas-stats"
import PruebasPsicometricasFilters, { type PruebasPsicometricasFilterType } from "./pruebas-filters"
import PruebasPsicometricasTable from "./pruebas-table"
import PruebasPsicometricasTabs from "./pruebas-tabs"

export type { PruebasPsicometricasFilterType } from "./pruebas-filters"

export default function PruebasPsicometricasContent() {
  const [activeTab, setActiveTab] = useState("todas")
  const [currentPage, setCurrentPage] = useState(1)
  const [filters, setFilters] = useState<PruebasPsicometricasFilterType>({
    searchTerm: "",
    responsableSeleccionado: [],
    tipoPrueba: [],
    fechaInicio: null,
    fechaFin: null,
  })
  const [showExportDialog, setShowExportDialog] = useState(false)

  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
    setCurrentPage(1)
  }

  const handleFiltersChange = (newFilters: PruebasPsicometricasFilterType) => {
    setFilters(newFilters)
    setCurrentPage(1)
  }

  const handleExport = () => {
    // Lógica para exportar
    setShowExportDialog(false)
  }

  const clearFilters = () => {
    setFilters({
      searchTerm: "",
      responsableSeleccionado: [],
      tipoPrueba: [],
      fechaInicio: null,
      fechaFin: null,
    })
  }

  return (
    <div className="space-y-4">
      {/* Filtros ahora van primero, antes de los stats */}
      <PruebasPsicometricasFilters
        filters={filters}
        onFiltersChange={handleFiltersChange}
        onClearFilters={clearFilters}
      />

      <PruebasPsicometricasStats />

      <PruebasPsicometricasTabs
        onTabChange={handleTabChange}
        showExportDialog={showExportDialog}
        setShowExportDialog={setShowExportDialog}
        onExport={handleExport}
        filters={filters}
        onFiltersChange={handleFiltersChange}
      />

      <PruebasPsicometricasTable filters={filters} currentPage={currentPage} onPageChange={setCurrentPage} />
    </div>
  )
}
