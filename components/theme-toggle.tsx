"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useEffect, useState } from "react"

export function ThemeToggle() {
  const { setTheme, theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // Evitar problemas de hidratación
  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleTheme = () => {
    // Usar resolvedTheme para manejar el tema "system"
    const currentTheme = resolvedTheme || theme
    setTheme(currentTheme === "dark" ? "light" : "dark")

    // Aplicar la clase dark al elemento html para asegurar que todos los componentes respondan
    if (currentTheme === "light") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon">
        <Sun className="h-5 w-5" />
        <span className="sr-only">Cambiar tema</span>
      </Button>
    )
  }

  const isDark = resolvedTheme === "dark"

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Cambiar tema" className="relative">
            <Sun
              className={`h-5 w-5 transition-all duration-300 ${isDark ? "opacity-0 scale-0 rotate-90" : "opacity-100 scale-100 rotate-0"}`}
            />
            <Moon
              className={`absolute h-5 w-5 transition-all duration-300 ${isDark ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-0 rotate-90"}`}
            />
            <span className="sr-only">{isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
