"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Download } from "lucide-react"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { FileText } from "lucide-react"

// Datos de ejemplo
const empleadoSeleccionado = {
  id: 1,
  nombre: "Juan Pérez",
  salarioBase: "RD$ 85,000.00",
}

const datosISR = [
  {
    fecha: "Noviembre 2023",
    salarioBase: "RD$ 85,000.00",
    porcentaje: "15%",
    total: "RD$ 12,500.00",
    fechaVencimiento: "20/12/2023",
    estado: "Pendiente",
  },
  {
    fecha: "Octubre 2023",
    salarioBase: "RD$ 85,000.00",
    porcentaje: "15%",
    total: "RD$ 12,500.00",
    fechaVencimiento: "20/11/2023",
    estado: "Pagado",
  },
  {
    fecha: "Septiembre 2023",
    salarioBase: "RD$ 85,000.00",
    porcentaje: "15%",
    total: "RD$ 12,500.00",
    fechaVencimiento: "20/10/2023",
    estado: "Pagado",
  },
]

const datosTSS = [
  {
    fecha: "Noviembre 2023",
    salarioBase: "RD$ 85,000.00",
    porcentajeEmpleado: "3.04%",
    totalEmpleado: "RD$ 2,533.33",
    porcentajeEmpleador: "7.10%",
    totalEmpleador: "RD$ 5,916.67",
    estado: "Pendiente",
  },
  {
    fecha: "Octubre 2023",
    salarioBase: "RD$ 85,000.00",
    porcentajeEmpleado: "3.04%",
    totalEmpleado: "RD$ 2,533.33",
    porcentajeEmpleador: "7.10%",
    totalEmpleador: "RD$ 5,916.67",
    estado: "Pagado",
  },
]

const datosAFP = [
  {
    fecha: "Noviembre 2023",
    salarioBase: "RD$ 85,000.00",
    porcentaje: "2.87%",
    total: "RD$ 2,391.67",
    entidadAFP: "AFP Popular",
    estado: "Pendiente",
  },
  {
    fecha: "Octubre 2023",
    salarioBase: "RD$ 85,000.00",
    porcentaje: "2.87%",
    total: "RD$ 2,391.67",
    entidadAFP: "AFP Popular",
    estado: "Pagado",
  },
]

const datosINFOTEP = [
  {
    fecha: "Noviembre 2023",
    salarioBase: "RD$ 85,000.00",
    porcentaje: "1%",
    total: "RD$ 833.33",
    fechaVencimiento: "10/12/2023",
    estado: "Pendiente",
  },
  {
    fecha: "Octubre 2023",
    salarioBase: "RD$ 85,000.00",
    porcentaje: "1%",
    total: "RD$ 833.33",
    fechaVencimiento: "10/11/2023",
    estado: "Pagado",
  },
]

