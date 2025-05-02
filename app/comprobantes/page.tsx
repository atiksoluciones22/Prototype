"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, Calendar, DollarSign, FileText, ChevronLeft, FilterX } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import ComprobantesTable from "@/components/comprobantes/comprobantes-table"
import { useUserRole } from "@/components/sidebar"

export default function ComprobantesPage() {
  const [periodo, setPeriodo] = useState("ultimo-año")
  const [year, setYear] = useState("2025")
  const [month, setMonth] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const { isAdmin } = useUserRole()
  // Cambiar la generación de años para ordenarlos de más reciente a más antiguo
  // Generar años para el selector (5 años atrás)
  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 6 }, (_, i) => (currentYear - i).toString())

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

  const handlePeriodChange = (value: string) => {
    setPeriodo(value)
    // Si se selecciona un periodo predefinido, resetear mes y año según corresponda
    if (value !== "personalizado") {
      setMonth("")
    }
  }

  return (
    <div className="w-full h-full">
      <div className="flex items-center gap-6 mb-2">
        <Button variant="outline" size="sm" asChild className="gap-2 px-3 bg-white">
          <Link href="/">
            <ChevronLeft className="h-5 w-5" />
            Volver
          </Link>
        </Button>
        <div>
          <h2 className="text-xl font-semibold">Comprobantes de Pago</h2>
          <p className="text-muted-foreground">Visualiza y descarga tus comprobantes de pago</p>
        </div>
      </div>

      <div className="filters-container bg-white p-4 rounded-lg shadow-sm mb-4 border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-col sm:flex-row flex-1 gap-2 flex-wrap">
          {/* Search */}
          <div className="relative w-full sm:flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <Input
              placeholder="Buscar por empresa, sucursal, empleado, período..."
              className="pl-10 bg-white w-full"
              value={isAdmin ? searchTerm : "Carlos Rodríguez"}
              onChange={(e) => setSearchTerm(e.target.value)}
              disabled={!isAdmin}
            />
          </div>

          {/* Periodo */}
          <Select value={periodo} onValueChange={handlePeriodChange}>
            <SelectTrigger className="w-full sm:w-[160px] bg-white">
              <SelectValue placeholder="Periodo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ultimo-mes">Último mes</SelectItem>
              <SelectItem value="ultimos-3-meses">Últimos 3 meses</SelectItem>
              <SelectItem value="ultimos-6-meses">Últimos 6 meses</SelectItem>
              <SelectItem value="ultimo-año">Último año</SelectItem>
              <SelectItem value="personalizado">Personalizado</SelectItem>
            </SelectContent>
          </Select>

          {/* Año */}
          <Select value={year} onValueChange={setYear} disabled={periodo !== "personalizado"}>
            <SelectTrigger className={`w-full sm:w-[120px] bg-white ${periodo !== "personalizado" ? "opacity-70" : ""}`}>
              <SelectValue placeholder="Año" />
            </SelectTrigger>
            <SelectContent>
              {years.map((y) => (
                <SelectItem key={y} value={y}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Mes + botón */}
          <div className="flex w-full sm:w-auto gap-2">
            {/* Mes */}
            <Select value={month} onValueChange={setMonth} disabled={periodo !== "personalizado"}>
              <SelectTrigger className={`w-full sm:w-[140px] bg-white ${periodo !== "personalizado" ? "opacity-70" : ""}`}>
                <SelectValue placeholder="Mes" />
              </SelectTrigger>
              <SelectContent>
                {months.map((m) => (
                  <SelectItem key={m.value} value={m.value}>
                    {m.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Botón limpiar */}
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 text-gray-500 hover:text-gray-700 hover:bg-gray-100"
              onClick={() => {
                setSearchTerm("")
                setPeriodo("ultimo-año")
                setYear("2025")
                setMonth("")
              }}
              title="Limpiar filtros"
            >
              <FilterX className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>


      <div className="my-4 overflow-x-auto md:overflow-visible">
        <div className="flex md:grid md:grid-cols-3 gap-4 min-w-[600px] md:min-w-0">
          <Card className="p-6 min-w-[250px] flex-shrink-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Comprobantes</p>
                <p className="text-lg font-semibold">60</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center">
                <FileText className="h-5 w-5 text-blue-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6 min-w-[250px] flex-shrink-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Último Período</p>
                <p className="text-lg font-semibold">01 al 15 mes Marzo 2025</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-blue-600" />
              </div>
            </div>
          </Card>

          <Card className="p-6 min-w-[250px] flex-shrink-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Último Monto Pagado</p>
                <p className="text-lg font-semibold">RD$ 10,000</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-blue-600" />
              </div>
            </div>
          </Card>
        </div>
      </div>


      <div className="overflow-container">
        <ComprobantesTable searchTerm={searchTerm} periodo={periodo} year={year} month={month} />
      </div>
    </div>
  )
}
