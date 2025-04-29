"use client"

import { useState } from "react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { EvaluacionTable } from "./evaluacion-table"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Download, LayoutGrid, List } from "lucide-react"
import { addMonths } from "date-fns"
import { es } from "date-fns/locale"

export function EvaluacionTabs() {
  const [activeTab, setActiveTab] = useState("360")
  const [date, setDate] = useState<Date | undefined>(undefined)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [viewMode, setViewMode] = useState<"list" | "grid">("list")

  const handleClearFilter = () => {
    setDate(undefined)
  }

  const handleDownload = () => {
    // Implementar lógica de descarga
    console.log("Descargando evaluaciones...")
  }

  return (
    <Tabs defaultValue="360" className="w-full" onValueChange={setActiveTab}>
      <div className="px-4 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-semibold mb-4">Listado de Evaluaciones</h2>
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="360">Evaluación 360°</TabsTrigger>
            <TabsTrigger value="competencias">Por Competencias</TabsTrigger>
            <TabsTrigger value="objetivos">Por Objetivos</TabsTrigger>
          </TabsList>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto">
          <Popover open={isFilterOpen} onOpenChange={setIsFilterOpen}>
            <PopoverTrigger asChild>
              <Button variant="outline" className="flex gap-2 justify-start bg-white border-gray-200 hover:bg-gray-50">
                <CalendarIcon className="h-4 w-4" />
                <span className="truncate">Filtrar por fecha</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <div className="flex">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  locale={es}
                  className="border-r"
                  month={date || new Date()}
                  onMonthChange={() => {}}
                  classNames={{
                    caption_label: "text-sm font-medium",
                    table: "w-full border-collapse",
                    head_cell: "text-xs font-normal text-gray-500 py-2",
                    cell: "text-center text-sm p-0 relative",
                    day: "h-9 w-9 p-0 font-normal aria-selected:opacity-100",
                    day_selected: "bg-blue-600 text-white hover:bg-blue-600 hover:text-white",
                    day_today: "bg-gray-100",
                    day_outside: "text-gray-300 opacity-50",
                    day_disabled: "text-gray-300 opacity-50",
                    day_range_middle: "aria-selected:bg-blue-50 aria-selected:text-blue-600",
                    day_hidden: "invisible",
                  }}
                />
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  locale={es}
                  month={addMonths(date || new Date(), 1)}
                  onMonthChange={() => {}}
                  classNames={{
                    caption_label: "text-sm font-medium",
                    table: "w-full border-collapse",
                    head_cell: "text-xs font-normal text-gray-500 py-2",
                    cell: "text-center text-sm p-0 relative",
                    day: "h-9 w-9 p-0 font-normal aria-selected:opacity-100",
                    day_selected: "bg-blue-600 text-white hover:bg-blue-600 hover:text-white",
                    day_today: "bg-gray-100",
                    day_outside: "text-gray-300 opacity-50",
                    day_disabled: "text-gray-300 opacity-50",
                    day_range_middle: "aria-selected:bg-blue-50 aria-selected:text-blue-600",
                    day_hidden: "invisible",
                  }}
                />
              </div>
            </PopoverContent>
          </Popover>

          <Button
            variant="outline"
            className="inline-flex items-center justify-center gap-2 bg-white border-gray-200 hover:bg-gray-50"
            onClick={handleDownload}
          >
            <Download className="h-4 w-4 mr-2" />
            Descargar
          </Button>

          <div className="flex gap-2">
            <Button
              variant="outline"
              className={`border h-10 w-10 ${
                viewMode === "list"
                  ? "bg-blue-600 text-white hover:bg-blue-700 hover:text-white border-blue-600"
                  : "bg-white hover:bg-blue-600 hover:text-white"
              }`}
              aria-label="Ver como lista"
              title="Ver como lista"
              onClick={() => setViewMode("list")}
            >
              <List className="h-[18px] w-[18px]" />
            </Button>
            <Button
              variant="outline"
              className={`border border-input h-10 w-10 ${
                viewMode === "grid"
                  ? "bg-blue-600 text-white hover:bg-blue-700 hover:text-white border-blue-600"
                  : "bg-white hover:bg-blue-600 hover:text-white"
              }`}
              aria-label="Ver como tarjetas"
              title="Ver como tarjetas"
              onClick={() => setViewMode("grid")}
            >
              <LayoutGrid className="h-[18px] w-[18px]" />
            </Button>
          </div>
        </div>
      </div>

      {/* Indicador de filtro activo eliminado */}

      <TabsContent value="360">
        <EvaluacionTable tipo="360" date={date} viewMode={viewMode} />
      </TabsContent>

      <TabsContent value="competencias">
        <EvaluacionTable tipo="competencias" date={date} viewMode={viewMode} />
      </TabsContent>

      <TabsContent value="objetivos">
        <EvaluacionTable tipo="objetivos" date={date} viewMode={viewMode} />
      </TabsContent>
    </Tabs>
  )
}
