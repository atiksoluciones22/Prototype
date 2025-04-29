"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, Calendar } from "lucide-react"

interface PrestacionesFormData {
  salarioBruto: string
  bonos: string
  comisiones: string
  horasExtras: string
  beneficiosAdicionales: string
  indemnizaciones: string
  tipoContrato: string
  fechaInicio: string
  fechaFin: string
  anticiposPrestaciones: string
  diasVacaciones: string
  causaTerminacion: string
}

export function CalculadoraPrestaciones() {
  const [formData, setFormData] = useState<PrestacionesFormData>({
    salarioBruto: "50000",
    bonos: "5000",
    comisiones: "2000",
    horasExtras: "1500",
    beneficiosAdicionales: "3000",
    indemnizaciones: "0",
    tipoContrato: "Indefinido",
    fechaInicio: "",
    fechaFin: "",
    anticiposPrestaciones: "0",
    diasVacaciones: "14",
    causaTerminacion: "Renuncia Voluntaria",
  })

  const [resultado, setResultado] = useState<any>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica de cálculo de prestaciones
    // Por ahora, simularemos un resultado
    setResultado({
      preaviso: 50000,
      cesantia: 100000,
      vacaciones: 28000,
      salarioNavidad: 25000,
      bonificacion: 30000,
      totalPrestaciones: 233000,
    })
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-1">Calculadora de Prestaciones</h2>
          <p className="text-muted-foreground text-sm">
            Calcula las prestaciones laborales según los valores introducidos.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="salarioBruto">Salario Bruto Mensual (RD$)</Label>
            <Input
              id="salarioBruto"
              name="salarioBruto"
              placeholder="Ej. 50000"
              value={formData.salarioBruto}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bonos">Bonos (RD$)</Label>
            <Input id="bonos" name="bonos" placeholder="Ej. 5000" value={formData.bonos} onChange={handleChange} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="comisiones">Comisiones (RD$)</Label>
            <Input
              id="comisiones"
              name="comisiones"
              placeholder="Ej. 2000"
              value={formData.comisiones}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="horasExtras">Horas Extras (RD$)</Label>
            <Input
              id="horasExtras"
              name="horasExtras"
              placeholder="Ej. 1500"
              value={formData.horasExtras}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="beneficiosAdicionales">Beneficios Adicionales (RD$)</Label>
            <Input
              id="beneficiosAdicionales"
              name="beneficiosAdicionales"
              placeholder="Ej. 3000"
              value={formData.beneficiosAdicionales}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="indemnizaciones">Indemnizaciones (RD$)</Label>
            <Input
              id="indemnizaciones"
              name="indemnizaciones"
              placeholder="Ej. 0"
              value={formData.indemnizaciones}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tipoContrato">Tipo de Contrato</Label>
            <Select value={formData.tipoContrato} onValueChange={(value) => handleSelectChange("tipoContrato", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar tipo de contrato" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Indefinido">Indefinido</SelectItem>
                <SelectItem value="Temporal">Temporal</SelectItem>
                <SelectItem value="Por obra">Por obra</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fechaInicio">Fecha de Inicio</Label>
              <div className="relative">
                <Input
                  id="fechaInicio"
                  name="fechaInicio"
                  type="date"
                  placeholder="Seleccionar fecha"
                  value={formData.fechaInicio}
                  onChange={handleChange}
                  className="pl-10"
                />
                <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fechaFin">Fecha de Fin</Label>
              <div className="relative">
                <Input
                  id="fechaFin"
                  name="fechaFin"
                  type="date"
                  placeholder="Seleccionar fecha"
                  value={formData.fechaFin}
                  onChange={handleChange}
                  className="pl-10"
                />
                <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="anticiposPrestaciones">Anticipos de Prestaciones Recibidos (RD$)</Label>
            <Input
              id="anticiposPrestaciones"
              name="anticiposPrestaciones"
              placeholder="Ej. 0"
              value={formData.anticiposPrestaciones}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="diasVacaciones">Días de Vacaciones Pendientes</Label>
            <Input
              id="diasVacaciones"
              name="diasVacaciones"
              placeholder="Ej. 14"
              value={formData.diasVacaciones}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="causaTerminacion">Causa de Terminación del Contrato</Label>
            <Select
              value={formData.causaTerminacion}
              onValueChange={(value) => handleSelectChange("causaTerminacion", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar causa" />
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

          <Button type="submit" className="w-full">
            <FileText className="mr-2 h-4 w-4" /> Calcular Prestaciones
          </Button>
        </form>
      </div>

      <div>
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-1">Resultado</h2>
          <p className="text-muted-foreground text-sm">Detalles del cálculo de prestaciones laborales.</p>
        </div>

        {resultado ? (
          <div className="space-y-6">
            <div className="bg-muted p-6 rounded-lg">
              <h3 className="text-lg font-semibold mb-4">Resumen del cálculo</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Preaviso:</span>
                  <span className="font-medium">RD$ {resultado.preaviso.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cesantía:</span>
                  <span className="font-medium">RD$ {resultado.cesantia.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Vacaciones:</span>
                  <span className="font-medium">RD$ {resultado.vacaciones.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Salario de Navidad:</span>
                  <span className="font-medium">RD$ {resultado.salarioNavidad.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Bonificación:</span>
                  <span className="font-medium">RD$ {resultado.bonificacion.toLocaleString()}</span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between font-semibold text-primary">
                    <span>Total Prestaciones:</span>
                    <span>RD$ {resultado.totalPrestaciones.toLocaleString()}</span>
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
              Ingresa los datos y presiona "Calcular Prestaciones" para ver el resultado.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
