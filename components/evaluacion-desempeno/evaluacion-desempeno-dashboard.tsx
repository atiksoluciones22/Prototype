"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Activity, Users, Target, Clock, CheckCircle2 } from "lucide-react"

export function EvaluacionDesempenoDashboard() {
  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Evaluaciones Pendientes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">+5% respecto al mes anterior</p>
          </CardContent>
          <CardFooter className="border-t px-4 py-3">
            <Link href="/evaluacion-desempeno/pendientes" className="text-xs text-blue-500 hover:underline">
              Ver todas las evaluaciones pendientes
            </Link>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Evaluaciones Activas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">18</div>
            <p className="text-xs text-muted-foreground">+12% respecto al mes anterior</p>
          </CardContent>
          <CardFooter className="border-t px-4 py-3">
            <Link href="/evaluacion-desempeno/activas" className="text-xs text-blue-500 hover:underline">
              Ver todas las evaluaciones activas
            </Link>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Evaluaciones Finalizadas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">42</div>
            <p className="text-xs text-muted-foreground">+8% respecto al mes anterior</p>
          </CardContent>
          <CardFooter className="border-t px-4 py-3">
            <Link href="/evaluacion-desempeno/finalizadas" className="text-xs text-blue-500 hover:underline">
              Ver todas las evaluaciones finalizadas
            </Link>
          </CardFooter>
        </Card>
      </div>

      <Tabs defaultValue="tipos" className="space-y-4">
        <TabsList>
          <TabsTrigger value="tipos">Tipos de Evaluación</TabsTrigger>
          <TabsTrigger value="recientes">Evaluaciones Recientes</TabsTrigger>
          <TabsTrigger value="calendario">Calendario</TabsTrigger>
        </TabsList>

        <TabsContent value="tipos" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Evaluación 360°</CardTitle>
                  <Users className="h-5 w-5 text-blue-500" />
                </div>
                <CardDescription>Evaluación integral desde múltiples perspectivas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <Clock className="mr-1 h-4 w-4 text-amber-500" />
                    <span>Pendientes: 8</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle2 className="mr-1 h-4 w-4 text-green-500" />
                    <span>Completadas: 15</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href="/evaluacion-desempeno/360">Ver Evaluaciones 360°</Link>
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Por Competencia</CardTitle>
                  <Activity className="h-5 w-5 text-purple-500" />
                </div>
                <CardDescription>Evaluación basada en habilidades y competencias</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <Clock className="mr-1 h-4 w-4 text-amber-500" />
                    <span>Pendientes: 10</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle2 className="mr-1 h-4 w-4 text-green-500" />
                    <span>Completadas: 12</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href="/evaluacion-desempeno/competencia">Ver Evaluaciones por Competencia</Link>
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Por Objetivos</CardTitle>
                  <Target className="h-5 w-5 text-red-500" />
                </div>
                <CardDescription>Evaluación basada en metas y resultados</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <Clock className="mr-1 h-4 w-4 text-amber-500" />
                    <span>Pendientes: 6</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle2 className="mr-1 h-4 w-4 text-green-500" />
                    <span>Completadas: 15</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full">
                  <Link href="/evaluacion-desempeno/objetivos">Ver Evaluaciones por Objetivos</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="recientes">
          <Card>
            <CardHeader>
              <CardTitle>Evaluaciones Recientes</CardTitle>
              <CardDescription>Últimas evaluaciones creadas o modificadas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <div className="font-medium">Evaluación 360° - Juan Pérez</div>
                    <div className="text-sm text-muted-foreground">Creada hace 2 días</div>
                  </div>
                  <div className="flex items-center">
                    <span className="mr-2 rounded-full bg-amber-100 px-2 py-1 text-xs font-medium text-amber-800">
                      Pendiente
                    </span>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/evaluacion-desempeno/360/ev-001">Ver</Link>
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <div className="font-medium">Competencias - María Rodríguez</div>
                    <div className="text-sm text-muted-foreground">Actualizada hace 3 días</div>
                  </div>
                  <div className="flex items-center">
                    <span className="mr-2 rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800">
                      Completada
                    </span>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/evaluacion-desempeno/competencia/ev-002">Ver</Link>
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <div className="font-medium">Objetivos - Carlos Jiménez</div>
                    <div className="text-sm text-muted-foreground">Creada hace 5 días</div>
                  </div>
                  <div className="flex items-center">
                    <span className="mr-2 rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800">
                      Activa
                    </span>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/evaluacion-desempeno/objetivos/ev-003">Ver</Link>
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Evaluación 360° - Ana Martínez</div>
                    <div className="text-sm text-muted-foreground">Actualizada hace 1 semana</div>
                  </div>
                  <div className="flex items-center">
                    <span className="mr-2 rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800">
                      Completada
                    </span>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/evaluacion-desempeno/360/ev-004">Ver</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                Ver todas las evaluaciones
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="calendario">
          <Card>
            <CardHeader>
              <CardTitle>Calendario de Evaluaciones</CardTitle>
              <CardDescription>Próximas evaluaciones programadas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <div className="font-medium">15/03/2025</div>
                    <div className="text-sm text-muted-foreground">Evaluación 360° - Equipo de Ventas</div>
                  </div>
                  <Button variant="outline" size="sm">
                    Ver detalles
                  </Button>
                </div>

                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <div className="font-medium">22/03/2025</div>
                    <div className="text-sm text-muted-foreground">
                      Evaluación por Competencias - Departamento de TI
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Ver detalles
                  </Button>
                </div>

                <div className="flex items-center justify-between border-b pb-4">
                  <div>
                    <div className="font-medium">01/04/2025</div>
                    <div className="text-sm text-muted-foreground">Evaluación por Objetivos - Gerentes</div>
                  </div>
                  <Button variant="outline" size="sm">
                    Ver detalles
                  </Button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">15/04/2025</div>
                    <div className="text-sm text-muted-foreground">Evaluación 360° - Nuevos empleados</div>
                  </div>
                  <Button variant="outline" size="sm">
                    Ver detalles
                  </Button>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                Ver calendario completo
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
