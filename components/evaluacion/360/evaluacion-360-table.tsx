"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Eye, FileText, Calendar, Download } from "lucide-react"
import { Evaluacion360Modal } from "./modals/evaluacion-360-modal"
import { Evaluacion360AplicarModal } from "./modals/evaluacion-360-aplicar-modal"

// Datos de ejemplo
const evaluaciones = [
  {
    id: "1",
    empleado: "Juan Pérez",
    sucursal: "Central",
    ubicacion: "Sede Principal",
    unidad: "Ventas",
    fecha: "15/03/2023",
    responsable: "María González",
    resultado: "85%",
    estado: "pendiente",
  },
  {
    id: "2",
    empleado: "Ana Rodríguez",
    sucursal: "Norte",
    ubicacion: "Edificio Norte",
    unidad: "Recursos Humanos",
    fecha: "20/03/2023",
    responsable: "Carlos Martínez",
    resultado: "92%",
    estado: "activa",
  },
  {
    id: "3",
    empleado: "Luis Sánchez",
    sucursal: "Sur",
    ubicacion: "Sede Sur",
    unidad: "IT",
    fecha: "10/03/2023",
    responsable: "Patricia López",
    resultado: "78%",
    estado: "finalizada",
  },
  {
    id: "4",
    empleado: "Carmen Díaz",
    sucursal: "Central",
    ubicacion: "Sede Principal",
    unidad: "Finanzas",
    fecha: "25/03/2023",
    responsable: "Roberto Gómez",
    resultado: "88%",
    estado: "activa",
  },
  {
    id: "5",
    empleado: "Miguel Torres",
    sucursal: "Norte",
    ubicacion: "Edificio Norte",
    unidad: "Marketing",
    fecha: "18/03/2023",
    responsable: "Laura Ramírez",
    resultado: "90%",
    estado: "pendiente",
  },
]

export function Evaluacion360Table() {
  const [selectedRows, setSelectedRows] = useState<string[]>([])
  const [showDetalleModal, setShowDetalleModal] = useState(false)
  const [showAplicarModal, setShowAplicarModal] = useState(false)
  const [selectedEvaluacion, setSelectedEvaluacion] = useState<any>(null)

  const toggleRow = (id: string) => {
    setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]))
  }

  const toggleAll = () => {
    setSelectedRows((prev) => (prev.length === evaluaciones.length ? [] : evaluaciones.map((e) => e.id)))
  }

  const handleVerDetalle = (evaluacion: any) => {
    setSelectedEvaluacion(evaluacion)
    setShowDetalleModal(true)
  }

  const handleAplicar = (evaluacion: any) => {
    setSelectedEvaluacion(evaluacion)
    setShowAplicarModal(true)
  }

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">
                <Checkbox
                  checked={selectedRows.length === evaluaciones.length}
                  onCheckedChange={toggleAll}
                  aria-label="Seleccionar todas"
                />
              </TableHead>
              <TableHead>Empleado</TableHead>
              <TableHead>Sucursal</TableHead>
              <TableHead>Unidad</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Responsable</TableHead>
              <TableHead>Resultado</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {evaluaciones.map((evaluacion) => (
              <TableRow key={evaluacion.id}>
                <TableCell>
                  <Checkbox
                    checked={selectedRows.includes(evaluacion.id)}
                    onCheckedChange={() => toggleRow(evaluacion.id)}
                    aria-label={`Seleccionar ${evaluacion.empleado}`}
                  />
                </TableCell>
                <TableCell className="font-medium">{evaluacion.empleado}</TableCell>
                <TableCell>{evaluacion.sucursal}</TableCell>
                <TableCell>{evaluacion.unidad}</TableCell>
                <TableCell>{evaluacion.fecha}</TableCell>
                <TableCell>{evaluacion.responsable}</TableCell>
                <TableCell>{evaluacion.resultado}</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={
                      evaluacion.estado === "pendiente"
                        ? "bg-blue-100 text-blue-800 hover:bg-blue-100"
                        : evaluacion.estado === "activa"
                          ? "bg-amber-100 text-amber-800 hover:bg-amber-100"
                          : "bg-green-100 text-green-800 hover:bg-green-100"
                    }
                  >
                    {evaluacion.estado === "pendiente"
                      ? "Pendiente"
                      : evaluacion.estado === "activa"
                        ? "Activa"
                        : "Finalizada"}
                  </Badge>
                </TableCell>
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
                        <Eye className="mr-2 h-4 w-4" />
                        Ver detalle
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleAplicar(evaluacion)}>
                        <FileText className="mr-2 h-4 w-4" />
                        Aplicar evaluación
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <Calendar className="mr-2 h-4 w-4" />
                        Programar
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Download className="mr-2 h-4 w-4" />
                        Descargar resultados
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {showDetalleModal && selectedEvaluacion && (
        <Evaluacion360Modal
          evaluacion={selectedEvaluacion}
          open={showDetalleModal}
          onOpenChange={setShowDetalleModal}
        />
      )}

      {showAplicarModal && selectedEvaluacion && (
        <Evaluacion360AplicarModal
          evaluacion={selectedEvaluacion}
          open={showAplicarModal}
          onOpenChange={setShowAplicarModal}
        />
      )}
    </>
  )
}
