"use client"

import { useState } from "react"
import { Clock, Calendar, BarChart2, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface SolicitudIndicadoresProps {
  id: string
}

export default function SolicitudIndicadores({ id }: SolicitudIndicadoresProps) {
  const [showDetailDialog, setShowDetailDialog] = useState(false)
  const [activeTab, setActiveTab] = useState("tiempo")

  // Datos de ejemplo - En una aplicación real, estos datos vendrían de una API
  const indicadores = {
    tiempoAtencion: {
      dias: 2,
      promedio: 3,
      historico: [4, 3, 2, 3, 5, 2],
    },
    cantidadSolicitudes: {
      mes: 4,
      promedio: 2,
      historico: [1, 3, 2, 4, 3, 4],
    },
    tendencias: {
      aprobacion: 85,
      rechazo: 15,
      tiempoPromedio: [2.5, 3.2, 2.8, 3.0, 2.2, 2.0],
    },
  }

  const renderDetailContent = () => {
    switch (activeTab) {
      case "tiempo":
        return (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium mb-2">Tiempo de atención (días)</h3>
              <div className="bg-gray-50 p-4 rounded-md">
                <div className="h-40 flex items-end justify-between gap-2">
                  {indicadores.tiempoAtencion.historico.map((valor, index) => (
                    <div key={index} className="flex flex-col items-center flex-1">
                      <div
                        className="w-full bg-blue-500 rounded-t-sm"
                        style={{ height: `${(valor / 5) * 100}%` }}
                      ></div>
                      <span className="text-xs mt-1">M-{index + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">Últimos 6 meses</p>
            </div>

            <div>
              <h3 className="text-sm font-medium mb-2">Comparativa con promedio</h3>
              <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-md">
                <div className="flex-1">
                  <p className="text-xs text-gray-500 mb-1">Esta solicitud</p>
                  <div className="flex items-center">
                    <div
                      className="h-6 bg-blue-500 rounded-sm"
                      style={{ width: `${(indicadores.tiempoAtencion.dias / 5) * 100}%` }}
                    ></div>
                    <span className="ml-2 text-sm font-medium">{indicadores.tiempoAtencion.dias} días</span>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500 mb-1">Promedio</p>
                  <div className="flex items-center">
                    <div
                      className="h-6 bg-gray-300 rounded-sm"
                      style={{ width: `${(indicadores.tiempoAtencion.promedio / 5) * 100}%` }}
                    ></div>
                    <span className="ml-2 text-sm font-medium">{indicadores.tiempoAtencion.promedio} días</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      case "cantidad":
        return (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium mb-2">Solicitudes por mes</h3>
              <div className="bg-gray-50 p-4 rounded-md">
                <div className="h-40 flex items-end justify-between gap-2">
                  {indicadores.cantidadSolicitudes.historico.map((valor, index) => (
                    <div key={index} className="flex flex-col items-center flex-1">
                      <div
                        className="w-full bg-green-500 rounded-t-sm"
                        style={{ height: `${(valor / 5) * 100}%` }}
                      ></div>
                      <span className="text-xs mt-1">M-{index + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">Últimos 6 meses</p>
            </div>

            <div>
              <h3 className="text-sm font-medium mb-2">Distribución por tipo</h3>
              <div className="space-y-2">
                <div className="flex items-center">
                  <span className="text-xs w-24">Vacaciones</span>
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500" style={{ width: "45%" }}></div>
                  </div>
                  <span className="text-xs ml-2 w-6 text-right">45%</span>
                </div>
                <div className="flex items-center">
                  <span className="text-xs w-24">Permisos</span>
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500" style={{ width: "30%" }}></div>
                  </div>
                  <span className="text-xs ml-2 w-6 text-right">30%</span>
                </div>
                <div className="flex items-center">
                  <span className="text-xs w-24">Licencias</span>
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500" style={{ width: "15%" }}></div>
                  </div>
                  <span className="text-xs ml-2 w-6 text-right">15%</span>
                </div>
                <div className="flex items-center">
                  <span className="text-xs w-24">Otros</span>
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gray-500" style={{ width: "10%" }}></div>
                  </div>
                  <span className="text-xs ml-2 w-6 text-right">10%</span>
                </div>
              </div>
            </div>
          </div>
        )
      case "tendencias":
        return (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium mb-2">Tasa de aprobación</h3>
              <div className="bg-gray-50 p-4 rounded-md">
                <div className="flex justify-center items-center">
                  <div className="relative w-32 h-32">
                    <svg viewBox="0 0 36 36" className="w-full h-full">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#eee"
                        strokeWidth="3"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#4ade80"
                        strokeWidth="3"
                        strokeDasharray={`${indicadores.tendencias.aprobacion}, 100`}
                      />
                    </svg>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                      <div className="text-2xl font-bold">{indicadores.tendencias.aprobacion}%</div>
                      <div className="text-xs text-gray-500">Aprobación</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium mb-2">Evolución tiempo de atención</h3>
              <div className="bg-gray-50 p-4 rounded-md">
                <div className="h-40 relative">
                  <div className="absolute inset-0 flex items-end">
                    {indicadores.tendencias.tiempoPromedio.map((valor, index, array) => {
                      const nextValue = array[index + 1]
                      if (nextValue === undefined) return null

                      return (
                        <div key={index} className="flex-1 h-full flex items-end">
                          <div className="w-full flex items-end">
                            <div
                              className="w-2 bg-blue-500 rounded-t-sm mx-auto"
                              style={{ height: `${(valor / 5) * 100}%` }}
                            ></div>
                            {index < array.length - 1 && (
                              <div
                                className="flex-1 border-t-2 border-blue-500 relative"
                                style={{
                                  transform: `rotate(${Math.atan2((nextValue - valor) * 20, 40)}rad)`,
                                  transformOrigin: "0 50%",
                                  top: `${-((valor / 5) * 100)}%`,
                                }}
                              ></div>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
                <div className="flex justify-between mt-2">
                  {indicadores.tendencias.tiempoPromedio.map((_, index) => (
                    <span key={index} className="text-xs">
                      M-{index + 1}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">Últimos 6 meses</p>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <>
      <Card className="hover:shadow-md transition-shadow duration-200">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-lg">Indicadores</CardTitle>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => setShowDetailDialog(true)}>
                    <BarChart2 className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Ver detalles</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-blue-600" />
              <h4 className="text-sm font-medium">Tiempo de Atención</h4>
            </div>
            <p className="text-sm text-gray-500">
              {indicadores.tiempoAtencion.dias} días (promedio: {indicadores.tiempoAtencion.promedio} días)
            </p>
            <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500"
                style={{
                  width: `${Math.min(100, (indicadores.tiempoAtencion.dias / indicadores.tiempoAtencion.promedio) * 100)}%`,
                }}
              ></div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="h-4 w-4 text-blue-600" />
              <h4 className="text-sm font-medium">Cantidad de Solicitudes</h4>
            </div>
            <p className="text-sm text-gray-500">
              {indicadores.cantidadSolicitudes.mes} en el último mes (promedio:{" "}
              {indicadores.cantidadSolicitudes.promedio})
            </p>
            <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-500"
                style={{
                  width: `${Math.min(100, (indicadores.cantidadSolicitudes.mes / (indicadores.cantidadSolicitudes.promedio * 2)) * 100)}%`,
                }}
              ></div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-4 w-4 text-blue-600" />
              <h4 className="text-sm font-medium">Tasa de Aprobación</h4>
            </div>
            <p className="text-sm text-gray-500">{indicadores.tendencias.aprobacion}% de solicitudes aprobadas</p>
            <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500" style={{ width: `${indicadores.tendencias.aprobacion}%` }}></div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <BarChart2 className="h-5 w-5" />
              Indicadores detallados
            </DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="tiempo" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-4">
              <TabsTrigger value="tiempo">Tiempo de atención</TabsTrigger>
              <TabsTrigger value="cantidad">Cantidad</TabsTrigger>
              <TabsTrigger value="tendencias">Tendencias</TabsTrigger>
            </TabsList>

            {renderDetailContent()}
          </Tabs>
        </DialogContent>
      </Dialog>
    </>
  )
}
