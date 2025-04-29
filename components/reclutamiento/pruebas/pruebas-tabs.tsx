"use client"

import { useState } from "react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { CalendarIcon, FileDown, FilterX, List } from "lucide-react"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import type { PruebasPsicometricasFilterType } from "./pruebas-filters"

interface PruebasPsicometricasTabsProps {
  onTabChange?: (tab: string) => void
  showExportDialog?: boolean
  setShowExportDialog?: (show: boolean) => void
  onExport?: () => void
  filters: PruebasPsicometricasFilterType
  onFiltersChange: (filters: PruebasPsicometricasFilterType) => void
}

export default function PruebasPsicometricasTabs({
  onTabChange = () => {},
  showExportDialog = false,
  setShowExportDialog = () => {},
  onExport = () => {},
  filters,
  onFiltersChange,
}: PruebasPsicometricasTabsProps) {
  const [fechaInicio, setFechaInicio] = useState<Date | undefined>(filters.fechaInicio || undefined)
  const [fechaFin, setFechaFin] = useState<Date | undefined>(filters.fechaFin || undefined)

  // Actualizar los filtros cuando cambian las fechas
  const updateDateFilters = () => {
    onFiltersChange({
      ...filters,
      fechaInicio: fechaInicio || null,
      fechaFin: fechaFin || null,
    })
  }

  // Función para limpiar las fechas
  const clearDateFilters = () => {
    setFechaInicio(undefined)
    setFechaFin(undefined)
    onFiltersChange({
      ...filters,
      fechaInicio: null,
      fechaFin: null,
    })
  }

  return (
    <div className="bg-white rounded-lg border shadow-sm p-4 mb-6">
      <div className="flex justify-between items-center">
        <div className="w-[50%]">
          <Tabs defaultValue="todas" onValueChange={onTabChange} className="w-full">
            <TabsList className="grid grid-cols-3 w-full">
              <TabsTrigger value="todas">Todas</TabsTrigger>
              <TabsTrigger value="activas">Activas</TabsTrigger>
              <TabsTrigger value="inactivas">Inactivas</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="w-[50%] flex items-center justify-end gap-2">
          <Button
            variant="outline"
            onClick={() => onExport()}
            className="h-10 px-4 py-2 border-gray-200 bg-white text-gray-800 hover:bg-gray-50"
          >
            <FileDown className="mr-2 h-4 w-4" />
            Descargar
          </Button>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="flex items-center gap-2 bg-white border-gray-200 hover:bg-gray-50"
              >
                <CalendarIcon className="h-4 w-4" />
                <span className="hidden sm:inline">Filtrar por fecha</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-4" align="start">
              <div className="space-y-4">
                <Calendar
                  mode="range"
                  selected={{
                    from: fechaInicio,
                    to: fechaFin,
                  }}
                  onSelect={(range) => {
                    setFechaInicio(range?.from)
                    setFechaFin(range?.to)
                    // Actualizar los filtros después de seleccionar el rango
                    setTimeout(() => {
                      onFiltersChange({
                        ...filters,
                        fechaInicio: range?.from || null,
                        fechaFin: range?.to || null,
                      })
                    }, 0)
                  }}
                  numberOfMonths={2}
                  defaultMonth={new Date()}
                />
                {(fechaInicio || fechaFin) && (
                  <Button variant="outline" size="sm" className="w-full mt-2" onClick={clearDateFilters}>
                    <FilterX className="h-4 w-4 mr-2" />
                    Limpiar fechas
                  </Button>
                )}
              </div>
            </PopoverContent>
          </Popover>

          <Button
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border h-10 w-10 bg-blue-600 text-white hover:bg-blue-700 hover:text-white border-blue-600"
            aria-label="Ver como lista"
            title="Ver como lista"
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Exportar pruebas psicométricas</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>Formato de exportación</Label>
              <RadioGroup defaultValue="excel">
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
                <Checkbox id="includeDetails" defaultChecked />
                <Label htmlFor="includeDetails">Incluir detalles completos</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="includeStats" defaultChecked />
                <Label htmlFor="includeStats">Incluir estadísticas</Label>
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
