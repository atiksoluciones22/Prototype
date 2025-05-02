"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { MoonIcon, SunIcon, BellIcon, User, HelpCircle, Settings, ChevronRight } from "lucide-react"
import { useTheme } from "next-themes"
import React from "react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"

export function Header() {
  const { setTheme, theme } = useTheme()
  const pathname = usePathname()

  const getActiveSection = () => {
    if (pathname?.startsWith("/reclutamiento")) return "Reclutamiento"
    if (pathname?.startsWith("/solicitudes")) return "Solicitudes"
    if (pathname?.startsWith("/evaluaciones")) return "Evaluaciones"
    if (pathname?.startsWith("/reportes")) return "Reportes"
    return "Dashboard"
  }

  // Función para generar las migas de pan basadas en la ruta actual
  const getBreadcrumbs = () => {
    if (!pathname) return [{ label: "Inicio", href: "/" }]

    const paths = pathname.split("/").filter(Boolean)
    const breadcrumbs = [{ label: "Inicio", href: "/" }]

    let currentPath = ""
    paths.forEach((path, i) => {
      currentPath += `/${path}`
      // Convertir el slug a un nombre más legible
      const label = path.charAt(0).toUpperCase() + path.slice(1).replace(/-/g, " ")
      breadcrumbs.push({ label, href: currentPath })
    })

    return breadcrumbs
  }

  const breadcrumbs = getBreadcrumbs()

  return (
    <header className="border-b bg-background shadow-sm">
      <div className="flex h-16 items-center px-6 bg-white">
        <div className="flex items-center text-sm text-muted-foreground">
          {breadcrumbs.map((crumb, i) => (
            <React.Fragment key={i}>
            {i > 0 && <ChevronRight className="mx-1 h-4 w-4" />}
            {i < breadcrumbs.length - 1 ? (
              <Link href={crumb.href} className="hover:text-foreground">
                <span className="hidden sm:inline">{crumb.label}</span>
              </Link>
            ) : (
              <span className="text-foreground hidden sm:inline">{crumb.label}</span>
            )}
          </React.Fragment>
          ))}
        </div>

        <div className="ml-auto flex items-center space-x-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <BellIcon className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2.5 w-2.5 rounded-full bg-red-500 border border-white"></span>
                <span className="sr-only">Notificaciones</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>Notificaciones</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <div className="max-h-80 overflow-auto">
                <div className="p-3 hover:bg-secondary rounded-md cursor-pointer">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-medium">Nueva postulación</span>
                    <Badge variant="outline" className="text-xs font-medium text-primary">
                      Hace 5 min
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Miguel Rodríguez ha aplicado para Chef Ejecutivo</p>
                </div>
                <div className="p-3 hover:bg-secondary rounded-md cursor-pointer">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-medium">Entrevista programada</span>
                    <Badge variant="outline" className="text-xs font-medium text-primary">
                      Hace 2 horas
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Entrevista con Laura Sánchez a las 10:00 AM</p>
                </div>
                <div className="p-3 hover:bg-secondary rounded-md cursor-pointer">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-medium">Prueba completada</span>
                    <Badge variant="outline" className="text-xs font-medium text-primary">
                      Ayer
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Carlos Jiménez completó la prueba psicométrica</p>
                </div>
              </div>
              <DropdownMenuSeparator />
              <div className="p-2 text-center">
                <Button variant="ghost" size="sm" className="w-full text-primary">
                  Ver todas
                </Button>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
            <span className="sr-only">Cambiar tema</span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center space-x-2 h-8 px-2">
                <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center">
                  <span className="text-sm font-medium">JP</span>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Mi cuenta</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                <span>Perfil</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Configuración</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <HelpCircle className="mr-2 h-4 w-4" />
                <span>Ayuda</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-600">
                <span>Cerrar sesión</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
