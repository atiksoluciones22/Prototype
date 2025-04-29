"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FileText, Calendar } from "lucide-react"

interface CostoLaboralFormData {
  salarioBruto: string
  bonos: string
  comisiones: string
  horasExtras: string
  beneficiosAdicionales: string
  indemnizaciones: string
  fechaInicio: string
  fechaFin: string
  seguros: string
  riesgoLaboral: string
  regalias: string
  auxilioCesantia: string
  otrosCostos: string
}

export function CalculadoraCostoLaboral() {
  const [formData, setFormData] = useState<CostoLaboralFormData>({
    salarioBruto: "50000",
    bonos: "5000",
    comisiones: "2000",
    horasExtras: "1500",
    beneficiosAdicionales: "3000",
    indemnizaciones: "0",
    fechaInicio: "",
    fechaFin: "",
    seguros: "2000",
    riesgoLaboral: "1.3",
    regalias: "4000",
    auxilioCesantia: "0",
    otrosCostos: "3000",
  })

  const [resultado, setResultado] = useState<any>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica de cálculo del costo laboral
    // Por ahora, simularemos un resultado
    setResultado({
      salarioTotal: 61500,
      aportacionesEmpleador: 8500,
      segurosYRiesgo: 2650,
      otrosBeneficios: 7000,
      costoTotal: 79650,
      costoAnual: 955800,
    })
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-1">Calculadora de Costo Laboral</h2>
          <p className="text-muted-foreground text-sm">
            Calcula el costo laboral total considerando aspectos generales y propios de la empresa.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="salarioBruto">Salario Bruto Mensual (RD$) *</Label>
            <Input
              id="salarioBruto"
              name="salarioBruto"
              placeholder="Ej. 50000"
              value={formData.salarioBruto}
              onChange={handleChange}
              required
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
            <Label htmlFor="seguros">Seguros (RD$)</Label>
            <Input
              id="seguros"
              name="seguros"
              placeholder="Ej. 2000"
              value={formData.seguros}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="riesgoLaboral">Riesgo Laboral (%)</Label>
            <Input
              id="riesgoLaboral"
              name="riesgoLaboral"
              placeholder="Ej. 1.3"
              value={formData.riesgoLaboral}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="regalias">Regalías (RD$)</Label>
            <Input
              id="regalias"
              name="regalias"
              placeholder="Ej. 4000"
              value={formData.regalias}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="auxilioCesantia">Auxilio de Cesantía (RD$)</Label>
            <Input
              id="auxilioCesantia"
              name="auxilioCesantia"
              placeholder="Ej. 0"
              value={formData.auxilioCesantia}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="otrosCostos">Otros Costos (RD$)</Label>
            <Input
              id="otrosCostos"
              name="otrosCostos"
              placeholder="Ej. 3000"
              value={formData.otrosCostos}
              onChange={handleChange}
            />
          </div>

          <Button type="submit" className="w-full">
            <FileText className="mr-2 h-4 w-4" /> Calcular Costo Laboral
          </Button>
        </form>
      </div>

      <div>
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-1">Resultado</h2>
          <p className="text-muted-foreground text-sm">Detalles del cálculo de costo laboral.</p>
        </div>

        {resultado ? (
          <div className="space-y-6">
            <div className="bg-muted p-6 rounded-lg">
              <h3 className="text-lg font-semibold mb-4">Resumen del cálculo</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Salario total:</span>
                  <span className="font-medium">RD$ {resultado.salarioTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Aportaciones del empleador:</span>
                  <span className="font-medium">RD$ {resultado.aportacionesEmpleador.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Seguros y riesgo laboral:</span>
                  <span className="font-medium">RD$ {resultado.segurosYRiesgo.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Otros beneficios:</span>
                  <span className="font-medium">RD$ {resultado.otrosBeneficios.toLocaleString()}</span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between font-semibold">
                    <span>Costo mensual total:</span>
                    <span className="text-primary">RD$ {resultado.costoTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-primary">
                    <span>Costo anual estimado:</span>
                    <span>RD$ {resultado.costoAnual.toLocaleString()}</span>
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
              Ingresa los datos y presiona "Calcular Costo Laboral" para ver el resultado.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
