"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight, ArrowRight, Download, ChevronsLeft, ChevronsRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import jsPDF from "jspdf"

// Datos de trabajadores consistentes
const trabajadores = [
  { id: "1", nombre: "Carlos Rodríguez", puesto: "Recepcionista", departamento: "Recepción" },
  { id: "2", nombre: "María Sánchez", puesto: "Chef", departamento: "Cocina" },
  { id: "3", nombre: "Juan Pérez", puesto: "Camarero", departamento: "Servicio" },
  { id: "4", nombre: "Ana Martínez", puesto: "Gerente", departamento: "Administración" },
  { id: "5", nombre: "Luis Gómez", puesto: "Mantenimiento", departamento: "Mantenimiento" },
  { id: "6", nombre: "Laura Díaz", puesto: "Recepcionista", departamento: "Recepción" },
  { id: "7", nombre: "Roberto Fernández", puesto: "Chef Ejecutivo", departamento: "Cocina" },
  { id: "8", nombre: "Sofía López", puesto: "Camarera", departamento: "Servicio" },
  { id: "9", nombre: "Miguel Torres", puesto: "Contador", departamento: "Administración" },
  { id: "10", nombre: "Carmen Ruiz", puesto: "Ama de Llaves", departamento: "Limpieza" },
]

// Generar 60 comprobantes quincenales para Carlos Rodríguez, comenzando desde marzo 2025
const carlosRodriguez = trabajadores[0] // Carlos Rodríguez es el primer trabajador

const comprobantesData = Array.from({ length: 60 }, (_, i) => {
  // Calcular fecha: comenzando desde marzo 2025 hacia atrás
  const quincenaIndex = i % 2 // 0 para primera quincena, 1 para segunda quincena
  const monthsAgo = Math.floor(i / 2)
  const date = new Date(2025, 2 - monthsAgo, quincenaIndex === 0 ? 15 : 28) // Marzo es mes 2 en JavaScript (0-indexed)

  // Determinar el rango de días para la quincena
  const mes = date.toLocaleString("es", { month: "long" })
  const año = date.getFullYear()
  const periodoTexto =
    quincenaIndex === 0
      ? `01 al 15 mes ${mes} ${año}`
      : `16 al ${new Date(año, date.getMonth() + 1, 0).getDate()} mes ${mes} ${año}`

  return {
    id: (i + 1).toString(),
    nombre: carlosRodriguez.nombre,
    puesto: carlosRodriguez.puesto,
    departamento: carlosRodriguez.departamento,
    periodo: periodoTexto,
    fechaEmision: date.toLocaleDateString("es"),
    monto: 10000, // Monto ajustado a 10,000 por quincena (la mitad del monto mensual anterior)
    empresa: "Grupo Barceló",
    sucursal: "Barceló Bávaro Palace",
    trabajadorId: carlosRodriguez.id,
  }
})

interface ComprobantesTableProps {
  searchTerm: string
  periodo: string
  year: string
  month: string
}

