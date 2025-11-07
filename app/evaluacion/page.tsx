"use client"

import { useState } from "react"
import { EvaluacionHeader } from "@/components/evaluacion/evaluacion-header"
import { EvaluacionStats } from "@/components/evaluacion/evaluacion-stats"
import { EvaluacionFilters, type EvaluacionFilters as EvaluacionFiltersType } from "@/components/evaluacion/evaluacion-filters"
import { EvaluacionTabs } from "@/components/evaluacion/evaluacion-tabs"
import { PageHeader } from "@/components/ui/page-header"
import { Settings, Plus } from "lucide-react"

export default function EvaluacionPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filters, setFilters] = useState<EvaluacionFiltersType>({
    searchTerm: "",
    tipoSeleccionado: [],
    estadoSeleccionado: [],
    empresaSeleccionada: [],
    sucursalSeleccionada: [],
    departamentoSeleccionado: [],
    seccionSeleccionada: [],
  })
  const [showConfigModal, setShowConfigModal] = useState(false)
  const [showNuevaEvaluacionModal, setShowNuevaEvaluacionModal] = useState(false)

  // Datos mock para los filtros - En producción esto vendría de un servicio/API
  const filtersData = {
    estados: [
      { label: "Pendiente", value: 1 },
      { label: "En progreso", value: 2 },
      { label: "Finalizada", value: 3 },
    ],
    tipos: [
      { label: "Evaluación 360°", value: 1 },
      { label: "Por Competencias", value: 2 },
      { label: "Por Objetivos", value: 3 },
    ],
    companies: [
      { label: "Empresa 1", value: 1 },
      { label: "Empresa 2", value: 2 },
    ],
    subsidiaries: [
      { label: "Sucursal 1", value: 1, companyId: 1 },
      { label: "Sucursal 2", value: 2, companyId: 1 },
    ],
    departments: [
      { label: "Departamento 1", value: 1, subsidiaryId: 1 },
      { label: "Departamento 2", value: 2, subsidiaryId: 1 },
    ],
    sections: [
      { label: "Sección 1", value: 1, departmentId: 1 },
      { label: "Sección 2", value: 2, departmentId: 1 },
    ],
  }

  const handleFiltersChange = (newFilters: EvaluacionFiltersType) => {
    setFilters(newFilters)
    setSearchTerm(newFilters.searchTerm)
    // Aquí se podría hacer una llamada a la API para filtrar las evaluaciones
    console.log("Filtros aplicados:", newFilters)
  }

  return (
    <div className="mx-auto px-4">
      <PageHeader
        title="Evaluaciones Desempeño"
        description="Gestiona y programa las evaluaciones de desempeño de tus empleados"
        backButton={{
          href: "/",
          label: "Volver"
        }}
        secondaryActions={[
          {
            label: "Configuración",
            onClick: () => setShowConfigModal(true),
            icon: Settings,
            variant: "outline"
          }
        ]}
        primaryAction={{
          label: "Nueva Evaluación",
          onClick: () => setShowNuevaEvaluacionModal(true),
          icon: Plus
        }}
      />

      <EvaluacionHeader 
        showConfigModal={showConfigModal}
        setShowConfigModal={setShowConfigModal}
        showNuevaEvaluacionModal={showNuevaEvaluacionModal}
        setShowNuevaEvaluacionModal={setShowNuevaEvaluacionModal}
      />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <EvaluacionStats />
      </div>
      <div className="mt-6">
        <EvaluacionFilters 
          onSearchChange={setSearchTerm}
          onFiltersChange={handleFiltersChange}
          filtersData={filtersData}
        />
      </div>
      <div className="mt-6 bg-white rounded-lg shadow">
        <EvaluacionTabs searchTerm={searchTerm} />
      </div>
    </div>
  )
}
