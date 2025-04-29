"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CalendarIcon, Search, FilterX } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { useState } from "react"
import { es } from "date-fns/locale"
import type { DateRange } from "react-day-picker"

export function EvaluacionFilters() {
  const [searchTerm, setSearchTerm] = useState("")
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined)

  const clearDateFilters = () => {
    setDateRange(undefined)
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="relative flex-1">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Buscar evaluaciones..."
          className="pl-8 w-full bg-white border border-gray-200 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          style={{
            boxShadow: "var(--ds-shadow-border-small, 0 0 0 1px rgba(0,0,0,0.08), 0px 1px 2px rgba(0,0,0,0.04))",
            borderRadius: "calc(var(--radius, 0.5rem) - 2px)",
          }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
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
              selected={dateRange}
              onSelect={setDateRange}
              numberOfMonths={2}
              defaultMonth={new Date()}
              locale={es}
            />
            {(dateRange?.from || dateRange?.to) && (
              <Button variant="outline" size="sm" className="w-full mt-2" onClick={clearDateFilters}>
                <FilterX className="h-4 w-4 mr-2" />
                Limpiar fechas
              </Button>
            )}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}