export default function ComprobantesTable({ searchTerm, periodo, year, month }: ComprobantesTableProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [selectedRows, setSelectedRows] = useState<string[]>([])
  const { toast } = useToast()

  // Filtrar comprobantes
  const filteredComprobantes = comprobantesData.filter((comprobante) => {
    // Filtro por término de búsqueda
    const searchMatch =
      searchTerm.toLowerCase() === ""
        ? true
        : Object.values(comprobante).some((value) => value.toString().toLowerCase().includes(searchTerm.toLowerCase()))

    // Aplicar filtros de período
    let periodoMatch = true

    // Convertir la fecha del comprobante a un objeto Date
    // El formato esperado es DD/MM/YYYY (formato español)
    const parts = comprobante.fechaEmision.split("/")
    const comprobanteDate = new Date(
      Number.parseInt(parts[2]), // año
      Number.parseInt(parts[1]) - 1, // mes (0-indexed)
      Number.parseInt(parts[0]), // día
    )

    // Filtrar según el período seleccionado
    if (periodo === "personalizado") {
      // Si hay año y mes seleccionados
      if (year && month) {
        periodoMatch =
          comprobanteDate.getFullYear().toString() === year && (comprobanteDate.getMonth() + 1).toString() === month
      }
      // Si solo hay año seleccionado
      else if (year) {
        periodoMatch = comprobanteDate.getFullYear().toString() === year
      }
      // Si no hay filtros, mostrar todos
    }
    // Períodos predefinidos
    else if (periodo === "ultimo-mes") {
      const lastMonth = new Date()
      lastMonth.setMonth(lastMonth.getMonth() - 1)
      periodoMatch = comprobanteDate >= lastMonth
    } else if (periodo === "ultimos-3-meses") {
      const last3Months = new Date()
      last3Months.setMonth(last3Months.getMonth() - 3)
      periodoMatch = comprobanteDate >= last3Months
    } else if (periodo === "ultimos-6-meses") {
      const last6Months = new Date()
      last6Months.setMonth(last6Months.getMonth() - 6)
      periodoMatch = comprobanteDate >= last6Months
    } else if (periodo === "ultimo-año") {
      const lastYear = new Date()
      lastYear.setFullYear(lastYear.getFullYear() - 1)
      periodoMatch = comprobanteDate >= lastYear
    }

    return searchMatch && periodoMatch
  })

  // Paginación
  const totalPages = Math.ceil(filteredComprobantes.length / itemsPerPage)
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = filteredComprobantes.slice(indexOfFirstItem, indexOfLastItem)

  const handleDownload = (id: string) => {
    toast({
      title: "Generando PDF",
      description: "Preparando archivo PDF...",
    })

    try {
      // Find the comprobante data
      const comprobante = comprobantesData.find((c) => c.id === id) || comprobantesData[0]

      // Create a new PDF document with slightly larger dimensions to match web layout
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      })

      // Configuración de márgenes y dimensiones
      const margin = 10
      const width = doc.internal.pageSize.width - 2 * margin
      const pageHeight = doc.internal.pageSize.height

      // Posición Y actual
      let yPos = margin

      // Encabezado - Dividido en dos columnas
      const headerHeight = 30

      // Columna izquierda - Información de la empresa
      doc.setFillColor(255, 255, 255)
      doc.rect(margin, yPos, width * 0.6, headerHeight, "F")

      // Logo de la empresa (cuadrado negro con PC)
      doc.setFillColor(0, 0, 0)
      doc.rect(margin + 5, yPos + 5, 12, 12, "F")
      doc.setTextColor(255, 255, 255)
      doc.setFontSize(10)
      doc.setFont("helvetica", "bold")
      // Centrar el texto "PC" en el cuadrado
      doc.text("PC", margin + 5 + 6, yPos + 5 + 7, { align: "center" })

      // Información de la empresa
      doc.setTextColor(0, 0, 0)
      doc.setFontSize(12)
      doc.setFont("helvetica", "bold")
      doc.text(comprobante.empresa, margin + 22, yPos + 8)

      doc.setFontSize(9)
      doc.setFont("helvetica", "normal")
      doc.text(`Teléfono: (809) 959-2262`, margin + 22, yPos + 13)
      doc.text(`Correo: rrhh@${comprobante.empresa.toLowerCase().replace(/\s+/g, "")}.com`, margin + 22, yPos + 18)
      doc.text(`Dirección: ${comprobante.sucursal}, República Dominicana`, margin + 22, yPos + 23)

      // Columna derecha - Título del comprobante
      doc.setFillColor(255, 255, 255)
      doc.rect(margin + width * 0.6, yPos, width * 0.4, headerHeight, "F")

      doc.setFontSize(12)
      doc.setFont("helvetica", "bold")
      doc.text("COMPROBANTE DE PAGO", margin + width * 0.8, yPos + 8, { align: "center" })

      doc.setFontSize(9)
      doc.setFont("helvetica", "normal")
      doc.text("Fecha Impresión:", margin + width * 0.65, yPos + 16)
      doc.text(new Date().toLocaleDateString("es"), margin + width * 0.95, yPos + 16, { align: "right" })

      doc.text("Fecha Emisión:", margin + width * 0.65, yPos + 21)
      doc.text(comprobante.fechaEmision, margin + width * 0.95, yPos + 21, { align: "right" })

      // Número de comprobante en un recuadro
      doc.text("Número", margin + width * 0.8, yPos + 26, { align: "center" })
      doc.setDrawColor(220, 220, 220)
      doc.rect(margin + width * 0.65, yPos + 22, width * 0.3, 12, "S")
      // Centrar el número de comprobante en el recuadro
      const numeroComprobante = `COMP-${id.padStart(6, "0")}`
      doc.text(numeroComprobante, margin + width * 0.8, yPos + 30, { align: "center" })

      // Actualizar posición Y
      yPos += headerHeight + 5

      // Información del empleado - Dividido en dos columnas
      const employeeHeight = 20

      // Columna izquierda
      doc.setFillColor(255, 255, 255)
      doc.rect(margin, yPos, width * 0.6, employeeHeight, "F")

      doc.setFontSize(9)
      doc.setFont("helvetica", "bold")
      doc.text("Empleado:", margin + 5, yPos + 5)
      doc.setFont("helvetica", "normal")
      const codigoEmpleado = comprobante.trabajadorId.padStart(3, "0")
      doc.text(`${codigoEmpleado} ${comprobante.nombre}`, margin + 30, yPos + 5)

      doc.setFont("helvetica", "bold")
      doc.text("Puesto:", margin + 5, yPos + 10)
      doc.setFont("helvetica", "normal")
      doc.text(comprobante.puesto, margin + 30, yPos + 10)

      doc.setFont("helvetica", "bold")
      doc.text("Departamento:", margin + 5, yPos + 15)
      doc.setFont("helvetica", "normal")
      doc.text(comprobante.departamento, margin + 30, yPos + 15)

      // Columna derecha
      doc.setFillColor(255, 255, 255)
      doc.rect(margin + width * 0.6, yPos, width * 0.4, employeeHeight, "F")

      doc.setFontSize(9)
      doc.setFont("helvetica", "bold")
      doc.text("Cédula:", margin + width * 0.65, yPos + 5)
      doc.setFont("helvetica", "normal")
      const cedula = `001-${Math.floor(Math.random() * 9000000) + 1000000}-${Math.floor(Math.random() * 9) + 1}`
      doc.text(cedula, margin + width * 0.95, yPos + 5, { align: "right" })

      doc.setFont("helvetica", "bold")
      doc.text("Sueldo Mensual:", margin + width * 0.65, yPos + 10)
      doc.setFont("helvetica", "normal")
      doc.text(
        `RD$ ${comprobante.monto.toLocaleString("es-DO", { minimumFractionDigits: 0 })}`,
        margin + width * 0.95,
        yPos + 10,
        { align: "right" },
      )

      // Actualizar posición Y
      yPos += employeeHeight + 5

      // Generate sample data for the table
      const ingresos = [
        { codigo: "001", descripcion: "Salario Base", valor: "15 días", monto: comprobante.monto * 0.8 },
        { codigo: "002", descripcion: "Horas Extra", valor: "5 horas", monto: comprobante.monto * 0.1 },
        { codigo: "003", descripcion: "Bonificaciones", valor: "", monto: comprobante.monto * 0.1 },
      ]

      const deducciones = [
        { codigo: "006", descripcion: "INFOTEP", valor: "1%", monto: comprobante.monto * 0.01 },
        { codigo: "007", descripcion: "AFP", valor: "2.87%", monto: comprobante.monto * 0.0287 },
        { codigo: "008", descripcion: "ARS", valor: "3.04%", monto: comprobante.monto * 0.0304 },
      ]

      // Encabezado de tabla
      const tableHeaderHeight = 10
      doc.setFillColor(240, 240, 240)
      doc.rect(margin, yPos, width, tableHeaderHeight, "F")

      // Columnas de la tabla
      const col1Width = width * 0.08 // Item
      const col2Width = width * 0.32 // Descripción
      const col3Width = width * 0.2 // Valor
      const col4Width = width * 0.2 // Ingresos
      const col5Width = width * 0.2 // Deducciones

      doc.setFontSize(9)
      doc.setFont("helvetica", "bold")
      doc.text("Item", margin + 5, yPos + 6)
      doc.text("Descripción", margin + col1Width + 5, yPos + 6)
      doc.text("Valor", margin + col1Width + col2Width + col3Width / 2, yPos + 6, { align: "center" })
      doc.text("Ingresos", margin + col1Width + col2Width + col3Width + col4Width / 2, yPos + 6, { align: "center" })
      doc.text("Deducciones", margin + col1Width + col2Width + col3Width + col4Width + col5Width / 2, yPos + 6, {
        align: "center",
      })

      // Dibujar líneas verticales de la tabla
      doc.line(margin + col1Width, yPos, margin + col1Width, yPos + tableHeaderHeight)
      doc.line(margin + col1Width + col2Width, yPos, margin + col1Width + col2Width, yPos + tableHeaderHeight)
      doc.line(
        margin + col1Width + col2Width + col3Width,
        yPos,
        margin + col1Width + col2Width + col3Width,
        yPos + tableHeaderHeight,
      )
      doc.line(
        margin + col1Width + col2Width + col3Width + col4Width,
        yPos,
        margin + col1Width + col2Width + col3Width + col4Width,
        yPos + tableHeaderHeight,
      )

      // Actualizar posición Y
      yPos += tableHeaderHeight

      // Filas de ingresos
      const rowHeight = 8
      ingresos.forEach((ingreso, index) => {
        const isEven = index % 2 === 0
        doc.setFillColor(isEven ? 255 : 248, isEven ? 255 : 248, isEven ? 255 : 248)
        doc.rect(margin, yPos, width, rowHeight, "F")

        // Dibujar líneas verticales
        doc.line(margin + col1Width, yPos, margin + col1Width, yPos + rowHeight)
        doc.line(margin + col1Width + col2Width, yPos, margin + col1Width + col2Width, yPos + rowHeight)
        doc.line(
          margin + col1Width + col2Width + col3Width,
          yPos,
          margin + col1Width + col2Width + col3Width,
          yPos + rowHeight,
        )
        doc.line(
          margin + col1Width + col2Width + col3Width + col4Width,
          yPos,
          margin + col1Width + col2Width + col3Width + col4Width,
          yPos + rowHeight,
        )

        doc.setFontSize(9)
        doc.setFont("helvetica", "normal")
        doc.text(ingreso.codigo, margin + 5, yPos + 5)
        doc.text(ingreso.descripcion, margin + col1Width + 5, yPos + 5)
        doc.text(ingreso.valor, margin + col1Width + col2Width + col3Width / 2, yPos + 5, { align: "center" })
        doc.text(
          Math.round(ingreso.monto).toLocaleString("es-DO", { minimumFractionDigits: 0 }),
          margin + col1Width + col2Width + col3Width + col4Width / 2,
          yPos + 5,
          { align: "center" },
        )

        // Actualizar posición Y
        yPos += rowHeight
      })

      // Filas de deducciones
      deducciones.forEach((deduccion, index) => {
        const isEven = (index + ingresos.length) % 2 === 0
        doc.setFillColor(isEven ? 255 : 248, isEven ? 255 : 248, isEven ? 255 : 248)
        doc.rect(margin, yPos, width, rowHeight, "F")

        // Dibujar líneas verticales
        doc.line(margin + col1Width, yPos, margin + col1Width, yPos + rowHeight)
        doc.line(margin + col1Width + col2Width, yPos, margin + col1Width + col2Width, yPos + rowHeight)
        doc.line(
          margin + col1Width + col2Width + col3Width,
          yPos,
          margin + col1Width + col2Width + col3Width,
          yPos + rowHeight,
        )
        doc.line(
          margin + col1Width + col2Width + col3Width + col4Width,
          yPos,
          margin + col1Width + col2Width + col3Width + col4Width,
          yPos + rowHeight,
        )

        doc.setFontSize(9)
        doc.setFont("helvetica", "normal")
        doc.text(deduccion.codigo, margin + 5, yPos + 5)
        doc.text(deduccion.descripcion, margin + col1Width + 5, yPos + 5)
        doc.text(deduccion.valor, margin + col1Width + col2Width + col3Width / 2, yPos + 5, { align: "center" })
        doc.text(
          Math.round(deduccion.monto).toLocaleString("es-DO", { minimumFractionDigits: 0 }),
          margin + col1Width + col2Width + col3Width + col4Width + col5Width / 2,
          yPos + 5,
          { align: "center" },
        )

        // Actualizar posición Y
        yPos += rowHeight
      })

      // Línea horizontal después de las filas
      doc.line(margin, yPos, margin + width, yPos)

      // Calculate totals
      const totalIngresos = ingresos.reduce((a, b) => a + b.monto, 0)
      const totalDeducciones = deducciones.reduce((a, b) => a + b.monto, 0)
      const sueldoNeto = totalIngresos - totalDeducciones

      // Fila de totales
      const totalRowHeight = 10
      doc.setFillColor(255, 255, 255)
      doc.rect(margin, yPos, width, totalRowHeight, "F")

      // Dibujar líneas verticales
      doc.line(
        margin + col1Width + col2Width + col3Width,
        yPos,
        margin + col1Width + col2Width + col3Width,
        yPos + totalRowHeight,
      )
      doc.line(
        margin + col1Width + col2Width + col3Width + col4Width,
        yPos,
        margin + col1Width + col2Width + col3Width + col4Width,
        yPos + totalRowHeight,
      )

      doc.setFontSize(9)
      doc.setFont("helvetica", "bold")
      doc.text("Total:", margin + col1Width + col2Width + col3Width - 10, yPos + 6, { align: "right" })
      doc.text(
        Math.round(totalIngresos).toLocaleString("es-DO", { minimumFractionDigits: 0 }),
        margin + col1Width + col2Width + col3Width + col4Width / 2,
        yPos + 6,
        { align: "center" },
      )
      doc.text(
        Math.round(totalDeducciones).toLocaleString("es-DO", { minimumFractionDigits: 0 }),
        margin + col1Width + col2Width + col3Width + col4Width + col5Width / 2,
        yPos + 6,
        { align: "center" },
      )

      // Línea horizontal después de los totales
      yPos += totalRowHeight
      doc.line(margin, yPos, margin + width, yPos)

      // Neto a pagar
      const netoRowHeight = 12
      doc.setFillColor(245, 245, 245)
      doc.rect(margin, yPos, width, netoRowHeight, "F")

      doc.setFontSize(10)
      doc.setFont("helvetica", "bold")
      doc.text("Neto a Pagar:", margin + col1Width + col2Width + col3Width + col4Width - 10, yPos + 8, {
        align: "right",
      })
      doc.text(
        `RD$ ${Math.round(sueldoNeto).toLocaleString("es-DO", { minimumFractionDigits: 0 })}`,
        margin + col1Width + col2Width + col3Width + col4Width + col5Width / 2,
        yPos + 8,
        { align: "center" },
      )

      // Actualizar posición Y
      yPos += netoRowHeight + 5

      // Observaciones
      const obsHeight = 20
      doc.setFillColor(255, 255, 255)
      doc.rect(margin, yPos, width, obsHeight, "F")

      doc.setFontSize(9)
      doc.setFont("helvetica", "bold")
      doc.text("Observaciones:", margin + 5, yPos + 6)
      doc.setFont("helvetica", "normal")
      doc.text(`Comprobante de pago correspondiente al periodo ${comprobante.periodo}`, margin + 5, yPos + 12)

      // Pie de página
      const footerHeight = 10
      const footerY = pageHeight - margin - footerHeight

      doc.setFillColor(245, 245, 245)
      doc.rect(margin, footerY, width, footerHeight, "F")

      doc.setFontSize(8)
      doc.setFont("helvetica", "normal")
      doc.text(
        "Hotel Technology del Caribe ©2025 - Visual Integrated Personnel System (VIPS™) - https://ho-tech.com/",
        margin + width / 2,
        footerY + 6,
        { align: "center" },
      )

      // Save the PDF
      doc.save(`Comprobante_${numeroComprobante}_${comprobante.nombre.replace(/\s+/g, "_")}.pdf`)

      toast({
        title: "Descarga completada",
        description: "El comprobante se ha descargado correctamente.",
      })
    } catch (error) {
      console.error("Error generating PDF:", error)
      toast({
        title: "Error al generar PDF",
        description: "Ocurrió un error al generar el PDF. Por favor intente nuevamente.",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="space-y-4">
      <div className="table-container bg-white rounded-md shadow-sm border border-gray-200">
        <table className="data-table w-full">
          <thead className="bg-gray-50">
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Código</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Nombre</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Puesto</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Departamento</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Período</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Monto (RD$)</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Empresa/Sucursal</th>
              <th className="text-center py-3 px-4 text-sm font-bold text-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {currentItems.map((comprobante) => (
              <tr key={comprobante.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-2.5 px-4 text-sm font-medium">{comprobante.id.padStart(6, "0")}</td>
                <td className="py-2.5 px-4 text-sm">
                  <div className="flex flex-col">
                    <span>{comprobante.nombre}</span>
                    <span className="text-xs text-gray-400">Código {comprobante.trabajadorId.padStart(3, "0")}</span>
                  </div>
                </td>
                <td className="py-2.5 px-4 text-sm">{comprobante.puesto}</td>
                <td className="py-2.5 px-4 text-sm">{comprobante.departamento}</td>
                <td className="py-2.5 px-4 text-sm font-medium">{comprobante.periodo}</td>
                <td className="py-2.5 px-4 text-sm">RD$ 10,000.00</td>
                <td className="py-2.5 px-4 text-sm">
                  <div className="flex flex-col">
                    <span className="text-gray-700">{comprobante.empresa}</span>
                    <span className="text-xs text-gray-500">{comprobante.sucursal}</span>
                  </div>
                </td>
                <td className="py-2.5 px-4 text-sm">
                  <div className="flex justify-center gap-2">
                    <Button variant="outline" size="sm" className="flex items-center gap-1" asChild>
                      <Link href={`/comprobantes/${comprobante.id}`}>
                        Ver detalles <ArrowRight size={16} />
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" className="px-2" onClick={() => handleDownload(comprobante.id)}>
                      <Download size={16} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col sm:flex-row items-center mt-4 gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">
            Mostrando {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredComprobantes.length)} de{" "}
            {filteredComprobantes.length} resultados
          </span>
          <Select
            value={itemsPerPage.toString()}
            onValueChange={(value) => {
              setItemsPerPage(Number.parseInt(value))
              setCurrentPage(1)
            }}
          >
            <SelectTrigger className="w-[80px] h-8 text-xs">
              <SelectValue placeholder="Filas" />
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
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(1)}
              title="Primera página"
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              title="Página anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="hidden sm:flex items-center gap-1">
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                const pageNumber = i + 1
                return (
                  <Button
                    key={pageNumber}
                    variant={currentPage === pageNumber ? "default" : "outline"}
                    size="icon"
                    className={`h-8 w-8 ${
                      currentPage === pageNumber ? "bg-blue-600 text-white hover:bg-blue-700" : ""
                    }`}
                    onClick={() => setCurrentPage(pageNumber)}
                  >
                    {pageNumber}
                  </Button>
                )
              })}
            </div>
            <span className="text-sm text-gray-500 sm:hidden px-1">
              {currentPage}/{totalPages}
            </span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              title="Página siguiente"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 hidden sm:flex"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(totalPages)}
              title="Última página"
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </nav>
        </div>
      </div>
    </div>
  )
}
