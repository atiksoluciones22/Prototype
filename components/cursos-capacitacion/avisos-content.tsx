"use client"

import { useState } from "react"
import { AvisosList } from "./avisos-list"
import { AvisosTable } from "./avisos-table"
import { AvisosFilters } from "./avisos-filters"

export function AvisosContent() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("list")

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-md border">
        <AvisosFilters />
        {/* Los botones de cambio de vista han sido ocultados */}
      </div>

      <div className="bg-white p-6 rounded-md border">{viewMode === "grid" ? <AvisosList /> : <AvisosTable />}</div>
    </div>
  )
}
