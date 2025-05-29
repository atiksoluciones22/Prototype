"use client"

import { Card, CardContent } from "@/components/ui/card"
import { FileText, Users, CheckCircle, BarChart } from "lucide-react"

export default function PruebasPsicometricasStats() {
  // En un caso real, estos datos vendrían de una API
  const stats = {
    totalPruebas: 12,
    pruebasActivas: 8,
    evaluacionesCompletadas: 87,
    promedioCalificacion: 82,
  }

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
      <Card className="border shadow-sm">
        <CardContent className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Total Pruebas</p>
              <h3 className="text-3xl font-bold">{stats.totalPruebas}</h3>
            </div>
            <div className="rounded-full p-2 bg-blue-50">
              <FileText className="h-5 w-5 text-blue-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border shadow-sm">
        <CardContent className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Pruebas Activas</p>
              <h3 className="text-3xl font-bold">{stats.pruebasActivas}</h3>
            </div>
            <div className="rounded-full p-2 bg-amber-50">
              <CheckCircle className="h-5 w-5 text-amber-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border shadow-sm">
        <CardContent className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Evaluaciones Completadas</p>
              <h3 className="text-3xl font-bold">{stats.evaluacionesCompletadas}</h3>
            </div>
            <div className="rounded-full p-2 bg-green-50">
              <Users className="h-5 w-5 text-green-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border shadow-sm">
        <CardContent className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">Promedio Calificación</p>
              <h3 className="text-3xl font-bold">{stats.promedioCalificacion}%</h3>
            </div>
            <div className="rounded-full p-2 bg-purple-50">
              <BarChart className="h-5 w-5 text-purple-600" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
