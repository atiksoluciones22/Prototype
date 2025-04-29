"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { FileText } from "lucide-react"

interface SubsidiosFormData {
  tipoSubsidio: string
  tiempoLaborado: string
  salarioPromedio: string
  motivoFinalizacion: string
  situacionActual: string
  hijosRecientes: boolean
  ingresosFamiliares: string
  numeroCargas: string
}

export function CalculadoraSubsidios() {
  const [formData, setFormData] = useState<SubsidiosFormData>({
    tipoSubsidio: "Subsidio por Desempleo",
    tiempoLaborado: "24",
    salarioPromedio: "45000",
    motivoFinalizacion: "Renuncia Voluntaria",
    situacionActual: "Desempleado",
    hijosRecientes: false,
    ingresosFamiliares: "60000",
    numeroCargas: "2",
  })

  const [resultado, setResultado] = useState<any>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleCheckboxChange = (checked: boolean) => {
    setFormData((prev) => ({ ...prev, hijosRecientes: checked }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica de cálculo de subsidios
    // Por ahora, simularemos un resultado
    setResultado({
      montoSubsidio: 15000,
      duracionMeses: 6,
      totalSubsidio: 90000,
      fechaInicio: "01/04/2025",
      fechaFin: "30/09/2025",
    })
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-1">Calculadora de Subsidios</h2>
          <p className="text-muted-foreground text-sm">Calcula los subsidios según los valores introducidos.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="tipoSubsidio">Tipo de Subsidio</Label>
            <Select value={formData.tipoSubsidio} onValueChange={(value) => handleSelectChange("tipoSubsidio", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar tipo de subsidio" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Subsidio por Desempleo">Subsidio por Desempleo</SelectItem>
                <SelectItem value="Subsidio por Enfermedad">Subsidio por Enfermedad</SelectItem>
                <SelectItem value="Subsidio por Maternidad">Subsidio por Maternidad</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tiempoLaborado">Tiempo Laborado (meses) *</Label>
            <Input
              id="tiempoLaborado"
              name="tiempoLaborado"
              placeholder="Ej. 24"
              value={formData.tiempoLaborado}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="salarioPromedio">Salario Promedio Mensual (RD$) *</Label>
            <Input
              id="salarioPromedio"
              name="salarioPromedio"
              placeholder="Ej. 45000"
              value={formData.salarioPromedio}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="motivoFinalizacion">Motivo de Finalización de Contrato</Label>
            <Select
              value={formData.motivoFinalizacion}
              onValueChange={(value) => handleSelectChange("motivoFinalizacion", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar motivo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Renuncia Voluntaria">Renuncia Voluntaria</SelectItem>
                <SelectItem value="Despido Justificado">Despido Justificado</SelectItem>
                <SelectItem value="Despido Injustificado">Despido Injustificado</SelectItem>
                <SelectItem value="Mutuo Acuerdo">Mutuo Acuerdo</SelectItem>
                <SelectItem value="Fin de Contrato">Fin de Contrato</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="situacionActual">Situación Actual</Label>
            <Select
              value={formData.situacionActual}
              onValueChange={(value) => handleSelectChange("situacionActual", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar situación" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Desempleado">Desempleado</SelectItem>
                <SelectItem value="Empleado">Empleado</SelectItem>
                <SelectItem value="Empleado Parcial">Empleado Parcial</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox id="hijosRecientes" checked={formData.hijosRecientes} onCheckedChange={handleCheckboxChange} />
            <Label htmlFor="hijosRecientes" className="text-sm font-normal">
              Hijos nacidos recientemente (últimos 6 meses)
            </Label>
          </div>

          <div className="space-y-2">
            <Label htmlFor="ingresosFamiliares">Ingresos Familiares Mensuales (RD$)</Label>
            <Input
              id="ingresosFamiliares"
              name="ingresosFamiliares"
              placeholder="Ej. 60000"
              value={formData.ingresosFamiliares}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="numeroCargas">Número de Cargas Familiares</Label>
            <Input
              id="numeroCargas"
              name="numeroCargas"
              placeholder="Ej. 2"
              value={formData.numeroCargas}
              onChange={handleChange}
            />
          </div>

          <Button type="submit" className="w-full">
            <FileText className="mr-2 h-4 w-4" /> Calcular Subsidios
          </Button>
        </form>
      </div>

      <div>
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-1">Resultado</h2>
          <p className="text-muted-foreground text-sm">Detalles del cálculo de subsidios.</p>
        </div>

        {resultado ? (
          <div className="space-y-6">
            <div className="bg-muted p-6 rounded-lg">
              <h3 className="text-lg font-semibold mb-4">Resumen del cálculo</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monto mensual del subsidio:</span>
                  <span className="font-medium">RD$ {resultado.montoSubsidio.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duración del subsidio:</span>
                  <span className="font-medium">{resultado.duracionMeses} meses</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Fecha de inicio:</span>
                  <span className="font-medium">{resultado.fechaInicio}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Fecha de fin:</span>
                  <span className="font-medium">{resultado.fechaFin}</span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between font-semibold text-primary">
                    <span>Total del subsidio:</span>
                    <span>RD$ {resultado.totalSubsidio.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            <Button variant="outline" className="w-full">
              <FileText className="mr-2 h-4 w-4" /> Exportar a PDF
            </Button>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-muted-foreground text-center">
              Ingresa los datos y presiona "Calcular Subsidios" para ver el resultado.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
