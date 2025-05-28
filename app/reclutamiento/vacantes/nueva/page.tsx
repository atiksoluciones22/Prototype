"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"


import { Badge } from "@/components/ui/badge";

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
  BadgeCheck,
  Calendar,
  DollarSign,
  Users,
  Globe,
  Plus,
  HelpCircle,
  X,
  Trash2,
  AlertCircle,
  ChevronDown,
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

// Tipo para las preguntas de la oferta
interface PreguntaOferta {
  texto: string
  tipo: "texto" | "numero"
}

// Tipos para el formulario de vacante
interface VacanteFormData {
  titulo: string
  empresa: string
  departamento: string
  pais: string
  ubicacion: string
  ciudad: string
  modalidad: string
  tipoContrato: string
  fechaPublicacion: string
  fechaCierre: string
  descripcion: string
  requisitos: string
  beneficios: string
  salarioMinimo: string
  salarioMaximo: string
  mostrarSalario: boolean
  experiencia: string
  educacion: string
  idiomas: { nombre: string; nivel: string }[] // Cambiar de string[] a objeto con nombre y nivel
  idiomasRequeridos: boolean
  certificaciones: string[]
  certificacionesRequeridas: boolean
  habilidades: string[]
  preguntas: PreguntaOferta[]
  publicarEnPortal: boolean
  pruebaPsicometrica: boolean
  pruebaPsicometricaSeleccionada: string // Nuevo campo para almacenar la prueba seleccionada
  vacantesDisponibles: number
  prioridad: string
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
            {index === 3 && "Preguntas"}
            {index === 4 && "Publicación"}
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

        {formData.mostrarSalario && (formData.salarioMinimo || formData.salarioMaximo) && (
          <div className="mt-4">
            <h4 className="text-sm font-medium mb-2">Salario:</h4>
            <p className="text-sm text-muted-foreground">
              {formData.salarioMinimo && formData.salarioMaximo
                ? `RD$ ${formData.salarioMinimo} - ${formData.salarioMaximo}`
                : formData.salarioMinimo
                  ? `Desde RD$ ${formData.salarioMinimo}`
                  : `Hasta RD$ ${formData.salarioMaximo}`}
            </p>
          </div>
        )}

        {formData.experiencia && (
          <div className="mt-4">
            <h4 className="text-sm font-medium mb-2">Experiencia Requerida:</h4>
            <p className="text-sm text-muted-foreground">{formData.experiencia}</p>
          </div>
        )}

        {formData.educacion && (
          <div className="mt-4">
            <h4 className="text-sm font-medium mb-2">Nivel de Educación:</h4>
            <p className="text-sm text-muted-foreground">{formData.educacion}</p>
          </div>
        )}

        {formData.idiomas.length > 0 && (
          <div className="mt-4">
            <h4 className="text-sm font-medium mb-2">Idiomas:</h4>
            <div className="flex flex-wrap gap-1">
              {formData.idiomas.map((idioma, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                >
                  {idioma.nombre} - {idioma.nivel}{" "}
                  {formData.idiomasRequeridos && <span className="font-bold">(Requerido)</span>}
                </span>
              ))}
            </div>
          </div>
        )}

        {formData.certificaciones.length > 0 && (
          <div className="mt-4">
            <h4 className="text-sm font-medium mb-2">Certificaciones:</h4>
            <div className="flex flex-wrap gap-1">
              {formData.certificaciones.map((certificacion) => (
                <span
                  key={certificacion}
                  className="px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                >
                  {certificacion} {formData.certificacionesRequeridas && <span className="font-bold">(Requerida)</span>}
                </span>
              ))}
            </div>
          </div>
        )}

        {formData.habilidades.length > 0 && (
          <div className="mt-4">
            <h4 className="text-sm font-medium mb-2">Habilidades Requeridas:</h4>
            <div className="flex flex-wrap gap-1">
              {formData.habilidades.map((habilidad) => (
                <span
                  key={habilidad}
                  className="px-2 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300"
                >
                  {habilidad}
                </span>
              ))}
            </div>
          </div>
        )}

