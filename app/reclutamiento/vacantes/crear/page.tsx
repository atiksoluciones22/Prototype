"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  ChevronLeft,
  ChevronRight,
  Save,
  Check,
  Building,
  MapPin,
  Clock,
  Briefcase,
  GraduationCap,
  Languages,
  BadgeCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

// Tipos para el formulario de vacante
interface VacanteFormData {
  titulo: string
  departamento: string
  ubicacion: string
  modalidad: string
  tipoContrato: string
  fechaPublicacion: string
  fechaCierre: string
  descripcion: string
  requisitos: string
  beneficios: string
  salario: string
  mostrarSalario: boolean
  experiencia: string
  educacion: string
  idiomas: string[]
  habilidades: string[]
  publicarEnPortal: boolean
  pruebaPsicometrica: boolean
  vacantesDisponibles: number
}

// Componente para el indicador de pasos
function StepIndicator({
  currentStep,
  totalSteps,
  onStepClick,
  validateStep,
}: {
  currentStep: number
  totalSteps: number
  onStepClick: (step: number) => void
  validateStep: (step: number) => boolean
}) {
  // Función para manejar el clic en un paso
  const handleStepClick = (stepIndex: number) => {
    // Si es un paso anterior o el actual, permitir la navegación directa
    if (stepIndex <= currentStep) {
      onStepClick(stepIndex)
      return
    }

    // Para pasos futuros, validar todos los pasos anteriores
    let canNavigate = true
    for (let i = 0; i < stepIndex; i++) {
      if (!validateStep(i)) {
        canNavigate = false
        toast.error(`Por favor complete todos los campos requeridos en el paso ${i + 1}`)
        break
      }
    }

    if (canNavigate) {
      onStepClick(stepIndex)
    }
  }

  return (
    <div className="relative flex items-center justify-between mb-10 px-2">
      {/* Línea de conexión continua */}
      <div className="absolute left-0 right-0 h-1 top-1/2 -translate-y-1/2 bg-gray-200 dark:bg-gray-700"></div>

      {Array.from({ length: totalSteps }).map((_, index) => (
        <div key={index} className="relative flex flex-col items-center z-10">
          <button
            type="button"
            onClick={() => handleStepClick(index)}
            className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium transition-all duration-200 ${
              index < currentStep
                ? "bg-primary text-primary-foreground shadow-md hover:bg-primary/90"
                : index === currentStep
                  ? "border-2 border-primary bg-white dark:bg-gray-800 text-primary shadow-md ring-4 ring-white dark:ring-gray-900 hover:bg-gray-50 dark:hover:bg-gray-700"
                  : "border border-gray-300 bg-white dark:bg-gray-800 dark:border-gray-600 text-muted-foreground hover:bg-gray-50 dark:hover:bg-gray-700"
            } cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2`}
            aria-label={`Ir al paso ${index + 1}`}
          >
            {index < currentStep ? <Check className="h-5 w-5" /> : index + 1}
          </button>

          {/* Etiqueta del paso */}
          <span
            className={`absolute -bottom-6 text-xs font-medium text-center w-24 ${
              index === currentStep ? "text-primary" : "text-muted-foreground"
            }`}
            onClick={() => handleStepClick(index)}
            style={{ cursor: "pointer" }}
          >
            {index === 0 && "Información"}
            {index === 1 && "Descripción"}
            {index === 2 && "Detalles"}
            {index === 3 && "Publicación"}
          </span>

          {/* Línea de progreso */}
          {index < totalSteps - 1 && (
            <div
              className={`absolute left-[calc(50%+20px)] right-[calc(50%-20px)] h-1 top-1/2 -translate-y-1/2 ${
                index < currentStep ? "bg-primary" : "bg-gray-200 dark:bg-gray-700"
              }`}
              style={{ width: `calc(100% - 40px)` }}
            ></div>
          )}
        </div>
      ))}
    </div>
  )
}

// Componente para la vista previa de la vacante
function VacantePreview({ formData }: { formData: VacanteFormData }) {
  return (
    <Card className="border shadow-sm">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">
            Borrador
          </div>
          <span className="text-sm text-muted-foreground">Finaliza: {formData.fechaCierre || "No especificada"}</span>
        </div>
        <CardTitle className="text-xl mt-2">{formData.titulo || "Título de la vacante"}</CardTitle>
        <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
          {formData.descripcion || "Descripción de la vacante"}
        </p>
      </CardHeader>
      <CardContent className="pb-2">
        <div className="flex flex-wrap gap-2 mb-4">
          {formData.departamento && (
            <div className="px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300">
              <Building className="inline-block mr-1 h-3 w-3" />
              {formData.departamento}
            </div>
          )}
          {formData.ubicacion && (
            <div className="px-2 py-1 rounded-md text-xs font-medium bg-violet-100 text-violet-800 dark:bg-violet-900/20 dark:text-violet-300">
              <MapPin className="inline-block mr-1 h-3 w-3" />
              {formData.ubicacion}
            </div>
          )}
          {formData.modalidad && (
            <div className="px-2 py-1 rounded-md text-xs font-medium bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300">
              <Clock className="inline-block mr-1 h-3 w-3" />
              {formData.modalidad}
            </div>
          )}
          {formData.tipoContrato && (
            <div className="px-2 py-1 rounded-md text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
              <Briefcase className="inline-block mr-1 h-3 w-3" />
              {formData.tipoContrato}
            </div>
          )}
        </div>

        {formData.requisitos && (
          <div className="mt-4">
            <h4 className="text-sm font-medium mb-2">Requisitos:</h4>
            <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
              {formData.requisitos
                .split("\n")
                .filter((line) => line.trim())
                .map((line, index) => (
                  <li key={index}>{line.trim()}</li>
                ))}
            </ul>
          </div>
        )}

        {formData.beneficios && (
          <div className="mt-4">
            <h4 className="text-sm font-medium mb-2">Beneficios:</h4>
            <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
              {formData.beneficios
                .split("\n")
                .filter((line) => line.trim())
                .map((line, index) => (
                  <li key={index}>{line.trim()}</li>
                ))}
            </ul>
          </div>
        )}

        {formData.salario && formData.mostrarSalario && (
          <div className="mt-4">
            <h4 className="text-sm font-medium mb-2">Salario:</h4>
            <p className="text-sm text-muted-foreground">{formData.salario}</p>
          </div>
        )}

        {formData.experiencia && (
          <div className="mt-4">
            <h4 className="text-sm font-medium mb-2">Experiencia:</h4>
            <p className="text-sm text-muted-foreground">{formData.experiencia}</p>
          </div>
        )}

        {formData.idiomas.length > 0 && (
          <div className="mt-4">
            <h4 className="text-sm font-medium mb-2">Idiomas:</h4>
            <div className="flex flex-wrap gap-1">
              {formData.idiomas.map((idioma) => (
                <span
                  key={idioma}
                  className="px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                >
                  {idioma}
                </span>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Componente para los consejos de creación de vacantes
function ConsejosCreaciónVacante() {
  return (
    <Card>
      <CardContent className="p-4">
        <ul className="space-y-2 text-sm">
          <li className="flex items-start">
            <Check className="h-4 w-4 mr-2 text-green-600 mt-0.5" />
            Utilice un título claro y descriptivo
          </li>
          <li className="flex items-start">
            <Check className="h-4 w-4 mr-2 text-green-600 mt-0.5" />
            Detalle las responsabilidades principales
          </li>
          <li className="flex items-start">
            <Check className="h-4 w-4 mr-2 text-green-600 mt-0.5" />
            Especifique los requisitos mínimos
          </li>
          <li className="flex items-start">
            <Check className="h-4 w-4 mr-2 text-green-600 mt-0.5" />
            Destaque los beneficios para atraer candidatos
          </li>
          <li className="flex items-start">
            <Check className="h-4 w-4 mr-2 text-green-600 mt-0.5" />
            Sea específico sobre la experiencia requerida
          </li>
          <li className="flex items-start">
            <Check className="h-4 w-4 mr-2 text-green-600 mt-0.5" />
            Incluya información sobre el proceso de selección
          </li>
        </ul>
      </CardContent>
    </Card>
  )
}

// Componente principal para la creación de vacantes
export default function CrearVacantePage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const totalSteps = 4
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [touchedFields, setTouchedFields] = useState<Record<string, boolean>>({})
  const [formSubmitted, setFormSubmitted] = useState(false)

  // Estado inicial del formulario
  const [formData, setFormData] = useState<VacanteFormData>({
    titulo: "",
    departamento: "",
    ubicacion: "",
    modalidad: "",
    tipoContrato: "",
    fechaPublicacion: "",
    fechaCierre: "",
    descripcion: "",
    requisitos: "",
    beneficios: "",
    salario: "",
    mostrarSalario: false,
    experiencia: "",
    educacion: "",
    idiomas: [],
    habilidades: [],
    publicarEnPortal: true,
    pruebaPsicometrica: false,
    vacantesDisponibles: 1,
  })

  // Validación de campos requeridos por paso
  const validateStep = (step: number): boolean => {
    switch (step) {
      case 0: // Información Básica
        return Boolean(
          formData.titulo && formData.departamento && formData.ubicacion && formData.modalidad && formData.tipoContrato,
        )
      case 1: // Descripción y Requisitos
        return Boolean(formData.descripcion && formData.requisitos)
      case 2: // Detalles Adicionales
        return true // No hay campos obligatorios en este paso
      case 3: // Publicación
        return true // No hay campos obligatorios en este paso
      default:
        return false
    }
  }

  // Manejar cambios en los campos del formulario
  const handleChange = (field: keyof VacanteFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setTouchedFields((prev) => ({ ...prev, [field]: true }))
  }

  // Marcar un campo como tocado cuando pierde el foco
  const handleBlur = (field: keyof VacanteFormData) => {
    setTouchedFields((prev) => ({ ...prev, [field]: true }))
  }

  // Manejar el envío del formulario
  const handleSubmit = async () => {
    try {
      setIsSubmitting(true)

      // Aquí iría la lógica para guardar la vacante en la base de datos
      // Por ejemplo, una llamada a una API o un Server Action

      // Simulamos un tiempo de procesamiento
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast.success("Vacante creada correctamente")
      router.push("/reclutamiento/vacantes")
    } catch (error) {
      console.error("Error al crear la vacante:", error)
      toast.error("Error al crear la vacante. Inténtelo de nuevo.")
    } finally {
      setIsSubmitting(false)
    }
  }

  // Manejar la navegación entre pasos
  const nextStep = () => {
    setFormSubmitted(true)

    if (!validateStep(currentStep)) {
      toast.error("Por favor complete todos los campos requeridos")
      return
    }

    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1)
      setFormSubmitted(false)
      // Scroll al inicio del formulario
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
      // Scroll al inicio del formulario
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  // Manejar clic en un paso específico
  const handleStepClick = (step: number) => {
    setCurrentStep(step)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  // Opciones para los selectores
  const departamentos = [
    "Recepción",
    "Cocina",
    "Servicio",
    "Administración",
    "Mantenimiento",
    "Marketing",
    "Recursos Humanos",
  ]
  const ubicaciones = ["Santo Domingo", "Punta Cana", "La Romana", "Santiago", "Puerto Plata"]
  const modalidades = ["Presencial", "Remoto", "Híbrido"]
  const tiposContrato = ["Tiempo completo", "Medio tiempo", "Temporal", "Por proyecto", "Prácticas"]
  const nivelesExperiencia = ["Sin experiencia", "1-2 años", "3-5 años", "5-10 años", "Más de 10 años"]
  const nivelesEducacion = [
    "Educación Básica",
    "Bachillerato",
    "Técnico",
    "Grado Universitario",
    "Postgrado",
    "Maestría",
    "Doctorado",
  ]
  const idiomas = ["Español", "Inglés", "Francés", "Alemán", "Italiano", "Portugués"]

  // Títulos y descripciones de los pasos
  const stepTitles = ["Información Básica", "Descripción y Requisitos", "Detalles Adicionales", "Publicación"]

  const stepDescriptions = [
    "Ingrese la información básica de la vacante",
    "Describa la vacante y sus requisitos",
    "Agregue detalles adicionales sobre la vacante",
    "Configure las opciones de publicación",
  ]

  // Iconos para los pasos
  const stepIcons = [
    <Briefcase key="briefcase" className="h-5 w-5 mr-2" />,
    <BadgeCheck key="badge" className="h-5 w-5 mr-2" />,
    <GraduationCap key="graduation" className="h-5 w-5 mr-2" />,
    <Languages key="languages" className="h-5 w-5 mr-2" />,
  ]

  return (
    <div className="p-6 bg-[#F8F9FC] dark:bg-gray-900 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Button variant="outline" asChild className="gap-2 px-3 mb-4">
            <Link href="/reclutamiento/vacantes">
              <ChevronLeft className="h-5 w-5" />
              Volver
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">Crear Nueva Oferta de Trabajo</h1>
          <p className="text-muted-foreground mt-1">Complete los siguientes pasos para crear una nueva vacante</p>
        </div>

        <StepIndicator
          currentStep={currentStep}
          totalSteps={totalSteps}
          onStepClick={handleStepClick}
          validateStep={validateStep}
        />

        <div className="grid grid-cols-1 gap-6">
          <Card className="transition-all duration-300">
            <CardHeader className="border-b">
              <div className="flex items-center">
                {stepIcons[currentStep]}
                <div>
                  <CardTitle>{stepTitles[currentStep]}</CardTitle>
                  <CardDescription>{stepDescriptions[currentStep]}</CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-6">
              {/* Paso 1: Información Básica */}
              {currentStep === 0 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="titulo" className="flex items-center">
                      Título de la Vacante <span className="text-red-500 ml-1">*</span>
                    </Label>
                    <Input
                      id="titulo"
                      placeholder="Ej. Chef Ejecutivo"
                      value={formData.titulo}
                      onChange={(e) => handleChange("titulo", e.target.value)}
                      onBlur={() => handleBlur("titulo")}
                      required
                      className={cn(
                        "focus:ring-2 focus:ring-offset-1",
                        (touchedFields.titulo || formSubmitted) &&
                          !formData.titulo &&
                          "border-red-300 focus:ring-red-200",
                      )}
                    />
                    {(touchedFields.titulo || formSubmitted) && !formData.titulo && (
                      <p className="text-xs text-red-500 mt-1">Este campo es obligatorio</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="departamento" className="flex items-center">
                        Departamento <span className="text-red-500 ml-1">*</span>
                      </Label>
                      <Select
                        value={formData.departamento}
                        onValueChange={(value) => handleChange("departamento", value)}
                      >
                        <SelectTrigger
                          id="departamento"
                          className={cn(
                            (touchedFields.departamento || formSubmitted) && !formData.departamento && "border-red-300",
                          )}
                          onBlur={() => handleBlur("departamento")}
                        >
                          <SelectValue placeholder="Seleccionar departamento" />
                        </SelectTrigger>
                        <SelectContent>
                          {departamentos.map((depto) => (
                            <SelectItem key={depto} value={depto}>
                              {depto}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {(touchedFields.departamento || formSubmitted) && !formData.departamento && (
                        <p className="text-xs text-red-500 mt-1">Este campo es obligatorio</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="ubicacion" className="flex items-center">
                        Ubicación <span className="text-red-500 ml-1">*</span>
                      </Label>
                      <Select value={formData.ubicacion} onValueChange={(value) => handleChange("ubicacion", value)}>
                        <SelectTrigger
                          id="ubicacion"
                          className={cn(
                            (touchedFields.ubicacion || formSubmitted) && !formData.ubicacion && "border-red-300",
                          )}
                          onBlur={() => handleBlur("ubicacion")}
                        >
                          <SelectValue placeholder="Seleccionar ubicación" />
                        </SelectTrigger>
                        <SelectContent>
                          {ubicaciones.map((ubicacion) => (
                            <SelectItem key={ubicacion} value={ubicacion}>
                              {ubicacion}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {(touchedFields.ubicacion || formSubmitted) && !formData.ubicacion && (
                        <p className="text-xs text-red-500 mt-1">Este campo es obligatorio</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="modalidad" className="flex items-center">
                        Modalidad <span className="text-red-500 ml-1">*</span>
                      </Label>
                      <Select value={formData.modalidad} onValueChange={(value) => handleChange("modalidad", value)}>
                        <SelectTrigger
                          id="modalidad"
                          className={cn(
                            (touchedFields.modalidad || formSubmitted) && !formData.modalidad && "border-red-300",
                          )}
                          onBlur={() => handleBlur("modalidad")}
                        >
                          <SelectValue placeholder="Seleccionar modalidad" />
                        </SelectTrigger>
                        <SelectContent>
                          {modalidades.map((modalidad) => (
                            <SelectItem key={modalidad} value={modalidad}>
                              {modalidad}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {(touchedFields.modalidad || formSubmitted) && !formData.modalidad && (
                        <p className="text-xs text-red-500 mt-1">Este campo es obligatorio</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="tipoContrato" className="flex items-center">
                        Tipo de Contrato <span className="text-red-500 ml-1">*</span>
                      </Label>
                      <Select
                        value={formData.tipoContrato}
                        onValueChange={(value) => handleChange("tipoContrato", value)}
                      >
                        <SelectTrigger
                          id="tipoContrato"
                          className={cn(
                            (touchedFields.tipoContrato || formSubmitted) && !formData.tipoContrato && "border-red-300",
                          )}
                          onBlur={() => handleBlur("tipoContrato")}
                        >
                          <SelectValue placeholder="Seleccionar tipo de contrato" />
                        </SelectTrigger>
                        <SelectContent>
                          {tiposContrato.map((tipo) => (
                            <SelectItem key={tipo} value={tipo}>
                              {tipo}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {(touchedFields.tipoContrato || formSubmitted) && !formData.tipoContrato && (
                        <p className="text-xs text-red-500 mt-1">Este campo es obligatorio</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fechaPublicacion">Fecha de Publicación</Label>
                      <Input
                        id="fechaPublicacion"
                        type="date"
                        value={formData.fechaPublicacion}
                        onChange={(e) => handleChange("fechaPublicacion", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fechaCierre">Fecha de Cierre</Label>
                      <Input
                        id="fechaCierre"
                        type="date"
                        value={formData.fechaCierre}
                        onChange={(e) => handleChange("fechaCierre", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="vacantesDisponibles">Número de Vacantes Disponibles</Label>
                    <Input
                      id="vacantesDisponibles"
                      type="number"
                      min="1"
                      value={formData.vacantesDisponibles}
                      onChange={(e) => handleChange("vacantesDisponibles", Number.parseInt(e.target.value) || 1)}
                    />
                  </div>
                </div>
              )}

              {/* Paso 2: Descripción y Requisitos */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="descripcion" className="flex items-center">
                      Descripción de la Vacante <span className="text-red-500 ml-1">*</span>
                    </Label>
                    <Textarea
                      id="descripcion"
                      placeholder="Describa las responsabilidades y el rol de la vacante"
                      value={formData.descripcion}
                      onChange={(e) => handleChange("descripcion", e.target.value)}
                      onBlur={() => handleBlur("descripcion")}
                      rows={5}
                      className={cn(
                        (touchedFields.descripcion || formSubmitted) && !formData.descripcion && "border-red-300",
                      )}
                    />
                    {(touchedFields.descripcion || formSubmitted) && !formData.descripcion ? (
                      <p className="text-xs text-red-500 mt-1">Este campo es obligatorio</p>
                    ) : (
                      <p className="text-xs text-muted-foreground">
                        Incluya las principales responsabilidades, tareas diarias y objetivos del puesto.
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="requisitos" className="flex items-center">
                      Requisitos <span className="text-red-500 ml-1">*</span>
                    </Label>
                    <Textarea
                      id="requisitos"
                      placeholder="Detalle los requisitos necesarios para aplicar a esta vacante"
                      value={formData.requisitos}
                      onChange={(e) => handleChange("requisitos", e.target.value)}
                      onBlur={() => handleBlur("requisitos")}
                      rows={5}
                      className={cn(
                        (touchedFields.requisitos || formSubmitted) && !formData.requisitos && "border-red-300",
                      )}
                    />
                    {(touchedFields.requisitos || formSubmitted) && !formData.requisitos ? (
                      <p className="text-xs text-red-500 mt-1">Este campo es obligatorio</p>
                    ) : (
                      <p className="text-xs text-muted-foreground">
                        Especifique la experiencia, habilidades técnicas y competencias necesarias.
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="beneficios">Beneficios</Label>
                    <Textarea
                      id="beneficios"
                      placeholder="Describa los beneficios que ofrece esta posición"
                      value={formData.beneficios}
                      onChange={(e) => handleChange("beneficios", e.target.value)}
                      rows={3}
                    />
                    <p className="text-xs text-muted-foreground">
                      Mencione beneficios como seguro médico, bonos, horario flexible, etc.
                    </p>
                  </div>
                </div>
              )}

              {/* Paso 3: Detalles Adicionales */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="salario">Salario</Label>
                    <Input
                      id="salario"
                      placeholder="Ej. RD$ 50,000 - 70,000"
                      value={formData.salario}
                      onChange={(e) => handleChange("salario", e.target.value)}
                    />
                    <div className="flex items-center space-x-2 mt-2">
                      <Checkbox
                        id="mostrarSalario"
                        checked={formData.mostrarSalario}
                        onCheckedChange={(checked) => handleChange("mostrarSalario", checked)}
                      />
                      <label
                        htmlFor="mostrarSalario"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        Mostrar salario en la publicación
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="experiencia">Experiencia Requerida</Label>
                      <Select
                        value={formData.experiencia}
                        onValueChange={(value) => handleChange("experiencia", value)}
                      >
                        <SelectTrigger id="experiencia">
                          <SelectValue placeholder="Seleccionar nivel de experiencia" />
                        </SelectTrigger>
                        <SelectContent>
                          {nivelesExperiencia.map((nivel) => (
                            <SelectItem key={nivel} value={nivel}>
                              {nivel}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="educacion">Nivel de Educación</Label>
                      <Select value={formData.educacion} onValueChange={(value) => handleChange("educacion", value)}>
                        <SelectTrigger id="educacion">
                          <SelectValue placeholder="Seleccionar nivel de educación" />
                        </SelectTrigger>
                        <SelectContent>
                          {nivelesEducacion.map((nivel) => (
                            <SelectItem key={nivel} value={nivel}>
                              {nivel}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Idiomas Requeridos</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {idiomas.map((idioma) => (
                        <div key={idioma} className="flex items-center space-x-2">
                          <Checkbox
                            id={`idioma-${idioma}`}
                            checked={formData.idiomas.includes(idioma)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                handleChange("idiomas", [...formData.idiomas, idioma])
                              } else {
                                handleChange(
                                  "idiomas",
                                  formData.idiomas.filter((i) => i !== idioma),
                                )
                              }
                            }}
                          />
                          <label htmlFor={`idioma-${idioma}`} className="text-sm font-medium leading-none">
                            {idioma}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="habilidades">Habilidades Requeridas</Label>
                    <Textarea
                      id="habilidades"
                      placeholder="Ingrese las habilidades requeridas separadas por comas"
                      value={formData.habilidades.join(", ")}
                      onChange={(e) =>
                        handleChange(
                          "habilidades",
                          e.target.value
                            .split(",")
                            .map((item) => item.trim())
                            .filter(Boolean),
                        )
                      }
                      rows={2}
                    />
                  </div>
                </div>
              )}

              {/* Paso 4: Publicación */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="pruebaPsicometrica"
                        checked={formData.pruebaPsicometrica}
                        onCheckedChange={(checked) => handleChange("pruebaPsicometrica", checked)}
                      />
                      <label htmlFor="pruebaPsicometrica" className="text-sm font-medium leading-none">
                        Requerir prueba psicométrica
                      </label>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Los candidatos deberán completar una prueba psicométrica como parte del proceso
                    </p>
                  </div>

                  <div className="p-4 border rounded-md bg-amber-50 dark:bg-amber-950/20">
                    <h3 className="font-medium flex items-center">
                      <Check className="h-4 w-4 mr-2 text-amber-600" />
                      Resumen de la Vacante
                    </h3>
                    <div className="mt-2 space-y-2 text-sm">
                      <p>
                        <strong>Título:</strong> {formData.titulo || "No especificado"}
                      </p>
                      <p>
                        <strong>Departamento:</strong> {formData.departamento || "No especificado"}
                      </p>
                      <p>
                        <strong>Ubicación:</strong> {formData.ubicacion || "No especificado"}
                      </p>
                      <p>
                        <strong>Modalidad:</strong> {formData.modalidad || "No especificado"}
                      </p>
                      <p>
                        <strong>Tipo de Contrato:</strong> {formData.tipoContrato || "No especificado"}
                      </p>
                      <p>
                        <strong>Fechas:</strong> {formData.fechaPublicacion || "No especificado"} -{" "}
                        {formData.fechaCierre || "No especificado"}
                      </p>
                      <p>
                        <strong>Vacantes disponibles:</strong> {formData.vacantesDisponibles}
                      </p>
                    </div>
                  </div>
                  {currentStep === 3 && (
                    <div className="mt-6 border rounded-md p-4">
                      <h3 className="font-medium mb-4">Vista Previa de la Vacante</h3>
                      <VacantePreview formData={formData} />
                    </div>
                  )}
                  <div className="mt-6 border rounded-md p-4">
                    <h3 className="font-medium mb-2">Consejos para una Mejor Publicación</h3>
                    <ConsejosCreaciónVacante />
                  </div>
                </div>
              )}
            </CardContent>

            <CardFooter className="flex justify-between border-t p-4">
              <Button variant="outline" onClick={prevStep} disabled={currentStep === 0}>
                <ChevronLeft className="mr-2 h-4 w-4" />
                Anterior
              </Button>

              {currentStep < totalSteps - 1 ? (
                <Button onClick={nextStep}>
                  Siguiente
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button onClick={handleSubmit} disabled={isSubmitting} className="relative">
                  {isSubmitting ? (
                    <>
                      <span className="opacity-0">
                        <Save className="mr-2 h-4 w-4" />
                        Guardar y Publicar
                      </span>
                      <span className="absolute inset-0 flex items-center justify-center">
                        <svg
                          className="animate-spin h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                      </span>
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Guardar y Publicar
                    </>
                  )}
                </Button>
              )}
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}
