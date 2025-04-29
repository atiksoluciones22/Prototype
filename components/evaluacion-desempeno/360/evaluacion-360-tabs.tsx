"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Evaluacion360Table } from "./evaluacion-360-table"
import { Evaluacion360Calendar } from "./evaluacion-360-calendar"
import { Evaluacion360Stats } from "./evaluacion-360-stats"
import { Evaluacion360Filters } from "./evaluacion-360-filters"

export function Evaluacion360Tabs() {
  const [activeTab, setActiveTab] = useState("pendientes")

  return (
    <div className="space-y-6">
      <Evaluacion360Stats />

      <Evaluacion360Filters />

      <Tabs defaultValue="pendientes" className="space-y-4" onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="pendientes">Pendientes</TabsTrigger>
          <TabsTrigger value="activas">Activas</TabsTrigger>
          <TabsTrigger value="finalizadas">Finalizadas</TabsTrigger>
          <TabsTrigger value="calendario">Calendario</TabsTrigger>
        </TabsList>

        <TabsContent value="pendientes">
          <Evaluacion360Table status="pendiente" />
        </TabsContent>

        <TabsContent value="activas">
          <Evaluacion360Table status="activa" />
        </TabsContent>

        <TabsContent value="finalizadas">
          <Evaluacion360Table status="finalizada" />
        </TabsContent>

        <TabsContent value="calendario">
          <Evaluacion360Calendar />
        </TabsContent>
      </Tabs>
    </div>
  )
}
