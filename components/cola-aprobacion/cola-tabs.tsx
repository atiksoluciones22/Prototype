"use client"

import { Button } from "@/components/ui/button"
import { Calendar, Download } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import type { DateRange } from "react-day-picker"

interface ColaTabsProps {
  onViewChange: (view: "list" | "grid") => void
  onTabChange: (tab: string) => void
  onExport: () => void
  showExportDialog: boolean
  setShowExportDialog: (show: boolean) => void
  onDateRangeChange?: (dateRange: DateRange | undefined) => void
  activeTab: string
  dateRange: DateRange | undefined
  viewMode: "list" | "grid"
  filters: any
}

export default function ColaTabs({
  onViewChange,
  onTabChange,
  onExport,
  showExportDialog,
  setShowExportDialog,
  onDateRangeChange,
  activeTab,
  dateRange,
  viewMode,
  filters,
}: ColaTabsProps) {
  const formatDateRange = () => {
    if (!dateRange?.from) return "Filtrar por fecha"
    if (dateRange.to) {
      return `${format(dateRange.from, "dd/MM/yyyy")} - ${format(dateRange.to, "dd/MM/yyyy")}`
    }
    return format(dateRange.from, "dd/MM/yyyy")
  }

  const handleClearDateFilter = () => {
    const emptyRange = { from: undefined, to: undefined }
    onDateRangeChange?.(emptyRange)
  }

  return (

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="w-full overflow-x-auto pb-2 sm:pb-0">
          <Tabs value={activeTab} onValueChange={onTabChange} className="w-full sm:w-auto">
            <TabsList className="bg-gray-50 rounded-lg p-1 border min-w-max flex whitespace-nowrap">
              <TabsTrigger value="todos" className="data-[state=active]:bg-white">Todos</TabsTrigger>
              <TabsTrigger value="pendientes" className="data-[state=active]:bg-white">Pendientes</TabsTrigger>
              <TabsTrigger value="recientes" className="data-[state=active]:bg-white">Recientes</TabsTrigger>
              <TabsTrigger value="mis-aprobaciones" className="data-[state=active]:bg-white">Mis Aprobaciones</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="flex w-full gap-2 justify-between sm:justify-end flex-wrap sm:flex-nowrap">
          <div className="w-full min-[650px]:w-auto">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="flex gap-2 justify-start bg-white border-gray-200 hover:bg-gray-50 h-9 px-3 text-xs sm:text-sm w-full">
                <Calendar size={16} />
                <span className="truncate">{formatDateRange()}</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <div className="p-2">
                <CalendarComponent
                  mode="range"
                  selected={dateRange}
                  onSelect={(range) => onDateRangeChange?.(range)}
                  locale={es}
                  numberOfMonths={2}
                />
                <div className="flex justify-end mt-2">
                  <Button size="sm" variant="ghost" onClick={handleClearDateFilter}>
                    Limpiar
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
          </div>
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
              className={`h-10 w-10 border rounded-md ${viewMode === "list" ? "bg-blue-600 text-white" : "bg-white text-gray-800"}`}
              onClick={() => onViewChange("list")}
              aria-label="Ver como lista"
              title="Ver como lista"
            >
              {/* icono lista */}
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <line x1="8" x2="21" y1="6" y2="6" />
                <line x1="8" x2="21" y1="12" y2="12" />
                <line x1="8" x2="21" y1="18" y2="18" />
                <line x1="3" x2="3.01" y1="6" y2="6" />
                <line x1="3" x2="3.01" y1="12" y2="12" />
                <line x1="3" x2="3.01" y1="18" y2="18" />
              </svg>
            </Button>
            <Button
              className={`h-10 w-10 border rounded-md ${viewMode === "grid" ? "bg-blue-600 text-white" : "bg-white text-gray-800"}`}
              onClick={() => onViewChange("grid")}
              aria-label="Ver como tarjetas"
              title="Ver como tarjetas"
            >
              {/* icono grid */}
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <rect width="7" height="7" x="3" y="3" rx="1" />
                <rect width="7" height="7" x="14" y="3" rx="1" />
                <rect width="7" height="7" x="14" y="14" rx="1" />
                <rect width="7" height="7" x="3" y="14" rx="1" />
              </svg>
            </Button>
          </div>
          </div>
        </div>
      </div>

  )
}
