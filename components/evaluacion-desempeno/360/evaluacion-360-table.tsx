"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Eye, MoreHorizontal, FileEdit, Download, Trash2, CheckCircle2, Clock, AlertCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Evaluacion360Modal } from "./modals/evaluacion-360-modal"
import { Evaluacion360AplicarModal } from "./modals/evaluacion-360-aplicar-modal"

// Datos de ejemplo
const evaluaciones = [
  {
    id: "EV-001",
    empleado: "Juan Pérez",
    sucursal: "Oficina Central",
    ubicacion: "Ciudad de México",
    unidad: "Ventas",
    fecha: "15/03/2025",
    responsable: "María Rodríguez",
    resultado: "Pendiente",
  },
  {
    id: "EV-002",
    empleado: "María Rodríguez",
    sucursal: "Sucursal Norte",
    ubicacion: "Monterrey",
    unidad: "Recursos Humanos",
    fecha: "18/03/2025",
    responsable: "Carlos Jiménez",
    resultado: "Pendiente",
  },
  {
    id: "EV-003",
    empleado: "Carlos Jiménez",
    sucursal: "Sucursal Sur",
    ubicacion: "Guadalajara",
    unidad: "Tecnología",
    fecha: "10/03/2025",
    responsable: "Ana Martínez",
    resultado: "Activa",
  },
  {
    id: "EV-004",
    empleado: "Ana Martínez",
    sucursal: "Oficina Central",
    ubicacion: "Ciudad de México",
    unidad: "Finanzas",
    fecha: "05/03/2025",
    responsable: "Juan Pérez",
    resultado: "Finalizada - Excelente",
  },
  {
    id: "EV-005",
    empleado: "Roberto Sánchez",
    sucursal: "Sucursal Norte",
    ubicacion: "Monterrey",
    unidad: "Marketing",
    fecha: "02/03/2025",
    responsable: "María Rodríguez",
    resultado: "Finalizada - Bueno",
  },
]

export function Evaluacion360Table({ status }: { status: string }) {
  const [selectedRows, setSelectedRows] = useState<string[]>([])
  const [showDetalleModal, setShowDetalleModal] = useState(false)
  const [showAplicarModal, setShowAplicarModal] = useState(false)
  const [selectedEvaluacion, setSelectedEvaluacion] = useState<any>(null)

  const filteredEvaluaciones = evaluaciones.filter((ev) => {
    if (status === "pendiente") return ev.resultado === "Pendiente"
    if (status === "activa") return ev.resultado === "Activa"
    if (status === "finalizada") return ev.resultado.startsWith("Finalizada")
    return true
  })

  const handleSelectAll = () => {
    if (selectedRows.length === filteredEvaluaciones.length) {
      setSelectedRows([])
    } else {
      setSelectedRows(filteredEvaluaciones.map((ev) => ev.id))
    }
  }

  const handleSelectRow = (id: string) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter((rowId) => rowId !== id))
    } else {
      setSelectedRows([...selectedRows, id])
    }
  }

  const handleVerDetalle = (evaluacion: any) => {
    setSelectedEvaluacion(evaluacion)
    setShowDetalleModal(true)
  }

  const handleAplicar = (evaluacion: any) => {
    setSelectedEvaluacion(evaluacion)
    setShowAplicarModal(true)
  }

  const getStatusBadge = (resultado: string) => {
    if (resultado === "Pendiente") {
      return (
        <Badge variant="outline" className="flex items-center gap-1 bg-amber-50 text-amber-700 border-amber-200">
          <Clock className="h-3 w-3" /> Pendiente
        </Badge>
      )
    } else if (resultado === "Activa") {
      return (
        <Badge variant="outline" className="flex items-center gap-1 bg-blue-50 text-blue-700 border-blue-200">
          <AlertCircle className="h-3 w-3" /> Activa
        </Badge>
      )
    } else if (resultado.includes("Excelente")) {
      return (
        <Badge variant="outline" className="flex items-center gap-1 bg-green-50 text-green-700 border-green-200">
          <CheckCircle2 className="h-3 w-3" /> Excelente
        </Badge>
      )
    } else if (resultado.includes("Bueno")) {
      return (
        <Badge variant="outline" className="flex items-center gap-1 bg-green-50 text-green-700 border-green-200">
          <CheckCircle2 className="h-3 w-3" /> Bueno
        </Badge>
      )
    }
    return <Badge>{resultado}</Badge>
  }

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">
                <Checkbox
                  checked={selectedRows.length === filteredEvaluaciones.length && filteredEvaluaciones.length > 0}
                  onCheckedChange={handleSelectAll}
                />
              </TableHead>
              <TableHead>ID</TableHead>
              <TableHead>Empleado</TableHead>
              <TableHead>Sucursal</TableHead>
              <TableHead>Unidad</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Responsable</TableHead>
              <TableHead>Resultado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEvaluaciones.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="h-24 text-center">
                  No hay evaluaciones {status}s
                </TableCell>
              </TableRow>
            ) : (
              filteredEvaluaciones.map((evaluacion) => (
                <TableRow key={evaluacion.id}>
                  <TableCell>
                    <Checkbox
                      checked={selectedRows.includes(evaluacion.id)}
                      onCheckedChange={() => handleSelectRow(evaluacion.id)}
                    />
                  </TableCell>
                  <TableCell className="font-medium">{evaluacion.id}</TableCell>
                  <TableCell>{evaluacion.empleado}</TableCell>
                  <TableCell>{evaluacion.sucursal}</TableCell>
                  <TableCell>{evaluacion.unidad}</TableCell>
                  <TableCell>{evaluacion.fecha}</TableCell>
                  <TableCell>{evaluacion.responsable}</TableCell>
                  <TableCell>{getStatusBadge(evaluacion.resultado)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Abrir menú</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleVerDetalle(evaluacion)}>
                          <Eye className="mr-2 h-4 w-4" /> Ver detalle
                        </DropdownMenuItem>
                        {(evaluacion.resultado === "Pendiente" || evaluacion.resultado === "Activa") && (
                          <DropdownMenuItem onClick={() => handleAplicar(evaluacion)}>
                            <FileEdit className="mr-2 h-4 w-4" /> Aplicar evaluación
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Download className="mr-2 h-4 w-4" /> Descargar PDF
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="mr-2 h-4 w-4" /> Eliminar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {selectedEvaluacion && (
        <>
          <Evaluacion360Modal
            open={showDetalleModal}
            onOpenChange={setShowDetalleModal}
            evaluacion={selectedEvaluacion}
          />

          <Evaluacion360AplicarModal
            open={showAplicarModal}
            onOpenChange={setShowAplicarModal}
            evaluacion={selectedEvaluacion}
          />
        </>
      )}
    </>
  )
}
