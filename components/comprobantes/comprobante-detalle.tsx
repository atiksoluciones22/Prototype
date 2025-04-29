"use client"

import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { useCallback } from "react"
import jsPDF from "jspdf"

interface ComprobanteDetalleProps {
  id: string
}

export default function ComprobanteDetalle({ id }: ComprobanteDetalleProps) {
  const { toast } = useToast()

  // En una aplicación real, estos datos vendrían de una API
  const comprobante = {
    id,
    empresa: "Puntacana Resort & Club",
    sucursal: "Puntacana Resort",
    telefono: "(809) 959-2262",
    correo: "rrhh@puntacana.com",
    direccion: "Punta Cana, Higüey 23000, República Dominicana",
    empleado: {
      nombre: "Juan Pérez",
      cedula: "001-1234567-8",
      codigo: "EMP-2023-0456",
      cargo: "Recepcionista",
      departamento: "Recepción",
    },
    periodo: "Abril 2025",
    fechaEmision: "30/04/2025",
    fechaImpresion: "01/05/2025",
    numero: "COMP-" + id.padStart(6, "0"),
    sueldoMensual: 20000.0,
    ingresos: [
      { codigo: "001", descripcion: "Salario Base", valor: "30 días", monto: 20000.0 },
      { codigo: "002", descripcion: "Horas Extra", valor: "10 horas", monto: 2222.0 },
      { codigo: "003", descripcion: "Bonificaciones", valor: "", monto: 1667.0 },
      { codigo: "004", descripcion: "Comisiones", valor: "", monto: 1111.0 },
      { codigo: "005", descripcion: "Incentivos", valor: "", monto: 556.0 },
    ],
    deducciones: [
      { codigo: "006", descripcion: "INFOTEP", valor: "1%", monto: 200.0 },
      { codigo: "007", descripcion: "AFP", valor: "2.87%", monto: 1250.0 },
      { codigo: "008", descripcion: "ARS", valor: "3.04%", monto: 625.0 },
      { codigo: "009", descripcion: "ISR", valor: "15%", monto: 1667.0 },
      { codigo: "010", descripcion: "Préstamos", valor: "", monto: 1111.0 },
      { codigo: "011", descripcion: "Otros descuentos", valor: "", monto: 556.0 },
    ],
    observaciones: "Comprobante de pago correspondiente al mes de Abril 2025",
  }

  const totalIngresos = comprobante.ingresos.reduce((a, b) => a + b.monto, 0)
  const totalDeducciones = comprobante.deducciones.reduce((a, b) => a + b.monto, 0)
  const sueldoNeto = totalIngresos - totalDeducciones

  const handleDownload = useCallback(() => {
    toast({
      title: "Generando PDF",
      description: "Preparando archivo PDF...",
    })

    try {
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
      doc.text(`Teléfono: ${comprobante.telefono}`, margin + 22, yPos + 13)
      doc.text(`Correo: ${comprobante.correo}`, margin + 22, yPos + 18)
      doc.text(`Dirección: ${comprobante.direccion}`, margin + 22, yPos + 23)

      // Columna derecha - Título del comprobante
      doc.setFillColor(255, 255, 255)
      doc.rect(margin + width * 0.6, yPos, width * 0.4, headerHeight, "F")

      doc.setFontSize(12)
      doc.setFont("helvetica", "bold")
      doc.text("COMPROBANTE DE PAGO", margin + width * 0.8, yPos + 8, { align: "center" })

      doc.setFontSize(9)
      doc.setFont("helvetica", "normal")
      doc.text("Fecha Impresión:", margin + width * 0.65, yPos + 16)
      doc.text(comprobante.fechaImpresion, margin + width * 0.95, yPos + 16, { align: "right" })

      doc.text("Fecha Emisión:", margin + width * 0.65, yPos + 21)
      doc.text(comprobante.fechaEmision, margin + width * 0.95, yPos + 21, { align: "right" })

      // Número de comprobante en un recuadro
      doc.text("Número", margin + width * 0.8, yPos + 26, { align: "center" })
      doc.setDrawColor(220, 220, 220)
      doc.rect(margin + width * 0.65, yPos + 22, width * 0.3, 12, "S")
      // Centrar el número de comprobante en el recuadro
      doc.text(comprobante.numero, margin + width * 0.8, yPos + 30, { align: "center" })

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
      doc.text(`${comprobante.empleado.codigo} ${comprobante.empleado.nombre}`, margin + 30, yPos + 5)

      doc.setFont("helvetica", "bold")
      doc.text("Puesto:", margin + 5, yPos + 10)
      doc.setFont("helvetica", "normal")
      doc.text(comprobante.empleado.cargo, margin + 30, yPos + 10)

      doc.setFont("helvetica", "bold")
      doc.text("Departamento:", margin + 5, yPos + 15)
      doc.setFont("helvetica", "normal")
      doc.text(comprobante.empleado.departamento, margin + 30, yPos + 15)

      // Columna derecha
      doc.setFillColor(255, 255, 255)
      doc.rect(margin + width * 0.6, yPos, width * 0.4, employeeHeight, "F")

      doc.setFontSize(9)
      doc.setFont("helvetica", "bold")
      doc.text("Cédula:", margin + width * 0.65, yPos + 5)
      doc.setFont("helvetica", "normal")
      doc.text(comprobante.empleado.cedula, margin + width * 0.95, yPos + 5, { align: "right" })

      doc.setFont("helvetica", "bold")
      doc.text("Sueldo Mensual:", margin + width * 0.65, yPos + 10)
      doc.setFont("helvetica", "normal")
      doc.text(
        `RD$ ${comprobante.sueldoMensual.toLocaleString("es-DO", { minimumFractionDigits: 0 })}`,
        margin + width * 0.95,
        yPos + 10,
        { align: "right" },
      )

      // Actualizar posición Y
      yPos += employeeHeight + 5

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
      comprobante.ingresos.forEach((ingreso, index) => {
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
          ingreso.monto.toLocaleString("es-DO", { minimumFractionDigits: 0 }),
          margin + col1Width + col2Width + col3Width + col4Width / 2,
          yPos + 5,
          { align: "center" },
        )

        // Actualizar posición Y
        yPos += rowHeight
      })

      // Filas de deducciones
      comprobante.deducciones.forEach((deduccion, index) => {
        const isEven = (index + comprobante.ingresos.length) % 2 === 0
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
          deduccion.monto.toLocaleString("es-DO", { minimumFractionDigits: 0 }),
          margin + col1Width + col2Width + col3Width + col4Width + col5Width / 2,
          yPos + 5,
          { align: "center" },
        )

        // Actualizar posición Y
        yPos += rowHeight
      })

      // Línea horizontal después de las filas
      doc.line(margin, yPos, margin + width, yPos)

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
        totalIngresos.toLocaleString("es-DO", { minimumFractionDigits: 0 }),
        margin + col1Width + col2Width + col3Width + col4Width / 2,
        yPos + 6,
        { align: "center" },
      )
      doc.text(
        totalDeducciones.toLocaleString("es-DO", { minimumFractionDigits: 0 }),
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
        `RD$ ${sueldoNeto.toLocaleString("es-DO", { minimumFractionDigits: 0 })}`,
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
      doc.text(comprobante.observaciones, margin + 5, yPos + 12)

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
      doc.save(`Comprobante_${comprobante.numero}_${comprobante.empleado.nombre.replace(/\s+/g, "_")}.pdf`)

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
  }, [toast])

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-xl font-semibold">Comprobante de {comprobante.empleado.nombre}</h2>
        <Button onClick={handleDownload}>
          <Download className="mr-2 h-4 w-4" />
          Descargar PDF
        </Button>
      </div>

      <Card className="overflow-hidden">
        {/* Encabezado */}
        <div className="flex border-b">
          {/* Información de la empresa */}
          <div className="w-3/5 p-6 border-r bg-white">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-black flex items-center justify-center text-white font-bold text-xl">
                PC
              </div>
              <div>
                <h3 className="text-lg font-semibold text-black">{comprobante.empresa}</h3>
                <p className="text-sm">Teléfono: {comprobante.telefono}</p>
                <p className="text-sm">Correo: {comprobante.correo}</p>
                <p className="text-sm">Dirección: {comprobante.direccion}</p>
              </div>
            </div>
          </div>

          {/* Información del comprobante */}
          <div className="w-2/5 p-6 bg-white">
            <h3 className="text-xl font-bold text-center text-black mb-4">COMPROBANTE DE PAGO</h3>
            <div className="flex justify-between mb-2">
              <span className="font-medium">Fecha Impresión:</span>
              <span>{comprobante.fechaImpresion}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="font-medium">Fecha Emisión:</span>
              <span>{comprobante.fechaEmision}</span>
            </div>
            <div className="border rounded-md p-3 mt-4 text-center bg-gray-50">
              <p className="font-medium">Número</p>
              <p>{comprobante.numero}</p>
            </div>
          </div>
        </div>

        {/* Información del empleado */}
        <div className="flex border-b bg-white">
          <div className="w-3/5 p-4 border-r">
            <p>
              <span className="font-medium">Empleado:</span> {comprobante.empleado.codigo} {comprobante.empleado.nombre}
            </p>
            <p>
              <span className="font-medium">Puesto:</span> {comprobante.empleado.cargo}
            </p>
            <p>
              <span className="font-medium">Departamento:</span> {comprobante.empleado.departamento}
            </p>
          </div>
          <div className="w-2/5 p-4 flex flex-wrap">
            <div className="w-1/2">
              <span className="font-medium">Cédula:</span>
            </div>
            <div className="w-1/2 text-right">{comprobante.empleado.cedula}</div>
            <div className="w-1/2">
              <span className="font-medium">Sueldo Mensual:</span>
            </div>
            <div className="w-1/2 text-right">
              RD$ {comprobante.sueldoMensual.toLocaleString("es-DO", { minimumFractionDigits: 0 })}
            </div>
          </div>
        </div>

        {/* Tabla de conceptos */}
        <div>
          {/* Encabezado de tabla */}
          <div className="flex bg-gray-200 text-gray-800 font-medium">
            <div className="w-1/12 p-3 border-r border-gray-300">Item</div>
            <div className="w-5/12 p-3 border-r border-gray-300">Descripción</div>
            <div className="w-2/12 p-3 border-r border-gray-300 text-right">Valor</div>
            <div className="w-2/12 p-3 border-r border-gray-300 text-right">Ingresos</div>
            <div className="w-2/12 p-3 text-right">Deducciones</div>
          </div>

          {/* Filas de ingresos */}
          {comprobante.ingresos.map((ingreso, index) => (
            <div
              key={`ingreso-${ingreso.codigo}-${index}`}
              className={`flex border-b hover:bg-blue-50 ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
            >
              <div className="w-1/12 p-3 border-r">{ingreso.codigo}</div>
              <div className="w-5/12 p-3 border-r">{ingreso.descripcion}</div>
              <div className="w-2/12 p-3 border-r text-right">{ingreso.valor}</div>
              <div className="w-2/12 p-3 border-r text-right">
                {ingreso.monto.toLocaleString("es-DO", { minimumFractionDigits: 0 })}
              </div>
              <div className="w-2/12 p-3 text-right"></div>
            </div>
          ))}

          {/* Filas de deducciones */}
          {comprobante.deducciones.map((deduccion, index) => (
            <div
              key={`deduccion-${deduccion.codigo}-${index}`}
              className={`flex border-b hover:bg-blue-50 ${(index + comprobante.ingresos.length) % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
            >
              <div className="w-1/12 p-3 border-r">{deduccion.codigo}</div>
              <div className="w-5/12 p-3 border-r">{deduccion.descripcion}</div>
              <div className="w-2/12 p-3 border-r text-right">{deduccion.valor}</div>
              <div className="w-2/12 p-3 border-r text-right"></div>
              <div className="w-2/12 p-3 text-right">
                {deduccion.monto.toLocaleString("es-DO", { minimumFractionDigits: 0 })}
              </div>
            </div>
          ))}
        </div>

        {/* Sección de totales */}
        <div className="flex border-t">
          {/* Observaciones */}
          <div className="w-3/5 p-4 border-r bg-white">
            <p className="font-medium">Observaciones:</p>
            <p>{comprobante.observaciones}</p>
          </div>

          {/* Totales */}
          <div className="w-2/5 bg-white">
            <div className="flex justify-end border-b p-4 font-medium">
              <div className="pr-4">Total:</div>
              <div className="w-24 text-right">
                {totalIngresos.toLocaleString("es-DO", { minimumFractionDigits: 0 })}
              </div>
              <div className="w-24 text-right">
                {totalDeducciones.toLocaleString("es-DO", { minimumFractionDigits: 0 })}
              </div>
            </div>
            <div className="p-4 font-bold text-lg text-gray-800 bg-gray-100 flex justify-end">
              <span>Neto a Pagar:</span>
              <span className="w-48 text-right">
                RD$ {sueldoNeto.toLocaleString("es-DO", { minimumFractionDigits: 0 })}
              </span>
            </div>
          </div>
        </div>

        {/* Pie de página */}
        <div className="flex justify-center p-4 bg-gray-100 text-gray-700 text-sm border-t text-center">
          Hotel Technology del Caribe ©2025 - Visual Integrated Personnel System (VIPS™) - https://ho-tech.com/
        </div>
      </Card>
    </div>
  )
}
