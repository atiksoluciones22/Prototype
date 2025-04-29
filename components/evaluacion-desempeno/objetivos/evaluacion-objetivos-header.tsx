import { Button } from "@/components/ui/button"
import { PlusCircle, Filter, Download } from "lucide-react"

export function EvaluacionObjetivosHeader() {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Evaluación por Objetivos</h1>
        <p className="text-muted-foreground">
          Gestione las evaluaciones basadas en objetivos y metas para sus colaboradores
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          <Filter className="h-4 w-4 mr-2" />
          Filtrar
        </Button>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Exportar
        </Button>
        <Button size="sm">
          <PlusCircle className="h-4 w-4 mr-2" />
          Nuevo Objetivo
        </Button>
      </div>
    </div>
  )
}
