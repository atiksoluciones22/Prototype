import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function EvaluacionObjetivosTabs() {
  return (
    <Tabs defaultValue="activos" className="w-full">
      <TabsList className="grid w-full grid-cols-4 mb-4">
        <TabsTrigger value="activos">Activos</TabsTrigger>
        <TabsTrigger value="pendientes">Pendientes</TabsTrigger>
        <TabsTrigger value="completados">Completados</TabsTrigger>
        <TabsTrigger value="vencidos">Vencidos</TabsTrigger>
      </TabsList>
      <TabsContent value="activos" className="space-y-4">
        <div className="text-sm text-muted-foreground">Mostrando objetivos activos</div>
      </TabsContent>
      <TabsContent value="pendientes" className="space-y-4">
        <div className="text-sm text-muted-foreground">Mostrando objetivos pendientes</div>
      </TabsContent>
      <TabsContent value="completados" className="space-y-4">
        <div className="text-sm text-muted-foreground">Mostrando objetivos completados</div>
      </TabsContent>
      <TabsContent value="vencidos" className="space-y-4">
        <div className="text-sm text-muted-foreground">Mostrando objetivos vencidos</div>
      </TabsContent>
    </Tabs>
  )
}
