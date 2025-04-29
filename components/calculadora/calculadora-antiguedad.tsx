"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FileText, Calendar } from "lucide-react"

interface AntiguedadFormData {
  fechaInicio: string
  fechaCorte: string
}

export function CalculadoraAntiguedad() {
  const [formData, setFormData] = useState<AntiguedadFormData>({
    fechaInicio: "",
    fechaCorte: "2025-03-20", // Fecha actual por defecto
  })

  const [resultado, setResultado] = useState<any>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aquí iría la lógica de cálculo de antigüedad
    // Por ahora, simularemos un resultado
    setResultado({
      años: 3,
      meses: 6,
      dias: 15,
      totalDias: 1290,
    })
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div>
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-1">Calculadora de Antigüedad</h2>
          <p className="text-muted-foreground text-sm">Calcula la antigüedad laboral según las fechas introducidas.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fechaInicio">Fecha de Inicio</Label>
            <div className="relative">
              <Input
                id="fechaInicio"
                name="fechaInicio"
                type="date"
                placeholder="Seleccionar fecha de inicio"
                value={formData.fechaInicio}
                onChange={handleChange}
                className="pl-10"
              />
              <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="fechaCorte">Fecha de Corte</Label>
            <div className="relative">
              <Input
                id="fechaCorte"
                name="fechaCorte"
                type="date"
                placeholder="20 de marzo de 2025"
                value={formData.fechaCorte}
                onChange={handleChange}
                className="pl-10"
              />
              <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            </div>
          </div>

          <Button type="submit" className="w-full">
            <FileText className="mr-2 h-4 w-4" /> Calcular Antigüedad
          </Button>
        </form>
      </div>

      <div>
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-1">Resultado</h2>
          <p className="text-muted-foreground text-sm">Detalles del cálculo de antigüedad laboral.</p>
        </div>

        {resultado ? (
          <div className="space-y-6">
            <div className="bg-muted p-6 rounded-lg">
              <h3 className="text-lg font-semibold mb-4">Resumen del cálculo</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Años:</span>
                  <span className="font-medium">{resultado.años}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Meses:</span>
                  <span className="font-medium">{resultado.meses}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Días:</span>
                  <span className="font-medium">{resultado.dias}</span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between font-semibold text-primary">
                    <span>Total días:</span>
                    <span>{resultado.totalDias}</span>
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
              Ingresa las fechas y presiona "Calcular Antigüedad" para ver el resultado.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