        {formData.preguntas.length > 0 && (
          <div className="mt-4">
            <h4 className="text-sm font-medium mb-2">Preguntas:</h4>
            <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
              {formData.preguntas
                .filter((pregunta) => pregunta.texto.trim())
                .map((pregunta, index) => (
                  <li key={index}>
                    {pregunta.texto} <span className="text-xs text-gray-500">({pregunta.tipo})</span>
                  </li>
                ))}
            </ul>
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
        <h3 className="font-medium mb-3">Consejos para una mejor publicación</h3>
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
  const totalSteps = 5 // Ahora son 5 pasos en lugar de 4
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [touchedFields, setTouchedFields] = useState<Record<string, boolean>>({})
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [idiomaAEliminar, setIdiomaAEliminar] = useState<number | null>(null)
  const [modalEliminarAbierto, setModalEliminarAbierto] = useState(false)
  const [mostrarCertificaciones, setMostrarCertificaciones] = useState(false)
  const certificacionesDropdownRef = useRef<HTMLDivElement>(null)

  // Efecto para cerrar el menú desplegable cuando se hace clic fuera de él
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        mostrarCertificaciones &&
        certificacionesDropdownRef.current &&
        !certificacionesDropdownRef.current.contains(event.target as Node)
      ) {
        setMostrarCertificaciones(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [mostrarCertificaciones])

  // Estado inicial del formulario
  const [formData, setFormData] = useState<VacanteFormData>({
    titulo: "",
    empresa: "",
    departamento: "",
    pais: "",
    ubicacion: "",
    ciudad: "",
    modalidad: "",
    tipoContrato: "",
    fechaPublicacion: new Date().toISOString().split("T")[0], // Fecha actual en formato YYYY-MM-DD
    fechaCierre: "",
    descripcion: "",
    requisitos: "",
    beneficios: "",
    salarioMinimo: "",
    salarioMaximo: "",
    mostrarSalario: false,
    experiencia: "",
    educacion: "",
    idiomas: [], // Ahora será un array de objetos {nombre, nivel}
    idiomasRequeridos: false,
    certificaciones: [],
    certificacionesRequeridas: false,
    habilidades: [],
    preguntas: [
      { texto: "", tipo: "texto" },
      { texto: "", tipo: "texto" },
      { texto: "", tipo: "texto" },
    ],
    publicarEnPortal: true,
    pruebaPsicometrica: false,
    pruebaPsicometricaSeleccionada: "", // Inicializar vacío
    vacantesDisponibles: 1,
    prioridad: "normal",
  })

  const [newHabilidad, setNewHabilidad] = useState("");
  

  // Función para confirmar eliminación de idioma
  const confirmarEliminarIdioma = (index: number) => {
    setIdiomaAEliminar(index)
    setModalEliminarAbierto(true)
  }

  // Función para eliminar idioma después de confirmación
  const eliminarIdioma = () => {
    if (idiomaAEliminar !== null) {
      const nuevosIdiomas = formData.idiomas.filter((_, i) => i !== idiomaAEliminar)
      handleChange("idiomas", nuevosIdiomas)
      setModalEliminarAbierto(false)
      setIdiomaAEliminar(null)
    }
  }

  // Validación de campos requeridos por paso
  const validateStep = (step: number): boolean => {
    switch (step) {
      case 0: // Información Básica
        return Boolean(
          formData.titulo && formData.departamento && formData.ubicacion && formData.modalidad && formData.tipoContrato,
        )
      case 1: // Descripción
        return Boolean(formData.descripcion)
      case 2: // Requisitos
        return Boolean(formData.requisitos)
      case 3: // Preguntas
        return true // No hay campos obligatorios en este paso
      case 4: // Publicación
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

  // Manejar cambios en las preguntas
  const handlePreguntaChange = (index: number, field: keyof PreguntaOferta, value: string) => {
    setFormData((prev) => {
      const nuevasPreguntas = [...prev.preguntas]
      nuevasPreguntas[index] = { ...nuevasPreguntas[index], [field]: value }
      return { ...prev, preguntas: nuevasPreguntas }
    })
  }

  // Añadir una nueva pregunta
  const agregarPregunta = () => {
    setFormData((prev) => ({
      ...prev,
      preguntas: [...prev.preguntas, { texto: "", tipo: "texto" }],
    }))
  }

  // Eliminar una pregunta
  const eliminarPregunta = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      preguntas: prev.preguntas.filter((_, i) => i !== index),
    }))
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
      await new Promise((resolve) => setTimeout(resolve, 1500))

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

  // Manejar cambio de certificación
  const handleCertificacionChange = (certificacion: string, checked: boolean) => {
    if (checked) {
      handleChange("certificaciones", [...formData.certificaciones, certificacion])
    } else {
      handleChange(
        "certificaciones",
        formData.certificaciones.filter((c) => c !== certificacion),
      )
    }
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
    "Finanzas",
    "Tecnología",
    "Seguridad",
    "Eventos",
    "Spa & Wellness",
  ]
  const ubicaciones = [
    "Santo Domingo",
    "Punta Cana",
    "La Romana",
    "Santiago",
    "Puerto Plata",
    "Bávaro",
    "Cap Cana",
    "Juan Dolio",
  ]
  const modalidades = ["Presencial", "Remoto", "Híbrido"]
  const tiposContrato = ["Tiempo completo", "Medio tiempo", "Temporal", "Por proyecto", "Prácticas", "Freelance"]
  const nivelesExperiencia = ["Sin experiencia", "1-2 años", "3-5 años", "6-10 años", "Más de 10 años"]
  const nivelesEducacion = [
    "Educación Básica",
    "Bachillerato",
    "Técnico",
    "Grado Universitario",
    "Postgrado",
    "Maestría",
    "Doctorado",
  ]
  const idiomas = ["Español", "Inglés", "Francés", "Alemán", "Italiano", "Portugués", "Ruso", "Mandarín"]
  const prioridades = [
    { value: "baja", label: "Baja" },
    { value: "normal", label: "Normal" },
    { value: "alta", label: "Alta" },
    { value: "urgente", label: "Urgente" },
  ]

  // Títulos y descripciones de los pasos
  const stepTitles = ["Información", "Descripción", "Detalles", "Preguntas", "Publicación"]

  const stepDescriptions = [
    "Ingrese la información básica de la vacante",
    "Describa la vacante y sus responsabilidades",
    "Especifique los requisitos y beneficios",
    "Añada preguntas para los candidatos",
    "Configure las opciones de publicación",
  ]

  // Iconos para los pasos
  const stepIcons = [
    <Briefcase key="briefcase" className="h-5 w-5 mr-2" />,
    <BadgeCheck key="badge" className="h-5 w-5 mr-2" />,
    <GraduationCap key="graduation" className="h-5 w-5 mr-2" />,
    <HelpCircle key="question" className="h-5 w-5 mr-2" />,
    <Globe key="globe" className="h-5 w-5 mr-2" />,
  ]

  const paises = [
    "República Dominicana",
    "México",
    "Colombia",
    "Panamá",
    "Costa Rica",
    "Puerto Rico",
    "Estados Unidos",
    "España",
  ]

  const certificacionesDisponibles = [
    "HACCP (Seguridad Alimentaria)",
    "Sommelier Certificado",
    "Bartender Profesional",
    "Gestión Hotelera",
    "Servicio al Cliente",
    "Primeros Auxilios",
    "Manipulación de Alimentos",
    "Revenue Management",
    "Certificación en Sistemas PMS",
    "Certificación en Marketing Digital",
    "Certificación en Gestión de Eventos",
  ]

  return (
    <div className="p-6 bg-[#F8F9FC] dark:bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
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
                    <div className="grid grid-cols-2 gap-4">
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

                      <div className="space-y-2">
                        <Label htmlFor="empresa">Empresa</Label>
                        <Input
                          id="empresa"
                          placeholder="Ej. Hotel Playa Dorada"
                          value={formData.empresa}
                          onChange={(e) => handleChange("empresa", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="departamento" className="flex items-center">
                          Departamento/Área <span className="text-red-500 ml-1">*</span>
                        </Label>
                        <Select
                          value={formData.departamento}
                          onValueChange={(value) => handleChange("departamento", value)}
                        >
                          <SelectTrigger
                            id="departamento"
                            className={cn(
                              (touchedFields.departamento || formSubmitted) &&
                                !formData.departamento &&
                                "border-red-300",
                            )}
                            onBlur={() => handleBlur("departamento")}
                          >
                            <SelectValue placeholder="Seleccionar departamento/área" />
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
                        <Label htmlFor="pais">País</Label>
                        <Select value={formData.pais} onValueChange={(value) => handleChange("pais", value)}>
                          <SelectTrigger id="pais">
                            <SelectValue placeholder="Seleccionar país" />
                          </SelectTrigger>
                          <SelectContent>
                            {paises.map((pais) => (
                              <SelectItem key={pais} value={pais}>
                                {pais}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="ubicacion" className="flex items-center">
                          Sucursal <span className="text-red-500 ml-1">*</span>
                        </Label>
                        <Select value={formData.ubicacion} onValueChange={(value) => handleChange("ubicacion", value)}>
                          <SelectTrigger
                            id="ubicacion"
                            className={cn(
                              (touchedFields.ubicacion || formSubmitted) && !formData.ubicacion && "border-red-300",
                            )}
                            onBlur={() => handleBlur("ubicacion")}
                          >
                            <SelectValue placeholder="Seleccionar sucursal" />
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

                      <div className="space-y-2">
                        <Label htmlFor="ciudad">Ciudad</Label>
                        <Input
                          id="ciudad"
                          placeholder="Ej. Santo Domingo"
                          value={formData.ciudad}
                          onChange={(e) => handleChange("ciudad", e.target.value)}
                          list="ciudades-sugeridas"
                        />
                        <datalist id="ciudades-sugeridas">
                          <option value="Santo Domingo" />
                          <option value="Santiago" />
                          <option value="Puerto Plata" />
                          <option value="Punta Cana" />
                          <option value="La Romana" />
                          <option value="Bávaro" />
                          <option value="San Pedro de Macorís" />
                        </datalist>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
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
                              (touchedFields.tipoContrato || formSubmitted) &&
                                !formData.tipoContrato &&
                                "border-red-300",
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

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="departamento" className="flex items-center">
                          Sección<span className="text-red-500 ml-1">*</span>
                        </Label>
                        <Select
                          value={formData.departamento}
                          onValueChange={(value) => handleChange("departamento", value)}
                        >
                          <SelectTrigger
                            id="seccion"
                            className={cn(
                              (touchedFields.departamento || formSubmitted) &&
                                !formData.departamento &&
                                "border-red-300",
                            )}
                            onBlur={() => handleBlur("seccion")}
                          >
                            <SelectValue placeholder="Seleccionar sección" />
                          </SelectTrigger>
                          <SelectContent>
                            
                          </SelectContent>
                        </Select>
                        {(touchedFields.departamento || formSubmitted) && !formData.departamento && (
                          <p className="text-xs text-red-500 mt-1">Este campo es obligatorio</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="pais">Unidad</Label>
                        <Select value={formData.pais} onValueChange={(value) => handleChange("unidad", value)}>
                          <SelectTrigger id="unidad">
                            <SelectValue placeholder="Seleccionar unidad" />
                          </SelectTrigger>
                          <SelectContent>
                           
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fechaPublicacion">Fecha de Publicación</Label>
                        <Input
                          id="fechaPublicacion"
                          type="text"
                          value={new Date().toLocaleDateString()}
                          readOnly
                          className="bg-gray-50 cursor-default"
                          aria-label="Fecha de publicación (solo informativo)"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="fechaCierre">Fecha de Cierre de postulaciones</Label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="fechaCierre"
                            type="date"
                            value={formData.fechaCierre}
                            onChange={(e) => handleChange("fechaCierre", e.target.value)}
                            className="pl-10"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="vacantesDisponibles">Número de Vacantes Disponibles</Label>
                        <div className="relative">
                          <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="vacantesDisponibles"
                            type="number"
                            min="1"
                            value={formData.vacantesDisponibles}
                            onChange={(e) => {
                              const value = e.target.value === "" ? "" : Number.parseInt(e.target.value)
                              handleChange("vacantesDisponibles", value === "" ? "" : value || 1)
                            }}
                            onBlur={(e) => {
                              const value = e.target.value === "" ? 1 : Number.parseInt(e.target.value)
                              handleChange("vacantesDisponibles", value < 1 ? 1 : value)
                            }}
                            className="pl-10"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="vacantesDisponibles">Número máximo de postulantes</Label>
                        <div className="relative">
                          <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="maximoPostulantes"
                            type="number"
                            min="1"
                            value={formData.vacantesDisponibles}
                            onChange={(e) => {
                              const value = e.target.value === "" ? "" : Number.parseInt(e.target.value)
                              handleChange("vacantesDisponibles", value === "" ? "" : value || 1)
                            }}
                            onBlur={(e) => {
                              const value = e.target.value === "" ? 1 : Number.parseInt(e.target.value)
                              handleChange("vacantesDisponibles", value < 1 ? 1 : value)
                            }}
                            className="pl-10"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Paso 2: Descripción */}
                {currentStep === 1 && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="space-y-1">
                        <Label htmlFor="descripcion" className="flex items-center">
                          Descripción de la Vacante <span className="text-red-500 ml-1">*</span>
                        </Label>
                        <p className="text-xs text-muted-foreground">
                          Incluya las principales responsabilidades, tareas diarias y objetivos del puesto.
                        </p>
                      </div>
                      <Textarea
                        id="descripcion"
                        placeholder="Describa las responsabilidades y el rol de la vacante"
                        value={formData.descripcion}
                        onChange={(e) => handleChange("descripcion", e.target.value)}
                        onBlur={() => handleBlur("descripcion")}
                        rows={8}
                        className={cn(
                          (touchedFields.descripcion || formSubmitted) && !formData.descripcion && "border-red-300",
                        )}
                      />
                      {(touchedFields.descripcion || formSubmitted) && !formData.descripcion && (
                        <p className="text-xs text-red-500 mt-1">Este campo es obligatorio</p>
                      )}
                    </div>

                    <div className="p-4 border rounded-md bg-blue-50 dark:bg-blue-950/20">
                      <h3 className="font-medium flex items-center text-blue-800 dark:text-blue-300">
                        <Check className="h-4 w-4 mr-2 text-blue-600" />
                        Consejos para una buena descripción
                      </h3>
                      <ul className="mt-2 space-y-2 text-sm text-blue-700 dark:text-blue-400">
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>Comience con una introducción breve sobre la empresa y el equipo</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>Describa las responsabilidades principales del puesto</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>Explique cómo este rol contribuye a los objetivos de la empresa</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>Mencione las oportunidades de crecimiento y desarrollo profesional</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}

                {/* Paso 3: Requisitos */}
                {currentStep === 2 && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="space-y-1">
                        <Label htmlFor="requisitos" className="flex items-center">
                          Requisitos <span className="text-red-500 ml-1">*</span>
                        </Label>
                        <p className="text-xs text-muted-foreground">
                          Especifique la experiencia, habilidades técnicas y competencias necesarias.
                        </p>
                      </div>
                      <Textarea
                        id="requisitos"
                        name="requisitos"
                        value={formData.requisitos}
                        onChange={(e) => handleChange("requisitos", e.target.value)}
                        onBlur={() => handleBlur("requisitos")}
                        placeholder="Escribe un requisito por línea (presiona Enter). Ej:
Bachiller en Marketing, Comunicaciones o afines
Experiencia mínima de 3 años en puestos similares
Manejo de herramientas de diseño..."
                        rows={5}
                        maxCount={1500}
                        className={cn(
                          (touchedFields.requisitos || formSubmitted) && !formData.requisitos && "border-red-300",
                        )}
                      />
                      {(touchedFields.requisitos || formSubmitted) && !formData.requisitos && (
                        <p className="text-xs text-red-500 mt-1">Este campo es obligatorio</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="space-y-1">
                        <Label htmlFor="beneficios">Beneficios</Label>
                        <p className="text-xs text-muted-foreground">
                          Mencione beneficios como seguro médico, bonos, horario flexible, etc.
                        </p>
                      </div>
                      <Textarea
                        id="beneficios"
                        placeholder="Escribe un beneficio por línea (presiona Enter). Ej:
Ingreso a planilla desde el primer día
Seguro médico EPS cubierto al 80%
Bonos por cumplimiento de objetivos"
                        value={formData.beneficios}
                        onChange={(e) => handleChange("beneficios", e.target.value)}
                        rows={3}
                        maxCount={1500}
                      />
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
                      <Label htmlFor="salario">Rango Salarial</Label>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="relative">
                          <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="salarioMinimo"
                            placeholder="Valor mínimo"
                            value={formData.salarioMinimo}
                            onChange={(e) => handleChange("salarioMinimo", e.target.value)}
                            className="pl-10"
                          />
                        </div>
                        <div className="relative">
                          <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="salarioMaximo"
                            placeholder="Valor máximo"
                            value={formData.salarioMaximo}
                            onChange={(e) => handleChange("salarioMaximo", e.target.value)}
                            className="pl-10"
                          />
                        </div>
                      </div>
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

                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <Label>Idiomas</Label>
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2">
                            <input
                              type="radio"
                              id="idiomas-opcional"
                              name="idiomas-requerido"
                              className="h-4 w-4 text-primary"
                              checked={!formData.idiomasRequeridos}
                              onChange={() => handleChange("idiomasRequeridos", false)}
                            />
                            <label htmlFor="idiomas-opcional" className="text-sm">
                              Opcional
                            </label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input
                              type="radio"
                              id="idiomas-requerido"
                              name="idiomas-requerido"
                              className="h-4 w-4 text-primary"
                              checked={formData.idiomasRequeridos}
                              onChange={() => handleChange("idiomasRequeridos", true)}
                            />
                            <label htmlFor="idiomas-requerido" className="text-sm">
                              Requerido
                            </label>
                          </div>
                        </div>
                      </div>

                      {/* Nuevo selector de idioma con nivel */}
                      <div className="p-4 border rounded-md bg-gray-50 dark:bg-gray-800/50">
                        <div className="flex flex-col space-y-4">
                          {formData.idiomas.map((idioma, index) => (
                            <div key={index} className="flex items-center gap-3">
                              <div className="flex-1">
                                <Label htmlFor={`idioma-${index}`} className="text-xs mb-1 block">
                                  Idioma
                                </Label>
                                <Select
                                  value={idioma.nombre}
                                  onValueChange={(value) => {
                                    const nuevosIdiomas = [...formData.idiomas]
                                    nuevosIdiomas[index] = { ...nuevosIdiomas[index], nombre: value }
                                    handleChange("idiomas", nuevosIdiomas)
                                  }}
                                >
                                  <SelectTrigger id={`idioma-${index}`} className="bg-white">
                                    <SelectValue placeholder="Seleccionar idioma" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {idiomas.map((idioma) => (
                                      <SelectItem key={idioma} value={idioma}>
                                        {idioma}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="flex-1">
                                <Label htmlFor={`nivel-${index}`} className="text-xs mb-1 block">
                                  Nivel
                                </Label>
                                <div className="flex items-center gap-2">
                                  <Select
                                    value={idioma.nivel}
                                    onValueChange={(value) => {
                                      const nuevosIdiomas = [...formData.idiomas]
                                      nuevosIdiomas[index] = { ...nuevosIdiomas[index], nivel: value }
                                      handleChange("idiomas", nuevosIdiomas)
                                    }}
                                  >
                                    <SelectTrigger id={`nivel-${index}`} className="bg-white">
                                      <SelectValue placeholder="Seleccionar nivel" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="básico">Básico</SelectItem>
                                      <SelectItem value="intermedio">Intermedio</SelectItem>
                                      <SelectItem value="avanzado">Avanzado</SelectItem>
                                      <SelectItem value="nativo">Nativo</SelectItem>
                                    </SelectContent>
                                  </Select>
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="h-9 w-9 text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20"
                                    onClick={() => confirmarEliminarIdioma(index)}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                    <span className="sr-only">Eliminar idioma</span>
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))}

                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const nuevosIdiomas = [...formData.idiomas, { nombre: "", nivel: "" }]
                              handleChange("idiomas", nuevosIdiomas)
                            }}
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Añadir idioma
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <Label>Certificaciones</Label>
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                              <input
                                type="radio"
                                id="certificaciones-opcional"
                                name="certificaciones-requerido"
                                className="h-4 w-4 text-primary"
                                checked={!formData.certificacionesRequeridas}
                                onChange={() => handleChange("certificacionesRequeridas", false)}
                              />
                              <label htmlFor="certificaciones-opcional" className="text-sm">
                                Opcional
                              </label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <input
                                type="radio"
                                id="certificaciones-requerido"
                                name="certificaciones-requerido"
                                className="h-4 w-4 text-primary"
                                checked={formData.certificacionesRequeridas}
                                onChange={() => handleChange("certificacionesRequeridas", true)}
                              />
                              <label htmlFor="certificaciones-requerido" className="text-sm">
                                Requerido
                              </label>
                            </div>
                          </div>
                        </div>

                        <div className="relative">
                          <Button
                            type="button"
                            variant="outline"
                            className="w-full justify-between h-auto min-h-[2.5rem] text-left font-normal"
                            onClick={() => setMostrarCertificaciones(!mostrarCertificaciones)}
                          >
                            <span className="truncate">
                              {formData.certificaciones.length > 0
                                ? `${formData.certificaciones.length} certificación(es) seleccionada(s)`
                                : "Seleccionar certificaciones"}
                            </span>
                            <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                          </Button>

                          {mostrarCertificaciones && (
                            <div
                              ref={certificacionesDropdownRef}
                              className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-800 rounded-md border border-gray-200 dark:border-gray-700 shadow-lg max-h-60 overflow-auto certificaciones-dropdown"
                            >
                              <div className="p-2">
                                {certificacionesDisponibles.map((certificacion) => (
                                  <div
                                    key={certificacion}
                                    className="flex items-center space-x-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
                                    onClick={(e) => {
                                      // Evitar que el clic se propague al documento
                                      e.stopPropagation()
                                      handleCertificacionChange(
                                        certificacion,
                                        !formData.certificaciones.includes(certificacion),
                                      )
                                    }}
                                  >
                                    <Checkbox
                                      id={`cert-${certificacion}`}
                                      checked={formData.certificaciones.includes(certificacion)}
                                      onCheckedChange={(checked) => {
                                        handleCertificacionChange(certificacion, !!checked)
                                      }}
                                      onClick={(e) => e.stopPropagation()}
                                    />
                                    <label
                                      htmlFor={`cert-${certificacion}`}
                                      className="text-sm cursor-pointer flex-grow"
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      {certificacion}
                                    </label>
                                  </div>
                                ))}
                              </div>
                              <div className="p-2 border-t border-gray-200 dark:border-gray-700 flex justify-between">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleChange("certificaciones", [])
                                  }}
                                  className="text-xs"
                                >
                                  Limpiar selección
                                </Button>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    setMostrarCertificaciones(false)
                                  }}
                                  className="text-xs"
                                >
                                  Cerrar
                                </Button>
                              </div>
                            </div>
                          )}
                        </div>

                        {formData.certificaciones.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {formData.certificaciones.map((certificacion) => (
                              <span
                                key={certificacion}
                                className="px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200 flex items-center"
                              >
                                {certificacion}
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleChange(
                                      "certificaciones",
                                      formData.certificaciones.filter((c) => c !== certificacion),
                                    )
                                  }
                                  className="ml-1 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                                >
                                  ×
                                </button>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                      <Label htmlFor="habilidades">Habilidades Requeridas</Label>

                      <div className="flex flex-wrap gap-2">
                        {formData.habilidades.map((habilidad, index) => (
                          <Badge
                            key={index}
                            className="bg-blue-100 hover:bg-blue-200 text-blue-700 border-0 py-1.5 px-3 flex items-center gap-1"
                          >
                            {habilidad}
                            <button
                              type="button"
                              onClick={() =>
                                handleChange(
                                  "habilidades",
                                  formData.habilidades.filter((_, i) => i !== index)
                                )
                              }
                            >
                              <X className="w-3 h-3 hover:text-blue-900" />
                            </button>
                          </Badge>
                        ))}
                      </div>

                      <Input
                        id="habilidades"
                        placeholder="Escriba una habilidad y presione Enter"
                        value={newHabilidad}
                        onChange={(e) => setNewHabilidad(e.target.value)}
                        onKeyDown={(e) => {
                          if ((e.key === "Enter" || e.key === ",") && newHabilidad.trim() !== "") {
                            e.preventDefault();
                            const nueva = newHabilidad.trim();
                            if (!formData.habilidades.includes(nueva)) {
                              handleChange("habilidades", [...formData.habilidades, nueva]);
                            }
                            setNewHabilidad("");
                          }
                        }}
                      />
                    </div>
                    </div>
                  </div>
                )}

                {/* Paso 4: Preguntas básicas de la oferta (NUEVO) */}
                {currentStep === 3 && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="space-y-1">
                        <Label>Preguntas básicas de la oferta</Label>
                        <p className="text-xs text-muted-foreground">
                          Añada preguntas que los candidatos deberán responder al postular a esta vacante.
                        </p>
                      </div>

                      {formData.preguntas.map((pregunta, index) => (
                        <div key={index} className="p-4 border rounded-md bg-gray-50 dark:bg-gray-800/50 space-y-3">
                          <div className="flex justify-between items-center">
                            <h3 className="text-sm font-medium">Pregunta {index + 1}</h3>
                            {index > 2 && (
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => eliminarPregunta(index)}
                                className="h-8 w-8 p-0"
                              >
                                <X className="h-4 w-4" />
                                <span className="sr-only">Eliminar pregunta</span>
                              </Button>
                            )}
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                            <div className="md:col-span-3">
                              <Input
                                placeholder={`Pregunta ${index + 1}`}
                                value={pregunta.texto}
                                onChange={(e) => handlePreguntaChange(index, "texto", e.target.value)}
                                className="bg-white"
                              />
                            </div>
                            <div>
                              <Select
                                value={pregunta.tipo}
                                onValueChange={(value) => handlePreguntaChange(index, "tipo", value as "texto" | "numero")}
                              >
                                <SelectTrigger className="bg-white">
                                  <SelectValue placeholder="Tipo" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="texto">Texto</SelectItem>
                                  <SelectItem value="numero">Número</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>
                      ))}

                      <Button type="button" variant="outline" className="mt-4 w-full" onClick={agregarPregunta}>
                        <Plus className="h-4 w-4 mr-2" />
                        Añadir otra pregunta
                      </Button>
                    </div>

                    <div className="p-4 border rounded-md bg-amber-50 dark:bg-amber-950/20">
                      <h3 className="font-medium flex items-center text-amber-800 dark:text-amber-300">
                        <HelpCircle className="h-4 w-4 mr-2 text-amber-600" />
                        Consejos para las preguntas
                      </h3>
                      <ul className="mt-2 space-y-2 text-sm text-amber-700 dark:text-amber-400">
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>Formule preguntas claras y específicas</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>Evite preguntas que puedan responderse con un simple "sí" o "no"</span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>
                            Incluya preguntas sobre disponibilidad, expectativas salariales o experiencia específica
                          </span>
                        </li>
                        <li className="flex items-start">
                          <span className="mr-2">•</span>
                          <span>
                            Use el tipo "número" para preguntas sobre años de experiencia, expectativas salariales, etc.
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}

                {/* Paso 5: Publicación (antes era el paso 4) */}
                {currentStep === 4 && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id="publicarEnPortal"
                            checked={formData.publicarEnPortal}
                            onCheckedChange={(checked) => handleChange("publicarEnPortal", checked)}
                          />
                          <label htmlFor="publicarEnPortal" className="text-sm font-medium leading-none">
                            Publicar en el portal de empleo
                          </label>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          La vacante será visible en el portal público de empleo
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="pruebaPsicometrica"
                              checked={formData.pruebaPsicometrica}
                              onCheckedChange={(checked) => handleChange("pruebaPsicometrica", checked)}
                            />
                            <label htmlFor="pruebaPsicometrica" className="text-sm font-medium leading-none">
                              Requiere prueba psicométrica
                            </label>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Los candidatos deberán completar una prueba psicométrica como parte del proceso
                          </p>
                        </div>

                        {formData.pruebaPsicometrica && (
                          <div className="space-y-2">
  <Label>Elegir prueba psicométrica</Label>
  {[
    { value: "test-wonderlinc", label: "Test Wonderlic" },
    { value: "test-16px", label: "Test 16PF" },
    { value: "test-iteligenciaEmocional", label: "Test Inteligencia Emocional" },
  ].map(({ value, label }) => (
    <div key={value} className="flex items-center space-x-2">
      <input
        type="checkbox"
        id={value}
        value={value}
        checked={formData.pruebaPsicometricaSeleccionada.includes(value)}
        onChange={(e) => {
          const checked = e.target.checked;
          let newSelection = [...formData.pruebaPsicometricaSeleccionada];
          if (checked) {
            newSelection.push(value);
          } else {
            newSelection = newSelection.filter((v) => v !== value);
          }
          handleChange("pruebaPsicometricaSeleccionada", newSelection);
        }}
      />
      <label htmlFor={value} className="cursor-pointer select-none">{label}</label>
    </div>
  ))}
</div>

                        )}
                      </div>
                    </div>

                    <div className="p-4 border rounded-md bg-amber-50 dark:bg-amber-950/20 hidden">
                      <h3 className="font-medium flex items-center">
                        <Check className="h-4 w-4 mr-2 text-amber-600" />
                        Resumen de la Vacante
                      </h3>
                      <div className="mt-2 space-y-2 text-sm">
                        <p>
                          <strong>Título:</strong> {formData.titulo || "No especificado"}
                        </p>
                        <p>
                          <strong>Empresa:</strong> {formData.empresa || "No especificado"}
                        </p>
                        <p>
                          <strong>Departamento/Área:</strong> {formData.departamento || "No especificado"}
                        </p>
                        <p>
                          <strong>País:</strong> {formData.pais || "No especificado"}
                        </p>
                        <p>
                          <strong>Sucursal:</strong> {formData.ubicacion || "No especificado"}
                        </p>
                        <p>
                          <strong>Ciudad:</strong> {formData.ciudad || "No especificado"}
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
                        <p>
                          <strong>Prioridad:</strong>{" "}
                          {prioridades.find((p) => p.value === formData.prioridad)?.label || "Normal"}
                        </p>
                        <p>
                          <strong>Salario:</strong>{" "}
                          {formData.salarioMinimo && formData.salarioMaximo
                            ? `RD$ ${formData.salarioMinimo} - ${formData.salarioMaximo}`
                            : formData.salarioMinimo
                              ? `Desde RD$ ${formData.salarioMinimo}`
                              : formData.salarioMaximo
                                ? `Hasta RD$ ${formData.salarioMaximo}`
                                : "No especificado"}
                        </p>
                        <p>
                          <strong>Preguntas adicionales:</strong>{" "}
                          {formData.preguntas.filter((p) => p.texto.trim()).length > 0
                            ? `${formData.preguntas.filter((p) => p.texto.trim()).length} preguntas`
                            : "Ninguna"}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 border rounded-md p-4">
                      <h3 className="font-medium mb-4">Vista Previa de la Vacante</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Esta vista previa muestra cómo se verá su oferta de trabajo en el portal de empleo. Una vez
                        publicada, podrá editar los detalles o cerrar la oferta en cualquier momento desde el panel de
                        administración de vacantes. Las ofertas cerradas dejarán de recibir postulaciones pero seguirán
                        visibles en su historial.
                      </p>
                      <VacantePreview formData={formData} />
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

          <div className="md:col-span-1">
            <ConsejosCreaciónVacante />

            <Card className="mt-4">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Progreso</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {stepTitles.map((title, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center mr-2 ${
                            index < currentStep
                              ? "bg-green-100 text-green-600"
                              : index === currentStep
                                ? "bg-blue-100 text-blue-600"
                                : "bg-gray-100 text-gray-400"
                          }`}
                        >
                          {index < currentStep ? (
                            <Check className="h-3 w-3" />
                          ) : (
                            <span className="text-xs">{index + 1}</span>
                          )}
                        </div>
                        <span className={`text-sm ${index === currentStep ? "font-medium" : ""}`}>{title}</span>
                      </div>
                      {index < currentStep && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 px-2 text-xs"
                          onClick={() => handleStepClick(index)}
                        >
                          Editar
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Modal de confirmación para eliminar idioma */}
      <Dialog open={modalEliminarAbierto} onOpenChange={setModalEliminarAbierto}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-500" />
              Confirmar eliminación
            </DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea eliminar este idioma? Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-between">
            <Button type="button" variant="outline" onClick={() => setModalEliminarAbierto(false)}>
              Cancelar
            </Button>
            <Button type="button" variant="destructive" onClick={eliminarIdioma}>
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
