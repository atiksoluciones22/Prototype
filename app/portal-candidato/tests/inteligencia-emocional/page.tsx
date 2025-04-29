"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, ArrowRight, Save } from "lucide-react"
import { useRouter } from "next/navigation"

// Preguntas de ejemplo para el test de Inteligencia Emocional
const preguntasIE = [
  {
    id: 1,
    texto: "Puedo reconocer mis emociones y su efecto.",
    opciones: [
      { valor: "1", texto: "Nunca" },
      { valor: "2", texto: "Raramente" },
      { valor: "3", texto: "A veces" },
      { valor: "4", texto: "Con frecuencia" },
      { valor: "5", texto: "Siempre" },
    ],
  },
  {
    id: 2,
    texto: "Mantengo la calma en situaciones de presión.",
    opciones: [
      { valor: "1", texto: "Nunca" },
      { valor: "2", texto: "Raramente" },
      { valor: "3", texto: "A veces" },
      { valor: "4", texto: "Con frecuencia" },
      { valor: "5", texto: "Siempre" },
    ],
  },
  {
    id: 3,
    texto: "Me adapto fácilmente a los cambios.",
    opciones: [
      { valor: "1", texto: "Nunca" },
      { valor: "2", texto: "Raramente" },
      { valor: "3", texto: "A veces" },
      { valor: "4", texto: "Con frecuencia" },
      { valor: "5", texto: "Siempre" },
    ],
  },
  {
    id: 4,
    texto: "Puedo percibir cómo se sienten los demás.",
    opciones: [
      { valor: "1", texto: "Nunca" },
      { valor: "2", texto: "Raramente" },
      { valor: "3", texto: "A veces" },
      { valor: "4", texto: "Con frecuencia" },
      { valor: "5", texto: "Siempre" },
    ],
  },
  {
    id: 5,
    texto: "Soy capaz de influir positivamente en los demás.",
    opciones: [
      { valor: "1", texto: "Nunca" },
      { valor: "2", texto: "Raramente" },
      { valor: "3", texto: "A veces" },
      { valor: "4", texto: "Con frecuencia" },
      { valor: "5", texto: "Siempre" },
    ],
  },
]

export default function TestInteligenciaEmocional() {
  const router = useRouter()
  const [preguntaActual, setPreguntaActual] = useState(0)
  const [respuestas, setRespuestas] = useState<Record<number, string>>({})
  const [tiempoRestante, setTiempoRestante] = useState(30) // 30 minutos

  const handleRespuesta = (valor: string) => {
    setRespuestas({
      ...respuestas,
      [preguntasIE[preguntaActual].id]: valor,
    })
  }

  const avanzar = () => {
    if (preguntaActual < preguntasIE.length - 1) {
      setPreguntaActual(preguntaActual + 1)
    }
  }

  const retroceder = () => {
    if (preguntaActual > 0) {
      setPreguntaActual(preguntaActual - 1)
    }
  }

  const finalizar = () => {
    // Aquí se enviarían las respuestas al servidor
    alert("Test completado. Tus respuestas han sido guardadas.")
    router.push("/portal-candidato/notificaciones")
  }

  const progreso = ((preguntaActual + 1) / preguntasIE.length) * 100

  return (
    <div className="container mx-auto py-8 px-4">
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="bg-slate-50 border-b">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Test de Inteligencia Emocional</CardTitle>
              <CardDescription>Evaluación de competencias emocionales</CardDescription>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Tiempo restante</p>
              <p className="text-xl font-semibold">{tiempoRestante} min</p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-6">
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Progreso</span>
              <span>
                {preguntaActual + 1} de {preguntasIE.length}
              </span>
            </div>
            <Progress value={progreso} className="h-2" />
          </div>

          <div className="py-4">
            <h3 className="text-lg font-medium mb-6">
              {preguntaActual + 1}. {preguntasIE[preguntaActual].texto}
            </h3>

            <RadioGroup
              value={respuestas[preguntasIE[preguntaActual].id] || ""}
              onValueChange={handleRespuesta}
              className="space-y-3"
            >
              {preguntasIE[preguntaActual].opciones.map((opcion) => (
                <div key={opcion.valor} className="flex items-center space-x-2 border p-3 rounded-md hover:bg-slate-50">
                  <RadioGroupItem value={opcion.valor} id={`opcion-${opcion.valor}`} />
                  <Label htmlFor={`opcion-${opcion.valor}`} className="flex-grow cursor-pointer">
                    {opcion.texto}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        </CardContent>

        <CardFooter className="flex justify-between border-t pt-4">
          <Button variant="outline" onClick={retroceder} disabled={preguntaActual === 0}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Anterior
          </Button>

          <Button
            variant="default"
            onClick={preguntaActual === preguntasIE.length - 1 ? finalizar : avanzar}
            disabled={!respuestas[preguntasIE[preguntaActual].id]}
          >
            {preguntaActual === preguntasIE.length - 1 ? (
              <>
                <Save className="mr-2 h-4 w-4" /> Finalizar
              </>
            ) : (
              <>
                Siguiente <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </CardFooter>
      </Card>

      <div className="mt-4 text-center">
        <Button
          variant="ghost"
          onClick={() => {
            if (confirm("¿Estás seguro de que deseas abandonar el test? Tu progreso no se guardará.")) {
              router.push("/portal-candidato/notificaciones")
            }
          }}
        >
          Cancelar y volver
        </Button>
      </div>
    </div>
  )
}
