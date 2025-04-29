"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { CalendarDays, Building2 } from "lucide-react"

interface EmployeeDetailsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  employee: {
    id: string
    name: string
    photo?: string
    gender?: "male" | "female"
    status: string
    company: string
    branch: string
    department: string
    employeeType: string
    position: string
    contractDate: string
    endDate: string
    chainStartDate: string
    chainSeniority: string
    contractSeniority: string
  } | null
}

export function EmployeeDetailsModal({ open, onOpenChange, employee }: EmployeeDetailsModalProps) {
  if (!employee) return null

  // Modificar la función getInitials para asegurar que obtenga correctamente las iniciales
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .slice(0, 2) // Tomar solo las dos primeras palabras
      .map((part) => part[0])
      .join("")
      .toUpperCase()
  }

  // Get status badge color
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "activo":
        return "bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-950 dark:text-green-400"
      case "inactivo":
        return "bg-red-100 text-red-800 hover:bg-red-100 dark:bg-red-950 dark:text-red-400"
      case "suspendido":
        return "bg-amber-100 text-amber-800 hover:bg-amber-100 dark:bg-amber-950 dark:text-amber-400"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100 dark:bg-gray-950 dark:text-gray-400"
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      onPointerDownOutside={(e) => e.preventDefault()}
      onInteractOutside={(e) => e.preventDefault()}
      onEscapeKeyDown={(e) => e.preventDefault()}
    >
      <DialogContent className="sm:max-w-[900px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">Información del Empleado</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4">
          {/* Left column - Personal info */}
          <div className="flex flex-col items-center text-center space-y-4">
            {/* Reemplazar la sección del Avatar en el componente para eliminar las fotos y usar solo iniciales */}
            <Avatar className="h-32 w-32">
              <AvatarFallback className="text-3xl bg-blue-100 text-blue-700">
                {getInitials(employee.name)}
              </AvatarFallback>
            </Avatar>

            <div className="space-y-2">
              <h3 className="text-xl font-bold">{employee.name}</h3>
              <Badge className={getStatusColor(employee.status)}>{employee.status}</Badge>
              <p className="text-sm text-gray-500">{employee.position}</p>
              <p className="text-sm text-gray-500">{employee.department}</p>
            </div>
          </div>

          {/* Middle column - Work info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-700 flex items-center gap-2">
              <Building2 className="h-4 w-4" />
              Información Laboral
            </h4>

            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-500">Compañía</p>
                <p className="text-sm">{employee.company}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-500">Sucursal</p>
                <p className="text-sm">{employee.branch}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-500">Departamento</p>
                <p className="text-sm">{employee.department}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-500">Tipo de Empleado</p>
                <p className="text-sm">{employee.employeeType}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-500">Puesto</p>
                <p className="text-sm">{employee.position}</p>
              </div>
            </div>
          </div>

          {/* Right column - Dates and seniority */}
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-700 flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              Fechas y Antigüedad
            </h4>

            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-500">Fecha de Contrato</p>
                <p className="text-sm">{employee.contractDate}</p>
              </div>

              {employee.endDate && (
                <div>
                  <p className="text-sm font-medium text-gray-500">Fecha de Fin</p>
                  <p className="text-sm">{employee.endDate}</p>
                </div>
              )}

              <div>
                <p className="text-sm font-medium text-gray-500">Fecha de Inicio en Cadena</p>
                <p className="text-sm">{employee.chainStartDate}</p>
              </div>

              <Separator className="my-2" />

              <div>
                <p className="text-sm font-medium text-gray-500">Antigüedad en la Cadena</p>
                <p className="text-sm font-semibold text-blue-600">{employee.chainSeniority}</p>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-500">Antigüedad en Contrato</p>
                <p className="text-sm font-semibold text-blue-600">{employee.contractSeniority}</p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
