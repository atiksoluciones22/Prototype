"use client"

import { useState, useCallback } from "react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { FileDown, LayoutGrid, List, Calendar, Download } from "lucide-react"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import type { DateRange } from "react-day-picker"

interface ReclutamientoTabsProps {
  onViewChange?: (view: "list" | "grid") => void
  onTabChange?: (tab: string) => void
  showExportDialog?: boolean
  setShowExportDialog?: (show: boolean) => void
  onExport?: () => void
}

export default function ReclutamientoTabs({
  onViewChange = () => {},
  onTabChange = () => {},
  showExportDialog = false,
  setShowExportDialog = () => {},
  onExport = () => {},
}: ReclutamientoTabsProps) {
  const [activeTab, setActiveTab] = useState("todos")
  const [viewMode, setViewMode] = useState<"list" | "grid">("list")
  const [exportOptions, setExportOptions] = useState({
    includeDetails: true,
    includeComments: true,
    format: "excel",
  })
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: undefined,
    to: undefined,
  })

  const handleTabChange = useCallback(
    (value: string) => {
      setActiveTab(value)
      onTabChange(value)
    },
    [onTabChange],
  )

  const handleViewChange = useCallback(
    (view: "list" | "grid") => {
      setViewMode(view)
      onViewChange(view)
    },
    [onViewChange],
  )

  const formatDateRange = () => {
    if (!dateRange?.from) return "Filtrar por fecha"

    if (dateRange.to) {
      return `${format(dateRange.from, "dd/MM/yyyy")} - ${format(dateRange.to, "dd/MM/yyyy")}`
    }

    return format(dateRange.from, "dd/MM/yyyy")
  }

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
      <div className="w-full overflow-x-auto pb-2 sm:pb-0">
            <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full sm:w-auto">
            <TabsList className="inline-flex w-auto max-w-full overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
              <TabsTrigger className="min-w-max px-4 whitespace-nowrap" value="todos">Todos</TabsTrigger>
              <TabsTrigger className="min-w-max px-4 whitespace-nowrap" value="nuevos">Nuevos</TabsTrigger>
              <TabsTrigger className="min-w-max px-4 whitespace-nowrap" value="en-proceso">En Proceso</TabsTrigger>
              <TabsTrigger className="min-w-max px-4 whitespace-nowrap" value="entrevistados">Entrevistados</TabsTrigger>
              <TabsTrigger className="min-w-max px-4 whitespace-nowrap" value="seleccionados">Seleccionados</TabsTrigger>
            </TabsList>
          </Tabs>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end w-full gap-2">
  {/* Fila 1: Filtro de fechas */}
  <div className="w-full sm:w-auto">
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="flex gap-2 justify-start bg-white border-gray-200 hover:bg-gray-50 truncate w-full sm:w-auto"
        >
          <Calendar size={16} />
          <span>{formatDateRange()}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="end">
        <CalendarComponent
          mode="range"
          selected={dateRange}
          onSelect={setDateRange}
          locale={es}
          numberOfMonths={2}
        />
      </PopoverContent>
    </Popover>
  </div>

  {/* Fila 2: Botón Descargar */}
  <div className="w-full sm:w-auto">
    <Button
      className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border hover:text-accent-foreground h-10 px-4 py-2 bg-white border-gray-200 hover:bg-gray-50 text-black w-full sm:w-auto"
      onClick={() => {
        /* No hacer nada */
      }}
    >
      <Download className="h-4 w-4 mr-2" />
      Descargar
    </Button>
  </div>

  {/* Fila 3: Botones de vista alineados a la derecha */}
  <div className="flex justify-end gap-2 w-full sm:w-auto">
    <Button
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border h-10 w-10 ${
        viewMode === "list"
          ? "bg-blue-600 text-white hover:bg-blue-700 hover:text-white border-blue-600"
          : "border-input bg-white text-gray-800 hover:bg-blue-600 hover:text-white"
      }`}
      onClick={() => handleViewChange("list")}
      aria-label="Ver como lista"
      title="Ver como lista"
    >
      <List className="h-4 w-4" />
    </Button>

    <Button
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border h-10 w-10 ${
        viewMode === "grid"
          ? "bg-blue-600 text-white hover:bg-blue-700 hover:text-white border-blue-600"
          : "border-input bg-white text-gray-800 hover:bg-blue-600 hover:text-white"
      }`}
      onClick={() => handleViewChange("grid")}
      aria-label="Ver como tarjetas"
      title="Ver como tarjetas"
    >
      <LayoutGrid className="h-4 w-4" />
    </Button>
  </div>
</div>



      <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Exportar candidatos</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>Formato de exportación</Label>
              <RadioGroup
                value={exportOptions.format}
                onValueChange={(value) => setExportOptions((prev) => ({ ...prev, format: value }))}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="excel" id="excel" />
                  <Label htmlFor="excel">Excel (.xlsx)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="csv" id="csv" />
                  <Label htmlFor="csv">CSV (.csv)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="pdf" id="pdf" />
                  <Label htmlFor="pdf">PDF (.pdf)</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="includeDetails"
                  checked={exportOptions.includeDetails}
                  onCheckedChange={(checked) => setExportOptions((prev) => ({ ...prev, includeDetails: !!checked }))}
                />
                <Label htmlFor="includeDetails">Incluir detalles completos</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="includeComments"
                  checked={exportOptions.includeComments}
                  onCheckedChange={(checked) => setExportOptions((prev) => ({ ...prev, includeComments: !!checked }))}
                />
                <Label htmlFor="includeComments">Incluir comentarios</Label>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowExportDialog(false)}>
              Cancelar
            </Button>
            <Button onClick={onExport}>
              <FileDown className="mr-2 h-4 w-4" />
              Exportar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
