"use client"

import type React from "react"

import { useState, useEffect, createContext, useContext } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart2,
  FileText,
  ClipboardCheck,
  Users,
  Grid,
  Calculator,
  ChevronDown,
  ChevronUp,
  Menu,
  X,
  ChevronLeft,
  Receipt,
  Settings,
  HelpCircle,
  LogOut,
  Briefcase,
  Calendar,
  Globe,
  FileCheck,
  Brain,
  LineChart,
  GraduationCap,
  UserCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

// Crear contexto para el rol de usuario
export const UserRoleContext = createContext({
  isAdmin: true,
  setIsAdmin: (value: boolean) => {},
})

// Hook personalizado para usar el contexto del rol
export const useUserRole = () => useContext(UserRoleContext)

const menuItems = [
  {
    title: "Dashboard",
    icon: BarChart2,
    href: "/dashboard",
    hidden: true,
  },
  {
    title: "Portal del Empleado",
    icon: FileText,
    href: "/solicitudes",
    hasSubmenu: true,
    subItems: [
      {
        title: "Solicitudes",
        icon: FileText,
        href: "/solicitudes",
      },
      {
        title: "Comprobantes de Pago",
        icon: Receipt,
        href: "/comprobantes",
      },
      {
        title: "Informe de Cursos",
        icon: GraduationCap,
        href: "/cursos-capacitacion",
      },
    ],
  },
  {
    title: "Cola de Aprobación",
    icon: ClipboardCheck,
    href: "/cola-aprobacion",
    adminOnly: true,
  },
  {
    title: "Reclutamiento",
    icon: Users,
    href: "/reclutamiento",
    hasSubmenu: true,
    subItems: [
      {
        title: "Dashboard",
        icon: BarChart2,
        href: "/reclutamiento/dashboard",
        hidden: true,
        adminOnly: true,
      },
      {
        title: "Ofertas de Trabajo",
        icon: Briefcase,
        href: "/reclutamiento/vacantes",
        adminOnly: true,
      },
      {
        title: "Candidatos",
        icon: Users,
        href: "/reclutamiento",
        adminOnly: true,
      },
      {
        title: "Entrevistas",
        icon: Calendar,
        href: "/reclutamiento/entrevistas",
        adminOnly: true,
        hidden: true,
      },
      {
        title: "Portal Público",
        icon: Globe,
        href: "/reclutamiento/portal-publico",
      },
      {
        title: "Postulaciones",
        icon: FileCheck,
        href: "/reclutamiento/postulaciones",
        adminOnly: true,
        hidden: true,
      },
      {
        title: "Pruebas Psicométricas",
        icon: Brain,
        href: "/reclutamiento/pruebas",
        adminOnly: true,
      },
      {
        title: "Configuración",
        icon: Settings,
        href: "/reclutamiento/configuracion",
        adminOnly: true,
      },
    ],
  },
  {
    title: "Portal del Candidato",
    icon: FileText,
    href: "/portal-candidato",
    hasSubmenu: true,
    subItems: [
      {
        title: "Mis Postulaciones",
        icon: Briefcase,
        href: "/portal-candidato",
      },
      {
        title: "Mi Perfil",
        icon: UserCircle,
        href: "/portal-candidato/perfil",
      },
    ],
  },
  {
    title: "Evaluación de desempeño",
    icon: LineChart,
    href: "/evaluacion",
  },
  {
    title: "Consolidación",
    icon: Grid,
    href: "/consolidacion",
    adminOnly: true,
  },
  {
    title: "Cálculos Impositivos",
    icon: Calculator,
    href: "/calculadora",
  },
]

