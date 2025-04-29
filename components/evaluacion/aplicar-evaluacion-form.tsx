"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FormularioEvaluacion } from "./formulario-evaluacion"
import { useRouter } from "next/navigation"

interface AplicarEvaluacionFormProps {
  id: string
}

export function AplicarEvaluacionForm({ id }: AplicarEvaluacionFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = () => {
    setIsSubmitting(true)
    // Simulación de envío
    setTimeout(() => {
      setIsSubmitting(false)
      router.push(`/evaluacion/${id}`)
    }, 1500)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <FormularioEvaluacion />

        <div className="mt-6 flex justify-end gap-4">
          <Button variant="outline" onClick={() => router.push(`/evaluacion/${id}`)}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? "Guardando..." : "Guardar Evaluación"}
          </Button>
        </div>
      </div>

      <div>
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-4">Instrucciones</h3>
            <div className="space-y-4 text-sm">
              <p>
                Complete todas las secciones de la evaluación, calificando cada ítem en una escala del 1 al 5, donde:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>1 = Necesita mejorar significativamente</li>
                <li>2 = Por debajo de las expectativas</li>
                <li>3 = Cumple con las expectativas</li>
                <li>4 = Supera las expectativas</li>
                <li>5 = Desempeño excepcional</li>
              </ul>
              <p>
                Asegúrese de evaluar objetivamente basándose en el desempeño observado durante el período de evaluación.
              </p>
              <p>Al finalizar, revise sus respuestas antes de enviar la evaluación.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
