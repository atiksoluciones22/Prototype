"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, X } from "lucide-react"

interface PruebaEditarProps {
  prueba: {
    id: string
    titulo: string
    tipo: string
    fechaCreacion: string
    ultimaModificacion: string
    responsable: string
    ofertasVinculadas: number
    evaluacionesPresentadas: number
    promedioCalificacion: number
    descripcion: string
    duracion: number
    instrucciones: string
    secciones: {
      id: string
      titulo: string
      preguntas: number
      peso: number
    }[]
    competencias: string[]
  }
}

export default function PruebaEditar({ prueba }: PruebaEditarProps) {
  const [formData, setFormData] = useState({
    titulo: prueba.titulo,
    tipo: prueba.tipo,
    descripcion: prueba.descripcion,
    duracion: prueba.duracion,
    instrucciones: prueba.instrucciones,
    responsable: prueba.responsable,
    secciones: [...prueba.secciones],
    competencias: [...prueba.competencias],
  })

  const [newCompetencia, setNewCompetencia] = useState("")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, tipo: value }))
  }

  const handleSeccionChange = (id: string, field: string, value: string | number) => {
    setFormData((prev) => ({
      ...prev,
      secciones: prev.secciones.map((seccion) => (seccion.id === id ? { ...seccion, [field]: value } : seccion)),
    }))
  }

  const addSeccion = () => {
    const newId = `s${formData.secciones.length + 1}`
    setFormData((prev) => ({
      ...prev,
      secciones: [...prev.secciones, { id: newId, titulo: "Nueva sección", preguntas: 0, peso: 0 }],
    }))
  }

  const removeSeccion = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      secciones: prev.secciones.filter((seccion) => seccion.id !== id),
    }))
  }

  const addCompetencia = () => {
    if (newCompetencia.trim() && !formData.competencias.includes(newCompetencia.trim())) {
      setFormData((prev) => ({
        ...prev,
        competencias: [...prev.competencias, newCompetencia.trim()],
      }))
      setNewCompetencia("")
    }
  }

  const removeCompetencia = (competencia: string) => {
    setFormData((prev) => ({
      ...prev,
      competencias: prev.competencias.filter((c) => c !== competencia),
    }))
  }

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Información general</CardTitle>
          <CardDescription>Edita los detalles básicos de la prueba psicométrica</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="grid gap-3">
            <Label htmlFor="titulo">Título de la prueba</Label>
            <Input id="titulo" name="titulo" value={formData.titulo} onChange={handleInputChange} />
          </div>

          <div className="grid gap-3">
            <Label htmlFor="tipo">Tipo de prueba</Label>
            <Select value={formData.tipo} onValueChange={handleSelectChange}>
              <SelectTrigger id="tipo">
                <SelectValue placeholder="Selecciona un tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="competencias">Competencias</SelectItem>
                <SelectItem value="personalidad">Personalidad</SelectItem>
                <SelectItem value="aptitudes">Aptitudes</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-3">
            <Label htmlFor="responsable">Responsable</Label>
            <Input id="responsable" name="responsable" value={formData.responsable} onChange={handleInputChange} />
          </div>

          <div className="grid gap-3">
            <Label htmlFor="duracion">Duración (minutos)</Label>
            <Input id="duracion" name="duracion" type="number" value={formData.duracion} onChange={handleInputChange} />
          </div>

          <div className="grid gap-3">
            <Label htmlFor="descripcion">Descripción</Label>
            <Textarea
              id="descripcion"
              name="descripcion"
              rows={3}
              value={formData.descripcion}
              onChange={handleInputChange}
            />
          </div>

          <div className="grid gap-3">
            <Label htmlFor="instrucciones">Instrucciones</Label>
            <Textarea
              id="instrucciones"
              name="instrucciones"
              rows={3}
              value={formData.instrucciones}
              onChange={handleInputChange}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Estructura de la prueba</CardTitle>
            <CardDescription>Edita las secciones que componen esta prueba</CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={addSeccion}>
            <Plus className="h-4 w-4 mr-2" />
            Añadir sección
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {formData.secciones.map((seccion) => (
              <div key={seccion.id} className="flex items-start gap-4 border-b pb-4">
                <div className="grid gap-4 flex-1">
                  <div className="grid gap-2">
                    <Label htmlFor={`seccion-${seccion.id}-titulo`}>Título</Label>
                    <Input
                      id={`seccion-${seccion.id}-titulo`}
                      value={seccion.titulo}
                      onChange={(e) => handleSeccionChange(seccion.id, "titulo", e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor={`seccion-${seccion.id}-preguntas`}>Preguntas</Label>
                      <Input
                        id={`seccion-${seccion.id}-preguntas`}
                        type="number"
                        value={seccion.preguntas}
                        onChange={(e) => handleSeccionChange(seccion.id, "preguntas", Number.parseInt(e.target.value))}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor={`seccion-${seccion.id}-peso`}>Peso (%)</Label>
                      <Input
                        id={`seccion-${seccion.id}-peso`}
                        type="number"
                        value={seccion.peso}
                        onChange={(e) => handleSeccionChange(seccion.id, "peso", Number.parseInt(e.target.value))}
                      />
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-red-500 hover:text-red-600 hover:bg-red-50"
                  onClick={() => removeSeccion(seccion.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {formData.tipo === "competencias" && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Competencias evaluadas</CardTitle>
              <CardDescription>Edita las habilidades y competencias que mide esta prueba</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-4">
              {formData.competencias.map((competencia, index) => (
                <Badge key={index} variant="secondary" className="flex items-center gap-1">
                  {competencia}
                  <button
                    onClick={() => removeCompetencia(competencia)}
                    className="ml-1 text-gray-500 hover:text-gray-700"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Nueva competencia"
                value={newCompetencia}
                onChange={(e) => setNewCompetencia(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addCompetencia()}
              />
              <Button variant="outline" onClick={addCompetencia}>
                Añadir
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