const footerItems = [
  {
    title: "Ayuda y Soporte",
    icon: HelpCircle,
    href: "/ayuda",
  },
  {
    title: "Configuración",
    icon: Settings,
    href: "/configuracion",
  },
  {
    title: "Cerrar Sesión",
    icon: LogOut,
    href: "/logout",
    className: "text-red-200 hover:bg-red-900/20 hover:text-red-100",
  },
]

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(true)

  // Persistir el estado del rol en localStorage
  useEffect(() => {
    const savedRole = localStorage.getItem("userRole")
    if (savedRole) {
      setIsAdmin(savedRole === "admin")
    }
  }, [])

  // Guardar el estado del rol cuando cambie
  useEffect(() => {
    localStorage.setItem("userRole", isAdmin ? "admin" : "employee")
  }, [isAdmin])

  return <UserRoleContext.Provider value={{ isAdmin, setIsAdmin }}>{children}</UserRoleContext.Provider>
}

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const { isAdmin } = useUserRole()
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(
    pathname?.startsWith("/reclutamiento")
      ? "/reclutamiento"
      : pathname?.startsWith("/solicitudes") ||
          pathname?.startsWith("/comprobantes") ||
          pathname?.startsWith("/cursos-capacitacion")
        ? "/solicitudes"
        : null,
  )

  const toggleSubmenu = (href: string) => {
    setOpenSubmenu(openSubmenu === href ? null : href)
  }

  const isActive = (href: string) => pathname?.startsWith(href)
  const isExactActive = (href: string) => pathname === href

  // Filtrar los elementos del menú según el rol
  const filteredMenuItems = menuItems.filter((item) => {
    if (isAdmin) return !item.hidden
    return !item.hidden && !item.adminOnly
  })

  // Modificar los submenús según el rol
  const getFilteredSubItems = (item: any) => {
    if (!item.subItems) return []

    if (isAdmin) return item.subItems.filter((subItem: any) => !subItem.hidden)

    if (item.href === "/reclutamiento") {
      // Para empleado, en reclutamiento solo mostrar portal público
      return item.subItems.filter((subItem: any) => !subItem.hidden && !subItem.adminOnly)
    }

    return item.subItems.filter((subItem: any) => !subItem.hidden && !subItem.adminOnly)
  }

  return (
    <>
      <div className="md:hidden fixed top-4 left-4 z-50">
        <Button variant="outline" size="icon" onClick={() => setCollapsed(!collapsed)} className="bg-white">
          {collapsed ? <Menu size={20} /> : <X size={20} />}
        </Button>
      </div>

      <aside
        className={cn(
          "bg-gradient-to-b from-blue-600 to-blue-700 text-white flex flex-col transition-all duration-300 ease-in-out border-r border-blue-500/30",
          collapsed ? "w-0 -translate-x-full md:translate-x-0 md:w-20" : "w-64",
          "fixed md:relative z-40 h-screen min-h-screen",
        )}
      >
        <div className="flex flex-col">
          {/* Logo y nombre */}
          <div className="p-4 flex items-center gap-3">
            <div
              className={cn(
                "bg-white flex items-center justify-center text-blue-600 font-bold w-10 h-10 rounded-lg",
                collapsed ? "rounded-full mx-auto" : "rounded-md",
              )}
            >
              HT
            </div>
            {!collapsed && <span className="text-xl font-semibold text-white">Ho-Tech</span>}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCollapsed(!collapsed)}
              className={cn(
                "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-10 w-10 text-blue-100 hover:text-white transition-colors duration-200 hover:bg-blue-700 ml-auto",
                collapsed ? "absolute right-2 top-2" : "ml-auto",
              )}
            >
              {collapsed ? <ChevronDown size={20} /> : <ChevronLeft size={20} />}
            </Button>
          </div>

          {/* Avatar y datos del usuario */}
          <div className="px-4 py-3 flex items-center gap-3 mb-4">
            
            {!collapsed && (
              <>
              <Avatar className={cn("h-8 w-8 bg-blue-700 border-2 border-white/20", collapsed && "mx-auto")}>
              <AvatarFallback className="flex h-full w-full items-center justify-center rounded-full bg-blue-600 text-white border-2 border-white/20">
                JP
              </AvatarFallback>
            </Avatar>
              <div className="text-white flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-sm">Juan Pérez</p>
                </div>
                <p className="text-xs text-blue-100 mt-1">{isAdmin ? "Administrador" : "Empleado"}</p>
              </div>
              </>
            )}
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-2 custom-scrollbar">
          <ul className="space-y-1 px-2 text-sm">
            {filteredMenuItems.map((item) => (
              <li key={item.href} className="mb-1">
                {item.hasSubmenu ? (
                  <div>
                    <button
                      onClick={() => toggleSubmenu(item.href)}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors border-l-4 group",
                        isActive(item.href)
                          ? "bg-white/10 border-white"
                          : "hover:bg-white/5 border-transparent hover:border-white/50",
                        collapsed && "justify-center px-0 border-l-0",
                      )}
                    >
                      <div className={cn("flex items-center justify-center", collapsed ? "w-full" : "")}>
                        <item.icon
                          size={collapsed ? 22 : 20}
                          className={cn(
                            "transition-colors duration-200",
                            collapsed ? "mx-auto" : "",
                            isActive(item.href) ? "text-white" : "text-blue-100 group-hover:text-white",
                          )}
                        />
                      </div>
                      {!collapsed && (
                        <>
                          <span className="flex-1 text-left">{item.title}</span>
                          {openSubmenu === item.href ? (
                            <ChevronUp size={16} className="transition-transform duration-200" />
                          ) : (
                            <ChevronDown size={16} className="transition-transform duration-200" />
                          )}
                        </>
                      )}
                    </button>
                    {!collapsed && openSubmenu === item.href && (
                      <ul className="mt-1 ml-4 space-y-1 border-l border-white/10 pl-2">
                        {getFilteredSubItems(item).map((subItem: any) => (
                          <li key={subItem.href}>
                            <Link
                              href={subItem.href}
                              className={cn(
                                "flex items-center gap-3 px-3 py-2 rounded-md transition-colors hover:bg-white/5 border-l-4",
                                isExactActive(subItem.href)
                                  ? "text-white bg-white/5 border-white"
                                  : "text-blue-100 hover:text-white border-transparent hover:border-white/50",
                              )}
                            >
                              <subItem.icon size={16} />
                              <span>{subItem.title === "Configuración" ? "Ajustes" : subItem.title}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors border-l-4 group",
                      isActive(item.href)
                        ? "bg-white/10 border-white"
                        : "hover:bg-white/5 border-transparent hover:border-white/50",
                      collapsed && "justify-center px-0 border-l-0",
                    )}
                  >
                    <div className={cn("flex items-center justify-center", collapsed ? "w-full" : "")}>
                      <item.icon
                        size={collapsed ? 22 : 20}
                        className={cn(
                          "transition-colors duration-200",
                          collapsed ? "mx-auto" : "",
                          isActive(item.href) ? "text-white" : "text-blue-100 group-hover:text-white",
                        )}
                      />
                    </div>
                    {!collapsed && (
                      <>
                        <span className="flex-1">{item.title}</span>
                        {item.badge && (
                          <Badge className={cn("text-xs font-medium", item.badge.color)}>{item.badge.count}</Badge>
                        )}
                      </>
                    )}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto pt-2 pb-4">
          <ul className="space-y-1 px-2 text-sm">
            {footerItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors hover:bg-white/5 group border-l-4 border-transparent hover:border-white/50",
                    item.className,
                    collapsed && "justify-center px-0 border-l-0",
                  )}
                >
                  <div className={cn("flex items-center justify-center", collapsed ? "w-full" : "")}>
                    <item.icon
                      size={collapsed ? 22 : 20}
                      className={cn(
                        "transition-colors duration-200",
                        collapsed ? "mx-auto" : "",
                        "text-blue-100 group-hover:text-white",
                      )}
                    />
                  </div>
                  {!collapsed && <span className="flex-1">{item.title}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <style jsx global>{`
      /* Estilos personalizados para la barra de desplazamiento */
      .custom-scrollbar::-webkit-scrollbar {
        width: 6px;
      }

      .custom-scrollbar::-webkit-scrollbar-track {
        background: rgba(255, 255, 255, 0.05);
        border-radius: 10px;
      }

      .custom-scrollbar::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.2);
        border-radius: 10px;
        transition: background 0.3s ease;
      }

      .custom-scrollbar::-webkit-scrollbar-thumb:hover {
        background: rgba(255, 255, 255, 0.3);
      }

      /* Para Firefox */
      .custom-scrollbar {
        scrollbar-width: thin;
        scrollbar-color: rgba(255, 255, 255, 0.2) rgba(255, 255, 255, 0.05);
      }

      /* Ensure sidebar fills viewport height */
      .min-h-screen {
        min-height: 100vh;
      }

      /* Fix for mobile devices to account for address bar */
      @supports (-webkit-touch-callout: none) {
        .min-h-screen {
          min-height: -webkit-fill-available;
        }
      }
    `}</style>
    </>
  )
}
