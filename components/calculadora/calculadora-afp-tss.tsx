"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText } from "lucide-react"

interface AFPTSSFormData {
  salarioBruto: string
  seguroRiesgoLaboral: string
  entidadAdministradora: string
}

export function CalculadoraAFPTSS() {
  const [formData, setFormData] = useState<AFPTSSFormData>({
    salarioBruto: "50000",
    seguroRiesgoLaboral: "1.3",
    entidadAdministradora: "AFP Popular",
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
    // Aquí iría la lógica de cálculo de AFP/TSS
    // Por ahora, simularemos un resultado
    setResultado({
      afpEmpleado: {
        porcentaje: "2.87%",
        monto: 1435,
      },
      tssEmpleado: {
        porcentaje: "3.04%",
        monto: 1520,
      },
      tssEmpleador: {
        porcentaje: "7.10%",
        monto: 3550,
      },
      infotep: {
        porcentaje: "1%",
        monto: 500,
      },
      riesgoLaboral: {
        porcentaje: formData.seguroRiesgoLaboral + "%",
        monto: (Number(formData.salarioBruto) * Number(formData.seguroRiesgoLaboral)) / 100,
      },
      totalAporte: 7005,
    })
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-1">Calculadora de AFP, TSS, INFOTEP y Riesgo Laboral</h2>
          <p className="text-muted-foreground text-sm">
            Calcula las aportaciones a la Tesorería de la Seguridad Social (TSS), a la Administradora de Fondos de
            Pensiones (AFP), al Instituto de Formación Técnico Profesional y el Riesgo Laboral.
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
            <Label htmlFor="seguroRiesgoLaboral">Seguro de Riesgo Laboral (%)</Label>
            <Input
              id="seguroRiesgoLaboral"
              name="seguroRiesgoLaboral"
              placeholder="Ej. 1.3"
              value={formData.seguroRiesgoLaboral}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="entidadAdministradora">Entidad Administradora</Label>
            <Select
              value={formData.entidadAdministradora}
              onValueChange={(value) => handleSelectChange("entidadAdministradora", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar entidad" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="AFP Popular">AFP Popular</SelectItem>
                <SelectItem value="AFP Reservas">AFP Reservas</SelectItem>
                <SelectItem value="AFP Siembra">AFP Siembra</SelectItem>
                <SelectItem value="AFP Crecer">AFP Crecer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button type="submit" className="w-full">
            <FileText className="mr-2 h-4 w-4" /> Calcular AFP/TSS
          </Button>
        </form>
      </div>

      <div>
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-1">Resultado</h2>
          <p className="text-muted-foreground text-sm">Detalles del cálculo de AFP, TSS, INFOTEP y Riesgo Laboral.</p>
        </div>

        {resultado ? (
          <div className="space-y-6">
            <div className="bg-muted p-6 rounded-lg">
              <h3 className="text-lg font-semibold mb-4">Resumen del cálculo</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">AFP Empleado:</span>
                  <div className="text-right">
                    <div className="font-medium">{resultado.afpEmpleado.porcentaje}</div>
                    <div className="text-sm text-muted-foreground">
                      RD$ {resultado.afpEmpleado.monto.toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">TSS Empleado:</span>
                  <div className="text-right">
                    <div className="font-medium">{resultado.tssEmpleado.porcentaje}</div>
                    <div className="text-sm text-muted-foreground">
                      RD$ {resultado.tssEmpleado.monto.toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">TSS Empleador:</span>
                  <div className="text-right">
                    <div className="font-medium">{resultado.tssEmpleador.porcentaje}</div>
                    <div className="text-sm text-muted-foreground">
                      RD$ {resultado.tssEmpleador.monto.toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">INFOTEP:</span>
                  <div className="text-right">
                    <div className="font-medium">{resultado.infotep.porcentaje}</div>
                    <div className="text-sm text-muted-foreground">RD$ {resultado.infotep.monto.toLocaleString()}</div>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Riesgo Laboral:</span>
                  <div className="text-right">
                    <div className="font-medium">{resultado.riesgoLaboral.porcentaje}</div>
                    <div className="text-sm text-muted-foreground">
                      RD$ {resultado.riesgoLaboral.monto.toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between font-semibold text-primary">
                    <span>Total Aporte:</span>
                    <span>RD$ {resultado.totalAporte.toLocaleString()}</span>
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
              Ingresa los datos y presiona "Calcular AFP/TSS" para ver el resultado.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
