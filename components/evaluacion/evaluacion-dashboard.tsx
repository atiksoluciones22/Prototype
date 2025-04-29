"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Activity, Users, Target, BarChart2, Calendar, Clock, CheckCircle2, PlusCircle } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export function EvaluacionDesempenoDashboard() {
  return (
    <Tabs defaultValue="overview" className="space-y-4">
      <TabsList>
        <TabsTrigger value="overview">Resumen</TabsTrigger>
        <TabsTrigger value="analytics">Analítica</TabsTrigger>
        <TabsTrigger value="reports">Reportes</TabsTrigger>
        <TabsTrigger value="calendar">Calendario</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Evaluaciones 360°</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24 evaluaciones</div>
              <p className="text-xs text-muted-foreground">8 pendientes, 12 activas, 4 finalizadas</p>
            </CardContent>
            <CardFooter>
              <Link href="/evaluacion/360" passHref>
                <Button variant="outline" className="w-full">
                  Ver Evaluaciones 360°
                </Button>
              </Link>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Evaluaciones por Competencia</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">36 evaluaciones</div>
              <p className="text-xs text-muted-foreground">15 pendientes, 18 activas, 3 finalizadas</p>
            </CardContent>
            <CardFooter>
              <Link href="/evaluacion/competencia" passHref>
                <Button variant="outline" className="w-full">
                  Ver Evaluaciones por Competencia
                </Button>
              </Link>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Evaluaciones por Objetivos</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">18 evaluaciones</div>
              <p className="text-xs text-muted-foreground">5 pendientes, 10 activas, 3 finalizadas</p>
            </CardContent>
            <CardFooter>
              <Link href="/evaluacion/objetivos" passHref>
                <Button variant="outline" className="w-full">
                  Ver Evaluaciones por Objetivos
                </Button>
              </Link>
            </CardFooter>
          </Card>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card className="col-span-2">
            <CardHeader>
              <CardTitle>Evaluaciones Recientes</CardTitle>
              <CardDescription>Últimas evaluaciones creadas o modificadas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="mr-4 rounded-full p-2 bg-blue-100">
                    <Activity className="h-4 w-4 text-blue-700" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">Evaluación 360° - Juan Pérez</p>
                    <p className="text-sm text-muted-foreground">Creada hace 2 horas</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-amber-100 text-amber-800 hover:bg-amber-100">
                      Activa
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="mr-4 rounded-full p-2 bg-purple-100">
                    <Users className="h-4 w-4 text-purple-700" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">Evaluación por Competencia - María González</p>
                    <p className="text-sm text-muted-foreground">Modificada ayer</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-green-100 text-green-800 hover:bg-green-100">
                      Finalizada
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="mr-4 rounded-full p-2 bg-orange-100">
                    <Target className="h-4 w-4 text-orange-700" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">Evaluación por Objetivos - Carlos Rodríguez</p>
                    <p className="text-sm text-muted-foreground">Creada hace 3 días</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="bg-blue-100 text-blue-800 hover:bg-blue-100">
                      Pendiente
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Próximas Evaluaciones</CardTitle>
              <CardDescription>Evaluaciones programadas para los próximos días</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="mr-4 rounded-full p-2 bg-blue-100">
                    <Calendar className="h-4 w-4 text-blue-700" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">Evaluación 360° - Equipo de Ventas</p>
                    <p className="text-sm text-muted-foreground">Mañana, 10:00 AM</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="mr-4 rounded-full p-2 bg-purple-100">
                    <Clock className="h-4 w-4 text-purple-700" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">Evaluación por Competencia - Departamento IT</p>
                    <p className="text-sm text-muted-foreground">Viernes, 2:00 PM</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="mr-4 rounded-full p-2 bg-green-100">
                    <CheckCircle2 className="h-4 w-4 text-green-700" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">Evaluación por Objetivos - Gerentes</p>
                    <p className="text-sm text-muted-foreground">Próxima semana, Lunes</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </TabsContent>
      <TabsContent value="analytics" className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card className="col-span-2">
            <CardHeader>
              <CardTitle>Rendimiento por Departamento</CardTitle>
              <CardDescription>Resultados promedio de evaluaciones por departamento</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px] flex items-center justify-center">
              <div className="text-center">
                <BarChart2 className="h-16 w-16 mx-auto text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">Gráfico de rendimiento por departamento</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Estadísticas Generales</CardTitle>
              <CardDescription>Resumen de todas las evaluaciones</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Evaluaciones Completadas</span>
                  <span className="font-medium">78%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full rounded-full" style={{ width: "78%" }}></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Satisfacción</span>
                  <span className="font-medium">92%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="bg-green-500 h-full rounded-full" style={{ width: "92%" }}></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Participación</span>
                  <span className="font-medium">85%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="bg-purple-500 h-full rounded-full" style={{ width: "85%" }}></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </TabsContent>
      <TabsContent value="reports" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Reportes Disponibles</CardTitle>
            <CardDescription>Genera reportes personalizados de las evaluaciones</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <Button variant="outline" className="h-24 flex flex-col items-center justify-center">
                <Activity className="h-8 w-8 mb-2" />
                <span>Reporte 360°</span>
              </Button>
              <Button variant="outline" className="h-24 flex flex-col items-center justify-center">
                <Users className="h-8 w-8 mb-2" />
                <span>Reporte Competencias</span>
              </Button>
              <Button variant="outline" className="h-24 flex flex-col items-center justify-center">
                <Target className="h-8 w-8 mb-2" />
                <span>Reporte Objetivos</span>
              </Button>
              <Button variant="outline" className="h-24 flex flex-col items-center justify-center">
                <BarChart2 className="h-8 w-8 mb-2" />
                <span>Reporte Comparativo</span>
              </Button>
              <Button variant="outline" className="h-24 flex flex-col items-center justify-center">
                <Calendar className="h-8 w-8 mb-2" />
                <span>Reporte Temporal</span>
              </Button>
              <Button variant="outline" className="h-24 flex flex-col items-center justify-center">
                <PlusCircle className="h-8 w-8 mb-2" />
                <span>Reporte Personalizado</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="calendar" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Calendario de Evaluaciones</CardTitle>
            <CardDescription>Visualiza y programa evaluaciones en el calendario</CardDescription>
          </CardHeader>
          <CardContent className="h-[500px] flex items-center justify-center">
            <div className="text-center">
              <Calendar className="h-16 w-16 mx-auto text-muted-foreground" />
              <p className="mt-2 text-sm text-muted-foreground">Vista de calendario de evaluaciones</p>
              <Button className="mt-4">Ver Calendario Completo</Button>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
