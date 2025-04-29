"use client"

import { useState } from "react"
import ColaHeader from "@/components/cola-aprobacion/cola-header"
import ColaStats from "@/components/cola-aprobacion/cola-stats"
import ColaTable from "@/components/cola-aprobacion/cola-table"
import ColaCards from "@/components/cola-aprobacion/cola-cards"
import ColaFilters, { type ColaFilters as FilterType } from "@/components/cola-aprobacion/cola-filters"
import ColaTabs from "@/components/cola-aprobacion/cola-tabs"
import { toast } from "sonner"

// Agregar la importación de ChevronLeft y Link si no existen
import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { DateRange } from "react-day-picker"

export default function ColaAprobacionPage() {
  const [viewMode, setViewMode] = useState<"list" | "grid">("list")
  const [activeTab, setActiveTab] = useState<string>("todos")
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [filters, setFilters] = useState<FilterType>({
    searchTerm: "",
    tipoSeleccionado: [],
    estadoSeleccionado: [],
    prioridadSeleccionada: [],
  })

  // Añadir estado para el rango de fechas
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: undefined,
    to: undefined,
  })

  const handleViewChange = (view: "list" | "grid") => {
    setViewMode(view)
  }

  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
  }

  const handleFiltersChange = (newFilters: FilterType) => {
    setFilters(newFilters)
  }

  const handleExport = () => {
    // Lógica de exportación
    toast({
      title: "Exportando datos",
      description: "Preparando archivo para descarga...",
    })
    setTimeout(() => {
      toast({
        title: "Exportación completada",
        description: "Los datos se han exportado correctamente.",
      })
      setShowExportDialog(false)
    }, 1500)
  }

  // Añadir función para manejar el cambio de rango de fechas
  const handleDateRangeChange = (range: DateRange | undefined) => {
    setDateRange(range)
  }

  // Modificar el componente para agregar el botón de volver antes del ColaHeader
  return (
    <main className="p-6 bg-[#F8F9FC] dark:bg-gray-900 min-h-screen">
      <div className="flex items-center gap-6 mb-2">
        <Button variant="outline" asChild className="gap-2 px-3">
          <Link href="/">
            <ChevronLeft className="h-5 w-5" />
            Volver
          </Link>
        </Button>
        <div>
          <ColaHeader />
        </div>
      </div>
      <div className="mt-6">
        <ColaFilters onFiltersChange={handleFiltersChange} />
      </div>
      <div className="mt-6">
        <ColaStats />
      </div>
      <div className="mt-6 bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-xl font-semibold mb-4">Cola de Aprobación</h2>
        <ColaTabs
          onViewChange={handleViewChange}
          onTabChange={handleTabChange}
          onExport={handleExport}
          showExportDialog={showExportDialog}
          setShowExportDialog={setShowExportDialog}
          onDateRangeChange={handleDateRangeChange}
        />
        <div className="mt-4">
          {viewMode === "list" ? (
            <ColaTable
              activeTab={activeTab}
              filters={filters}
              itemsPerPage={10}
              allowedStates={["Pendiente", "Aprobada", "Rechazada"]}
              dateRange={dateRange}
            />
          ) : (
            <ColaCards
              activeTab={activeTab}
              filters={filters}
              itemsPerPage={6}
              allowedStates={["Pendiente", "Aprobada", "Rechazada"]}
              dateRange={dateRange}
            />
          )}
        </div>
      </div>
    </main>
  )
}
