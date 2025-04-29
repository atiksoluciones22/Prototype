"use client"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function Evaluacion360Tabs() {
  return (
    <Tabs defaultValue="pendientes" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="pendientes">Pendientes</TabsTrigger>
        <TabsTrigger value="activas">Activas</TabsTrigger>
        <TabsTrigger value="finalizadas">Finalizadas</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
