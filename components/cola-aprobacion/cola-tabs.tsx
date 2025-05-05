"use client"

import { Button } from "@/components/ui/button"
import { Calendar } from "lucide-react"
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
    <div className="w-full overflow-x-auto">
      <div className="flex flex-wrap items-center gap-3 min-w-[320px]">
        <div className="min-w-0 flex-1 sm:flex-none">
          <Tabs value={activeTab} onValueChange={onTabChange}>
            <TabsList className="bg-gray-100 overflow-x-auto max-w-full">
              <TabsTrigger value="todos" className="data-[state=active]:bg-white">Todos</TabsTrigger>
              <TabsTrigger value="pendientes" className="data-[state=active]:bg-white">Pendientes</TabsTrigger>
              <TabsTrigger value="recientes" className="data-[state=active]:bg-white">Recientes</TabsTrigger>
              <TabsTrigger value="mis-aprobaciones" className="data-[state=active]:bg-white">Mis Aprobaciones</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="flex flex-wrap items-center gap-2 justify-end w-full sm:w-auto">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="flex gap-2 max-w-[200px] truncate">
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

          <button
            className="inline-flex items-center justify-center gap-2 text-sm font-medium border h-10 px-4 py-2 bg-white border-gray-200 hover:bg-gray-50 rounded-md"
            onClick={() => setShowExportDialog(true)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="lucide lucide-download h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" x2="12" y1="15" y2="3"></line>
            </svg>
            Descargar
          </button>

          <div className="flex gap-2">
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
