"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { CalendarIcon, Upload, Linkedin, ArrowLeft } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"

interface PostulacionWizardPageProps {
  puesto: string
  empresa: string
  ubicacion: string
  id: string
}

export function PostulacionWizardPage({ puesto, empresa, ubicacion, id }: PostulacionWizardPageProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [step, setStep] = useState(1)
  const [showSuccess, setShowSuccess] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    // Información Personal
    nombre: "",
    apellidoPaterno: "",
    apellidoMaterno: "",
    sexo: "",
    edad: "",
    pais: "",
    ciudad: "",
    telefono: "",
    email: "",
    cv: null as File | null,
    cartaPresentacion: null as File | null,

    // Experiencia Laboral
    experiencias: [
      {
        empresa: "",
        puesto: "",
        fechaInicio: null as Date | null,
        fechaFin: null as Date | null,
        trabajaActualmente: false,
        descripcion: "",
      },
    ],

    // Habilidades y Competencias
    habilidades: [] as string[],
    competencias: [] as string[],
    linkedinUrl: "",

    // Preguntas Específicas
    preguntasEspecificas: {
      experienciaDesafiante: "",
      gestionEquipo: "",
      controlCostos: "",
    },

    // Evaluación Psicométrica
    evaluacionPsicometrica: {
      entornoEstructurado: 3,
      decisionesRapidas: 3,
      liderazgo: 3,
    },
  })

  const totalSteps = 4
  const progressPercentage = (step / totalSteps) * 100

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1)
      window.scrollTo(0, 0)
    } else {
      // Enviar formulario
      handleSubmit()
    }
  }

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1)
      window.scrollTo(0, 0)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, [fieldName]: e.target.files[0] })
    }
  }

  const handleExperienciaChange = (index: number, field: string, value: any) => {
    const updatedExperiencias = [...formData.experiencias]
    updatedExperiencias[index] = {
      ...updatedExperiencias[index],
      [field]: value,
    }
    setFormData({ ...formData, experiencias: updatedExperiencias })
  }

  const addExperiencia = () => {
    setFormData({
      ...formData,
      experiencias: [
        ...formData.experiencias,
        {
          empresa: "",
          puesto: "",
          fechaInicio: null,
          fechaFin: null,
          trabajaActualmente: false,
          descripcion: "",
        },
      ],
    })
  }

  const handleHabilidadChange = (habilidad: string, checked: boolean) => {
    if (checked) {
      setFormData({
        ...formData,
        habilidades: [...formData.habilidades, habilidad],
      })
    } else {
      setFormData({
        ...formData,
        habilidades: formData.habilidades.filter((h) => h !== habilidad),
      })
    }
  }

  const handleCompetenciaChange = (competencia: string, checked: boolean) => {
    if (checked) {
      setFormData({
        ...formData,
        competencias: [...formData.competencias, competencia],
      })
    } else {
      setFormData({
        ...formData,
        competencias: formData.competencias.filter((c) => c !== competencia),
      })
    }
  }

  const handlePreguntaEspecificaChange = (pregunta: string, valor: string) => {
    setFormData({
      ...formData,
      preguntasEspecificas: {
        ...formData.preguntasEspecificas,
        [pregunta]: valor,
      },
    })
  }

  const handlePsicometricaChange = (pregunta: string, valor: number) => {
    setFormData({
      ...formData,
      evaluacionPsicometrica: {
        ...formData.evaluacionPsicometrica,
        [pregunta]: valor,
      },
    })
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)

    try {
      // Aquí iría la lógica para enviar los datos al servidor
      await new Promise((resolve) => setTimeout(resolve, 2000))

      console.log("Datos del formulario:", formData)
      setShowSuccess(true)
      toast({
        title: "Postulación enviada",
        description: "Tu postulación ha sido recibida correctamente",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Hubo un problema al enviar tu postulación",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleBackToOffer = () => {
    router.push(`/reclutamiento/portal-publico/${id}`)
  }

  // Renderizar el paso actual
  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold mb-4">Información Personal</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nombre" className="font-medium">
                    Nombre <span className="text-red-500">*</span>
                  </Label>
                  <Input id="nombre" name="nombre" value={formData.nombre} onChange={handleInputChange} required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="apellidoPaterno" className="font-medium">
                    Apellido Paterno <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="apellidoPaterno"
                    name="apellidoPaterno"
                    value={formData.apellidoPaterno}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="apellidoMaterno" className="font-medium">
                    Apellido Materno
                  </Label>
                  <Input
                    id="apellidoMaterno"
                    name="apellidoMaterno"
                    value={formData.apellidoMaterno}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sexo" className="font-medium">
                    Sexo <span className="text-red-500">*</span>
                  </Label>
                  <Select value={formData.sexo} onValueChange={(value) => setFormData({ ...formData, sexo: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="masculino">Masculino</SelectItem>
                      <SelectItem value="femenino">Femenino</SelectItem>
                      <SelectItem value="otro">Otro</SelectItem>
                      <SelectItem value="prefiero-no-decir">Prefiero no decir</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="edad" className="font-medium">
                    Edad <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="edad"
                    name="edad"
                    type="number"
                    value={formData.edad}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pais" className="font-medium">
                    País <span className="text-red-500">*</span>
                  </Label>
                  <Select value={formData.pais} onValueChange={(value) => setFormData({ ...formData, pais: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="republica-dominicana">República Dominicana</SelectItem>
                      <SelectItem value="mexico">México</SelectItem>
                      <SelectItem value="colombia">Colombia</SelectItem>
                      <SelectItem value="espana">España</SelectItem>
                      <SelectItem value="estados-unidos">Estados Unidos</SelectItem>
                      <SelectItem value="otro">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ciudad" className="font-medium">
                    Ciudad <span className="text-red-500">*</span>
                  </Label>
                  <Input id="ciudad" name="ciudad" value={formData.ciudad} onChange={handleInputChange} required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="telefono" className="font-medium">
                    Teléfono <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    value={formData.telefono}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="font-medium">
                    Correo Electrónico <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold mb-4">Documentos</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="cv" className="font-medium">
                    Curriculum Vitae (CV) <span className="text-red-500">*</span>
                  </Label>
                  <div className="border-2 border-dashed rounded-md p-6 text-center">
                    <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                    <p className="text-sm text-muted-foreground mb-2">Arrastra y suelta tu CV aquí o</p>
                    <Input
                      id="cv"
                      type="file"
                      className="hidden"
                      accept=".pdf,.docx"
                      onChange={(e) => handleFileChange(e, "cv")}
                    />
                    <Button type="button" variant="outline" onClick={() => document.getElementById("cv")?.click()}>
                      Seleccionar archivo
                    </Button>
                    <p className="text-xs text-muted-foreground mt-2">Formatos permitidos: PDF, DOCX (Máx. 5MB)</p>
                    {formData.cv && <p className="text-sm font-medium mt-2 text-green-600">{formData.cv.name}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cartaPresentacion" className="font-medium">
                    Carta de Presentación
                  </Label>
                  <div className="border-2 border-dashed rounded-md p-6 text-center">
                    <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                    <p className="text-sm text-muted-foreground mb-2">Arrastra y suelta tu carta aquí o</p>
                    <Input
                      id="cartaPresentacion"
                      type="file"
                      className="hidden"
                      accept=".pdf,.docx"
                      onChange={(e) => handleFileChange(e, "cartaPresentacion")}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => document.getElementById("cartaPresentacion")?.click()}
                    >
                      Seleccionar archivo
                    </Button>
                    <p className="text-xs text-muted-foreground mt-2">Formatos permitidos: PDF, DOCX (Máx. 5MB)</p>
                    {formData.cartaPresentacion && (
                      <p className="text-sm font-medium mt-2 text-green-600">{formData.cartaPresentacion.name}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold mb-4">Experiencia Laboral</h2>

            {formData.experiencias.map((experiencia, index) => (
              <div key={index} className="border rounded-md p-4 mb-4">
                <h3 className="font-medium mb-3">Experiencia {index + 1}</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="space-y-2">
                    <Label htmlFor={`empresa-${index}`} className="font-medium">
                      Empresa <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id={`empresa-${index}`}
                      value={experiencia.empresa}
                      onChange={(e) => handleExperienciaChange(index, "empresa", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`puesto-${index}`} className="font-medium">
                      Puesto <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id={`puesto-${index}`}
                      value={experiencia.puesto}
                      onChange={(e) => handleExperienciaChange(index, "puesto", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`fechaInicio-${index}`} className="font-medium">
                      Fecha de inicio <span className="text-red-500">*</span>
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left font-normal">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {experiencia.fechaInicio ? (
                            format(experiencia.fechaInicio, "dd/MM/yyyy", { locale: es })
                          ) : (
                            <span className="text-muted-foreground">dd/mm/aaaa</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={experiencia.fechaInicio || undefined}
                          onSelect={(date) => handleExperienciaChange(index, "fechaInicio", date)}
                          initialFocus
                          locale={es}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor={`fechaFin-${index}`} className="font-medium">
                        Fecha de fin {!experiencia.trabajaActualmente && <span className="text-red-500">*</span>}
                      </Label>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id={`trabajaActualmente-${index}`}
                          checked={experiencia.trabajaActualmente}
                          onCheckedChange={(checked) =>
                            handleExperienciaChange(index, "trabajaActualmente", checked === true)
                          }
                        />
                        <Label htmlFor={`trabajaActualmente-${index}`} className="text-sm font-normal">
                          Trabajo aquí actualmente
                        </Label>
                      </div>
                    </div>

                    {!experiencia.trabajaActualmente && (
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full justify-start text-left font-normal">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {experiencia.fechaFin ? (
                              format(experiencia.fechaFin, "dd/MM/yyyy", { locale: es })
                            ) : (
                              <span className="text-muted-foreground">dd/mm/aaaa</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={experiencia.fechaFin || undefined}
                            onSelect={(date) => handleExperienciaChange(index, "fechaFin", date)}
                            initialFocus
                            locale={es}
                            disabled={(date) => (experiencia.fechaInicio ? date < experiencia.fechaInicio : false)}
                          />
                        </PopoverContent>
                      </Popover>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`descripcion-${index}`} className="font-medium">
                    Descripción de responsabilidades <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id={`descripcion-${index}`}
                    value={experiencia.descripcion}
                    onChange={(e) => handleExperienciaChange(index, "descripcion", e.target.value)}
                    rows={4}
                    required
                  />
                </div>
              </div>
            ))}

            <Button type="button" variant="outline" onClick={addExperiencia} className="flex items-center">
              <span className="mr-1">+</span> Añadir otra experiencia
            </Button>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold mb-4">Habilidades y Competencias</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="bg-gray-50 dark:bg-gray-800/50 p-2 text-center font-medium rounded-t-md">
                  Habilidades
                </div>
                <div className="border rounded-b-md p-4">
                  <p className="text-sm text-muted-foreground mb-4">
                    Selecciona las habilidades que posees relacionadas con el puesto.
                  </p>

                  <div className="space-y-3">
                    {puesto.toLowerCase().includes("chef") ? (
                      <>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="cocina-internacional"
                            checked={formData.habilidades.includes("cocina-internacional")}
                            onCheckedChange={(checked) =>
                              handleHabilidadChange("cocina-internacional", checked === true)
                            }
                          />
                          <Label htmlFor="cocina-internacional">Cocina internacional</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="cocina-mediterranea"
                            checked={formData.habilidades.includes("cocina-mediterranea")}
                            onCheckedChange={(checked) =>
                              handleHabilidadChange("cocina-mediterranea", checked === true)
                            }
                          />
                          <Label htmlFor="cocina-mediterranea">Cocina mediterránea</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="cocina-asiatica"
                            checked={formData.habilidades.includes("cocina-asiatica")}
                            onCheckedChange={(checked) => handleHabilidadChange("cocina-asiatica", checked === true)}
                          />
                          <Label htmlFor="cocina-asiatica">Cocina asiática</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="cocina-caribena"
                            checked={formData.habilidades.includes("cocina-caribena")}
                            onCheckedChange={(checked) => handleHabilidadChange("cocina-caribena", checked === true)}
                          />
                          <Label htmlFor="cocina-caribena">Cocina caribeña</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="gestion-inventarios"
                            checked={formData.habilidades.includes("gestion-inventarios")}
                            onCheckedChange={(checked) =>
                              handleHabilidadChange("gestion-inventarios", checked === true)
                            }
                          />
                          <Label htmlFor="gestion-inventarios">Gestión de inventarios</Label>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="atencion-cliente"
                            checked={formData.habilidades.includes("atencion-cliente")}
                            onCheckedChange={(checked) => handleHabilidadChange("atencion-cliente", checked === true)}
                          />
                          <Label htmlFor="atencion-cliente">Atención al cliente</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="gestion-reservas"
                            checked={formData.habilidades.includes("gestion-reservas")}
                            onCheckedChange={(checked) => handleHabilidadChange("gestion-reservas", checked === true)}
                          />
                          <Label htmlFor="gestion-reservas">Gestión de reservas</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="trabajo-equipo"
                            checked={formData.habilidades.includes("trabajo-equipo")}
                            onCheckedChange={(checked) => handleHabilidadChange("trabajo-equipo", checked === true)}
                          />
                          <Label htmlFor="trabajo-equipo">Trabajo en equipo</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="resolucion-problemas"
                            checked={formData.habilidades.includes("resolucion-problemas")}
                            onCheckedChange={(checked) =>
                              handleHabilidadChange("resolucion-problemas", checked === true)
                            }
                          />
                          <Label htmlFor="resolucion-problemas">Resolución de problemas</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="adaptabilidad"
                            checked={formData.habilidades.includes("adaptabilidad")}
                            onCheckedChange={(checked) => handleHabilidadChange("adaptabilidad", checked === true)}
                          />
                          <Label htmlFor="adaptabilidad">Adaptabilidad</Label>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <div className="bg-gray-50 dark:bg-gray-800/50 p-2 text-center font-medium rounded-t-md">
                  Competencias
                </div>
                <div className="border rounded-b-md p-4">
                  <div className="space-y-3">
                    {puesto.toLowerCase().includes("chef") ? (
                      <>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="gestion-costos"
                            checked={formData.competencias.includes("gestion-costos")}
                            onCheckedChange={(checked) => handleCompetenciaChange("gestion-costos", checked === true)}
                          />
                          <Label htmlFor="gestion-costos">Gestión de costos</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="diseno-menus"
                            checked={formData.competencias.includes("diseno-menus")}
                            onCheckedChange={(checked) => handleCompetenciaChange("diseno-menus", checked === true)}
                          />
                          <Label htmlFor="diseno-menus">Diseño de menús</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="seguridad-alimentaria"
                            checked={formData.competencias.includes("seguridad-alimentaria")}
                            onCheckedChange={(checked) =>
                              handleCompetenciaChange("seguridad-alimentaria", checked === true)
                            }
                          />
                          <Label htmlFor="seguridad-alimentaria">Seguridad alimentaria</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="ingles-avanzado"
                            checked={formData.competencias.includes("ingles-avanzado")}
                            onCheckedChange={(checked) => handleCompetenciaChange("ingles-avanzado", checked === true)}
                          />
                          <Label htmlFor="ingles-avanzado">Inglés avanzado</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="espanol-nativo"
                            checked={formData.competencias.includes("espanol-nativo")}
                            onCheckedChange={(checked) => handleCompetenciaChange("espanol-nativo", checked === true)}
                          />
                          <Label htmlFor="espanol-nativo">Español nativo</Label>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="liderazgo"
                            checked={formData.competencias.includes("liderazgo")}
                            onCheckedChange={(checked) => handleCompetenciaChange("liderazgo", checked === true)}
                          />
                          <Label htmlFor="liderazgo">Liderazgo</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="negociacion"
                            checked={formData.competencias.includes("negociacion")}
                            onCheckedChange={(checked) => handleCompetenciaChange("negociacion", checked === true)}
                          />
                          <Label htmlFor="negociacion">Negociación</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="orientacion-resultados"
                            checked={formData.competencias.includes("orientacion-resultados")}
                            onCheckedChange={(checked) =>
                              handleCompetenciaChange("orientacion-resultados", checked === true)
                            }
                          />
                          <Label htmlFor="orientacion-resultados">Orientación a resultados</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="pensamiento-critico"
                            checked={formData.competencias.includes("pensamiento-critico")}
                            onCheckedChange={(checked) =>
                              handleCompetenciaChange("pensamiento-critico", checked === true)
                            }
                          />
                          <Label htmlFor="pensamiento-critico">Pensamiento crítico</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="ingles-avanzado"
                            checked={formData.competencias.includes("ingles-avanzado")}
                            onCheckedChange={(checked) => handleCompetenciaChange("ingles-avanzado", checked === true)}
                          />
                          <Label htmlFor="ingles-avanzado">Inglés avanzado</Label>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-4">Importar desde LinkedIn</h3>
              <div className="border rounded-md p-4">
                <div className="flex items-start gap-4">
                  <Linkedin className="h-10 w-10 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-medium">Importar perfil de LinkedIn</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      Importa tu información profesional desde LinkedIn para agilizar el proceso.
                    </p>

                    <div className="space-y-2">
                      <Label htmlFor="linkedinUrl">URL de perfil de LinkedIn</Label>
                      <div className="flex gap-2">
                        <Input
                          id="linkedinUrl"
                          name="linkedinUrl"
                          value={formData.linkedinUrl}
                          onChange={handleInputChange}
                          placeholder="https://www.linkedin.com/in/tu-perfil"
                          className="flex-1"
                        />
                        <Button type="button">Importar</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold mb-4">Preguntas Específicas</h2>

              {puesto.toLowerCase().includes("chef") ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="experienciaDesafiante" className="font-medium">
                      ¿Cuál ha sido tu experiencia más desafiante como Chef y cómo la superaste?
                    </Label>
                    <Textarea
                      id="experienciaDesafiante"
                      value={formData.preguntasEspecificas.experienciaDesafiante}
                      onChange={(e) => handlePreguntaEspecificaChange("experienciaDesafiante", e.target.value)}
                      placeholder="Describe tu experiencia..."
                      rows={4}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gestionEquipo" className="font-medium">
                      ¿Cómo gestionarías un equipo de cocina de más de 20 personas?
                    </Label>
                    <Textarea
                      id="gestionEquipo"
                      value={formData.preguntasEspecificas.gestionEquipo}
                      onChange={(e) => handlePreguntaEspecificaChange("gestionEquipo", e.target.value)}
                      placeholder="Describe tu enfoque..."
                      rows={4}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="controlCostos" className="font-medium">
                      ¿Qué estrategias utilizarías para controlar costos sin sacrificar la calidad?
                    </Label>
                    <Textarea
                      id="controlCostos"
                      value={formData.preguntasEspecificas.controlCostos}
                      onChange={(e) => handlePreguntaEspecificaChange("controlCostos", e.target.value)}
                      placeholder="Describe tus estrategias..."
                      rows={4}
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="experienciaDesafiante" className="font-medium">
                      ¿Cuál ha sido tu experiencia más desafiante en tu carrera hotelera y cómo la superaste?
                    </Label>
                    <Textarea
                      id="experienciaDesafiante"
                      value={formData.preguntasEspecificas.experienciaDesafiante}
                      onChange={(e) => handlePreguntaEspecificaChange("experienciaDesafiante", e.target.value)}
                      placeholder="Describe tu experiencia..."
                      rows={4}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gestionEquipo" className="font-medium">
                      ¿Cómo manejas situaciones de alta presión o estrés en el entorno hotelero?
                    </Label>
                    <Textarea
                      id="gestionEquipo"
                      value={formData.preguntasEspecificas.gestionEquipo}
                      onChange={(e) => handlePreguntaEspecificaChange("gestionEquipo", e.target.value)}
                      placeholder="Describe tu enfoque..."
                      rows={4}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="controlCostos" className="font-medium">
                      ¿Cuál consideras que es tu mayor fortaleza profesional y cómo la aplicarías en este puesto?
                    </Label>
                    <Textarea
                      id="controlCostos"
                      value={formData.preguntasEspecificas.controlCostos}
                      onChange={(e) => handlePreguntaEspecificaChange("controlCostos", e.target.value)}
                      placeholder="Describe tu respuesta..."
                      rows={4}
                    />
                  </div>
                </div>
              )}
            </div>

            <div>
              <h2 className="text-lg font-semibold mb-4">Evaluación Psicométrica</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Por favor, responde a las siguientes preguntas de evaluación psicométrica.
              </p>

              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="font-medium">1. Prefiero trabajar en un entorno estructurado con reglas claras.</p>
                  <div className="grid grid-cols-5 gap-2 mt-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <div
                        key={value}
                        className={cn(
                          "flex flex-col items-center justify-center p-2 border rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800",
                          formData.evaluacionPsicometrica.entornoEstructurado === value &&
                            "border-blue-500 bg-blue-50 dark:bg-blue-900/20",
                        )}
                        onClick={() => handlePsicometricaChange("entornoEstructurado", value)}
                      >
                        <span className="font-medium">{value}</span>
                        <span className="text-xs text-muted-foreground text-center">
                          {value === 1 && "Totalmente en desacuerdo"}
                          {value === 3 && "Neutral"}
                          {value === 5 && "Totalmente de acuerdo"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="font-medium">2. Me siento cómodo tomando decisiones rápidas bajo presión.</p>
                  <div className="grid grid-cols-5 gap-2 mt-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <div
                        key={value}
                        className={cn(
                          "flex flex-col items-center justify-center p-2 border rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800",
                          formData.evaluacionPsicometrica.decisionesRapidas === value &&
                            "border-blue-500 bg-blue-50 dark:bg-blue-900/20",
                        )}
                        onClick={() => handlePsicometricaChange("decisionesRapidas", value)}
                      >
                        <span className="font-medium">{value}</span>
                        <span className="text-xs text-muted-foreground text-center">
                          {value === 1 && "Totalmente en desacuerdo"}
                          {value === 3 && "Neutral"}
                          {value === 5 && "Totalmente de acuerdo"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="font-medium">3. Prefiero liderar un equipo que seguir instrucciones de otros.</p>
                  <div className="grid grid-cols-5 gap-2 mt-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <div
                        key={value}
                        className={cn(
                          "flex flex-col items-center justify-center p-2 border rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800",
                          formData.evaluacionPsicometrica.liderazgo === value &&
                            "border-blue-500 bg-blue-50 dark:bg-blue-900/20",
                        )}
                        onClick={() => handlePsicometricaChange("liderazgo", value)}
                      >
                        <span className="font-medium">{value}</span>
                        <span className="text-xs text-muted-foreground text-center">
                          {value === 1 && "Totalmente en desacuerdo"}
                          {value === 3 && "Neutral"}
                          {value === 5 && "Totalmente de acuerdo"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  if (showSuccess) {
    return (
      <div className="container py-8">
        <div className="max-w-3xl mx-auto">
          <Card>
            <CardContent className="p-8">
              <div className="py-6 text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-green-600"
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold mb-2">¡Postulación enviada con éxito!</h2>
                <p className="text-muted-foreground mb-6">
                  Tu postulación para la posición de {puesto} ha sido recibida. Te contactaremos pronto.
                </p>
                <p className="text-sm text-muted-foreground mb-6">
                  Recibirás un correo electrónico de confirmación con los detalles de tu postulación.
                </p>
                <Button onClick={handleBackToOffer} className="w-full">
                  Volver a la oferta
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-8">
      <div className="max-w-3xl mx-auto">
        <Button variant="ghost" className="mb-4 flex items-center text-muted-foreground" onClick={handleBackToOffer}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver a la oferta
        </Button>

        <Card>
          <CardContent className="p-6">
            <div className="mb-6">
              <h1 className="text-2xl font-bold">Postulación: {puesto}</h1>
              <p className="text-muted-foreground">
                {empresa} - {ubicacion}
              </p>
            </div>

            <div className="mt-2 mb-6">
              <div className="flex justify-between mb-2">
                <div className="flex space-x-2">
                  {Array.from({ length: totalSteps }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        step > i
                          ? "bg-blue-600 text-white"
                          : step === i + 1
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 text-gray-400 dark:bg-gray-800"
                      }`}
                    >
                      {i + 1}
                    </div>
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  Paso {step} de {totalSteps}
                </span>
              </div>

              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>

            <div className="py-4">{renderStep()}</div>

            <div className="flex justify-between mt-6">
              {step > 1 ? (
                <Button type="button" variant="outline" onClick={handlePrevious}>
                  Anterior
                </Button>
              ) : (
                <div></div>
              )}

              <Button type="button" onClick={handleNext} disabled={isSubmitting}>
                {step === totalSteps ? (isSubmitting ? "Enviando..." : "Enviar Postulación") : "Siguiente"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
