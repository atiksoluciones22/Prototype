"use client"

import { Button } from "@/components/ui/button"
import { PlusCircle, Download, Calendar } from "lucide-react"

export function EvaluacionCompetenciaHeader() {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Evaluaciones por Competencia</h1>
        <p className="text-muted-foreground">Gestiona las evaluaciones por competencia de los empleados</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm" className="h-9">
          <Calendar className="mr-2 h-4 w-4" />
          Ver Calendario
        </Button>
        <Button variant="outline" size="sm" className="h-9">
          <Download className="mr-2 h-4 w-4" />
          Exportar
        </Button>
        <Button size="sm" className="h-9">
          <PlusCircle className="mr-2 h-4 w-4" />
          Diseñar Prueba
        </Button>
      </div>
    </div>
  )
}
