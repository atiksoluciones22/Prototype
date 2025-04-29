"use client"

import { useState } from "react"
import {
  Search,
  Info,
  FileText,
  ArrowRight,
  Download,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Datos de ejemplo
const empleados = [
  {
    id: 1,
    nombre: "Juan Pérez",
    empresa: "Hotel Playa Dorada",
    sucursal: "Punta Cana",
    salario: "RD$ 83,333.33",
    isr: { porcentaje: "15%", total: "RD$ 12,500" },
    tssEmpleado: { porcentaje: "3.04%", total: "RD$ 2,533.33" },
    tssEmpleador: { porcentaje: "7.1%", total: "RD$ 5,916.67" },
    afp: { porcentaje: "2.87%", total: "RD$ 2,391.67" },
    infotep: { porcentaje: "1%", total: "RD$ 833.33" },
    totalAporte: "RD$ 24,175",
    vencimiento: "20/12/2023",
    estado: "Pendiente",
  },
  {
    id: 2,
    nombre: "María Rodríguez",
    empresa: "Hotel Playa Dorada",
    sucursal: "Santo Domingo",
    salario: "RD$ 90,000.00",
    isr: { porcentaje: "20%", total: "RD$ 18,000" },
    tssEmpleado: { porcentaje: "3.04%", total: "RD$ 2,736" },
    tssEmpleador: { porcentaje: "7.1%", total: "RD$ 6,390" },
    afp: { porcentaje: "2.87%", total: "RD$ 2,583" },
    infotep: { porcentaje: "1%", total: "RD$ 900" },
    totalAporte: "RD$ 30,609",
    vencimiento: "20/12/2023",
    estado: "Pagado",
  },
  {
    id: 3,
    nombre: "Carlos Sánchez",
    empresa: "Hotel Playa Dorada",
    sucursal: "La Romana",
    salario: "RD$ 75,000.00",
    isr: { porcentaje: "10%", total: "RD$ 7,500" },
    tssEmpleado: { porcentaje: "3.04%", total: "RD$ 2,280" },
    tssEmpleador: { porcentaje: "7.1%", total: "RD$ 5,325" },
    afp: { porcentaje: "2.87%", total: "RD$ 2,152.5" },
    infotep: { porcentaje: "1%", total: "RD$ 750" },
    totalAporte: "RD$ 18,007.5",
    vencimiento: "20/12/2023",
    estado: "Pendiente",
  },
  {
    id: 4,
    nombre: "Ana Martínez",
    empresa: "Hotel Playa Dorada",
    sucursal: "Punta Cana",
    salario: "RD$ 90,000.00",
    isr: { porcentaje: "15%", total: "RD$ 13,500" },
    tssEmpleado: { porcentaje: "3.04%", total: "RD$ 2,736" },
    tssEmpleador: { porcentaje: "7.1%", total: "RD$ 6,390" },
    afp: { porcentaje: "2.87%", total: "RD$ 2,583" },
    infotep: { porcentaje: "1%", total: "RD$ 900" },
    totalAporte: "RD$ 26,109",
    vencimiento: "20/12/2023",
    estado: "Pagado",
  },
  {
    id: 5,
    nombre: "Luis Gómez",
    empresa: "Hotel Playa Dorada",
    sucursal: "Santo Domingo",
    salario: "RD$ 80,000.00",
    isr: { porcentaje: "10%", total: "RD$ 8,000" },
    tssEmpleado: { porcentaje: "3.04%", total: "RD$ 2,432" },
    tssEmpleador: { porcentaje: "7.1%", total: "RD$ 5,680" },
    afp: { porcentaje: "2.87%", total: "RD$ 2,296" },
    infotep: { porcentaje: "1%", total: "RD$ 800" },
    totalAporte: "RD$ 19,208",
    vencimiento: "20/12/2023",
    estado: "Pendiente",
  },
]

export default function ConsolidacionImpositiva() {
  const [showISRModal, setShowTSSModal] = useState(false)
  const [showAFPModal, setShowINFOTEPModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [showTSSModal, setShowISRModal] = useState(false)
  const [showINFOTEPModal, setShowAFPModal] = useState(false)

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)

  const filteredEmpleados = empleados.filter((empleado) =>
    empleado.nombre.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  // Calculate pagination values
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentEmpleados = filteredEmpleados.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(filteredEmpleados.length / itemsPerPage)

  // Handle page changes
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber)
  }

  // Handle items per page changes
  const handleItemsPerPageChange = (value) => {
    setItemsPerPage(Number(value))
    setCurrentPage(1) // Reset to first page when changing items per page
  }

  return (
    <Card className="border shadow-sm">
      <div className="space-y-4 p-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">Consolidación de Informaciones Impositivas</h2>
            <p className="text-muted-foreground">
              Información impositiva aplicable a los empleados conforme a la ley vigente en República Dominicana.
            </p>
          </div>
          <Button variant="outline" className="flex items-center gap-2">
            <FileText size={16} />
            Descargar
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="relative md:col-span-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <Input
              placeholder="Buscar por nombre de empleado..."
              className="pl-10 bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="md:col-span-1">
            <Select defaultValue="2023">
              <SelectTrigger>
                <SelectValue placeholder="Año" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2023">2023</SelectItem>
                <SelectItem value="2022">2022</SelectItem>
                <SelectItem value="2021">2021</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-1">
            <Select defaultValue="Noviembre">
              <SelectTrigger>
                <SelectValue placeholder="Mes" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Enero">Enero</SelectItem>
                <SelectItem value="Febrero">Febrero</SelectItem>
                <SelectItem value="Marzo">Marzo</SelectItem>
                <SelectItem value="Abril">Abril</SelectItem>
                <SelectItem value="Mayo">Mayo</SelectItem>
                <SelectItem value="Junio">Junio</SelectItem>
                <SelectItem value="Julio">Julio</SelectItem>
                <SelectItem value="Agosto">Agosto</SelectItem>
                <SelectItem value="Septiembre">Septiembre</SelectItem>
                <SelectItem value="Octubre">Octubre</SelectItem>
                <SelectItem value="Noviembre">Noviembre</SelectItem>
                <SelectItem value="Diciembre">Diciembre</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-1">
            <Select defaultValue="todas-empresas">
              <SelectTrigger>
                <SelectValue placeholder="Empresa" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todas-empresas">Todas las empresas</SelectItem>
                <SelectItem value="hotel-playa-dorada">Hotel Playa Dorada</SelectItem>
                <SelectItem value="grupo-barcelo">Grupo Barceló</SelectItem>
                <SelectItem value="melia-hotels">Meliá Hotels</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-1">
            <Select defaultValue="todos">
              <SelectTrigger>
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos</SelectItem>
                <SelectItem value="pendiente">Pendiente</SelectItem>
                <SelectItem value="pagado">Pagado</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="outline" className="flex items-center gap-2" onClick={() => setShowISRModal(true)}>
            <Info size={16} />
            Consulta ISR
          </Button>
          <Button variant="outline" className="flex items-center gap-2" onClick={() => setShowTSSModal(true)}>
            <Info size={16} />
            Consulta TSS
          </Button>
          <Button variant="outline" className="flex items-center gap-2" onClick={() => setShowAFPModal(true)}>
            <Info size={16} />
            Consulta AFP
          </Button>
          <Button variant="outline" className="flex items-center gap-2" onClick={() => setShowINFOTEPModal(true)}>
            <Info size={16} />
            Consulta INFOTEP
          </Button>
        </div>

        <div className="overflow-x-auto border rounded-md bg-white">
          <table className="w-full border-collapse">
            <thead className="bg-gray-50">
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Empleado</th>
                <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Empresa</th>
                <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Salario</th>
                <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">ISR</th>
                <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">TSS Empleado</th>
                <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">TSS Empleador</th>
                <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">AFP</th>
                <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">INFOTEP</th>
                <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Total Aporte</th>
                <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Vencimiento</th>
                <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Estado</th>
                <th className="text-center py-3 px-4 text-sm font-bold text-gray-700">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {currentEmpleados.map((empleado) => (
                <tr key={empleado.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-2.5 px-4 text-sm">
                    <div>{empleado.nombre}</div>
                    <div className="text-xs text-gray-400">Código {empleado.id.toString().padStart(3, "0")}</div>
                  </td>
                  <td className="py-2.5 px-4 text-sm">
                    <div>{empleado.empresa}</div>
                    <div className="text-gray-500">{empleado.sucursal}</div>
                  </td>
                  <td className="py-2.5 px-4 text-sm font-medium">{empleado.salario}</td>
                  <td className="py-2.5 px-4 text-sm">
                    <div>{empleado.isr.porcentaje}</div>
                    <div>{empleado.isr.total}</div>
                  </td>
                  <td className="py-2.5 px-4 text-sm">
                    <div>{empleado.tssEmpleado.porcentaje}</div>
                    <div>{empleado.tssEmpleado.total}</div>
                  </td>
                  <td className="py-2.5 px-4 text-sm">
                    <div>{empleado.tssEmpleador.porcentaje}</div>
                    <div>{empleado.tssEmpleador.total}</div>
                  </td>
                  <td className="py-2.5 px-4 text-sm">
                    <div>{empleado.afp.porcentaje}</div>
                    <div>{empleado.afp.total}</div>
                  </td>
                  <td className="py-2.5 px-4 text-sm">
                    <div>{empleado.infotep.porcentaje}</div>
                    <div>{empleado.infotep.total}</div>
                  </td>
                  <td className="py-2.5 px-4 text-sm font-medium">{empleado.totalAporte}</td>
                  <td className="py-2.5 px-4 text-sm">{empleado.vencimiento}</td>
                  <td className="py-2.5 px-4 text-sm">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        empleado.estado === "Pendiente" ? "bg-amber-100 text-amber-800" : "bg-green-100 text-green-800"
                      }`}
                    >
                      {empleado.estado}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-sm text-center">
                    <div className="flex items-center justify-center gap-2">
                      <a
                        href={`/consolidacion/detalles/${empleado.id}`}
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 rounded-md px-3"
                      >
                        Ver detalles
                        <ArrowRight className="ml-1" size={16} />
                      </a>
                      <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 rounded-md px-2">
                        <Download size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Standardized Pagination */}
        <div className="flex flex-col sm:flex-row items-center mt-4 gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">
              Mostrando {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredEmpleados.length)} de{" "}
              {filteredEmpleados.length} resultados
            </span>
            <Select value={itemsPerPage.toString()} onValueChange={handleItemsPerPageChange}>
              <SelectTrigger className="w-[80px] h-8 text-xs">
                <SelectValue placeholder={itemsPerPage} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="25">25</SelectItem>
                <SelectItem value="50">50</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1"></div>
          <div className="flex items-center gap-2 ml-auto">
            <nav className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-9"
                onClick={() => handlePageChange(1)}
                disabled={currentPage === 1}
                title="Primera página"
              >
                <ChevronsLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                title="Página anterior"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              <div className="hidden sm:flex items-center gap-1">
                {Array.from({ length: Math.min(totalPages, 3) }, (_, i) => {
                  // Show up to 3 page buttons
                  let pageNum = i + 1

                  // If current page is > 2, adjust the page numbers to show
                  if (currentPage > 2 && totalPages > 3) {
                    if (currentPage === totalPages) {
                      pageNum = currentPage - 2 + i
                    } else {
                      pageNum = currentPage - 1 + i
                    }
                  }

                  // Ensure page number is within valid range
                  if (pageNum > 0 && pageNum <= totalPages) {
                    return (
                      <Button
                        key={pageNum}
                        variant={currentPage === pageNum ? "default" : "outline"}
                        size="icon"
                        className={`h-8 w-8 ${
                          currentPage === pageNum ? "bg-blue-600 text-white hover:bg-blue-700" : ""
                        }`}
                        onClick={() => handlePageChange(pageNum)}
                      >
                        {pageNum}
                      </Button>
                    )
                  }
                  return null
                })}
              </div>

              <span className="text-sm text-gray-500 sm:hidden px-1">
                {currentPage}/{totalPages}
              </span>

              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                title="Página siguiente"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 hidden sm:flex"
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage === totalPages}
                title="Última página"
              >
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </nav>
          </div>
        </div>
      </div>

      {/* Modal de consulta ISR */}
      <Dialog open={showISRModal} onOpenChange={setShowISRModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Impuesto Sobre la Renta (ISR)</DialogTitle>
            <DialogDescription>
              Información relevante sobre el Impuesto Sobre la Renta (ISR) en República Dominicana.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-sm">Tipo de impuesto</h4>
                <p className="text-sm text-gray-600">Impuesto directo sobre los ingresos</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Tasa impositiva</h4>
                <p className="text-sm text-gray-600">Escala progresiva: 0%, 15%, 20%, 25%</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Base imponible</h4>
                <p className="text-sm text-gray-600">Ingresos totales menos deducciones permitidas</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Exenciones o deducciones</h4>
                <p className="text-sm text-gray-600">Gastos educativos, de salud, intereses hipotecarios</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Plazo de declaración</h4>
                <p className="text-sm text-gray-600">Anual, con pagos anticipados mensuales</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Forma de pago</h4>
                <p className="text-sm text-gray-600">Retención en nómina o declaración directa</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Fecha de vencimiento</h4>
                <p className="text-sm text-gray-600">Día 10 del mes siguiente al período declarado</p>
              </div>
            </div>
            <div className="bg-blue-50 p-4 rounded-md">
              <h4 className="font-medium text-blue-800 mb-2">Escala de retención ISR (2023)</h4>
              <ul className="space-y-2 text-sm text-blue-700">
                <li>• Ingresos hasta RD$ 416,220.00 anuales: Exentos (0%)</li>
                <li>• Ingresos de RD$ 416,220.01 hasta RD$ 624,329.00: 15% del excedente</li>
                <li>• Ingresos de RD$ 624,329.01 hasta RD$ 867,123.00: 20% del excedente</li>
                <li>• Ingresos superiores a RD$ 867,123.01: 25% del excedente</li>
              </ul>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowISRModal(false)}>
              Cerrar
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <FileText className="mr-2 h-4 w-4" />
              Descargar legislación
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal de consulta TSS */}
      <Dialog open={showTSSModal} onOpenChange={setShowTSSModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Tesorería de la Seguridad Social (TSS)</DialogTitle>
            <DialogDescription>
              Información sobre la aportación a la Tesorería de la Seguridad Social (TSS) en República Dominicana.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-sm">Tipo de contribución</h4>
                <p className="text-sm text-gray-600">Seguridad social obligatoria</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Tasa de contribución</h4>
                <p className="text-sm text-gray-600">10.14% del salario cotizable</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Porcentaje del empleador</h4>
                <p className="text-sm text-gray-600">7.10% del salario</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Porcentaje del empleado</h4>
                <p className="text-sm text-gray-600">3.04% del salario</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Plazo de declaración</h4>
                <p className="text-sm text-gray-600">Mensual</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Forma de pago</h4>
                <p className="text-sm text-gray-600">Pago electrónico a través del SUIR</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Fecha de vencimiento</h4>
                <p className="text-sm text-gray-600">Día 3 del mes siguiente al período declarado</p>
              </div>
            </div>
            <div className="bg-blue-50 p-4 rounded-md">
              <h4 className="font-medium text-blue-800 mb-2">Distribución de aportes TSS</h4>
              <ul className="space-y-2 text-sm text-blue-700">
                <li>• Seguro Familiar de Salud (SFS): 7.09% (5.00% empleador, 2.09% empleado)</li>
                <li>• Seguro de Riesgos Laborales (SRL): 1.20% (100% empleador)</li>
                <li>• Seguro de Discapacidad y Sobrevivencia: 0.95% (0.90% empleador, 0.05% empleado)</li>
                <li>• Fondo de Solidaridad Social: 0.40% (100% empleador)</li>
                <li>• Comisión de la TSS: 0.50% (100% empleado)</li>
              </ul>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowTSSModal(false)}>
              Cerrar
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <FileText className="mr-2 h-4 w-4" />
              Descargar legislación
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal de consulta AFP */}
      <Dialog open={showAFPModal} onOpenChange={setShowAFPModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Administradora de Fondos de Pensiones (AFP)</DialogTitle>
            <DialogDescription>
              Información sobre la aportación a la Administradora de Fondos de Pensiones (AFP) en República Dominicana.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-sm">Tipo de contribución</h4>
                <p className="text-sm text-gray-600">Fondo de pensiones obligatorio</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Tasa de contribución</h4>
                <p className="text-sm text-gray-600">9.97% del salario cotizable</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Entidades administradoras</h4>
                <p className="text-sm text-gray-600">AFP Popular, AFP Reservas, AFP Siembra, AFP Crecer, AFP Romana</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Plazo de declaración</h4>
                <p className="text-sm text-gray-600">Mensual</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Forma de pago</h4>
                <p className="text-sm text-gray-600">A través del Sistema Único de Información y Recaudo (SUIR)</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Fecha de vencimiento</h4>
                <p className="text-sm text-gray-600">Día 3 del mes siguiente al período declarado</p>
              </div>
            </div>
            <div className="bg-blue-50 p-4 rounded-md">
              <h4 className="font-medium text-blue-800 mb-2">Distribución de aportes AFP</h4>
              <ul className="space-y-2 text-sm text-blue-700">
                <li>• Cuenta personal del afiliado: 8.0% (5.13% empleador, 2.87% empleado)</li>
                <li>• Seguro de discapacidad y sobrevivencia: 1.0% (100% empleador)</li>
                <li>• Comisión de la AFP: 0.5% (100% empleador)</li>
                <li>• Fondo de solidaridad social: 0.4% (100% empleador)</li>
                <li>• Operación de la Superintendencia: 0.07% (100% empleador)</li>
              </ul>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAFPModal(false)}>
              Cerrar
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <FileText className="mr-2 h-4 w-4" />
              Descargar legislación
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal de consulta INFOTEP */}
      <Dialog open={showINFOTEPModal} onOpenChange={setShowINFOTEPModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Instituto de Formación Técnico Profesional (INFOTEP)</DialogTitle>
            <DialogDescription>
              Información sobre la aportación al Instituto de Formación Técnico Profesional (INFOTEP) en República
              Dominicana.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-sm">Tipo de contribución</h4>
                <p className="text-sm text-gray-600">Formación técnico profesional</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Tasa de contribución</h4>
                <p className="text-sm text-gray-600">1% del total de salarios pagados</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Plazo de declaración</h4>
                <p className="text-sm text-gray-600">Mensual</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Forma de pago</h4>
                <p className="text-sm text-gray-600">Pago directo a INFOTEP o a través de la TSS</p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Fecha de vencimiento</h4>
                <p className="text-sm text-gray-600">Día 10 del mes siguiente al período declarado</p>
              </div>
            </div>
            <div className="bg-blue-50 p-4 rounded-md">
              <h4 className="font-medium text-blue-800 mb-2">Información adicional INFOTEP</h4>
              <ul className="space-y-2 text-sm text-blue-700">
                <li>• El aporte es obligatorio para todas las empresas con más de 10 empleados</li>
                <li>• Los trabajadores aportan el 0.5% de sus bonificaciones o incentivos anuales</li>
                <li>• Los fondos se destinan a programas de capacitación técnica y formación profesional</li>
                <li>• Las empresas pueden beneficiarse de cursos y programas de formación para sus empleados</li>
                <li>• El incumplimiento genera recargos e intereses por mora</li>
              </ul>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowINFOTEPModal(false)}>
              Cerrar
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <FileText className="mr-2 h-4 w-4" />
              Descargar legislación
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
