"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, LucideIcon } from "lucide-react"
import Link from "next/link"
import { ReactNode } from "react"

export interface PageHeaderProps {
  /** Título principal del header */
  title: string
  /** Descripción o subtítulo (opcional) */
  description?: string
  /** Configuración del botón "Volver" */
  backButton?: {
    /** Texto del botón (default: "Volver") */
    label?: string
    /** URL o ruta a la que redirige */
    href?: string
    /** Función onClick personalizada (si no se usa href) */
    onClick?: () => void
    /** Icono personalizado (opcional) */
    icon?: LucideIcon
  }
  /** Configuración del botón de acción principal */
  primaryAction?: {
    /** Texto del botón */
    label: string
    /** Función onClick */
    onClick: () => void
    /** Icono del botón (opcional) */
    icon?: LucideIcon
    /** Variante del botón (default: "default") */
    variant?: "default" | "outline" | "destructive" | "secondary" | "ghost" | "link"
    /** Si está deshabilitado */
    disabled?: boolean
  }
  /** Botones adicionales (se mostrarán después del botón principal) */
  secondaryActions?: Array<{
    label: string
    onClick: () => void
    icon?: LucideIcon
    variant?: "default" | "outline" | "destructive" | "secondary" | "ghost" | "link"
    disabled?: boolean
  }>
  /** Contenido personalizado adicional (se mostrará después de los botones) */
  children?: ReactNode
  /** Clase CSS adicional para el contenedor */
  className?: string
}

export function PageHeader({
  title,
  description,
  backButton,
  primaryAction,
  secondaryActions,
  children,
  className = "",
}: PageHeaderProps) {
  const BackIcon = backButton?.icon || ChevronLeft

  return (
    <div className={`w-full border-gray-200 ${className}`}>
      <div className="max-sm:py-4 pb-4">
        {/* Desktop Layout: Todo en una fila */}
        <div className="hidden sm:flex items-center justify-between gap-4">
          {/* Sección izquierda: Botón Volver + Título/Descripción */}
          <div className="flex items-center gap-4 flex-1 min-w-0">
            {backButton && (
              <div className="flex-shrink-0">
                {backButton.href ? (
                  <Button
                    variant="outline"
                    asChild
                    className="bg-white border-gray-200 hover:bg-gray-50"
                  >
                    <Link href={backButton.href}>
                      <BackIcon className="h-4 w-4 mr-1.5" />
                      <span>{backButton.label || "Volver"}</span>
                    </Link>
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    onClick={backButton.onClick}
                    className="bg-white border-gray-200 hover:bg-gray-50"
                  >
                    <BackIcon className="h-4 w-4 mr-1.5" />
                    <span>{backButton.label || "Volver"}</span>
                  </Button>
                )}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold text-gray-900 leading-tight">{title}</h1>
              {description && (
                <p className="text-sm text-gray-600 mt-1">{description}</p>
              )}
            </div>
          </div>

          {/* Sección derecha: Botones de acción */}
          <div className="flex items-center gap-3 flex-shrink-0">
            {secondaryActions?.map((action, index) => {
              const ActionIcon = action.icon
              return (
                <Button
                  key={index}
                  variant={action.variant || "outline"}
                  onClick={action.onClick}
                  disabled={action.disabled}
                  className={action.variant === "outline" ? "bg-white border-gray-200 hover:bg-gray-50" : ""}
                >
                  {ActionIcon && <ActionIcon className="h-4 w-4 mr-2" />}
                  <span>{action.label}</span>
                </Button>
              )
            })}
            {primaryAction && (
              <Button
                variant={primaryAction.variant || "default"}
                onClick={primaryAction.onClick}
                disabled={primaryAction.disabled}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {primaryAction.icon && <primaryAction.icon className="h-4 w-4 mr-2" />}
                <span>{primaryAction.label}</span>
              </Button>
            )}
            {children}
          </div>
        </div>

        {/* Mobile Layout: Botones arriba, título/descripción abajo */}
        <div className="flex flex-col gap-4 sm:hidden">
          {/* Fila superior: Botones */}
          <div className="flex items-center gap-3 justify-between">
            {backButton && (
              <div className="flex-shrink-0">
                {backButton.href ? (
                  <Button
                    variant="outline"
                    asChild
                    size="sm"
                    className="bg-white border-gray-200 hover:bg-gray-50 flex-1"
                  >
                    <Link href={backButton.href}>
                      <BackIcon className="h-4 w-4 mr-1.5" />
                      <span>{backButton.label || "Volver"}</span>
                    </Link>
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    onClick={backButton.onClick}
                    size="sm"
                    className="bg-white border-gray-200 hover:bg-gray-50 flex-1"
                  >
                    <BackIcon className="h-4 w-4 mr-1.5" />
                    <span>{backButton.label || "Volver"}</span>
                  </Button>
                )}
              </div>
            )}
            {primaryAction && (
              <Button
                variant={primaryAction.variant || "default"}
                onClick={primaryAction.onClick}
                disabled={primaryAction.disabled}
                size="sm"
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {primaryAction.icon && <primaryAction.icon className="h-4 w-4 mr-2" />}
                <span>{primaryAction.label}</span>
              </Button>
            )}
            
            {children}
          </div>

          {/* Fila inferior: Título y descripción */}
          <div>
            <h1 className="text-xl font-bold text-gray-900 leading-tight">{title}</h1>
            {description && (
              <p className="text-sm text-gray-600 mt-1">{description}</p>
            )}
          </div>
          <div className="grid grid-cols-1 gap-2">
            {secondaryActions?.map((action, index) => {
              const ActionIcon = action.icon
              return (
                <Button
                  key={index}
                  variant={action.variant || "outline"}
                  onClick={action.onClick}
                  disabled={action.disabled}
                  size="sm"
                  className={action.variant === "outline" ? "bg-white border-gray-200 hover:bg-gray-50" : ""}
                >
                  {ActionIcon && <ActionIcon className="h-4 w-4 mr-2" />}
                  <span>{action.label}</span>
                </Button>
              )
            })}

          </div>
        </div>
      </div>
    </div>
  )
}

