"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ThemeProviderProps } from "next-themes"

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  const [mounted, setMounted] = React.useState(false)

  // Después de montar, añadir un listener para la transición
  React.useEffect(() => {
    setMounted(true)

    // Agregar una clase temporal durante los cambios de tema para suavizar las transiciones
    const handleThemeChange = () => {
      document.documentElement.classList.add("transitioning")
      setTimeout(() => {
        document.documentElement.classList.remove("transitioning")
      }, 200)
    }

    window.addEventListener("themechange", handleThemeChange)

    return () => {
      window.removeEventListener("themechange", handleThemeChange)
    }
  }, [])

  // Asegurarse de que estamos en el cliente para evitar problemas de hidratación
  if (!mounted) {
    return <>{children}</>
  }

  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
