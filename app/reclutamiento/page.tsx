"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { ChevronLeft, FileDown, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import ReclutamientoStats from "@/components/reclutamiento/reclutamiento-stats"
import ReclutamientoTable from "@/components/reclutamiento/reclutamiento-table"
import ReclutamientoCards from "@/components/reclutamiento/reclutamiento-cards"
import ReclutamientoFilters, {
  type ReclutamientoFilters as FilterType,
} from "@/components/reclutamiento/reclutamiento-filters"
import ReclutamientoTabs from "@/components/reclutamiento/reclutamiento-tabs"
import { toast } from "sonner"

export default function ReclutamientoPage() {
  const [viewMode, setViewMode] = useState<"list" | "grid">("list")
  const [activeTab, setActiveTab] = useState("todos")
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [filters, setFilters] = useState<FilterType>({
    searchTerm: "",
    puestoSeleccionado: [],
    estadoSeleccionado: [],
    departamentoSeleccionado: [],
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 500)

    return () => {
      clearTimeout(timer)
    }
  }, [])

  const handleViewChange = (view: "list" | "grid") => {
    setViewMode(view)
  }

  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
  }

  const handleFiltersChange = useCallback((newFilters: FilterType) => {
    setFilters(newFilters)
  }, [])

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

  return (
    <main className="p-6 bg-[#F8F9FC] dark:bg-gray-900 min-h-screen">
      <div className="flex flex-col sm:flex-row justify-between w-full mb-2 gap-4">
        <div className="flex items-center gap-3 sm:gap-6">
          <Button variant="outline" asChild className="gap-1 sm:gap-2 px-2 sm:px-3 h-9 sm:h-10">
            <Link href="/">
              <ChevronLeft className="h-5 w-5" />
              <span className="text-sm sm:text-base">Volver</span>
            </Link>
          </Button>
          <div>
            <h1 className="text-xl font-semibold">Gestións de Candidatos y Postulaciones</h1>
            <p className="text-subtitle mt-1">
              Administra y da seguimiento a los candidatos y postulaciones de tus vacantes
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2 hidden">
            <FileDown className="h-4 w-4" />
            Exportar
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto">
            <Plus className="mr-2 h-4 w-4" />
            Nuevo Candidato
          </Button>
        </div>
      </div>

      <div className="mt-6">
        <ReclutamientoFilters onFiltersChange={handleFiltersChange} />
      </div>

      <div className="mt-6">
        <ReclutamientoStats />
      </div>

      <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border p-6">
        <h2 className="text-xl font-semibold mb-4">Gestión de Candidatos</h2>
        <ReclutamientoTabs
          onViewChange={handleViewChange}
          onTabChange={handleTabChange}
          showExportDialog={showExportDialog}
          setShowExportDialog={setShowExportDialog}
          onExport={handleExport}
        />
        <div className="mt-4">
          {!isLoading &&
            (viewMode === "list" ? (
              <ReclutamientoTable activeTab={activeTab} filters={filters} itemsPerPage={10} />
            ) : (
              <ReclutamientoCards activeTab={activeTab} filters={filters} itemsPerPage={6} />
            ))}
        </div>
      </div>
    </main>
  )
}
