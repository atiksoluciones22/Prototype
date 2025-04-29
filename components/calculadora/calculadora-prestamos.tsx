"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { FileText } from "lucide-react"

interface PrestamosFormData {
  tipoPrestamo: string
  montoPrestamo: string
  tasaInteres: string
  plazo: string
  salarioBruto: string
}

export function CalculadoraPrestamos() {
  const [formData, setFormData] = useState<PrestamosFormData>({
    tipoPrestamo: "Crédito Personal",
    montoPrestamo: "100000",
    tasaInteres: "12",
    plazo: "24",
    salarioBruto: "50000",
  })

  const [resultado, setResultado] = useState<any>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSliderChange = (name: string, value: number[]) => {
    setFormData((prev) => ({ ...prev, [name]: value[0].toString() }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica de cálculo de préstamos
    // Por ahora, simularemos un resultado
    setResultado({
      cuotaMensual: 4707.35,
      totalIntereses: 12976.4,
      totalPagar: 112976.4,
      tasaEfectivaAnual: 12.68,
      fechaPrimerPago: "01/05/2025",
      fechaUltimoPago: "01/04/2027",
    })
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-1">Calculadora de Préstamos</h2>
          <p className="text-muted-foreground text-sm">
            Calcula las cuotas y detalles de préstamos según los valores introducidos.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="tipoPrestamo">Tipo de Préstamo</Label>
            <Select value={formData.tipoPrestamo} onValueChange={(value) => handleSelectChange("tipoPrestamo", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar tipo de préstamo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Crédito Personal">Crédito Personal</SelectItem>
                <SelectItem value="Tarjeta de Crédito">Tarjeta de Crédito</SelectItem>
                <SelectItem value="Préstamo Hipotecario">Préstamo Hipotecario</SelectItem>
                <SelectItem value="Préstamo de Vehículo">Préstamo de Vehículo</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="montoPrestamo">Monto del Préstamo (RD$)</Label>
            <Input
              id="montoPrestamo"
              name="montoPrestamo"
              placeholder="Ej. 100000"
              value={formData.montoPrestamo}
              onChange={handleChange}
            />
            <div className="pt-2">
              <Slider
                defaultValue={[100000]}
                max={1000000}
                min={10000}
                step={10000}
                value={[Number.parseInt(formData.montoPrestamo)]}
                onValueChange={(value) => handleSliderChange("montoPrestamo", value)}
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>RD$ 10,000</span>
                <span>RD$ 1,000,000</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tasaInteres">Tasa de Interés Anual (%)</Label>
            <Input
              id="tasaInteres"
              name="tasaInteres"
              placeholder="Ej. 12"
              value={formData.tasaInteres}
              onChange={handleChange}
            />
            <div className="pt-2">
              <Slider
                defaultValue={[12]}
                max={30}
                min={0}
                step={0.5}
                value={[Number.parseFloat(formData.tasaInteres)]}
                onValueChange={(value) => handleSliderChange("tasaInteres", value)}
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>0%</span>
                <span>30%</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="plazo">Plazo (meses)</Label>
            <Input id="plazo" name="plazo" placeholder="Ej. 24" value={formData.plazo} onChange={handleChange} />
            <div className="pt-2">
              <Slider
                defaultValue={[24]}
                max={120}
                min={1}
                step={1}
                value={[Number.parseInt(formData.plazo)]}
                onValueChange={(value) => handleSliderChange("plazo", value)}
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>1 mes</span>
                <span>120 meses</span>
              </div>
            </div>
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

          <Button type="submit" className="w-full">
            <FileText className="mr-2 h-4 w-4" /> Calcular Préstamo
          </Button>
        </form>
      </div>

      <div>
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-1">Resultado</h2>
          <p className="text-muted-foreground text-sm">Detalles del cálculo de préstamos.</p>
        </div>

        {resultado ? (
          <div className="space-y-6">
            <div className="bg-muted p-6 rounded-lg">
              <h3 className="text-lg font-semibold mb-4">Resumen del cálculo</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cuota mensual:</span>
                  <span className="font-medium">
                    RD${" "}
                    {resultado.cuotaMensual.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total de intereses:</span>
                  <span className="font-medium">
                    RD${" "}
                    {resultado.totalIntereses.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tasa efectiva anual:</span>
                  <span className="font-medium">
                    {resultado.tasaEfectivaAnual.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                    %
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Fecha primer pago:</span>
                  <span className="font-medium">{resultado.fechaPrimerPago}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Fecha último pago:</span>
                  <span className="font-medium">{resultado.fechaUltimoPago}</span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between font-semibold text-primary">
                    <span>Total a pagar:</span>
                    <span>
                      RD${" "}
                      {resultado.totalPagar.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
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
              Ingresa los datos y presiona "Calcular Préstamo" para ver el resultado.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
