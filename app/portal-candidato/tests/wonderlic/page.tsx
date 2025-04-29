"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { ArrowRight, Clock, AlertTriangle } from "lucide-react"
import { useRouter } from "next/navigation"

// Preguntas de ejemplo para el test Wonderlic
const preguntasWonderlic = [
  {
    id: 1,
    texto: "Si un tren viaja a 120 km/h, ¿cuánto tiempo tardará en recorrer 300 km?",
    opciones: [
      { valor: "A", texto: "1.5 horas" },
      { valor: "B", texto: "2 horas" },
      { valor: "C", texto: "2.5 horas" },
      { valor: "D", texto: "3 horas" },
    ],
    respuestaCorrecta: "C",
  },
  {
    id: 2,
    texto: "INICIO es a FIN como NACER es a:",
    opciones: [
      { valor: "A", texto: "Bebé" },
      { valor: "B", texto: "Morir" },
      { valor: "C", texto: "Crecer" },
      { valor: "D", texto: "Vida" },
    ],
    respuestaCorrecta: "B",
  },
  {
    id: 3,
    texto: "¿Qué número sigue en esta secuencia? 2, 4, 8, 16, ...",
    opciones: [
      { valor: "A", texto: "24" },
      { valor: "B", texto: "30" },
      { valor: "C", texto: "32" },
      { valor: "D", texto: "36" },
    ],
    respuestaCorrecta: "C",
  },
  {
    id: 4,
    texto:
      "Si 8 personas pueden completar un trabajo en 6 días, ¿cuántas personas se necesitarían para completar el mismo trabajo en 3 días?",
    opciones: [
      { valor: "A", texto: "12" },
      { valor: "B", texto: "16" },
      { valor: "C", texto: "18" },
      { valor: "D", texto: "24" },
    ],
    respuestaCorrecta: "B",
  },
  {
    id: 5,
    texto: "Selecciona la palabra que no pertenece al grupo:",
    opciones: [
      { valor: "A", texto: "Manzana" },
      { valor: "B", texto: "Naranja" },
      { valor: "C", texto: "Plátano" },
      { valor: "D", texto: "Zanahoria" },
    ],
    respuestaCorrecta: "D",
  },
]

export default function TestWonderlic() {
  const router = useRouter()
  const [preguntaActual, setPreguntaActual] = useState(0)
  const [respuestas, setRespuestas] = useState<Record<number, string>>({})
  const [segundosRestantes, setSegundosRestantes] = useState(12 * 60) // 12 minutos en segundos
  const [testFinalizado, setTestFinalizado] = useState(false)

  // Temporizador
  useEffect(() => {
    const timer = setInterval(() => {
      setSegundosRestantes((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          finalizarPorTiempo()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const finalizarPorTiempo = () => {
    setTestFinalizado(true)
    // Aquí se enviarían las respuestas al servidor
    setTimeout(() => {
      router.push("/portal-candidato/notificaciones")
    }, 3000)
  }

  const handleRespuesta = (valor: string) => {
    setRespuestas({
      ...respuestas,
      [preguntasWonderlic[preguntaActual].id]: valor,
    })

    // Avanzar automáticamente a la siguiente pregunta
    if (preguntaActual < preguntasWonderlic.length - 1) {
      setPreguntaActual(preguntaActual + 1)
    } else {
      finalizar()
    }
  }

  const finalizar = () => {
    setTestFinalizado(true)
    // Aquí se enviarían las respuestas al servidor
    setTimeout(() => {
      alert("Test completado. Tus respuestas han sido guardadas.")
      router.push("/portal-candidato/notificaciones")
    }, 1000)
  }

  const formatTiempo = (segundos: number) => {
    const minutos = Math.floor(segundos / 60)
    const segs = segundos % 60
    return `${minutos}:${segs < 10 ? "0" : ""}${segs}`
  }

  const progreso = ((preguntaActual + 1) / preguntasWonderlic.length) * 100

  if (testFinalizado) {
    return (
      <div className="container mx-auto py-8 px-4">
        <Card className="max-w-md mx-auto text-center p-6">
          <CardContent>
            <div className="flex flex-col items-center justify-center py-12">
              <div className="rounded-full bg-green-100 p-3 mb-4">
                <svg
                  className="h-8 w-8 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <h3 className="text-lg font-medium mb-2">Test completado</h3>
              <p className="text-muted-foreground mb-6">Tus respuestas han sido enviadas correctamente.</p>
              <p className="text-sm text-muted-foreground">Redirigiendo a notificaciones...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="bg-slate-50 border-b">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Test Wonderlic</CardTitle>
              <CardDescription>Evaluación de capacidad cognitiva</CardDescription>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Tiempo restante</p>
              <p className={`text-xl font-semibold ${segundosRestantes < 60 ? "text-red-500" : ""}`}>
                <Clock className="inline mr-1 h-4 w-4" />
                {formatTiempo(segundosRestantes)}
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-6">
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Progreso</span>
              <span>
                {preguntaActual + 1} de {preguntasWonderlic.length}
              </span>
            </div>
            <Progress value={progreso} className="h-2" />
          </div>

          <div className="py-4">
            <div className="bg-amber-50 border border-amber-200 rounded-md p-3 mb-6 flex items-start">
              <AlertTriangle className="h-5 w-5 text-amber-500 mr-2 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-amber-800">
                Este test evalúa tu capacidad de resolver problemas rápidamente. Intenta responder correctamente a
                tantas preguntas como puedas en el tiempo asignado.
              </p>
            </div>

            <h3 className="text-lg font-medium mb-6">
              {preguntaActual + 1}. {preguntasWonderlic[preguntaActual].texto}
            </h3>

            <RadioGroup
              value={respuestas[preguntasWonderlic[preguntaActual].id] || ""}
              onValueChange={handleRespuesta}
              className="space-y-3"
            >
              {preguntasWonderlic[preguntaActual].opciones.map((opcion) => (
                <div key={opcion.valor} className="flex items-center space-x-2 border p-3 rounded-md hover:bg-slate-50">
                  <RadioGroupItem value={opcion.valor} id={`opcion-${opcion.valor}`} />
                  <Label htmlFor={`opcion-${opcion.valor}`} className="flex-grow cursor-pointer">
                    {opcion.valor}. {opcion.texto}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        </CardContent>

        <CardFooter className="flex justify-end border-t pt-4">
          <Button
            variant="default"
            onClick={() => {
              if (preguntaActual < preguntasWonderlic.length - 1) {
                setPreguntaActual(preguntaActual + 1)
              } else {
                finalizar()
              }
            }}
          >
            Saltar <ArrowRight className="ml-2 h-4 w-4" />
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
