"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, UserPlus, FileText } from "lucide-react"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { RecomendarCandidatoModal } from "./modals/recomendar-candidato-modal"

// Datos de ejemplo
const empleados = [
  {
    id: 1,
    nombre: "Juan Pérez",
    empresa: "Hotel Playa Dorada",
    sucursal: "Punta Cana",
    departamento: "Cocina",
    fechaContratacion: "15/03/2020",
    estado: "Activo",
    puesto: "Chef Ejecutivo Cocina",
    experiencia: "8",
    iniciales: "JP",
    valoracion: {
      evaluacion360: "85%",
      competencias: "90%",
      objetivos: "88%",
    },
  },
  {
    id: 2,
    nombre: "María Rodríguez",
    empresa: "Hotel Playa Dorada",
    sucursal: "Santo Domingo",
    departamento: "Administración",
    fechaContratacion: "05/06/2019",
    estado: "Activo",
    puesto: "Gerente Administrativo",
    experiencia: "10",
    iniciales: "MR",
    valoracion: {
      evaluacion360: "92%",
      competencias: "94%",
      objetivos: "95%",
    },
  },
  {
    id: 3,
    nombre: "Carlos Sánchez",
    empresa: "Hotel Playa Dorada",
    sucursal: "La Romana",
    departamento: "Mantenimiento",
    fechaContratacion: "10/01/2021",
    estado: "Activo",
    puesto: "Jefe de Mantenimiento",
    experiencia: "6",
    iniciales: "CS",
    valoracion: {
      evaluacion360: "78%",
      competencias: "82%",
      objetivos: "80%",
    },
  },
]

export default function ConsolidacionEmpleados() {
  const [searchTerm, setSearchTerm] = useState("")
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedEmpleado, setSelectedEmpleado] = useState<(typeof empleados)[0] | null>(null)

  const filteredEmpleados = empleados.filter((empleado) =>
    empleado.nombre.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleRecomendarClick = (empleado: (typeof empleados)[0]) => {
    setSelectedEmpleado(empleado)
    setModalOpen(true)
  }

  return (
    <>
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">Consolidación de Empleados en General</h2>
                <p className="text-muted-foreground">Listado centralizado de todos los empleados de la empresa.</p>
              </div>
              <Button variant="outline" className="flex items-center gap-2">
                <FileText size={16} />
                Descargar
              </Button>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Buscar empleado..."
                  className="pl-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <Select defaultValue="todas">
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Empresas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas las empresas</SelectItem>
                  <SelectItem value="hotel">Hotel Playa Dorada</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="todas">
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Sucursales" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas las sucursales</SelectItem>
                  <SelectItem value="punta-cana">Punta Cana</SelectItem>
                  <SelectItem value="santo-domingo">Santo Domingo</SelectItem>
                  <SelectItem value="la-romana">La Romana</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="todos">
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  <SelectItem value="activo">Activo</SelectItem>
                  <SelectItem value="cesado">Cesado</SelectItem>
                  <SelectItem value="despedido">Despedido</SelectItem>
                  <SelectItem value="liquidado">Liquidado</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Empleado</TableHead>
                    <TableHead>Empresa/Sucursal</TableHead>
                    <TableHead>Departamento</TableHead>
                    <TableHead>Fecha Contratación</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Resultados de la Evaluación</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEmpleados.map((empleado) => (
                    <TableRow key={empleado.id}>
                      <TableCell>
                        <div className="font-medium">{empleado.nombre}</div>
                        <div className="text-xs text-gray-500">Código {empleado.id.toString().padStart(3, "0")}</div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-medium">{empleado.empresa}</span>
                          <span className="text-sm text-muted-foreground">{empleado.sucursal}</span>
                        </div>
                      </TableCell>
                      <TableCell>{empleado.departamento}</TableCell>
                      <TableCell>{empleado.fechaContratacion}</TableCell>
                      <TableCell>
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{empleado.estado}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Evaluación 360°:</span>
                            <Link
                              href="/evaluacion"
                              className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline"
                            >
                              {empleado.valoracion.evaluacion360}
                            </Link>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Competencias:</span>
                            <Link
                              href="/evaluacion"
                              className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline"
                            >
                              {empleado.valoracion.competencias}
                            </Link>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Objetivos:</span>
                            <Link
                              href="/evaluacion"
                              className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline"
                            >
                              {empleado.valoracion.objetivos}
                            </Link>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          {/* Botón "Ver detalles" oculto por solicitud del usuario */}
                          <Button size="sm" variant="default" onClick={() => handleRecomendarClick(empleado)}>
                            <UserPlus className="h-4 w-4 mr-1" />
                            Recomendar
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </CardContent>
      </Card>

      {selectedEmpleado && (
        <RecomendarCandidatoModal open={modalOpen} onOpenChange={setModalOpen} empleado={selectedEmpleado} />
      )}
    </>
  )
}
