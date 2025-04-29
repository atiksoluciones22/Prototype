"use client"

import { Button } from "@/components/ui/button"
import { PlusCircle, Download } from "lucide-react"

export function EvaluacionObjetivosHeader() {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Evaluaciones por Objetivos</h1>
        <p className="text-muted-foreground">Gestiona las evaluaciones por objetivos de los empleados</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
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
