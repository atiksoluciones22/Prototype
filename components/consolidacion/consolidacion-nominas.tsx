"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, FileText } from "lucide-react"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"

// Datos de ejemplo
const empleados = [
  {
    id: 1,
    nombre: "Juan Pérez",
    cedula: "001-1234567-8",
    empresa: "Hotel Playa Dorada",
    sucursal: "Punta Cana",
    tipoContrato: "Indefinido",
    salarioBase: "RD$ 85,000.00",
    fechaIngreso: "15/03/2020",
    estado: "Activo",
  },
  {
    id: 2,
    nombre: "María Rodríguez",
    cedula: "001-2345678-9",
    empresa: "Hotel Playa Dorada",
    sucursal: "Santo Domingo",
    tipoContrato: "Indefinido",
    salarioBase: "RD$ 95,000.00",
    fechaIngreso: "05/06/2019",
    estado: "Activo",
  },
  {
    id: 3,
    nombre: "Carlos Sánchez",
    cedula: "001-3456789-0",
    empresa: "Hotel Playa Dorada",
    sucursal: "La Romana",
    tipoContrato: "Temporal",
    salarioBase: "RD$ 75,000.00",
    fechaIngreso: "10/01/2021",
    estado: "Activo",
  },
]

export default function ConsolidacionNominas() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredEmpleados = empleados.filter((empleado) =>
    empleado.nombre.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <Card>
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Consolidación de Nóminas</h2>
              <p className="text-muted-foreground">
                Datos consolidados sobre cálculos de nómina, prestaciones y beneficios.
              </p>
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
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Departamentos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos los departamentos</SelectItem>
                <SelectItem value="cocina">Cocina</SelectItem>
                <SelectItem value="recepcion">Recepción</SelectItem>
                <SelectItem value="mantenimiento">Mantenimiento</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Empleado</TableHead>
                  <TableHead>Cédula</TableHead>
                  <TableHead>Empresa/Sucursal</TableHead>
                  <TableHead>Tipo Contrato</TableHead>
                  <TableHead>Salario Base</TableHead>
                  <TableHead>Fecha Ingreso</TableHead>
                  <TableHead>Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEmpleados.map((empleado) => (
                  <TableRow key={empleado.id}>
                    <TableCell>
                      <div className="font-medium">{empleado.nombre}</div>
                      <div className="text-xs text-gray-500">Código {empleado.id.toString().padStart(3, "0")}</div>
                    </TableCell>
                    <TableCell>{empleado.cedula}</TableCell>
                    <TableCell>
                      {empleado.empresa} / {empleado.sucursal}
                    </TableCell>
                    <TableCell>{empleado.tipoContrato}</TableCell>
                    <TableCell>{empleado.salarioBase}</TableCell>
                    <TableCell>{empleado.fechaIngreso}</TableCell>
                    <TableCell>
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">{empleado.estado}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
