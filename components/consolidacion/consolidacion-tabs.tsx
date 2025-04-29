"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ConsolidacionImpositiva from "./consolidacion-impositiva"
import ConsolidacionCandidatos from "./consolidacion-candidatos"
import ConsolidacionEmpleados from "./consolidacion-empleados"
import ConsolidacionNominas from "./consolidacion-nominas"
import ConsolidacionDetallesImpositivos from "./consolidacion-detalles-impositivos"
import { useState } from "react"

interface ConsolidacionTabsProps {
  defaultTab?: string
}

export default function ConsolidacionTabs({ defaultTab = "impositiva" }: ConsolidacionTabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab)

  // Estilo personalizado para el tab activo
  const customTabStyle = `
    .data-\\[state\\=active\\]\\:bg-background[data-state="active"] {
      background-color: #ffffff;
    }
  `

  return (
    <Tabs defaultValue={defaultTab} onValueChange={setActiveTab} className="w-full">
      <style>{customTabStyle}</style>
      <TabsList className="grid w-full grid-cols-5">
        <TabsTrigger value="impositiva">Información Impositiva</TabsTrigger>
        <TabsTrigger value="candidatos">Candidatos Reclutamiento</TabsTrigger>
        <TabsTrigger value="empleados">Empleados General</TabsTrigger>
        <TabsTrigger value="nominas">Nóminas</TabsTrigger>
        <TabsTrigger value="detalles">Detalles Impositivos</TabsTrigger>
      </TabsList>
      <TabsContent value="impositiva" className="mt-6">
        <ConsolidacionImpositiva />
      </TabsContent>
      <TabsContent value="candidatos">
        <ConsolidacionCandidatos />
      </TabsContent>
      <TabsContent value="empleados">
        <ConsolidacionEmpleados />
      </TabsContent>
      <TabsContent value="nominas">
        <ConsolidacionNominas />
      </TabsContent>
      <TabsContent value="detalles">
        <ConsolidacionDetallesImpositivos />
      </TabsContent>
    </Tabs>
  )
}
