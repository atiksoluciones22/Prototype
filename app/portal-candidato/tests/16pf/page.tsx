"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, ArrowRight, Save } from "lucide-react"
import { useRouter } from "next/navigation"

// Preguntas de ejemplo para el test 16PF
const preguntas16PF = [
  {
    id: 1,
    texto: "Me siento cómodo en situaciones sociales.",
    opciones: [
      { valor: "A", texto: "Verdadero" },
      { valor: "B", texto: "Intermedio" },
      { valor: "C", texto: "Falso" },
    ],
  },
  {
    id: 2,
    texto: "Prefiero trabajar solo que en equipo.",
    opciones: [
      { valor: "A", texto: "Verdadero" },
      { valor: "B", texto: "Intermedio" },
      { valor: "C", texto: "Falso" },
    ],
  },
  {
    id: 3,
    texto: "Me preocupo demasiado por pequeños detalles.",
    opciones: [
      { valor: "A", texto: "Verdadero" },
      { valor: "B", texto: "Intermedio" },
      { valor: "C", texto: "Falso" },
    ],
  },
  {
    id: 4,
    texto: "Me resulta fácil expresar mis sentimientos.",
    opciones: [
      { valor: "A", texto: "Verdadero" },
      { valor: "B", texto: "Intermedio" },
      { valor: "C", texto: "Falso" },
    ],
  },
  {
    id: 5,
    texto: "Me considero una persona práctica más que creativa.",
    opciones: [
      { valor: "A", texto: "Verdadero" },
      { valor: "B", texto: "Intermedio" },
      { valor: "C", texto: "Falso" },
    ],
  },
]

export default function Test16PF() {
  const router = useRouter()
  const [preguntaActual, setPreguntaActual] = useState(0)
  const [respuestas, setRespuestas] = useState<Record<number, string>>({})
  const [tiempoRestante, setTiempoRestante] = useState(45) // 45 minutos

  const handleRespuesta = (valor: string) => {
    setRespuestas({
      ...respuestas,
      [preguntas16PF[preguntaActual].id]: valor,
    })
  }

  const avanzar = () => {
    if (preguntaActual < preguntas16PF.length - 1) {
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

  const progreso = ((preguntaActual + 1) / preguntas16PF.length) * 100

  return (
    <div className="container mx-auto py-8 px-4">
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="bg-slate-50 border-b">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Test 16PF</CardTitle>
              <CardDescription>Cuestionario de Personalidad de 16 Factores</CardDescription>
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
                {preguntaActual + 1} de {preguntas16PF.length}
              </span>
            </div>
            <Progress value={progreso} className="h-2" />
          </div>

          <div className="py-4">
            <h3 className="text-lg font-medium mb-6">
              {preguntaActual + 1}. {preguntas16PF[preguntaActual].texto}
            </h3>

            <RadioGroup
              value={respuestas[preguntas16PF[preguntaActual].id] || ""}
              onValueChange={handleRespuesta}
              className="space-y-4"
            >
              {preguntas16PF[preguntaActual].opciones.map((opcion) => (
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
            onClick={preguntaActual === preguntas16PF.length - 1 ? finalizar : avanzar}
            disabled={!respuestas[preguntas16PF[preguntaActual].id]}
          >
            {preguntaActual === preguntas16PF.length - 1 ? (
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
