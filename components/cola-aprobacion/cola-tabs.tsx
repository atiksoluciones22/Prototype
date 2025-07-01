"use client"

import { useState } from "react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import type { DateRange } from "react-day-picker"

// Modificar la interfaz ColaTabsProps para incluir una función que maneje el cambio de fechas
interface ColaTabsProps {
  onViewChange: (view: "list" | "grid") => void
  onTabChange: (tab: string) => void
  onExport: () => void
  showExportDialog: boolean
  setShowExportDialog: (show: boolean) => void
  onDateRangeChange?: (dateRange: DateRange | undefined) => void // Añadir esta propiedad
}

// Modificar la desestructuración de props para incluir onDateRangeChange
export default function ColaTabs({
  onViewChange,
  onTabChange,
  onExport,
  showExportDialog,
  setShowExportDialog,
  onDateRangeChange,
}: ColaTabsProps) {
  const [activeTab, setActiveTab] = useState("todos")
  const [viewMode, setViewMode] = useState<"list" | "grid">("list")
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

  // Añadir función para limpiar el filtro de fecha
  const handleClearDateFilter = () => {
    const emptyRange = {
      from: undefined,
      to: undefined,
    }
    setDateRange(emptyRange)
    if (onDateRangeChange) {
      onDateRangeChange(emptyRange)
    }
  }

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
      <div className="w-full overflow-x-auto pb-2 sm:pb-0">
        <Tabs defaultValue="todos" value={activeTab} onValueChange={handleTabChange}>
          <TabsList className="bg-gray-100">
            <TabsTrigger value="todos" className="data-[state=active]:bg-white">
              Todos
            </TabsTrigger>
            <TabsTrigger value="pendientes" className="data-[state=active]:bg-white">
              Pendientes
            </TabsTrigger>
            <TabsTrigger value="aprobadas" className="data-[state=active]:bg-white">
              Aprobadas
            </TabsTrigger>
             <TabsTrigger value="rechazadas" className="data-[state=active]:bg-white">
              Rechazadas
            </TabsTrigger>
            <TabsTrigger value="mis-aprobaciones" className="data-[state=active]:bg-white">
              Mis Aprobaciones
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="flex gap-2 justify-start bg-white border-gray-200 hover:bg-gray-50 h-9 px-3 text-xs sm:text-sm flex-1 sm:flex-auto">
              <Calendar size={16} />
              <span className="truncate">{formatDateRange()}</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="end">
            {/* Modificar la función que maneja el cambio de rango de fechas para que también notifique al componente padre */}
            {/* Reemplazar la línea donde se usa el calendario: */}
            <CalendarComponent
              mode="range"
              selected={dateRange}
              onSelect={(range) => {
                setDateRange(range)
                // Notificar al componente padre sobre el cambio de fechas para filtrar la tabla
                if (onDateRangeChange) {
                  onDateRangeChange(range)
                }
              }}
              locale={es}
              numberOfMonths={2}
              onClear={handleClearDateFilter}
            />
          </PopoverContent>
        </Popover>

        <Button
          variant="outline"
          className="bg-white border-gray-200 hover:bg-gray-50 h-9 px-3 text-xs sm:text-sm flex-1 sm:flex-auto"
          onClick={() => setShowExportDialog(true)}
        >
          <Download className="h-4 w-4 mr-2" />
          <span className="truncate">Descargar</span>
        </Button>

        <div className="flex gap-1 sm:gap-2 ml-1">
          <Button
            className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border h-10 w-10 ${viewMode === "list" ? "bg-blue-600 text-white hover:bg-blue-700 hover:text-white border-blue-600" : "border-input bg-white text-gray-800 hover:bg-blue-600 hover:text-white"}`}
            onClick={() => handleViewChange("list")}
            aria-label="Ver como lista"
            title="Ver como lista"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-list"
            >
              <line x1="8" x2="21" y1="6" y2="6"></line>
              <line x1="8" x2="21" y1="12" y2="12"></line>
              <line x1="8" x2="21" y1="18" y2="18"></line>
              <line x1="3" x2="3.01" y1="6" y2="6"></line>
              <line x1="3" x2="3.01" y1="12" y2="12"></line>
              <line x1="3" x2="3.01" y1="18" y2="18"></line>
            </svg>
          </Button>
          <Button
            className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border h-10 w-10 ${viewMode === "grid" ? "bg-blue-600 text-white hover:bg-blue-700 hover:text-white border-blue-600" : "border-input bg-white text-gray-800 hover:bg-blue-600 hover:text-white"}`}
            onClick={() => handleViewChange("grid")}
            aria-label="Ver como tarjetas"
            title="Ver como tarjetas"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-layout-grid"
            >
              <rect width="7" height="7" x="3" y="3" rx="1"></rect>
              <rect width="7" height="7" x="14" y="3" rx="1"></rect>
              <rect width="7" height="7" x="14" y="14" rx="1"></rect>
              <rect width="7" height="7" x="3" y="14" rx="1"></rect>
            </svg>
          </Button>
        </div>
      </div>
    </div>
  )
}
