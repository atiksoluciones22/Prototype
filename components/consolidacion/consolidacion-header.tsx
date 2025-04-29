"use client"

import { useState } from "react"

export default function ConsolidacionHeader() {
  // Mantenemos el estado por si se necesita en el futuro
  const [date, setDate] = useState<Date>(new Date())

  // Retornamos un div vacío para ocultar los filtros
  return (
    <div className="hidden">
      {/* Filtros ocultos ya que cada pestaña tiene sus propios filtros y botón de descarga */}
    </div>
  )
}
