"use client"

import { PageHeader } from "@/components/ui/page-header"
import { DetalleEvaluacion } from "@/components/evaluacion/detalle-evaluacion"

export default function DetalleEvaluacionPage({ params }: { params: { id: string } }) {
  return (
    <div className="container mx-auto px-4 py-6">
      <PageHeader
        title="Detalle de Evaluación"
        backButton={{
          href: "/evaluacion",
          label: "Volver"
        }}
      />

      <DetalleEvaluacion id={params.id} />
    </div>
  )
}
