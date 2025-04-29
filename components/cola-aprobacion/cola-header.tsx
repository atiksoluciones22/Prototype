"use client"

import { useState } from "react"
import { Download, Calendar, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import type { DateRange } from "react-day-picker"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"

export default function ColaHeader() {
  const [showDownloadModal, setShowDownloadModal] = useState(false)
  const [downloadFormat, setDownloadFormat] = useState("excel")
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: undefined,
    to: undefined,
  })
  const [dateFilterType, setDateFilterType] = useState("range")
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString())
  const [selectedMonth, setSelectedMonth] = useState((new Date().getMonth() + 1).toString())
  const [selectedStatus, setSelectedStatus] = useState<string[]>([])
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [selectedBranch, setSelectedBranch] = useState("")
  const [employeeSearch, setEmployeeSearch] = useState("")

  const { toast } = useToast()

  const handleDownloadRecommendations = () => {
    setShowDownloadModal(true)
  }

  const toggleStatusFilter = (status: string) => {
    setSelectedStatus((prev) => (prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]))
  }

  const toggleTypeFilter = (type: string) => {
    setSelectedTypes((prev) => (prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]))
  }

  const handleDownload = () => {
    // Validar que se haya seleccionado un rango de fechas o año/mes
    if (dateFilterType === "range" && !dateRange?.from) {
      toast({
        title: "Fecha requerida",
        description: "Por favor, seleccione al menos una fecha de inicio.",
        variant: "destructive",
      })
      return
    }

    // Simulación de descarga de archivo
    toast({
      title: "Descargando solicitudes",
      description: `Preparando archivo en formato ${downloadFormat.toUpperCase()}...`,
    })

    // En una implementación real, aquí se haría una petición al servidor
    setTimeout(() => {
      toast({
        title: "Descarga completada",
        description: `Se han descargado las solicitudes con los filtros seleccionados en formato ${downloadFormat.toUpperCase()}.`,
      })
      setShowDownloadModal(false)
    }, 2000)
  }

  // Generar años para el selector (5 años atrás y 2 adelante)
  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 8 }, (_, i) => (currentYear - 5 + i).toString())

  // Meses para el selector
  const months = [
    { value: "1", label: "Enero" },
    { value: "2", label: "Febrero" },
    { value: "3", label: "Marzo" },
    { value: "4", label: "Abril" },
    { value: "5", label: "Mayo" },
    { value: "6", label: "Junio" },
    { value: "7", label: "Julio" },
    { value: "8", label: "Agosto" },
    { value: "9", label: "Septiembre" },
    { value: "10", label: "Octubre" },
    { value: "11", label: "Noviembre" },
    { value: "12", label: "Diciembre" },
  ]

  // Tipos de solicitud
  const requestTypes = ["Ausencia", "Permiso", "Licencia Médica", "Cambio Alojamiento", "Uniformes", "Carta"]

  // Estados de solicitud
  const statusTypes = ["Pendiente", "Aprobada", "Rechazada"]

  // Sucursales
  const branches = [
    "Todas las sucursales",
    "Puntacana Resort & Club",
    "Barceló Bávaro Palace",
    "Meliá Caribe Beach",
    "Secrets Cap Cana",
    "Bahia Principe Grand La Romana",
    "Hard Rock Punta Cana",
    "RIU Palace Punta Cana",
  ]

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 className="text-xl font-semibold">Cola de Aprobación</h1>
        <p className="text-subtitle mt-1">Gestiona las solicitudes pendientes de aprobación</p>
      </div>

      <Dialog open={showDownloadModal} onOpenChange={setShowDownloadModal}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Descargar solicitudes</DialogTitle>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>Formato de descarga</Label>
              <RadioGroup value={downloadFormat} onValueChange={setDownloadFormat} className="flex flex-col space-y-1">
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
              <Label>Filtro de fechas</Label>
              <Tabs value={dateFilterType} onValueChange={setDateFilterType} className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="range">Rango de fechas</TabsTrigger>
                  <TabsTrigger value="month">Año y mes</TabsTrigger>
                </TabsList>
              </Tabs>

              {dateFilterType === "range" ? (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left">
                      <Calendar className="mr-2 h-4 w-4" />
                      {dateRange?.from ? (
                        dateRange.to ? (
                          <>
                            {format(dateRange.from, "dd/MM/yyyy")} - {format(dateRange.to, "dd/MM/yyyy")}
                          </>
                        ) : (
                          format(dateRange.from, "dd/MM/yyyy")
                        )
                      ) : (
                        <span>Seleccionar fechas</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <CalendarComponent
                      mode="range"
                      selected={dateRange}
                      onSelect={setDateRange}
                      locale={es}
                      numberOfMonths={2}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label htmlFor="year" className="text-xs">
                      Año
                    </Label>
                    <Select value={selectedYear} onValueChange={setSelectedYear}>
                      <SelectTrigger id="year">
                        <SelectValue placeholder="Seleccionar año" />
                      </SelectTrigger>
                      <SelectContent>
                        {years.map((year) => (
                          <SelectItem key={year} value={year}>
                            {year}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="month" className="text-xs">
                      Mes
                    </Label>
                    <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                      <SelectTrigger id="month">
                        <SelectValue placeholder="Seleccionar mes" />
                      </SelectTrigger>
                      <SelectContent>
                        {months.map((month) => (
                          <SelectItem key={month.value} value={month.value}>
                            {month.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label>Estado de solicitud</Label>
              <div className="flex flex-wrap gap-2">
                {statusTypes.map((status) => (
                  <div key={status} className="flex items-center space-x-2">
                    <Checkbox
                      id={`status-${status}`}
                      checked={selectedStatus.includes(status)}
                      onCheckedChange={() => toggleStatusFilter(status)}
                    />
                    <Label
                      htmlFor={`status-${status}`}
                      className={`px-2 py-1 rounded-md text-xs ${
                        status === "Pendiente"
                          ? "bg-amber-50 text-amber-700"
                          : status === "Aprobada"
                            ? "bg-green-50 text-green-700"
                            : status === "Rechazada"
                              ? "bg-red-50 text-red-700"
                              : ""
                      }`}
                    >
                      {status}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Tipo de solicitud</Label>
              <div className="flex flex-wrap gap-2">
                {requestTypes.map((type) => (
                  <div key={type} className="flex items-center space-x-2">
                    <Checkbox
                      id={`type-${type}`}
                      checked={selectedTypes.includes(type)}
                      onCheckedChange={() => toggleTypeFilter(type)}
                    />
                    <Label htmlFor={`type-${type}`} className="text-xs">
                      {type}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="branch">Sucursal</Label>
              <Select value={selectedBranch} onValueChange={setSelectedBranch}>
                <SelectTrigger id="branch">
                  <SelectValue placeholder="Seleccionar sucursal" />
                </SelectTrigger>
                <SelectContent>
                  {branches.map((branch) => (
                    <SelectItem key={branch} value={branch}>
                      {branch}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="employee">Empleado</Label>
              <div className="relative">
                <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  id="employee"
                  placeholder="Buscar por nombre de empleado"
                  value={employeeSearch}
                  onChange={(e) => setEmployeeSearch(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 px-3 bg-white"
              onClick={() => setShowDownloadModal(false)}
            >
              Cancelar
            </Button>
            <Button onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4" />
              Descargar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
