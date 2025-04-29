"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { FileText, MessageSquare, Save, TrendingUp, BarChart3, Target } from "lucide-react"
import { FormularioEvaluacion } from "./formulario-evaluacion"
import { ResultadosEvaluacion } from "./resultados-evaluacion"
import { HistoricoEvaluacion } from "./historico-evaluacion"
import { ProgresoEvaluacion } from "./progreso-evaluacion"

// Datos de ejemplo
const evaluacionesData = {
  "1": {
    id: "1",
    tipo: "Evaluación 360",
    empleado: "Roberto Sánchez",
    departamento: "Atención al Cliente",
    sucursal: "Central",
    ubicacion: "Piso 2",
    unidad: "Servicio",
    puesto: "Supervisor de Atención al Cliente",
    fecha: "20/03/2023",
    periodo: "Primer Trimestre 2023",
    evaluador: "Carlos Méndez",
    estado: "Pendiente",
  },
  "2": {
    id: "2",
    tipo: "Evaluación 360",
    empleado: "Diana Torres",
    departamento: "Recepción",
    sucursal: "Norte",
    ubicacion: "Lobby",
    unidad: "Atención",
    puesto: "Recepcionista",
    fecha: "22/03/2023",
    periodo: "Primer Trimestre 2023",
    evaluador: "María López",
    estado: "Pendiente",
  },
  "3": {
    id: "3",
    tipo: "Evaluación 360",
    empleado: "Carlos Méndez",
    departamento: "Restaurante",
    sucursal: "Central",
    ubicacion: "Piso 1",
    unidad: "Alimentos",
    puesto: "Chef Ejecutivo",
    fecha: "15/02/2023",
    periodo: "Primer Trimestre 2023",
    evaluador: "Javier Rodríguez",
    estado: "Finalizada",
  },
  "4": {
    id: "4",
    tipo: "Evaluación 360",
    empleado: "Ana Jiménez",
    departamento: "Limpieza",
    sucursal: "Sur",
    ubicacion: "Todos los pisos",
    unidad: "Mantenimiento",
    puesto: "Supervisora de Limpieza",
    fecha: "10/02/2023",
    periodo: "Primer Trimestre 2023",
    evaluador: "Patricia Morales",
    estado: "Finalizada",
  },
  "5": {
    id: "5",
    tipo: "Por Competencias",
    empleado: "Luis Ramírez",
    departamento: "Recursos Humanos",
    sucursal: "Central",
    ubicacion: "Piso 3",
    unidad: "Selección",
    puesto: "Analista de RRHH",
    fecha: "25/03/2023",
    periodo: "Primer Trimestre 2023",
    evaluador: "Supervisor",
    estado: "Pendiente",
  },
  "6": {
    id: "6",
    tipo: "Por Competencias",
    empleado: "María González",
    departamento: "Contabilidad",
    sucursal: "Central",
    ubicacion: "Piso 4",
    unidad: "Finanzas",
    puesto: "Contadora",
    fecha: "18/03/2023",
    periodo: "Primer Trimestre 2023",
    evaluador: "Auto-evaluación",
    estado: "Finalizada",
  },
  "7": {
    id: "7",
    tipo: "Por Objetivos",
    empleado: "Javier López",
    departamento: "Ventas",
    sucursal: "Norte",
    ubicacion: "Piso 1",
    unidad: "Corporativo",
    puesto: "Gerente de Ventas",
    fecha: "30/03/2023",
    periodo: "Primer Trimestre 2023",
    evaluador: "Trimestral",
    estado: "Pendiente",
  },
  "8": {
    id: "8",
    tipo: "Por Objetivos",
    empleado: "Patricia Morales",
    departamento: "Marketing",
    sucursal: "Central",
    ubicacion: "Piso 3",
    unidad: "Digital",
    puesto: "Coordinadora de Marketing",
    fecha: "05/03/2023",
    periodo: "Primer Trimestre 2023",
    evaluador: "Mensual",
    estado: "Finalizada",
  },
}

interface DetalleEvaluacionProps {
  id: string
}

export function DetalleEvaluacion({ id }: DetalleEvaluacionProps) {
  const [activeTab, setActiveTab] = useState("evaluacion")
  const evaluacionData = evaluacionesData[id as keyof typeof evaluacionesData]

  if (!evaluacionData) {
    return <div>Evaluación no encontrada</div>
  }

  const getTipoIcon = () => {
    switch (evaluacionData.tipo) {
      case "Evaluación 360":
        return <TrendingUp className="h-5 w-5 text-purple-600 dark:text-purple-400" />
      case "Por Competencias":
        return <BarChart3 className="h-5 w-5 text-purple-600 dark:text-purple-400" />
      case "Por Objetivos":
        return <Target className="h-5 w-5 text-purple-600 dark:text-purple-400" />
      default:
        return <TrendingUp className="h-5 w-5 text-purple-600 dark:text-purple-400" />
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-purple-50 flex items-center justify-center dark:bg-purple-950">
                  {getTipoIcon()}
                </div>
                <div>
                  <h2 className="text-xl font-semibold">{evaluacionData.tipo}</h2>
                  <p className="text-muted-foreground">
                    {evaluacionData.empleado} • {evaluacionData.departamento}
                  </p>
                </div>
              </div>
              <Badge
                variant="outline"
                className={
                  evaluacionData.estado === "Pendiente"
                    ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                    : "bg-green-50 text-green-700 border-green-200"
                }
              >
                {evaluacionData.estado}
              </Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
              <div>
                <p className="text-sm text-muted-foreground">Fecha de Evaluación</p>
                <p className="font-medium">{evaluacionData.fecha}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Periodo</p>
                <p className="font-medium">{evaluacionData.periodo}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Puesto</p>
                <p className="font-medium">{evaluacionData.puesto}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Evaluador</p>
                <p className="font-medium">{evaluacionData.evaluador}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="evaluacion" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="evaluacion">Evaluación</TabsTrigger>
            <TabsTrigger value="resultados">Resultados</TabsTrigger>
            <TabsTrigger value="historico">Histórico</TabsTrigger>
          </TabsList>

          <TabsContent value="evaluacion" className="mt-4">
            <FormularioEvaluacion />
          </TabsContent>

          <TabsContent value="resultados" className="mt-4">
            <ResultadosEvaluacion />
          </TabsContent>

          <TabsContent value="historico" className="mt-4">
            <HistoricoEvaluacion />
          </TabsContent>
        </Tabs>
      </div>

      <div>
        <Card className="mb-6">
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-4">Acciones</h3>
            <div className="space-y-3">
              <Button className="w-full flex items-center gap-2 justify-center">
                <Save className="h-4 w-4" />
                Guardar Evaluación
              </Button>
              <Button variant="outline" className="w-full flex items-center gap-2 justify-center">
                <MessageSquare className="h-4 w-4" />
                Añadir Comentarios
              </Button>
              <Button variant="outline" className="w-full flex items-center gap-2 justify-center">
                <FileText className="h-4 w-4" />
                Exportar PDF
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-4">Progreso de Evaluación</h3>
            <ProgresoEvaluacion />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
