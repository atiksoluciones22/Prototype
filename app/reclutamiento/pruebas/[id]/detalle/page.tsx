"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { ArrowLeft, Edit, Save } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import PruebaDetalle from "@/components/reclutamiento/pruebas/prueba-detalle"
import PruebaEditar from "@/components/reclutamiento/pruebas/prueba-editar"

export default function PruebaPsicometricaDetallePage() {
  const params = useParams()
  const id = params.id as string
  const [isEditing, setIsEditing] = useState(false)
  const [activeTab, setActiveTab] = useState("informacion")

  // En un caso real, estos datos vendrían de una API
  const prueba = {
    id,
    titulo: "Evaluación de Competencias Gerenciales",
    tipo: "competencias", // Puede ser: competencias, personalidad, aptitudes
    fechaCreacion: "15/01/2023",
    ultimaModificacion: "20/02/2023",
    responsable: "Carlos Méndez",
    ofertasVinculadas: 3,
    evaluacionesPresentadas: 42,
    promedioCalificacion: 85,
    descripcion:
      "Esta prueba evalúa las competencias gerenciales clave para puestos de liderazgo, incluyendo toma de decisiones, gestión de equipos y pensamiento estratégico.",
    duracion: 45, // minutos
    instrucciones:
      "Lee cuidadosamente cada pregunta y selecciona la respuesta que mejor refleje tu forma de actuar en situaciones laborales. No hay respuestas correctas o incorrectas, solo busca ser lo más honesto posible.",
    secciones: [
      {
        id: "s1",
        titulo: "Liderazgo y Gestión de Equipos",
        preguntas: 15,
        peso: 30,
      },
      {
        id: "s2",
        titulo: "Toma de Decisiones",
        preguntas: 10,
        peso: 25,
      },
      {
        id: "s3",
        titulo: "Comunicación Efectiva",
        preguntas: 12,
        peso: 25,
      },
      {
        id: "s4",
        titulo: "Pensamiento Estratégico",
        preguntas: 8,
        peso: 20,
      },
    ],
    competencias: [
      "Liderazgo",
      "Comunicación",
      "Toma de decisiones",
      "Pensamiento estratégico",
      "Gestión del tiempo",
      "Resolución de conflictos",
    ],
  }

  const handleSave = () => {
    // Aquí iría la lógica para guardar los cambios
    setIsEditing(false)
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" className="gap-2 px-3 bg-white" asChild>
            <Link href="/reclutamiento/pruebas">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{prueba.titulo}</h1>
            <p className="text-muted-foreground">
              Prueba de tipo:{" "}
              {prueba.tipo === "competencias"
                ? "Competencias"
                : prueba.tipo === "personalidad"
                  ? "Personalidad"
                  : "Aptitudes"}
            </p>
          </div>
        </div>
        <div>
          {isEditing ? (
            <Button onClick={handleSave} className="flex items-center gap-2">
              <Save className="h-4 w-4" />
              Guardar cambios
            </Button>
          ) : (
            <Button onClick={() => setIsEditing(true)} className="flex items-center gap-2">
              <Edit className="h-4 w-4" />
              Editar prueba
            </Button>
          )}
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="informacion">Información</TabsTrigger>
          <TabsTrigger value="estadisticas">Estadísticas</TabsTrigger>
          <TabsTrigger value="resultados">Resultados</TabsTrigger>
        </TabsList>

        <TabsContent value="informacion" className="mt-6">
          {isEditing ? <PruebaEditar prueba={prueba} /> : <PruebaDetalle prueba={prueba} />}
        </TabsContent>

        <TabsContent value="estadisticas" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Estadísticas de la prueba</CardTitle>
              <CardDescription>Información sobre el rendimiento y uso de esta prueba psicométrica</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">Total de evaluaciones</h3>
                <p className="text-2xl font-bold">{prueba.evaluacionesPresentadas}</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">Promedio de calificación</h3>
                <p className="text-2xl font-bold">{prueba.promedioCalificacion}%</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">Ofertas vinculadas</h3>
                <p className="text-2xl font-bold">{prueba.ofertasVinculadas}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="resultados" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Resultados de candidatos</CardTitle>
              <CardDescription>Listado de candidatos que han completado esta prueba</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">No hay resultados disponibles para mostrar.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
