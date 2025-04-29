"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText } from "lucide-react"

interface ISRFormData {
  salarioBruto: string
  bonos: string
  comisiones: string
  horasExtras: string
  beneficiosAdicionales: string
  aportacionesAFP: string
  aportacionesTSS: string
  aportacionesINFOTEP: string
  otrasDeduciones: string
  tipoContrato: string
}

export function CalculadoraISR() {
  const [formData, setFormData] = useState<ISRFormData>({
    salarioBruto: "50000",
    bonos: "5000",
    comisiones: "2000",
    horasExtras: "1500",
    beneficiosAdicionales: "3000",
    aportacionesAFP: "1435", // 2.87% de 50000
    aportacionesTSS: "1520", // 3.04% de 50000
    aportacionesINFOTEP: "500", // 1% de 50000
    otrasDeduciones: "1000",
    tipoContrato: "Indefinido",
  })

  const [resultado, setResultado] = useState<any>(null)

  useEffect(() => {
    calcularAportaciones(formData.salarioBruto)
  }, [])

  const calcularAportaciones = (salario: string) => {
    const salarioNum = Number.parseFloat(salario) || 0
    const afp = (salarioNum * 0.0287).toFixed(2)
    const tss = (salarioNum * 0.0304).toFixed(2)
    const infotep = (salarioNum * 0.01).toFixed(2)

    setFormData((prev) => ({
      ...prev,
      aportacionesAFP: afp,
      aportacionesTSS: tss,
      aportacionesINFOTEP: infotep,
    }))
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (name === "salarioBruto") {
      calcularAportaciones(value)
    }
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica de cálculo del ISR
    // Por ahora, simularemos un resultado
    setResultado({
      salarioAnual: 600000,
      deduccionesAnuales: 54000,
      baseImponible: 546000,
      isrAnual: 82000,
      isrMensual: 6833.33,
    })
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-1">Calculadora de ISR</h2>
          <p className="text-muted-foreground text-sm">Calcula el Impuesto Sobre la Renta (ISR) según tu salario.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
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
            <Label htmlFor="aportacionesAFP">Aportaciones AFP (RD$)</Label>
            <Input
              id="aportacionesAFP"
              name="aportacionesAFP"
              value={formData.aportacionesAFP}
              readOnly
              className="bg-muted"
            />
            <p className="text-xs text-muted-foreground">2.87% del salario bruto</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="aportacionesTSS">Aportaciones TSS (RD$)</Label>
            <Input
              id="aportacionesTSS"
              name="aportacionesTSS"
              value={formData.aportacionesTSS}
              readOnly
              className="bg-muted"
            />
            <p className="text-xs text-muted-foreground">3.04% del salario bruto</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="aportacionesINFOTEP">Aportaciones INFOTEP (RD$)</Label>
            <Input
              id="aportacionesINFOTEP"
              name="aportacionesINFOTEP"
              value={formData.aportacionesINFOTEP}
              readOnly
              className="bg-muted"
            />
            <p className="text-xs text-muted-foreground">1% del salario bruto</p>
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
            <Label htmlFor="otrasDeduciones">Otras Deducciones (RD$)</Label>
            <Input
              id="otrasDeduciones"
              name="otrasDeduciones"
              placeholder="Ej. 1000"
              value={formData.otrasDeduciones}
              onChange={handleChange}
            />
          </div>

          <Button type="submit" className="w-full">
            <FileText className="mr-2 h-4 w-4" /> Calcular ISR
          </Button>
        </form>
      </div>

      <div>
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-1">Resultado</h2>
          <p className="text-muted-foreground text-sm">Detalles del cálculo de ISR.</p>
        </div>

        {resultado ? (
          <div className="space-y-6">
            <div className="bg-muted p-6 rounded-lg">
              <h3 className="text-lg font-semibold mb-4">Resumen del cálculo</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Salario mensual:</span>
                  <span className="font-medium">RD$ {(resultado.salarioAnual / 12).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Deducciones mensuales:</span>
                  <span className="font-medium">RD$ {(resultado.deduccionesAnuales / 12).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Base imponible mensual:</span>
                  <span className="font-medium">RD$ {(resultado.baseImponible / 12).toLocaleString()}</span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between font-semibold text-primary">
                    <span>ISR mensual:</span>
                    <span>RD$ {resultado.isrMensual.toLocaleString()}</span>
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
              Ingresa tu salario y presiona "Calcular ISR" para ver el resultado.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
