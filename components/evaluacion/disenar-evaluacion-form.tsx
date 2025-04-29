"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useRouter } from "next/navigation"
import { Plus, Trash2 } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface DisenarEvaluacionFormProps {
  id: string
}

export function DisenarEvaluacionForm({ id }: DisenarEvaluacionFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [categorias, setCategorias] = useState([
    {
      nombre: "Liderazgo",
      descripcion: "Capacidad para guiar y motivar al equipo",
      preguntas: [
        "Comunica claramente los objetivos del equipo",
        "Motiva al equipo para alcanzar las metas",
        "Resuelve conflictos de manera efectiva",
        "Delega responsabilidades adecuadamente",
        "Proporciona retroalimentación constructiva",
      ],
    },
    {
      nombre: "Servicio al Cliente",
      descripcion: "Habilidades para atender y satisfacer a los huéspedes",
      preguntas: ["Atiende con amabilidad y cortesía", "Resuelve problemas de los clientes eficientemente"],
    },
  ])

  const handleAddCategoria = () => {
    setCategorias([
      ...categorias,
      {
        nombre: "",
        descripcion: "",
        preguntas: [""],
      },
    ])
  }

  const handleRemoveCategoria = (index: number) => {
    setCategorias(categorias.filter((_, i) => i !== index))
  }

  const handleAddPregunta = (categoriaIndex: number) => {
    const newCategorias = [...categorias]
    newCategorias[categoriaIndex].preguntas.push("")
    setCategorias(newCategorias)
  }

  const handleRemovePregunta = (categoriaIndex: number, preguntaIndex: number) => {
    const newCategorias = [...categorias]
    newCategorias[categoriaIndex].preguntas = newCategorias[categoriaIndex].preguntas.filter(
      (_, i) => i !== preguntaIndex,
    )
    setCategorias(newCategorias)
  }

  const handleUpdateCategoria = (index: number, field: string, value: string) => {
    const newCategorias = [...categorias]
    newCategorias[index] = {
      ...newCategorias[index],
      [field]: value,
    }
    setCategorias(newCategorias)
  }

  const handleUpdatePregunta = (categoriaIndex: number, preguntaIndex: number, value: string) => {
    const newCategorias = [...categorias]
    newCategorias[categoriaIndex].preguntas[preguntaIndex] = value
    setCategorias(newCategorias)
  }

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
        <Card className="mb-6">
          <CardContent className="pt-6">
            <h3 className="text-xl font-semibold mb-6">Información General</h3>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nombre">Nombre de la Evaluación</Label>
                  <Input id="nombre" defaultValue="Evaluación 360° Estándar" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tipo">Tipo de Evaluación</Label>
                  <Select defaultValue="360">
                    <SelectTrigger id="tipo">
                      <SelectValue placeholder="Seleccionar tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="360">Evaluación 360°</SelectItem>
                      <SelectItem value="competencias">Por Competencias</SelectItem>
                      <SelectItem value="objetivos">Por Objetivos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="descripcion">Descripción</Label>
                <Textarea
                  id="descripcion"
                  rows={3}
                  defaultValue="Evaluación integral que permite obtener retroalimentación desde diferentes perspectivas."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="escala">Escala de Evaluación</Label>
                  <Select defaultValue="1-5">
                    <SelectTrigger id="escala">
                      <SelectValue placeholder="Seleccionar escala" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-5">1 a 5</SelectItem>
                      <SelectItem value="1-10">1 a 10</SelectItem>
                      <SelectItem value="porcentaje">Porcentaje</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="aplicable">Aplicable a</Label>
                  <Select defaultValue="todos">
                    <SelectTrigger id="aplicable">
                      <SelectValue placeholder="Seleccionar aplicabilidad" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todos los empleados</SelectItem>
                      <SelectItem value="gerentes">Solo gerentes</SelectItem>
                      <SelectItem value="operativos">Personal operativo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {categorias.map((categoria, categoriaIndex) => (
            <Card key={categoriaIndex}>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="space-y-2 flex-1">
                    <Label htmlFor={`categoria-${categoriaIndex}`}>Categoría</Label>
                    <Input
                      id={`categoria-${categoriaIndex}`}
                      value={categoria.nombre}
                      onChange={(e) => handleUpdateCategoria(categoriaIndex, "nombre", e.target.value)}
                    />
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveCategoria(categoriaIndex)}
                    className="mt-6 ml-2"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>

                <div className="space-y-2 mb-6">
                  <Label htmlFor={`descripcion-${categoriaIndex}`}>Descripción</Label>
                  <Textarea
                    id={`descripcion-${categoriaIndex}`}
                    value={categoria.descripcion}
                    onChange={(e) => handleUpdateCategoria(categoriaIndex, "descripcion", e.target.value)}
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium">Preguntas</h4>
                  </div>

                  {categoria.preguntas.map((pregunta, preguntaIndex) => (
                    <div key={preguntaIndex} className="flex items-start gap-2">
                      <div className="flex-1">
                        <Input
                          value={pregunta}
                          onChange={(e) => handleUpdatePregunta(categoriaIndex, preguntaIndex, e.target.value)}
                          placeholder="Escriba la pregunta"
                        />
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemovePregunta(categoriaIndex, preguntaIndex)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleAddPregunta(categoriaIndex)}
                    className="mt-2"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Añadir Pregunta
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}

          <Button variant="outline" onClick={handleAddCategoria} className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Añadir Categoría
          </Button>
        </div>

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
            <h3 className="text-lg font-semibold mb-4">Consejos para Diseñar</h3>
            <div className="space-y-4 text-sm">
              <p>
                <strong>Claridad:</strong> Asegúrese de que las preguntas sean claras y específicas.
              </p>
              <p>
                <strong>Relevancia:</strong> Incluya preguntas relevantes para el rol y las responsabilidades del
                empleado.
              </p>
              <p>
                <strong>Equilibrio:</strong> Combine preguntas sobre habilidades técnicas y competencias blandas.
              </p>
              <p>
                <strong>Objetividad:</strong> Formule preguntas que permitan respuestas objetivas y medibles.
              </p>
              <p>
                <strong>Longitud:</strong> Mantenga la evaluación concisa para evitar la fatiga del evaluador.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