export default function ConsolidacionDetallesImpositivos() {
  const [activeTab, setActiveTab] = useState("isr")

  return (
    <Card>
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Detalles Impositivos por Empleado</h2>
              <p className="text-muted-foreground">Información detallada de impuestos y aportaciones por empleado.</p>
            </div>
            <Button variant="outline" className="flex items-center gap-2">
              <FileText size={16} />
              Descargar
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Select defaultValue="1">
                <SelectTrigger className="w-[250px]">
                  <SelectValue placeholder="Seleccionar empleado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Juan Pérez</SelectItem>
                  <SelectItem value="2">María Rodríguez</SelectItem>
                  <SelectItem value="3">Carlos Sánchez</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="2023">
                <SelectTrigger className="w-[100px]">
                  <SelectValue placeholder="Año" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2022">2022</SelectItem>
                  <SelectItem value="2021">2021</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="noviembre">
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Mes" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="enero">Enero</SelectItem>
                  <SelectItem value="febrero">Febrero</SelectItem>
                  <SelectItem value="marzo">Marzo</SelectItem>
                  <SelectItem value="abril">Abril</SelectItem>
                  <SelectItem value="mayo">Mayo</SelectItem>
                  <SelectItem value="junio">Junio</SelectItem>
                  <SelectItem value="julio">Julio</SelectItem>
                  <SelectItem value="agosto">Agosto</SelectItem>
                  <SelectItem value="septiembre">Septiembre</SelectItem>
                  <SelectItem value="octubre">Octubre</SelectItem>
                  <SelectItem value="noviembre">Noviembre</SelectItem>
                  <SelectItem value="diciembre">Diciembre</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button variant="outline" className="hidden">
              <Download className="mr-2 h-4 w-4" />
              Exportar
            </Button>
          </div>

          <Tabs defaultValue="isr" onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="isr">ISR</TabsTrigger>
              <TabsTrigger value="tss">TSS</TabsTrigger>
              <TabsTrigger value="afp">AFP</TabsTrigger>
              <TabsTrigger value="infotep">INFOTEP</TabsTrigger>
            </TabsList>

            <TabsContent value="isr">
              <div className="rounded-md border mt-4">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fecha</TableHead>
                      <TableHead>Salario Base</TableHead>
                      <TableHead>Porcentaje</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Fecha Vencimiento</TableHead>
                      <TableHead>Estado</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {datosISR.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell>{item.fecha}</TableCell>
                        <TableCell>{item.salarioBase}</TableCell>
                        <TableCell>{item.porcentaje}</TableCell>
                        <TableCell>{item.total}</TableCell>
                        <TableCell>{item.fechaVencimiento}</TableCell>
                        <TableCell>
                          <Badge
                            className={`${
                              item.estado === "Pendiente"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-green-100 text-green-800"
                            }`}
                          >
                            {item.estado}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="tss">
              <div className="rounded-md border mt-4">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fecha</TableHead>
                      <TableHead>Salario Base</TableHead>
                      <TableHead>% Empleado</TableHead>
                      <TableHead>Total Empleado</TableHead>
                      <TableHead>% Empleador</TableHead>
                      <TableHead>Total Empleador</TableHead>
                      <TableHead>Estado</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {datosTSS.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell>{item.fecha}</TableCell>
                        <TableCell>{item.salarioBase}</TableCell>
                        <TableCell>{item.porcentajeEmpleado}</TableCell>
                        <TableCell>{item.totalEmpleado}</TableCell>
                        <TableCell>{item.porcentajeEmpleador}</TableCell>
                        <TableCell>{item.totalEmpleador}</TableCell>
                        <TableCell>
                          <Badge
                            className={`${
                              item.estado === "Pendiente"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-green-100 text-green-800"
                            }`}
                          >
                            {item.estado}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="afp">
              <div className="rounded-md border mt-4">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fecha</TableHead>
                      <TableHead>Salario Base</TableHead>
                      <TableHead>Porcentaje</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Entidad AFP</TableHead>
                      <TableHead>Estado</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {datosAFP.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell>{item.fecha}</TableCell>
                        <TableCell>{item.salarioBase}</TableCell>
                        <TableCell>{item.porcentaje}</TableCell>
                        <TableCell>{item.total}</TableCell>
                        <TableCell>{item.entidadAFP}</TableCell>
                        <TableCell>
                          <Badge
                            className={`${
                              item.estado === "Pendiente"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-green-100 text-green-800"
                            }`}
                          >
                            {item.estado}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="infotep">
              <div className="rounded-md border mt-4">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fecha</TableHead>
                      <TableHead>Salario Base</TableHead>
                      <TableHead>Porcentaje</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Fecha Vencimiento</TableHead>
                      <TableHead>Estado</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {datosINFOTEP.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell>{item.fecha}</TableCell>
                        <TableCell>{item.salarioBase}</TableCell>
                        <TableCell>{item.porcentaje}</TableCell>
                        <TableCell>{item.total}</TableCell>
                        <TableCell>{item.fechaVencimiento}</TableCell>
                        <TableCell>
                          <Badge
                            className={`${
                              item.estado === "Pendiente"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-green-100 text-green-800"
                            }`}
                          >
                            {item.estado}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </CardContent>
    </Card>
  )
}
