"use client"

import { useState, useEffect } from "react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LayoutGrid, List, Download, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import type { DateRange } from "react-day-picker"
import { useMobile } from "@/hooks/use-mobile"

interface SolicitudesTabsProps {
  onViewChange: (view: "list" | "grid") => void
  onTabChange: (tab: string) => void
  onExport: () => void
  showExportDialog: boolean
  setShowExportDialog: (show: boolean) => void
  currentViewMode?: "list" | "grid"
}

export default function SolicitudesTabs({
  onViewChange,
  onTabChange,
  onExport,
  showExportDialog,
  setShowExportDialog,
  currentViewMode = "list",
}: SolicitudesTabsProps) {
  const isMobile = useMobile()
  const [activeTab, setActiveTab] = useState("todas")
  const [viewMode, setViewMode] = useState<"list" | "grid">(currentViewMode)
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: undefined,
    to: undefined,
  })

  const handleTabChange = (value: string) => {
    setActiveTab(value)
    onTabChange(value)
  }

  const handleViewChange = (view: "list" | "grid") => {
    setViewMode(view)
    onViewChange(view)
  }

  const formatDateRange = () => {
    if (!dateRange?.from) return "Filtrar por fecha"

    if (dateRange.to) {
      return `${format(dateRange.from, "dd/MM/yyyy")} - ${format(dateRange.to, "dd/MM/yyyy")}`
    }

    return format(dateRange.from, "dd/MM/yyyy")
  }

  useEffect(() => {
    setViewMode(currentViewMode)
  }, [currentViewMode])

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
      <div className="w-full overflow-x-auto pb-2 sm:pb-0">
        <Tabs defaultValue="todas" value={activeTab} onValueChange={handleTabChange} className="w-full sm:w-auto">
          <TabsList className="bg-gray-50 rounded-lg p-1 border min-w-max flex whitespace-nowrap">
            <TabsTrigger
              value="todas"
              className="text-xs sm:text-sm rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm"
            >
              Todas
            </TabsTrigger>
            <TabsTrigger
              value="pendientes"
              className="text-xs sm:text-sm rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm"
            >
              Pendientes
            </TabsTrigger>
            <TabsTrigger
              value="aprobadas"
              className="text-xs sm:text-sm rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm"
            >
              Aprobadas
            </TabsTrigger>
            <TabsTrigger
              value="rechazadas"
              className="text-xs sm:text-sm rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm"
            >
              Rechazadas
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

    
      <div className="flex w-full gap-2 justify-between sm:justify-end flex-wrap sm:flex-nowrap">
        {/* Botón Filtrar por fecha: en 100% hasta 439px, auto desde 440px */}
        <div className="w-full min-[650px]:w-auto">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="flex gap-2 justify-start bg-white border-gray-200 hover:bg-gray-50 h-9 px-3 text-xs sm:text-sm w-full"
              >
                <Calendar size={16} />
                <span className="truncate">{formatDateRange()}</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <CalendarComponent
                mode="range"
                selected={dateRange}
                onSelect={setDateRange}
                locale={es}
                numberOfMonths={isMobile ? 1 : 2}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Botones Descargar + Vista botones */}
        <div className="flex gap-2 items-center w-full sm:w-auto">
          <Button
            variant="outline"
            className="bg-white border-gray-200 hover:bg-gray-50 h-9 px-3 text-xs sm:text-sm w-full sm:w-auto"
            onClick={() => setShowExportDialog(true)}
          >
            <Download className="h-4 w-4 mr-2" />
            <span className="truncate">Descargar</span>
          </Button>

          <div className="flex gap-1 sm:gap-2">
            <Button
              variant="outline"
              size="icon"
              className={
                viewMode === "list"
                  ? "bg-blue-600 text-white hover:bg-blue-700 hover:text-white border-blue-600"
                  : "bg-white hover:bg-blue-600 hover:text-white"
              }
              onClick={() => handleViewChange("list")}
              aria-label="Ver como lista"
              title="Ver como lista"
            >
              <List size={18} />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className={
                viewMode === "grid"
                  ? "bg-blue-600 text-white hover:bg-blue-700 hover:text-white border-blue-600"
                  : "bg-white hover:bg-blue-600 hover:text-white"
              }
              onClick={() => handleViewChange("grid")}
              aria-label="Ver como tarjetas"
              title="Ver como tarjetas"
            >
              <LayoutGrid size={18} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
