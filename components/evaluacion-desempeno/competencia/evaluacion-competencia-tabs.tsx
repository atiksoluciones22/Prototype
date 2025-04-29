import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function EvaluacionCompetenciaTabs() {
  return (
    <Tabs defaultValue="activas" className="w-full">
      <TabsList className="grid w-full grid-cols-3 mb-4">
        <TabsTrigger value="activas">Activas</TabsTrigger>
        <TabsTrigger value="pendientes">Pendientes</TabsTrigger>
        <TabsTrigger value="completadas">Completadas</TabsTrigger>
      </TabsList>
      <TabsContent value="activas" className="space-y-4">
        <div className="text-sm text-muted-foreground">Mostrando evaluaciones activas</div>
      </TabsContent>
      <TabsContent value="pendientes" className="space-y-4">
        <div className="text-sm text-muted-foreground">Mostrando evaluaciones pendientes</div>
      </TabsContent>
      <TabsContent value="completadas" className="space-y-4">
        <div className="text-sm text-muted-foreground">Mostrando evaluaciones completadas</div>
      </TabsContent>
    </Tabs>
  )
}
