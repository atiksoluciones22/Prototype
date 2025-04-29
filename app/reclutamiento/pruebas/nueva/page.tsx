"use client"

import { DialogFooter } from "@/components/ui/dialog"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Plus, Trash2, Save, X, AlertTriangle, Info, ArrowRight, CheckCircle, ImageIcon } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export default function NuevaPruebaPsicometricaPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("informacion")
  const [preguntas, setPreguntas] = useState<any[]>([])
  const [guardando, setGuardando] = useState(false)
  const [titulo, setTitulo] = useState("")
  const [descripcion, setDescripcion] = useState("")
  const [tipoPrueba, setTipoPrueba] = useState("")
  const [duracion, setDuracion] = useState("")
  const [oportunidades, setOportunidades] = useState("")
  const [showCancelDialog, setShowCancelDialog] = useState(false)
  const [mostrarInformacion, setMostrarInformacion] = useState(true)
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [factor16PF, setFactor16PF] = useState<string>("")

  // Nuevos estados para los modales
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [preguntaAEliminar, setPreguntaAEliminar] = useState<any>(null)
  const [showFinishDialog, setShowFinishDialog] = useState(false)
  const [showSuccessDialog, setShowSuccessDialog] = useState(false)

  useEffect(() => {
    // Mostrar información cuando se cambia a la pestaña de preguntas
    if (activeTab === "preguntas") {
      setMostrarInformacion(true)
    }
  }, [activeTab])

  const handleGuardar = async () => {
    setShowFinishDialog(true)
  }

  const handleFinalizarCreacion = async () => {
    setShowFinishDialog(false)
    setGuardando(true)

    // Simulación de guardado
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setGuardando(false)
    setShowSuccessDialog(true)
  }

  const handleContinuarDespuesDeExito = () => {
    setShowSuccessDialog(false)
    router.push("/reclutamiento/pruebas")
  }

  const handleSiguiente = () => {
    setActiveTab("preguntas")
  }

  const agregarPregunta = () => {
    const nuevaId = preguntas.length > 0 ? Math.max(...preguntas.map((p) => p.id)) + 1 : 1
    setPreguntas([
      ...preguntas,
      {
        id: nuevaId,
        tipo: tipoPrueba === "16pf" ? "tres_opciones" : "opcion_multiple",
        texto: "",
        opciones: tipoPrueba === "16pf" ? ["", "", ""] : ["", "", "", ""],
        respuestaCorrecta: 0,
        valoraciones: tipoPrueba === "16pf" ? [2, 1, 0] : [0, 0, 0, 0],
        imagen: null,
        imagenPreview: null,
        palabrasClave: "",
        factor16PF: "",
      },
    ])
    setMostrarInformacion(false)
  }

  const confirmarEliminarPregunta = (pregunta: any) => {
    setPreguntaAEliminar(pregunta)
    setShowDeleteDialog(true)
  }

  const eliminarPregunta = () => {
    if (preguntaAEliminar) {
      setPreguntas(preguntas.filter((p) => p.id !== preguntaAEliminar.id))
      if (preguntas.length === 1) {
        setMostrarInformacion(true)
      }
      setShowDeleteDialog(false)
      setPreguntaAEliminar(null)
    }
  }

  const actualizarPregunta = (id: number, campo: string, valor: any) => {
    setPreguntas(
      preguntas.map((p) => {
        if (p.id === id) {
          return { ...p, [campo]: valor }
        }
        return p
      }),
    )
  }

  const actualizarOpcion = (preguntaId: number, indiceOpcion: number, valor: string) => {
    setPreguntas(
      preguntas.map((p) => {
        if (p.id === preguntaId) {
          const nuevasOpciones = [...p.opciones]
          nuevasOpciones[indiceOpcion] = valor
          return { ...p, opciones: nuevasOpciones }
        }
        return p
      }),
    )
  }

  const hayDatosEnFormulario = () => {
    // Verificar si hay datos en el título o descripción
    if (titulo.trim() !== "" || descripcion.trim() !== "") {
      return true
    }

    // Verificar si hay datos en las preguntas
    for (const pregunta of preguntas) {
      if (pregunta.texto.trim() !== "") {
        return true
      }

      if (pregunta.tipo === "opcion_multiple") {
        for (const opcion of pregunta.opciones) {
          if (opcion.trim() !== "") {
            return true
          }
        }
      }
    }

    return false
  }

  const handleCancelar = () => {
    if (hayDatosEnFormulario()) {
      setShowCancelDialog(true)
    } else {
      router.push("/reclutamiento/pruebas")
    }
  }

  const handleImageUpload = (preguntaId: number, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      const reader = new FileReader()

      reader.onloadend = () => {
        // Update the question with the image
        setPreguntas(
          preguntas.map((p) => {
            if (p.id === preguntaId) {
              return {
                ...p,
                imagen: file,
                imagenPreview: reader.result as string,
              }
            }
            return p
          }),
        )
      }

      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="space-y-6 animate-fadeIn p-6 bg-[#F8F9FC] dark:bg-gray-900 min-h-screen">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" asChild>
              <Link href="/reclutamiento/pruebas">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <h1 className="text-3xl font-bold tracking-tight">Nueva Prueba Psicométrica</h1>
          </div>
          <p className="text-muted-foreground ml-12 text-sm">
            Puedes crear diferentes tipos de pruebas psicológicas incluyendo test de Wonderlic, 16PF y Test de
            Inteligencia Emocional
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="w-auto bg-muted">
          <TabsTrigger value="informacion" className="data-[state=active]:bg-background">
            Información General
          </TabsTrigger>
          <TabsTrigger value="preguntas" className="data-[state=active]:bg-background">
            Preguntas
          </TabsTrigger>
        </TabsList>

        <TabsContent value="informacion" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Información de la Prueba</CardTitle>
              <CardDescription>Ingresa la información básica de la prueba psicométrica</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tipoPrueba">Tipo de prueba psicológica</Label>
                  <Select value={tipoPrueba} onValueChange={setTipoPrueba}>
                    <SelectTrigger id="tipoPrueba">
                      <SelectValue placeholder="Selecciona un tipo de prueba" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="wonderlic">Test de Wonderlic</SelectItem>
                      <SelectItem value="16pf">Test 16PF</SelectItem>
                      <SelectItem value="inteligencia_emocional">Test de Inteligencia Emocional</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="titulo">Título de la Prueba</Label>
                    <span className="text-xs text-muted-foreground">{titulo.length}/150</span>
                  </div>
                  <Input
                    id="titulo"
                    placeholder="Ej: Evaluación de Competencias Gerenciales"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value.slice(0, 150))}
                    maxLength={150}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="descripcion">Descripción</Label>
                  <Textarea
                    id="descripcion"
                    placeholder="Describe el propósito y objetivos de esta prueba"
                    rows={4}
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="duracion">Duración (minutos)</Label>
                    <Input
                      id="duracion"
                      type="number"
                      placeholder="Ej: 30"
                      value={duracion}
                      onChange={(e) => setDuracion(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="oportunidades">Oportunidades</Label>
                    <Select value={oportunidades} onValueChange={setOportunidades}>
                      <SelectTrigger id="oportunidades">
                        <SelectValue placeholder="Selecciona número de intentos" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1</SelectItem>
                        <SelectItem value="2">2</SelectItem>
                        <SelectItem value="3">3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="instrucciones">Instrucciones para el candidato</Label>
                  <Textarea
                    id="instrucciones"
                    placeholder="Instrucciones claras que verá el candidato antes de iniciar la prueba"
                    rows={3}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Button variant="outline" onClick={handleCancelar}>
              <X className="mr-2 h-4 w-4" /> Cancelar
            </Button>
            <Button onClick={handleSiguiente}>
              Siguiente <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="preguntas" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>
                {tipoPrueba === "inteligencia_emocional"
                  ? "Preguntas del Test de Inteligencia Emocional"
                  : tipoPrueba === "wonderlic"
                    ? "Preguntas del Test de Wonderlic"
                    : tipoPrueba === "16pf"
                      ? "Preguntas del Test 16PF"
                      : "Preguntas de la Prueba"}
              </CardTitle>
              <CardDescription>Agrega las preguntas que conformarán esta prueba psicométrica</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {mostrarInformacion && (
                <Alert className="bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-300">
                  <Info className="h-4 w-4" />
                  <AlertTitle>Información importante</AlertTitle>
                  <AlertDescription className="mt-2">
                    Añade todas las preguntas a la prueba psicométrica, recuerda que cada pregunta debe tener un título
                    claro y opciones con redacción simple que sean fáciles de comprender por los candidatos, cada opción
                    debe tener una respuesta correcta, así que debes marcarla de entre las opciones. En ocasiones es
                    probable que debas ingresar una puntuación o valoración a cada opción de respuesta según el tipo de
                    pregunta
                  </AlertDescription>
                </Alert>
              )}

              {mostrarInformacion ? (
                <div className="flex justify-center">
                  <Button onClick={agregarPregunta} className="bg-gray-200 hover:bg-gray-300 text-gray-800">
                    <Plus className="mr-2 h-4 w-4" /> Agregar Pregunta
                  </Button>
                </div>
              ) : (
                <>
                  {/* Questions rendering */}
                  {preguntas.map((pregunta, index) => (
                    <Card key={pregunta.id} className="border border-gray-200 dark:border-gray-700">
                      <CardHeader className="flex flex-row items-center justify-between bg-slate-50 dark:bg-gray-800/50 py-3">
                        <CardTitle className="text-base">Pregunta {index + 1}</CardTitle>
                        <div className="flex items-center gap-2">
                          {/* Moved "Añadir imagen" button to the left of the selector */}
                          {tipoPrueba === "inteligencia_emocional" && pregunta.tipo !== "verdadero_falso" && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => document.getElementById(`imagen-${pregunta.id}`)?.click()}
                              className="flex items-center gap-1"
                            >
                              <ImageIcon className="h-4 w-4" />
                              <span>Añadir imagen</span>
                              <input
                                type="file"
                                id={`imagen-${pregunta.id}`}
                                className="hidden"
                                accept="image/*"
                                onChange={(e) => handleImageUpload(pregunta.id, e)}
                              />
                            </Button>
                          )}
                          {tipoPrueba === "16pf" && (
                            <div className="mb-4">
                              <Label htmlFor={`factor-${pregunta.id}`}>Factor</Label>
                              <Select
                                value={pregunta.factor16PF || ""}
                                onValueChange={(valor) => actualizarPregunta(pregunta.id, "factor16PF", valor)}
                              >
                                <SelectTrigger id={`factor-${pregunta.id}`} className="w-full">
                                  <SelectValue placeholder="Selecciona un factor" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="factor_a">Factor A (Afabilidad)</SelectItem>
                                  <SelectItem value="factor_b">Factor B (Razonamiento)</SelectItem>
                                  <SelectItem value="factor_c">Factor C (Estabilidad Emocional)</SelectItem>
                                  <SelectItem value="factor_e">Factor E (Dominancia)</SelectItem>
                                  <SelectItem value="factor_f">Factor F (Animación)</SelectItem>
                                  <SelectItem value="factor_g">Factor G (Atención a Normas)</SelectItem>
                                  <SelectItem value="factor_h">Factor H (Atrevimiento)</SelectItem>
                                  <SelectItem value="factor_i">Factor I (Sensibilidad)</SelectItem>
                                  <SelectItem value="factor_l">Factor L (Vigilancia)</SelectItem>
                                  <SelectItem value="factor_m">Factor M (Abstracción)</SelectItem>
                                  <SelectItem value="factor_n">Factor N (Privacidad)</SelectItem>
                                  <SelectItem value="factor_o">Factor O (Aprehensión)</SelectItem>
                                  <SelectItem value="factor_q1">Factor Q1 (Apertura al Cambio)</SelectItem>
                                  <SelectItem value="factor_q2">Factor Q2 (Autosuficiencia)</SelectItem>
                                  <SelectItem value="factor_q3">Factor Q3 (Perfeccionismo)</SelectItem>
                                  <SelectItem value="factor_q4">Factor Q4 (Tensión)</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          )}
                          {tipoPrueba === "16pf" ? (
                            <Select value="tres_opciones" disabled={true}>
                              <SelectTrigger className="w-[180px]">
                                <SelectValue>Tres opciones</SelectValue>
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="tres_opciones">Tres opciones</SelectItem>
                              </SelectContent>
                            </Select>
                          ) : (
                            <Select
                              value={pregunta.tipo}
                              onValueChange={(valor) => actualizarPregunta(pregunta.id, "tipo", valor)}
                            >
                              <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Tipo de pregunta" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="opcion_multiple">Opción múltiple</SelectItem>
                                <SelectItem value="verdadero_falso">Verdadero/Falso</SelectItem>
                                {tipoPrueba !== "wonderlic" && (
                                  <SelectItem value="escala">Escala de valoración</SelectItem>
                                )}
                                {tipoPrueba !== "inteligencia_emocional" && (
                                  <SelectItem value="pregunta_abierta">Pregunta abierta</SelectItem>
                                )}
                              </SelectContent>
                            </Select>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20"
                            onClick={() => confirmarEliminarPregunta(pregunta)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4 pt-4">
                        <div className="space-y-2">
                          <Label htmlFor={`pregunta-${pregunta.id}`}>Texto de la pregunta</Label>
                          <Textarea
                            id={`pregunta-${pregunta.id}`}
                            placeholder="Escribe la pregunta aquí..."
                            value={pregunta.texto}
                            onChange={(e) => actualizarPregunta(pregunta.id, "texto", e.target.value)}
                          />
                          <div className="text-xs text-right text-muted-foreground">{pregunta.texto.length}/2000</div>
                        </div>

                        {tipoPrueba === "inteligencia_emocional" &&
                          pregunta.tipo !== "verdadero_falso" &&
                          pregunta.imagenPreview && (
                            <div className="mt-2 border rounded-md p-2">
                              <img
                                src={pregunta.imagenPreview || "/placeholder.svg"}
                                alt="Vista previa"
                                className="max-h-40 mx-auto object-contain"
                              />
                            </div>
                          )}

                        {pregunta.tipo === "opcion_multiple" && (
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <Label>Opciones de respuesta</Label>
                              {tipoPrueba === "inteligencia_emocional" && (
                                <div className="flex-1 text-right pr-12">
                                  <Label className="whitespace-nowrap">Valoración</Label>
                                </div>
                              )}
                            </div>
                            {pregunta.opciones.map((opcion, i) => (
                              <div key={i} className="flex items-center gap-2">
                                <RadioGroup
                                  value={pregunta.respuestaCorrecta.toString()}
                                  onValueChange={(valor) =>
                                    actualizarPregunta(pregunta.id, "respuestaCorrecta", Number.parseInt(valor))
                                  }
                                  className="flex items-center"
                                >
                                  <RadioGroupItem value={i.toString()} id={`opcion-${pregunta.id}-${i}`} />
                                </RadioGroup>
                                <div className="flex-1 space-y-1">
                                  <div className="flex items-center gap-2">
                                    <div className="flex-1 relative">
                                      <Input
                                        placeholder={`Opción ${i + 1}`}
                                        value={opcion}
                                        onChange={(e) => actualizarOpcion(pregunta.id, i, e.target.value.slice(0, 250))}
                                        className="w-full pr-16"
                                        maxLength={250}
                                      />
                                      <div className="absolute bottom-1 right-2 text-xs text-muted-foreground">
                                        {opcion.length}/250
                                      </div>
                                    </div>
                                    {tipoPrueba === "inteligencia_emocional" && (
                                      <div className="flex items-center gap-2">
                                        <Input
                                          id={`valoracion-${pregunta.id}-${i}`}
                                          type="number"
                                          placeholder="0"
                                          className="w-24"
                                          min="0"
                                          onChange={(e) => {
                                            const valoraciones =
                                              pregunta.valoraciones || Array(pregunta.opciones.length).fill(0)
                                            valoraciones[i] = Number(e.target.value)
                                            actualizarPregunta(pregunta.id, "valoraciones", valoraciones)
                                          }}
                                          value={pregunta.valoraciones?.[i] || ""}
                                        />
                                        <span className="whitespace-nowrap">puntos</span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                            <div className="text-xs text-muted-foreground">
                              {tipoPrueba === "inteligencia_emocional"
                                ? "Selecciona el círculo junto a la respuesta correcta y determina cuántos puntos vale cada respuesta"
                                : tipoPrueba === "wonderlic"
                                  ? "Selecciona el círculo junto a la respuesta correcta, valoración 1 punto."
                                  : "Selecciona el círculo junto a la respuesta correcta"}
                            </div>
                          </div>
                        )}

                        {pregunta.tipo === "verdadero_falso" && (
                          <div className="space-y-3">
                            <Label>Respuesta correcta</Label>
                            <RadioGroup
                              value={pregunta.respuestaCorrecta === 1 ? "verdadero" : "falso"}
                              onValueChange={(valor) =>
                                actualizarPregunta(pregunta.id, "respuestaCorrecta", valor === "verdadero" ? 1 : 0)
                              }
                              className="flex flex-col space-y-2"
                            >
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="verdadero" id={`verdadero-${pregunta.id}`} />
                                <Label htmlFor={`verdadero-${pregunta.id}`}>Verdadero</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="falso" id={`falso-${pregunta.id}`} />
                                <Label htmlFor={`falso-${pregunta.id}`}>Falso</Label>
                              </div>
                            </RadioGroup>
                            <div className="text-xs text-muted-foreground">
                              {tipoPrueba === "wonderlic"
                                ? "Selecciona el círculo con la opción correcta, valoración 1 punto."
                                : "Selecciona el círculo con la respuesta correcta, su valoración será de 1 punto."}
                            </div>
                          </div>
                        )}

                        {pregunta.tipo === "escala" && (
                          <div className="space-y-3">
                            <Label>Escala de valoración</Label>
                            <div className="grid grid-cols-5 gap-2 text-center">
                              <div>
                                <div className="bg-gray-100 dark:bg-gray-700 rounded-full w-10 h-10 flex items-center justify-center mb-1 font-medium mx-auto">
                                  1
                                </div>
                                Totalmente en desacuerdo
                              </div>
                              <div>
                                <div className="bg-gray-100 dark:bg-gray-700 rounded-full w-10 h-10 flex items-center justify-center mb-1 font-medium mx-auto">
                                  2
                                </div>
                              </div>
                              <div>
                                <div className="bg-gray-100 dark:bg-gray-700 rounded-full w-10 h-10 flex items-center justify-center mb-1 font-medium mx-auto">
                                  3
                                </div>
                                Neutral
                              </div>
                              <div>
                                <div className="bg-gray-100 dark:bg-gray-700 rounded-full w-10 h-10 flex items-center justify-center mb-1 font-medium mx-auto">
                                  4
                                </div>
                              </div>
                              <div>
                                <div className="bg-gray-100 dark:bg-gray-700 rounded-full w-10 h-10 flex items-center justify-center mb-1 font-medium mx-auto">
                                  5
                                </div>
                                Totalmente de acuerdo
                              </div>
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Esta pregunta no tiene respuesta correcta, evalúa la tendencia del candidato
                            </div>
                          </div>
                        )}

                        {pregunta.tipo === "pregunta_abierta" && (
                          <div className="space-y-3">
                            {tipoPrueba === "wonderlic" ? (
                              <>
                                <div className="space-y-2">
                                  <Label htmlFor={`palabras-clave-${pregunta.id}`}>
                                    Palabras clave (máximo 3, separadas por coma)
                                  </Label>
                                  <Input
                                    id={`palabras-clave-${pregunta.id}`}
                                    placeholder="Ej: palabra1, palabra2, palabra3"
                                    onChange={(e) => actualizarPregunta(pregunta.id, "palabrasClave", e.target.value)}
                                    value={pregunta.palabrasClave || ""}
                                  />
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  El candidato tendrá libertad para expresar su respuesta de forma abierta y sin
                                  restricciones, y se valorará la coincidencia con las palabras clave, valoración total
                                  1 punto.
                                </div>
                              </>
                            ) : (
                              <div className="text-xs text-muted-foreground">
                                El candidato tendrá libertad para expresar su respuesta de forma abierta y sin
                                restricciones
                              </div>
                            )}
                          </div>
                        )}
                        {pregunta.tipo === "tres_opciones" && (
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <Label>Opciones de respuesta</Label>
                              <div className="flex-1 text-right pr-12">
                                <Label className="whitespace-nowrap">Valoración</Label>
                              </div>
                            </div>
                            {pregunta.opciones.slice(0, 3).map((opcion, i) => (
                              <div key={i} className="flex items-center gap-2">
                                <RadioGroup
                                  value={pregunta.respuestaCorrecta.toString()}
                                  onValueChange={(valor) =>
                                    actualizarPregunta(pregunta.id, "respuestaCorrecta", Number.parseInt(valor))
                                  }
                                  className="flex items-center"
                                >
                                  <RadioGroupItem value={i.toString()} id={`opcion-${pregunta.id}-${i}`} />
                                </RadioGroup>
                                <div className="flex-1 space-y-1">
                                  <div className="flex items-center gap-2">
                                    <div className="flex-1 relative">
                                      <Input
                                        placeholder={`Opción ${i + 1}`}
                                        value={opcion}
                                        onChange={(e) => actualizarOpcion(pregunta.id, i, e.target.value.slice(0, 250))}
                                        className="w-full pr-16"
                                        maxLength={250}
                                      />
                                      <div className="absolute bottom-1 right-2 text-xs text-muted-foreground">
                                        {opcion.length}/250
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <Input
                                        id={`valoracion-${pregunta.id}-${i}`}
                                        type="number"
                                        placeholder={i === 0 ? "2" : i === 1 ? "1" : "0"}
                                        className="w-24"
                                        min="0"
                                        onChange={(e) => {
                                          const valoraciones = pregunta.valoraciones || [2, 1, 0]
                                          valoraciones[i] = Number(e.target.value)
                                          actualizarPregunta(pregunta.id, "valoraciones", valoraciones)
                                        }}
                                        value={pregunta.valoraciones?.[i] || (i === 0 ? "2" : i === 1 ? "1" : "0")}
                                      />
                                      <span className="whitespace-nowrap">puntos</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                            <div className="text-xs text-muted-foreground">
                              Selecciona el círculo junto a la respuesta correcta y determina el valor para cada
                              respuesta
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}

                  {/* Move the button to after the questions */}
                  <div className="flex justify-center mt-6">
                    <Button onClick={agregarPregunta} className="bg-gray-200 hover:bg-gray-300 text-gray-800">
                      <Plus className="mr-2 h-4 w-4" /> Añadir otra pregunta
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Button variant="outline" onClick={handleCancelar}>
              <X className="mr-2 h-4 w-4" /> Cancelar
            </Button>
            <Button onClick={handleGuardar} disabled={guardando}>
              {guardando ? (
                <>Guardando...</>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" /> Finalizar y crear prueba psicométrica
                </>
              )}
            </Button>
          </div>
        </TabsContent>
      </Tabs>

      {/* Modal de confirmación para cancelar */}
      <Dialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              Confirmar cancelación
            </DialogTitle>
            <DialogDescription>
              Si cancela ahora, perderá todos los datos ingresados en el formulario. ¿Está seguro de que desea cancelar?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex flex-row justify-between sm:justify-between">
            <Button variant="outline" onClick={() => setShowCancelDialog(false)}>
              Continuar editando
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                setShowCancelDialog(false)
                router.push("/reclutamiento/pruebas")
              }}
            >
              Sí, cancelar y perder datos
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal de confirmación para eliminar pregunta */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              Confirmar eliminación
            </DialogTitle>
            <DialogDescription>
              ¿Estás seguro que deseas eliminar la pregunta: "{preguntaAEliminar?.texto || "Sin título"}" de la prueba?
              Esta acción no se puede revertir.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex flex-row justify-between sm:justify-between">
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={eliminarPregunta}>
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal de confirmación para finalizar */}
      <Dialog open={showFinishDialog} onOpenChange={setShowFinishDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Info className="h-5 w-5 text-blue-500" />
              Confirmar creación de prueba
            </DialogTitle>
            <DialogDescription className="pt-2">
              Antes de finalizar y crear la prueba psicométrica, asegúrate de revisar todas las preguntas con sus
              respectivas opciones y puntuaciones, recuerda que una vez creada, la prueba podrá ser elegida e incluida
              en las ofertas de empleo vigentes de la empresa.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex flex-row justify-between sm:justify-between">
            <Button variant="outline" onClick={() => setShowFinishDialog(false)}>
              Continuar editando
            </Button>
            <Button onClick={handleFinalizarCreacion}>Finalizar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal de éxito */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-center gap-2 text-center">
              <CheckCircle className="h-6 w-6 text-green-500" />
              <span className="text-xl">¡Prueba creada con Éxito!</span>
            </DialogTitle>
            <DialogDescription className="text-center pt-2">La prueba ha sido creada exitosamente</DialogDescription>
          </DialogHeader>
          <div className="flex justify-center pt-4">
            <Button onClick={handleContinuarDespuesDeExito} className="w-full">
              Continuar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
