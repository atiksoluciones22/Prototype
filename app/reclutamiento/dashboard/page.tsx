"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Users,
  Briefcase,
  Calendar,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  PieChart,
} from "lucide-react"
import Link from "next/link"

export default function ReclutamientoDashboard() {
  const [activeTab, setActiveTab] = useState("general")

  // Datos de ejemplo
  const statsData = [
    {
      title: "Candidatos Activos",
      value: 124,
      icon: Users,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      percentage: 18.5,
      trend: "up",
    },
    {
      title: "Vacantes Abiertas",
      value: 28,
      icon: Briefcase,
      color: "text-amber-500",
      bgColor: "bg-amber-50",
      percentage: 12.3,
      trend: "up",
    },
    {
      title: "Entrevistas Programadas",
      value: 42,
      icon: Calendar,
      color: "text-green-500",
      bgColor: "bg-green-50",
      percentage: 5.2,
      trend: "up",
    },
    {
      title: "Contrataciones Recientes",
      value: 15,
      icon: CheckCircle,
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      percentage: 3.1,
      trend: "down",
    },
  ]

  const candidatosRecientes = [
    {
      id: "1",
      nombre: "María Rodríguez",
      iniciales: "MR",
      puesto: "Recepcionista",
      fecha: "18/03/2025",
      estado: "Nuevo",
    },
    {
      id: "2",
      nombre: "Luis Morales",
      iniciales: "LM",
      puesto: "Chef",
      fecha: "17/03/2025",
      estado: "En Proceso",
    },
    {
      id: "3",
      nombre: "Pedro Almonte",
      iniciales: "PA",
      puesto: "Camarero",
      fecha: "16/03/2025",
      estado: "Entrevistado",
    },
    {
      id: "4",
      nombre: "Julia Hernández",
      iniciales: "JH",
      puesto: "Gerente",
      fecha: "15/03/2025",
      estado: "Seleccionado",
    },
    {
      id: "5",
      nombre: "Roberto Sánchez",
      iniciales: "RS",
      puesto: "Mantenimiento",
      fecha: "14/03/2025",
      estado: "Rechazado",
    },
  ]

  const entrevistasProximas = [
    {
      id: "1",
      candidato: "María Rodríguez",
      iniciales: "MR",
      puesto: "Recepcionista",
      fecha: "20/03/2025",
      hora: "09:00 AM",
      entrevistador: "Carlos Méndez",
    },
    {
      id: "2",
      candidato: "Luis Morales",
      iniciales: "LM",
      puesto: "Chef",
      fecha: "21/03/2025",
      hora: "10:30 AM",
      entrevistador: "Ana Jiménez",
    },
    {
      id: "3",
      candidato: "Julia Hernández",
      iniciales: "JH",
      puesto: "Gerente",
      fecha: "22/03/2025",
      hora: "02:00 PM",
      entrevistador: "Miguel Torres",
    },
  ]

  const vacantesActivas = [
    {
      id: "1",
      titulo: "Recepcionista",
      departamento: "Recepción",
      candidatos: 12,
      progreso: 33,
    },
    {
      id: "2",
      titulo: "Chef",
      departamento: "Cocina",
      candidatos: 8,
      progreso: 45,
    },
    {
      id: "3",
      titulo: "Camarero",
      departamento: "Servicio",
      candidatos: 15,
      progreso: 20,
    },
    {
      id: "4",
      titulo: "Técnico de Mantenimiento",
      departamento: "Mantenimiento",
      candidatos: 4,
      progreso: 60,
    },
  ]

  const getBadgeStyles = (estado: string) => {
    switch (estado) {
      case "Nuevo":
        return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800"
      case "En Proceso":
        return "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-300 dark:border-amber-800"
      case "Entrevistado":
        return "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-800"
      case "Seleccionado":
        return "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800"
      case "Rechazado":
        return "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700"
    }
  }

  return (
    <main className="p-6 bg-[#F8F9FC] dark:bg-gray-900 min-h-screen">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Dashboard de Reclutamiento</h1>
          <p className="text-muted-foreground mt-1">Resumen de actividades y métricas de reclutamiento</p>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild>
            <Link href="/reclutamiento">Ver Candidatos</Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {statsData.map((stat) => (
          <Card
            key={stat.title}
            className="border shadow-sm hover:shadow-md transition-shadow duration-200 bg-white dark:bg-gray-800"
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-semibold">{stat.value}</p>
                  <div className="flex items-center mt-1">
                    {stat.trend === "up" ? (
                      <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
                    )}
                    <span className={stat.trend === "up" ? "text-green-500" : "text-red-500"}>{stat.percentage}%</span>
                    <span className="text-muted-foreground text-xs ml-1">vs. mes anterior</span>
                  </div>
                </div>
                <div
                  className={`h-12 w-12 rounded-full ${stat.bgColor} dark:bg-opacity-20 flex items-center justify-center ${stat.color}`}
                >
                  <stat.icon className="h-7 w-7" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card className="lg:col-span-2 bg-white dark:bg-gray-800">
          <CardHeader className="pb-2">
            <CardTitle>Actividad de Reclutamiento</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <Tabs defaultValue={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-4">
                <TabsTrigger value="general">General</TabsTrigger>
                <TabsTrigger value="candidatos">Candidatos</TabsTrigger>
                <TabsTrigger value="vacantes">Vacantes</TabsTrigger>
                <TabsTrigger value="entrevistas">Entrevistas</TabsTrigger>
              </TabsList>
              <TabsContent value="general" className="h-[300px] flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Gráfico de actividad general</p>
                </div>
              </TabsContent>
              <TabsContent value="candidatos" className="h-[300px] flex items-center justify-center">
                <div className="text-center">
                  <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Gráfico de candidatos por estado</p>
                </div>
              </TabsContent>
              <TabsContent value="vacantes" className="h-[300px] flex items-center justify-center">
                <div className="text-center">
                  <Briefcase className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Gráfico de vacantes por departamento</p>
                </div>
              </TabsContent>
              <TabsContent value="entrevistas" className="h-[300px] flex items-center justify-center">
                <div className="text-center">
                  <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Gráfico de entrevistas por semana</p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800">
          <CardHeader className="pb-2">
            <CardTitle>Distribución de Candidatos</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex items-center justify-center h-[300px]">
              <div className="text-center">
                <PieChart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Gráfico de distribución</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="bg-white dark:bg-gray-800">
          <CardHeader className="pb-2">
            <CardTitle>Candidatos Recientes</CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-4">
              {candidatosRecientes.map((candidato) => (
                <div
                  key={candidato.id}
                  className="flex items-center justify-between p-2 border border-gray-100 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-200">
                        {candidato.iniciales}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{candidato.nombre}</p>
                      <p className="text-xs text-muted-foreground">{candidato.puesto}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className={getBadgeStyles(candidato.estado)}>
                    {candidato.estado}
                  </Badge>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4" asChild>
              <Link href="/reclutamiento">Ver todos los candidatos</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800">
          <CardHeader className="pb-2">
            <CardTitle>Entrevistas Próximas</CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-4">
              {entrevistasProximas.map((entrevista) => (
                <div
                  key={entrevista.id}
                  className="flex items-center justify-between p-2 border border-gray-100 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-200">
                        {entrevista.iniciales}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{entrevista.candidato}</p>
                      <p className="text-xs text-muted-foreground">{entrevista.puesto}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">{entrevista.fecha}</p>
                    <p className="text-xs text-muted-foreground">{entrevista.hora}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4" asChild>
              <Link href="/reclutamiento/entrevistas">Ver todas las entrevistas</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800">
          <CardHeader className="pb-2">
            <CardTitle>Vacantes Activas</CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="space-y-4">
              {vacantesActivas.map((vacante) => (
                <div
                  key={vacante.id}
                  className="p-2 border border-gray-100 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium text-sm">{vacante.titulo}</p>
                      <p className="text-xs text-muted-foreground">{vacante.departamento}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{vacante.candidatos}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Progreso</span>
                    <span className="text-xs font-medium">{vacante.progreso}%</span>
                  </div>
                  <Progress value={vacante.progreso} className="h-1 mt-1" />
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4" asChild>
              <Link href="/reclutamiento/vacantes">Ver todas las vacantes</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
