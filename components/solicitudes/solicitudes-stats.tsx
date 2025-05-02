"use client"

import { useState } from "react"
import { Clock, CheckCircle, BarChart2, FileText, AlertTriangle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

// Datos de ejemplo
const statsData = [
  {
    title: "Total Solicitudes",
    value: 124,
    icon: FileText,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    percentage: 18.5,
    trend: "up",
  },
  {
    title: "Pendientes",
    value: 28,
    icon: Clock,
    color: "text-amber-500",
    bgColor: "bg-amber-50",
    percentage: 12.3,
    trend: "up",
  },
  {
    title: "Aprobadas",
    value: 86,
    icon: CheckCircle,
    color: "text-green-500",
    bgColor: "bg-green-50",
    percentage: 5.2,
    trend: "up",
  },
  {
    title: "Rechazadas",
    value: 10,
    icon: AlertTriangle,
    color: "text-red-500",
    bgColor: "bg-red-50",
    percentage: 3.1,
    trend: "down",
  },
]

export default function SolicitudesStats() {
  const [stats, setStats] = useState(statsData)
  const [showStatsDetail, setShowStatsDetail] = useState(false)
  const [selectedStat, setSelectedStat] = useState<string | null>(null)

  const handleStatClick = (title: string) => {
    setSelectedStat(title)
    setShowStatsDetail(true)
  }

  // Datos detallados para el modal (simulados)
  const getDetailedStats = (title: string) => {
    const monthlyData = [
      { month: "Enero", value: 10 },
      { month: "Febrero", value: 15 },
      { month: "Marzo", value: 8 },
      { month: "Abril", value: 12 },
      { month: "Mayo", value: 20 },
      { month: "Junio", value: 18 },
    ]

    const departmentData = [
      { department: "Recepción", value: 8 },
      { department: "Mantenimiento", value: 12 },
      { department: "Restaurante", value: 15 },
      { department: "Spa", value: 5 },
      { department: "Atención al Cliente", value: 10 },
      { department: "Administración", value: 7 },
    ]

    return { monthlyData, departmentData }
  }

  return (
    <>
     <div className="overflow-x-auto sm:overflow-visible">
  <div className="flex sm:grid sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 min-w-max sm:min-w-0">
    {stats.map((stat) => (
      <Card
        key={stat.title}
        className="min-w-[240px] sm:min-w-0 border shadow-sm hover:shadow-md transition-shadow duration-200 bg-white"
      >
        <CardContent className="p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">{stat.title}</p>
              <p className="text-xl sm:text-2xl font-semibold">{stat.value}</p>
            </div>
            <div
              className={`h-10 w-10 sm:h-12 sm:w-12 rounded-full ${stat.bgColor} flex items-center justify-center ${stat.color}`}
            >
              <stat.icon className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
          </div>
        </CardContent>
      </Card>
    ))}
  </div>
</div>

      <Dialog open={showStatsDetail} onOpenChange={setShowStatsDetail}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <BarChart2 className="h-5 w-5" />
              Estadísticas detalladas: {selectedStat}
            </DialogTitle>
          </DialogHeader>

          {selectedStat && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-medium mb-2">Evolución mensual</h3>
                <div className="bg-gray-50 p-4 rounded-md">
                  <div className="h-40 flex items-end justify-between gap-2">
                    {getDetailedStats(selectedStat).monthlyData.map((item) => (
                      <div key={item.month} className="flex flex-col items-center flex-1">
                        <div
                          className="w-full bg-blue-500 rounded-t-sm"
                          style={{ height: `${(item.value / 20) * 100}%` }}
                        ></div>
                        <span className="text-xs mt-1">{item.month.substring(0, 3)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-2">Por departamento</h3>
                <div className="space-y-2">
                  {getDetailedStats(selectedStat).departmentData.map((item) => (
                    <div key={item.department} className="flex items-center">
                      <span className="text-xs w-24">{item.department}</span>
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500" style={{ width: `${(item.value / 15) * 100}%` }}></div>
                      </div>
                      <span className="text-xs ml-2 w-6 text-right">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
