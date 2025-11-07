"use client"

import { Button } from "@/components/ui/button"
import { List, LayoutGrid } from "lucide-react"
import { useEffect, useState } from "react"

interface ViewToggleProps {
  viewMode: "list" | "grid"
  onViewChange: (mode: "list" | "grid") => void
  className?: string
  storageKey?: string // Clave para localStorage
}

export function ViewToggle({ viewMode, onViewChange, className = "", storageKey }: ViewToggleProps) {
  const [isMobile, setIsMobile] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const checkMobile = () => {
      const mobile = window.innerWidth < 640 // sm breakpoint
      setIsMobile(mobile)
      
      // Si cambiamos a móvil, forzar grilla pero mantener preferencia en localStorage
      if (mobile && viewMode === "list") {
        onViewChange("grid")
      } else if (!mobile && storageKey) {
        // Al salir de móvil, restaurar preferencia guardada
        const saved = localStorage.getItem(storageKey)
        if (saved && (saved === "list" || saved === "grid")) {
          onViewChange(saved as "list" | "grid")
        }
      }
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)

    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    if (!mounted) return
    
    // En móvil, siempre forzar vista de grilla
    if (isMobile && viewMode === "list") {
      onViewChange("grid")
    }
    
    // Guardar preferencia en localStorage (solo si no es móvil)
    if (!isMobile && storageKey && viewMode) {
      localStorage.setItem(storageKey, viewMode)
    }
  }, [isMobile, viewMode, onViewChange, storageKey, mounted])

  // Ocultar completamente en móvil
  if (isMobile) {
    return null
  }

  return (
    <div className={`flex gap-2 ${className}`}>
      <Button
        variant="outline"
        className={`border h-10 w-10 px-0 ${
          viewMode === "list"
            ? "bg-blue-600 text-white hover:bg-blue-700 hover:text-white border-blue-600"
            : "bg-white hover:bg-blue-600 hover:text-white"
        }`}
        aria-label="Ver como lista"
        title="Ver como lista"
        onClick={() => onViewChange("list")}
      >
        <List className="h-[18px] w-[18px]" />
      </Button>
      <Button
        variant="outline"
        className={`border border-input h-10 w-10 px-0 ${
          viewMode === "grid"
            ? "bg-blue-600 text-white hover:bg-blue-700 hover:text-white border-blue-600"
            : "bg-white hover:bg-blue-600 hover:text-white"
        }`}
        aria-label="Ver como tarjetas"
        title="Ver como tarjetas"
        onClick={() => onViewChange("grid")}
      >
        <LayoutGrid className="h-[18px] w-[18px]" />
      </Button>
    </div>
  )
}

