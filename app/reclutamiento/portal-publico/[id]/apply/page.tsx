"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Trash2, Search, X, Upload, CalendarIcon, Edit, Plus } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { format } from "date-fns"
import { es } from "date-fns/locale"

export default function PostulacionPage() {
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()
  const [oferta, setOferta] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [formData, setFormData] = useState({
    // Información Personal
    nombre: "",
    apellidoPaterno: "",
    apellidoMaterno: "",
    sexo: "",
    edad: "",
    fechaNacimiento: null as Date | null,
    pais: "",
    ciudad: "",
    telefono: "",
    email: "",
    linkedinUrl: "",
    cv: null as File | null,
    cartaPresentacion: null as File | null,

    // Añadir estos campos al objeto formData
    estadoCivil: "",
    nacionalidad: "",
    tipoDocumento: "",
    numeroDocumento: "",
    cantidadHijos: "",
    provincia: "",
    municipio: "",
    distrito: "",
    seccion: "",
    sector: "",
    domicilio: "",
    categoriaLicencia: "",
    restriccionesLicencia: "",
    fechaEmisionLicencia: null as Date | null,
    vehiculoPropio: "",

    // Experiencia Laboral
    experiencias: [
      {
        empresa: "",
        puesto: "",
        fechaInicio: null as Date | null,
        fechaFin: null as Date | null,
        trabajaActualmente: false,
        descripcion: "",
        salario: "",
        pais: "",
        ciudad: "",
        direccionWeb: "",
        razonSalida: "",
      },
    ],

    // Referencias
    referencias: [
      {
        nombre: "",
        telefono: "",
        email: "",
        tipoReferencia: "",
        profesion: "",
      },
    ],

    // Certificaciones
    certificaciones: [
      {
        titulo: "",
        institucion: "",
        fechaObtencion: null as Date | null,
        fechaExpiracion: null as Date | null,
        noExpira: false,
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
      resolucionProblemas: "",
      motivacionTrabajo: "",
      proyectosCortoplazo: null,
      adaptacionCambios: null,
      manejoConflictos: "",
      reaccionPlazos: "",
      pruebasSeleccionadas: [] as string[],
    },

    idiomas: [] as string[],
    tecnologias: [] as string[],
    nivelFormativo: "",
    nivelFormativoOficial: "",
  })
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [selectedOption, setSelectedOption] = useState<"manual" | "cv" | null>(null)
  const [cvUploaded, setCvUploaded] = useState(false)
  const [showCertificacionForm, setShowCertificacionForm] = useState(false)

  // Character counters for text areas in step 4
  const [charCounts, setCharCounts] = useState({
    experienciaDesafiante: 0,
    gestionEquipo: 0,
    controlCostos: 0,
  })

  // Estados para la búsqueda de habilidades
  const [searchIdioma, setSearchIdioma] = useState("")
  const [searchHabilidad, setSearchHabilidad] = useState("")
  const [searchTecnologia, setSearchTecnologia] = useState("")
  const [showIdiomaResults, setShowIdiomaResults] = useState(false)
  const [showHabilidadResults, setShowHabilidadResults] = useState(false)
  const [showTecnologiaResults, setShowTecnologiaResults] = useState(false)

  // Datos de idiomas
  const idiomas = [
    { id: "ingles-avanzado", nombre: "Inglés avanzado" },
    { id: "ingles-intermedio", nombre: "Inglés intermedio" },
    { id: "ingles-basico", nombre: "Inglés básico" },
    { id: "espanol-nativo", nombre: "Español nativo" },
    { id: "espanol-avanzado", nombre: "Español avanzado" },
    { id: "frances-avanzado", nombre: "Francés avanzado" },
    { id: "frances-intermedio", nombre: "Francés intermedio" },
    { id: "frances-basico", nombre: "Francés básico" },
    { id: "aleman-avanzado", nombre: "Alemán avanzado" },
    { id: "aleman-intermedio", nombre: "Alemán intermedio" },
    { id: "aleman-basico", nombre: "Alemán básico" },
    { id: "italiano-avanzado", nombre: "Italiano avanzado" },
    { id: "italiano-intermedio", nombre: "Italiano intermedio" },
    { id: "italiano-basico", nombre: "Italiano básico" },
    { id: "portugues-avanzado", nombre: "Portugués avanzado" },
    { id: "portugues-intermedio", nombre: "Portugués intermedio" },
    { id: "portugues-basico", nombre: "Portugués básico" },
  ]

  // Datos de habilidades (soft skills)
  const habilidades = [
    { id: "comunicacion-efectiva", nombre: "Comunicación Efectiva" },
    { id: "atencion-cliente", nombre: "Atención al cliente" },
    { id: "gestion-personal", nombre: "Gestión de personal" },
    { id: "manejo-conflictos", nombre: "Manejo de conflictos" },
    { id: "liderazgo", nombre: "Liderazgo" },
    { id: "aprendizaje-rapido", nombre: "Aprendizaje rápido" },
    { id: "toma-decisiones", nombre: "Toma de decisiones" },
    { id: "trabajo-equipo", nombre: "Trabajo en equipo" },
    { id: "adaptabilidad", nombre: "Adaptabilidad" },
    { id: "resolucion-problemas", nombre: "Resolución de problemas" },
    { id: "creatividad", nombre: "Creatividad" },
    { id: "pensamiento-critico", nombre: "Pensamiento crítico" },
    { id: "gestion-tiempo", nombre: "Gestión del tiempo" },
    { id: "empatia", nombre: "Empatía" },
    { id: "negociacion", nombre: "Negociación" },
    { id: "persuasion", nombre: "Persuasión" },
    { id: "inteligencia-emocional", nombre: "Inteligencia emocional" },
  ]

  // Datos de habilidades tecnológicas (hard skills)
  const tecnologias = [
    { id: "g-suite", nombre: "G-Suite" },
    { id: "excel-avanzado", nombre: "Excel avanzado" },
    { id: "msproject", nombre: "MsProject" },
    { id: "google-sheets", nombre: "Google Sheets" },
    { id: "google-calendar", nombre: "Google Calendar" },
    { id: "word", nombre: "Microsoft Word" },
    { id: "powerpoint", nombre: "PowerPoint" },
    { id: "photoshop", nombre: "Photoshop" },
    { id: "illustrator", nombre: "Illustrator" },
    { id: "canva", nombre: "Canva" },
    { id: "wordpress", nombre: "WordPress" },
    { id: "redes-sociales", nombre: "Redes Sociales" },
    { id: "sap", nombre: "SAP" },
    { id: "salesforce", nombre: "Salesforce" },
    { id: "tableau", nombre: "Tableau" },
    { id: "power-bi", nombre: "Power BI" },
    { id: "sql", nombre: "SQL" },
  ]

  // Fetch job offer data
  useEffect(() => {
    const fetchOferta = async () => {
      try {
        // Simulating API call
        setTimeout(() => {
          setOferta({
            id: params.id,
            puesto: "Chef Ejecutivo",
            empresa: "Hotel Luxury Resort & Spa",
            ubicacion: "Punta Cana, República Dominicana",
            descripcion: "Buscamos un Chef Ejecutivo con experiencia en hoteles de lujo...",
            requisitos: [
              "Experiencia mínima de 5 años en posiciones similares",
              "Dominio de cocina internacional y mediterránea",
              "Capacidad para liderar equipos de más de 20 personas",
              "Inglés avanzado",
            ],
            beneficios: [
              "Salario competitivo",
              "Seguro médico internacional",
              "Alojamiento incluido",
              "Bonos por desempeño",
            ],
          })
          setIsLoading(false)
        }, 1000)
      } catch (error) {
        console.error("Error fetching job offer:", error)
        toast({
          title: "Error",
          description: "No se pudo cargar la información de la oferta",
          variant: "destructive",
        })
        setIsLoading(false)
      }
    }

    fetchOferta()
  }, [params.id, toast])

  const totalSteps = 4
  const progressPercentage = (step / totalSteps) * 100

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1)
      window.scrollTo(0, 0)
    } else {
      handleSubmit()
    }
  }

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1)
      window.scrollTo(0, 0)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)

    try {
      // Simulating API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      console.log("Datos del formulario:", formData)
      setIsSubmitted(true)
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
    router.push(`/reclutamiento/portal-publico/${params.id}`)
  }

  const handleFileChange = (event: any, fieldName: string) => {
    const file = event.target.files?.[0]
    if (file) {
      setFormData({ ...formData, [fieldName]: file })

      if (fieldName === "cv") {
        setCvUploaded(true)

        // Simular la extracción de datos del CV
        setTimeout(() => {
          setFormData({
            ...formData,
            cv: file,
            nombre: "Carlos",
            apellidoPaterno: "Rodríguez",
            apellidoMaterno: "Méndez",
            sexo: "masculino",
            edad: "35",
            pais: "republica-dominicana",
            ciudad: "Santo Domingo",
            telefono: "809-555-1234",
            email: "carlos.rodriguez@ejemplo.com",
            linkedinUrl: "https://linkedin.com/in/carlosrodriguez",
          })

          toast({
            title: "CV cargado con éxito",
            description: "Hemos extraído la información de tu CV automáticamente",
          })
        }, 1500)
      }
    }
  }

  // Import all the rendering logic from the PostulacionWizard component
  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="mb-8">
              <h2 className="text-lg font-semibold mb-4">Opciones para completar tu postulación</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Opción 1: CV */}
                <div
                  className={`border rounded-md p-4 hover:border-blue-500 cursor-pointer transition-colors ${selectedOption === "cv" ? "border-blue-500 bg-blue-50 dark:bg-blue-950/20" : ""}`}
                  onClick={() => {
                    setSelectedOption("cv")
                  }}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-green-100 rounded-full p-2 w-10 h-10 flex items-center justify-center">
                      <Upload className="h-5 w-5 text-green-600" />
                    </div>
                    <h3 className="font-medium mb-2">Cargar CV</h3>
                    <p className="text-sm text-muted-foreground">
                      Sube tu CV y completaremos el formulario automáticamente
                    </p>
                  </div>
                </div>

                {/* Opción 2: Manual */}
                <div
                  className={`border rounded-md p-4 hover:border-blue-500 cursor-pointer transition-colors ${selectedOption === "manual" ? "border-blue-500 bg-blue-50 dark:bg-blue-950/20" : ""}`}
                  onClick={() => setSelectedOption("manual")}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-green-100 rounded-full p-2 w-10 h-10 flex items-center justify-center">
                      <Edit className="h-5 w-5 text-green-600" />
                    </div>
                    <h3 className="font-medium mb-2">Llenar manualmente</h3>
                    <p className="text-sm text-muted-foreground">
                      Completa el formulario paso a paso con tu información
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {selectedOption === "cv" && (
              <div className="mt-6">
                <div className="border rounded-md p-6">
                  <h3 className="text-lg font-semibold mb-4">
                    Curriculum Vitae (CV) <span className="text-red-500">*</span>
                  </h3>

                  <div className="border-2 border-dashed rounded-md p-6 text-center">
                    {/* Se oculta el icono con fondo verde */}
                    {/*
                    <div className="bg-green-100 rounded-full p-2 w-12 h-12 flex items-center justify-center mx-auto mb-3">
                      <Upload className="h-6 w-6 text-green-600" />
                    </div>
                    */}
                    <p className="text-base mb-2">Arrastra y suelta tu CV aquí o</p>
                    <Input
                      id="cv"
                      type="file"
                      className="hidden"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => handleFileChange(e, "cv")}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      className="mt-2"
                      onClick={() => document.getElementById("cv")?.click()}
                    >
                      <Upload className="h-4 w-4 mr-2 text-green-600" />
                      Seleccionar archivo
                    </Button>
                    <p className="text-xs text-muted-foreground mt-3">Formatos permitidos: PDF, DOC, DOCX (Máx. 1MB)</p>
                    {formData.cv && (
                      <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-md">
                        <p className="text-sm font-medium text-green-600 dark:text-green-400 flex items-center justify-center">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 mr-2"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {formData.cv.name}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Eliminado el bloque de código que muestra la sección "Adjuntar Documentos" cuando cvUploaded es true */}

            {((selectedOption === "cv" && cvUploaded) || selectedOption === "manual") && (
              <>
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold">Información Personal</h2>
                    {selectedOption === "cv" && cvUploaded && (
                      <p className="text-sm text-green-600 font-medium">Datos autocompletados desde tu CV</p>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="linkedinUrl" className="font-medium">
                        URL de perfil de LinkedIn
                      </Label>
                      <Input
                        id="linkedinUrl"
                        name="linkedinUrl"
                        type="url"
                        value={formData.linkedinUrl}
                        onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                        placeholder="https://linkedin.com/in/tunombre"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="nombre" className="font-medium">
                          Nombre <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="nombre"
                          name="nombre"
                          value={formData.nombre}
                          onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                          placeholder="Ej: Juan Carlos"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="apellidoPaterno" className="font-medium">
                          Apellido Paterno <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="apellidoPaterno"
                          name="apellidoPaterno"
                          value={formData.apellidoPaterno}
                          onChange={(e) => setFormData({ ...formData, apellidoPaterno: e.target.value })}
                          placeholder="Ej: Rodríguez"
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
                          onChange={(e) => setFormData({ ...formData, apellidoMaterno: e.target.value })}
                          placeholder="Ej: Méndez"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="fechaNacimiento" className="font-medium">
                          Fecha de Nacimiento <span className="text-red-500">*</span>
                        </Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button variant="outline" className="w-full justify-start text-left font-normal">
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {formData.fechaNacimiento ? (
                                format(formData.fechaNacimiento, "dd/MM/yyyy", { locale: es })
                              ) : (
                                <span className="text-muted-foreground">Seleccionar fecha</span>
                              )}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar
                              mode="single"
                              selected={formData.fechaNacimiento || undefined}
                              onSelect={(date) => setFormData({ ...formData, fechaNacimiento: date })}
                              initialFocus
                              locale={es}
                              disabled={(date) => date > new Date()}
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="sexo" className="font-medium">
                          Sexo <span className="text-red-500">*</span>
                        </Label>
                        <Select
                          value={formData.sexo}
                          onValueChange={(value) => setFormData({ ...formData, sexo: value })}
                        >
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
                          onChange={(e) => setFormData({ ...formData, edad: e.target.value })}
                          placeholder="Ej: 35"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="pais" className="font-medium">
                          País <span className="text-red-500">*</span>
                        </Label>
                        <Select
                          value={formData.pais}
                          onValueChange={(value) => setFormData({ ...formData, pais: value })}
                        >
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
                        <Input
                          id="ciudad"
                          name="ciudad"
                          value={formData.ciudad}
                          onChange={(e) => setFormData({ ...formData, ciudad: e.target.value })}
                          placeholder="Ej: Santo Domingo"
                          required
                        />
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
                          onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                          placeholder="Ej: 809-555-1234"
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
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="Ej: nombre@ejemplo.com"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="estadoCivil" className="font-medium">
                          Estado civil
                        </Label>
                        <Select
                          value={formData.estadoCivil || ""}
                          onValueChange={(value) => setFormData({ ...formData, estadoCivil: value })}
                        >
                          <SelectTrigger id="estadoCivil">
                            <SelectValue placeholder="Seleccionar" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="soltero">Soltero/a</SelectItem>
                            <SelectItem value="casado">Casado/a</SelectItem>
                            <SelectItem value="divorciado">Divorciado/a</SelectItem>
                            <SelectItem value="viudo">Viudo/a</SelectItem>
                            <SelectItem value="unionLibre">Unión libre</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="nacionalidad" className="font-medium">
                          Nacionalidad
                        </Label>
                        <Select
                          value={formData.nacionalidad || ""}
                          onValueChange={(value) => setFormData({ ...formData, nacionalidad: value })}
                        >
                          <SelectTrigger id="nacionalidad">
                            <SelectValue placeholder="Seleccionar" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="dominicana">Dominicana</SelectItem>
                            <SelectItem value="estadounidense">Estadounidense</SelectItem>
                            <SelectItem value="espanola">Española</SelectItem>
                            <SelectItem value="mexicana">Mexicana</SelectItem>
                            <SelectItem value="colombiana">Colombiana</SelectItem>
                            <SelectItem value="otra">Otra</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="tipoDocumento" className="font-medium">
                          Tipo de Documento
                        </Label>
                        <Select
                          value={formData.tipoDocumento || ""}
                          onValueChange={(value) => setFormData({ ...formData, tipoDocumento: value })}
                        >
                          <SelectTrigger id="tipoDocumento">
                            <SelectValue placeholder="Seleccionar" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="cedula">Cédula</SelectItem>
                            <SelectItem value="pasaporte">Pasaporte</SelectItem>
                            <SelectItem value="licencia">Licencia</SelectItem>
                            <SelectItem value="otro">Otro</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="numeroDocumento" className="font-medium">
                          Nº de documento <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="numeroDocumento"
                          name="numeroDocumento"
                          value={formData.numeroDocumento || ""}
                          onChange={(e) => setFormData({ ...formData, numeroDocumento: e.target.value })}
                          placeholder="Ej: 001-1234567-8"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="cantidadHijos" className="font-medium">
                          Cantidad de hijos
                        </Label>
                        <Input
                          id="cantidadHijos"
                          name="cantidadHijos"
                          type="number"
                          min="0"
                          value={formData.cantidadHijos || "0"}
                          onChange={(e) => setFormData({ ...formData, cantidadHijos: e.target.value })}
                          placeholder="Ej: 2"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sección de Dirección de Residencia */}
                <div className="mt-6">
                  <h2 className="text-lg font-semibold mb-4">Dirección de Residencia</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="provincia" className="font-medium">
                        Provincia
                      </Label>
                      <Select
                        value={formData.provincia || ""}
                        onValueChange={(value) => setFormData({ ...formData, provincia: value })}
                      >
                        <SelectTrigger id="provincia">
                          <SelectValue placeholder="Seleccionar provincia" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="santodomingo">Santo Domingo</SelectItem>
                          <SelectItem value="santiago">Santiago</SelectItem>
                          <SelectItem value="puertoPlata">Puerto Plata</SelectItem>
                          <SelectItem value="laRomana">La Romana</SelectItem>
                          <SelectItem value="samana">Samaná</SelectItem>
                          <SelectItem value="otra">Otra</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="municipio" className="font-medium">
                        Municipio
                      </Label>
                      <Select
                        value={formData.municipio || ""}
                        onValueChange={(value) => setFormData({ ...formData, municipio: value })}
                      >
                        <SelectTrigger id="municipio">
                          <SelectValue placeholder="Seleccionar municipio" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="distritoNacional">Distrito Nacional</SelectItem>
                          <SelectItem value="santodomingooeste">Santo Domingo Oeste</SelectItem>
                          <SelectItem value="santodomingonorte">Santo Domingo Norte</SelectItem>
                          <SelectItem value="santodomingosur">Santo Domingo Sur</SelectItem>
                          <SelectItem value="otro">Otro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="distrito" className="font-medium">
                        Distrito
                      </Label>
                      <Select
                        value={formData.distrito || ""}
                        onValueChange={(value) => setFormData({ ...formData, distrito: value })}
                      >
                        <SelectTrigger id="distrito">
                          <SelectValue placeholder="Seleccionar distrito" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="distrito1">Distrito 1</SelectItem>
                          <SelectItem value="distrito2">Distrito 2</SelectItem>
                          <SelectItem value="distrito3">Distrito 3</SelectItem>
                          <SelectItem value="otro">Otro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="seccion" className="font-medium">
                        Sección
                      </Label>
                      <Select
                        value={formData.seccion || ""}
                        onValueChange={(value) => setFormData({ ...formData, seccion: value })}
                      >
                        <SelectTrigger id="seccion">
                          <SelectValue placeholder="Seleccionar sección" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="seccion1">Sección 1</SelectItem>
                          <SelectItem value="seccion2">Sección 2</SelectItem>
                          <SelectItem value="seccion3">Sección 3</SelectItem>
                          <SelectItem value="otra">Otra</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="sector" className="font-medium">
                        Sector
                      </Label>
                      <Select
                        value={formData.sector || ""}
                        onValueChange={(value) => setFormData({ ...formData, sector: value })}
                      >
                        <SelectTrigger id="sector">
                          <SelectValue placeholder="Seleccionar sector" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="piantini">Piantini</SelectItem>
                          <SelectItem value="naco">Naco</SelectItem>
                          <SelectItem value="gazcue">Gazcue</SelectItem>
                          <SelectItem value="zonaColonial">Zona Colonial</SelectItem>
                          <SelectItem value="otro">Otro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="domicilio" className="font-medium">
                        Domicilio
                      </Label>
                      <Input
                        id="domicilio"
                        name="domicilio"
                        value={formData.domicilio || ""}
                        onChange={(e) => setFormData({ ...formData, domicilio: e.target.value })}
                        placeholder="Ej: Calle Principal #123, Apto. 4B"
                      />
                    </div>
                  </div>
                </div>

                {/* Sección de Licencia de Conducir */}
                <div className="mt-6">
                  <h2 className="text-lg font-semibold mb-4">Licencia de Conducir</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="categoriaLicencia" className="font-medium">
                        Categoría
                      </Label>
                      <Select
                        value={formData.categoriaLicencia || ""}
                        onValueChange={(value) => setFormData({ ...formData, categoriaLicencia: value })}
                      >
                        <SelectTrigger id="categoriaLicencia">
                          <SelectValue placeholder="Seleccionar categoría" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="noposee">No poseo licencia</SelectItem>
                          <SelectItem value="categoria01">Categoría 01</SelectItem>
                          <SelectItem value="categoria02">Categoría 02</SelectItem>
                          <SelectItem value="categoria03">Categoría 03</SelectItem>
                          <SelectItem value="categoria04">Categoría 04</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="restriccionesLicencia" className="font-medium">
                        Restricciones
                      </Label>
                      <Input
                        id="restriccionesLicencia"
                        name="restriccionesLicencia"
                        value={formData.restriccionesLicencia || ""}
                        onChange={(e) => setFormData({ ...formData, restriccionesLicencia: e.target.value })}
                        placeholder="Ej: Lentes, solo de día, etc."
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fechaEmisionLicencia" className="font-medium">
                        Fecha de emisión
                      </Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full justify-start text-left font-normal">
                            <CalendarIcon className="h-4 w-4 mr-2" />
                            {formData.fechaEmisionLicencia ? (
                              format(formData.fechaEmisionLicencia, "dd/MM/yyyy", { locale: es })
                            ) : (
                              <span className="text-muted-foreground">Seleccionar fecha</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={formData.fechaEmisionLicencia || undefined}
                            onSelect={(date) => setFormData({ ...formData, fechaEmisionLicencia: date })}
                            initialFocus
                            locale={es}
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="vehiculoPropio" className="font-medium">
                        ¿Posee vehículo propio?
                      </Label>
                      <Select
                        value={formData.vehiculoPropio || ""}
                        onValueChange={(value) => setFormData({ ...formData, vehiculoPropio: value })}
                      >
                        <SelectTrigger id="vehiculoPropio">
                          <SelectValue placeholder="Seleccionar" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="si">Sí</SelectItem>
                          <SelectItem value="no">No</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {selectedOption === "manual" && (
                  <div className="mt-6">
                    <h2 className="text-lg font-semibold mb-4">Adjuntar Documentos</h2>
                    <div className="space-y-2">
                      <Label htmlFor="cv-manual" className="font-medium">
                        Curriculum Vitae (CV) <span className="text-red-500">*</span>
                      </Label>
                      <div className="border-2 border-dashed rounded-md p-6 text-center">
                        <p className="text-sm text-muted-foreground mb-2">Arrastra y suelta tu CV aquí o</p>
                        <Input
                          id="cv-manual"
                          type="file"
                          className="hidden"
                          accept=".pdf"
                          onChange={(e) => handleFileChange(e, "cv")}
                        />
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => document.getElementById("cv-manual")?.click()}
                        >
                          <Upload className="h-4 w-4 mr-2 text-green-600" />
                          Seleccionar archivo
                        </Button>
                        <p className="text-xs text-muted-foreground mt-2">Formatos permitidos: PDF (Máx. 1MB)</p>
                        {formData.cv && <p className="text-sm font-medium mt-2 text-green-600">{formData.cv.name}</p>}
                      </div>
                    </div>

                    <div className="mt-4 space-y-2">
                      <Label htmlFor="cartaPresentacion" className="font-medium">
                        Carta de Presentación (Cover Letter)
                      </Label>
                      <div className="border-2 border-dashed rounded-md p-6 text-center">
                        <p className="text-sm text-muted-foreground mb-2">Arrastra y suelta tu carta aquí o</p>
                        <Input
                          id="cartaPresentacion"
                          type="file"
                          className="hidden"
                          accept=".pdf"
                          onChange={(e) => handleFileChange(e, "cartaPresentacion")}
                        />
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => document.getElementById("cartaPresentacion")?.click()}
                        >
                          <Upload className="h-4 w-4 mr-2 text-green-600" />
                          Seleccionar archivo
                        </Button>
                        <p className="text-xs text-muted-foreground mt-2">Formatos permitidos: PDF (Máx. 1MB)</p>
                        {formData.cartaPresentacion && (
                          <p className="text-sm font-medium mt-2 text-green-600">{formData.cartaPresentacion.name}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold mb-4">Experiencia Laboral</h2>

            {formData.experiencias.map((experiencia, index) => (
              <div key={index} className="border rounded-md p-4 mb-4">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-medium">Experiencia {index + 1}</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20"
                    onClick={() => handleEliminarExperiencia(index)}
                  >
                    <Trash2 className="h-4 w-4 mr-1" />
                    Eliminar
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="space-y-2">
                    <Label htmlFor={`empresa-${index}`} className="font-medium">
                      Empresa <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id={`empresa-${index}`}
                      value={experiencia.empresa}
                      onChange={(e) => handleExperienciaChange(index, "empresa", e.target.value)}
                      placeholder="Ej: Hotel Luxury Resort & Spa"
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
                      placeholder="Ej: Chef Ejecutivo"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`salario-${index}`} className="font-medium">
                      Salario
                    </Label>
                    <Input
                      id={`salario-${index}`}
                      value={experiencia.salario || ""}
                      onChange={(e) => handleExperienciaChange(index, "salario", e.target.value)}
                      placeholder="Ej: 50,000 DOP"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`pais-${index}`} className="font-medium">
                      País
                    </Label>
                    <Input
                      id={`pais-${index}`}
                      value={experiencia.pais || ""}
                      onChange={(e) => handleExperienciaChange(index, "pais", e.target.value)}
                      placeholder="Ej: República Dominicana"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`ciudad-${index}`} className="font-medium">
                      Ciudad
                    </Label>
                    <Input
                      id={`ciudad-${index}`}
                      value={experiencia.ciudad || ""}
                      onChange={(e) => handleExperienciaChange(index, "ciudad", e.target.value)}
                      placeholder="Ej: Santo Domingo"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`direccionWeb-${index}`} className="font-medium">
                      Dirección web
                    </Label>
                    <Input
                      id={`direccionWeb-${index}`}
                      type="url"
                      value={experiencia.direccionWeb || ""}
                      onChange={(e) => handleExperienciaChange(index, "direccionWeb", e.target.value)}
                      placeholder="Ej: https://www.empresa.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`fechaInicio-${index}`} className="font-medium">
                      Fecha de inicio <span className="text-red-500">*</span>
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left font-normal">
                          <CalendarIcon className="h-4 w-4 mr-2" />
                          {experiencia.fechaInicio ? (
                            format(experiencia.fechaInicio, "dd/MM/yyyy", { locale: es })
                          ) : (
                            <span className="text-muted-foreground">Seleccionar fecha</span>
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
                            <CalendarIcon className="h-4 w-4 mr-2" />
                            {experiencia.fechaFin ? (
                              format(experiencia.fechaFin, "dd/MM/yyyy", { locale: es })
                            ) : (
                              <span className="text-muted-foreground">Seleccionar fecha</span>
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
                    placeholder="Describe tus principales responsabilidades y logros en este puesto"
                    required
                  />
                </div>

                <div className="space-y-2 mt-4">
                  <Label htmlFor={`razonSalida-${index}`} className="font-medium">
                    Razón de la salida
                  </Label>
                  <Textarea
                    id={`razonSalida-${index}`}
                    value={experiencia.razonSalida || ""}
                    onChange={(e) => handleExperienciaChange(index, "razonSalida", e.target.value)}
                    rows={3}
                    placeholder="Explique brevemente la razón por la que dejó este empleo"
                  />
                </div>
              </div>
            ))}

            <Button type="button" variant="outline" onClick={addExperiencia} className="flex items-center">
              <span className="mr-1">+</span> Añadir otra experiencia
            </Button>

            {/* Sección de Referencias */}
            <div className="mt-8">
              <h2 className="text-lg font-semibold mb-4">Referencias</h2>

              {formData.referencias.map((referencia, index) => (
                <div key={index} className="border rounded-md p-4 mb-4">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-medium">Referencia {index + 1}</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20"
                      onClick={() => handleEliminarReferencia(index)}
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Eliminar
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor={`refNombre-${index}`} className="font-medium">
                        Nombre
                      </Label>
                      <Input
                        id={`refNombre-${index}`}
                        value={referencia.nombre}
                        onChange={(e) => handleReferenciaChange(index, "nombre", e.target.value)}
                        placeholder="Ej: María Rodríguez"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`refTelefono-${index}`} className="font-medium">
                        Teléfono
                      </Label>
                      <Input
                        id={`refTelefono-${index}`}
                        value={referencia.telefono}
                        onChange={(e) => handleReferenciaChange(index, "telefono", e.target.value)}
                        placeholder="Ej: 809-555-1234"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`refEmail-${index}`} className="font-medium">
                        Correo electrónico
                      </Label>
                      <Input
                        id={`refEmail-${index}`}
                        type="email"
                        value={referencia.email}
                        onChange={(e) => handleReferenciaChange(index, "email", e.target.value)}
                        placeholder="Ej: maria@ejemplo.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`refTipo-${index}`} className="font-medium">
                        Tipo de referencia
                      </Label>
                      <Select
                        value={referencia.tipoReferencia}
                        onValueChange={(value) => handleReferenciaChange(index, "tipoReferencia", value)}
                      >
                        <SelectTrigger id={`refTipo-${index}`}>
                          <SelectValue placeholder="Seleccionar tipo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="profesional">Profesional</SelectItem>
                          <SelectItem value="personal">Personal</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`refProfesion-${index}`} className="font-medium">
                        Profesión
                      </Label>
                      <Input
                        id={`refProfesion-${index}`}
                        value={referencia.profesion}
                        onChange={(e) => handleReferenciaChange(index, "profesion", e.target.value)}
                        placeholder="Ej: Gerente de Recursos Humanos"
                      />
                    </div>
                  </div>
                </div>
              ))}

              <Button type="button" variant="outline" onClick={addReferencia} className="flex items-center">
                <span className="mr-1">+</span> Añadir otra referencia
              </Button>
            </div>

            {/* Sección de Certificaciones */}
            <div className="mt-8">
              <h2 className="text-lg font-semibold mb-4">Certificaciones</h2>

              {formData.certificaciones.map((certificacion, index) => (
                <div key={index} className="border rounded-md p-4 mb-4">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-medium">Certificación {index + 1}</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20"
                      onClick={() => handleEliminarCertificacion(index)}
                    >
                      <Trash2 className="h-4 w-4 mr-1" />
                      Eliminar
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="space-y-2">
                      <Label htmlFor={`certTitulo-${index}`} className="font-medium">
                        Título <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id={`certTitulo-${index}`}
                        value={certificacion.titulo}
                        onChange={(e) => handleCertificacionChange(index, "titulo", e.target.value)}
                        placeholder="Ej: Certificación en Cocina Internacional"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`certInstitucion-${index}`} className="font-medium">
                        Emitido por <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id={`certInstitucion-${index}`}
                        value={certificacion.institucion}
                        onChange={(e) => handleCertificacionChange(index, "institucion", e.target.value)}
                        placeholder="Ej: Asociación Culinaria Internacional"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`certFechaObtencion-${index}`} className="font-medium">
                        Código certificado <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id={`certFechaObtencion-${index}`}
                        value={certificacion.fechaObtencion ? certificacion.fechaObtencion.toString() : ""}
                        onChange={(e) => handleCertificacionChange(index, "fechaObtencion", e.target.value)}
                        placeholder="Ej: CERT-2023-12345"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor={`certFechaExpiracion-${index}`} className="font-medium">
                        Fecha de emisión <span className="text-red-500">*</span>
                      </Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="w-full justify-start text-left font-normal">
                            <CalendarIcon className="h-4 w-4 mr-2" />
                            {certificacion.fechaExpiracion ? (
                              format(certificacion.fechaExpiracion, "dd/MM/yyyy", { locale: es })
                            ) : (
                              <span className="text-muted-foreground">Seleccionar fecha</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={certificacion.fechaExpiracion || undefined}
                            onSelect={(date) => handleCertificacionChange(index, "fechaExpiracion", date)}
                            initialFocus
                            locale={es}
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`certDescripcion-${index}`} className="font-medium">
                      Descripción
                    </Label>
                    <Textarea
                      id={`certDescripcion-${index}`}
                      value={certificacion.descripcion}
                      onChange={(e) => handleCertificacionChange(index, "descripcion", e.target.value)}
                      rows={3}
                      placeholder="Describe brevemente en qué consiste esta certificación"
                    />
                  </div>
                </div>
              ))}

              <Button type="button" variant="outline" onClick={addCertificacion} className="flex items-center">
                <Plus className="h-4 w-4 mr-1" /> Añadir certificación
              </Button>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold mb-4">Habilidades y Competencias</h2>

            <div className="space-y-6">
              {/* Sección de Nivel Formativo */}
              <div className="space-y-6 mb-8">
                <h3 className="text-lg font-semibold">Nivel Formativo</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="nivelFormativo" className="font-medium">
                      Nivel formativo
                    </Label>
                    <Select
                      value={formData.nivelFormativo || ""}
                      onValueChange={(value) => setFormData({ ...formData, nivelFormativo: value })}
                    >
                      <SelectTrigger id="nivelFormativo">
                        <SelectValue placeholder="Seleccionar nivel" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tecnico">Técnico o curso realizado</SelectItem>
                        <SelectItem value="profesional">Profesional</SelectItem>
                        <SelectItem value="especializado">Especializado</SelectItem>
                        <SelectItem value="autodidacta">Autodidacta</SelectItem>
                        <SelectItem value="otro">Otro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="nivelFormativoOficial" className="font-medium">
                      Nivel formativo oficial
                    </Label>
                    <Select
                      value={formData.nivelFormativoOficial || ""}
                      onValueChange={(value) => setFormData({ ...formData, nivelFormativoOficial: value })}
                    >
                      <SelectTrigger id="nivelFormativoOficial">
                        <SelectValue placeholder="Seleccionar nivel" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ninguno">Ninguno</SelectItem>
                        <SelectItem value="primario">Primario</SelectItem>
                        <SelectItem value="secundario">Secundario</SelectItem>
                        <SelectItem value="universitario">Universitario</SelectItem>
                        <SelectItem value="postuniversitario">Post Universitario</SelectItem>
                        <SelectItem value="maestria">Maestría</SelectItem>
                        <SelectItem value="doctorado">Doctorado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Sección de Idiomas */}
              <div className="space-y-2">
                <h3 className="font-medium">Idiomas</h3>
                <p className="text-sm text-muted-foreground">
                  Selecciona el idioma que domines, demuestra tus habilidades con otras lenguas
                </p>

                <div className="border rounded-md p-4 space-y-3">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Buscar idioma"
                      className="pl-9"
                      value={searchIdioma}
                      onChange={(e) => {
                        setSearchIdioma(e.target.value)
                        if (e.target.value) {
                          setShowIdiomaResults(true)
                        } else {
                          setShowIdiomaResults(false)
                        }
                      }}
                    />
                    {showIdiomaResults && searchIdioma && (
                      <div className="absolute z-10 mt-1 w-full bg-white dark:bg-gray-800 border rounded-md shadow-lg max-h-60 overflow-auto">
                        {idiomas
                          .filter(
                            (idioma) =>
                              idioma.nombre.toLowerCase().includes(searchIdioma.toLowerCase()) &&
                              !formData.idiomas.includes(idioma.id),
                          )
                          .map((idioma) => (
                            <div
                              key={idioma.id}
                              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
                              onClick={() => {
                                handleIdiomaChange(idioma.id, true)
                                setSearchIdioma("")
                                setShowIdiomaResults(false)
                              }}
                            >
                              {idioma.nombre}
                            </div>
                          ))}
                        {idiomas.filter(
                          (idioma) =>
                            idioma.nombre.toLowerCase().includes(searchIdioma.toLowerCase()) &&
                            !formData.idiomas.includes(idioma.id),
                        ).length === 0 && <div className="p-2 text-muted-foreground">No se encontraron resultados</div>}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {formData.idiomas.map((idiomaId) => {
                      const idioma = idiomas.find((i) => i.id === idiomaId)
                      return (
                        <div
                          key={idiomaId}
                          className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100 px-3 py-1 rounded-full text-sm flex items-center"
                        >
                          {idioma?.nombre}
                          <X
                            className="h-3.5 w-3.5 ml-1.5 cursor-pointer"
                            onClick={() => handleIdiomaChange(idiomaId, false)}
                          />
                        </div>
                      )
                    })}
                    {formData.idiomas.length === 0 && (
                      <p className="text-sm text-muted-foreground">No has seleccionado ningún idioma</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Sección de Habilidades (Soft-Skills) */}
              <div className="space-y-2">
                <h3 className="font-medium">Habilidades (Soft-Skills)</h3>
                <p className="text-sm text-muted-foreground">Selecciona las habilidades que más te destacan</p>

                <div className="border rounded-md p-4 space-y-3">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Buscar habilidades"
                      className="pl-9"
                      value={searchHabilidad}
                      onChange={(e) => {
                        setSearchHabilidad(e.target.value)
                        if (e.target.value) {
                          setShowHabilidadResults(true)
                        } else {
                          setShowHabilidadResults(false)
                        }
                      }}
                    />
                    {showHabilidadResults && searchHabilidad && (
                      <div className="absolute z-10 mt-1 w-full bg-white dark:bg-gray-800 border rounded-md shadow-lg max-h-60 overflow-auto">
                        {habilidades
                          .filter(
                            (habilidad) =>
                              habilidad.nombre.toLowerCase().includes(searchHabilidad.toLowerCase()) &&
                              !formData.habilidades.includes(habilidad.id),
                          )
                          .map((habilidad) => (
                            <div
                              key={habilidad.id}
                              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
                              onClick={() => {
                                handleHabilidadChange(habilidad.id, true)
                                setSearchHabilidad("")
                                setShowHabilidadResults(false)
                              }}
                            >
                              {habilidad.nombre}
                            </div>
                          ))}
                        {habilidades.filter(
                          (habilidad) =>
                            habilidad.nombre.toLowerCase().includes(searchHabilidad.toLowerCase()) &&
                            !formData.habilidades.includes(habilidad.id),
                        ).length === 0 && <div className="p-2 text-muted-foreground">No se encontraron resultados</div>}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {formData.habilidades.map((habilidadId) => {
                      const habilidad = habilidades.find((h) => h.id === habilidadId)
                      return (
                        <div
                          key={habilidadId}
                          className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100 px-3 py-1 rounded-full text-sm flex items-center"
                        >
                          {habilidad?.nombre}
                          <X
                            className="h-3.5 w-3.5 ml-1.5 cursor-pointer"
                            onClick={() => handleHabilidadChange(habilidadId, false)}
                          />
                        </div>
                      )
                    })}
                    {formData.habilidades.length === 0 && (
                      <p className="text-sm text-muted-foreground">No has seleccionado ninguna habilidad</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Sección de Habilidades Tecnológicas (Hard-Skills) */}
              <div className="space-y-2">
                <h3 className="font-medium">Habilidades Tecnológicas (Hard-Skills)</h3>
                <p className="text-sm text-muted-foreground">
                  Selecciona las habilidades que más te destacan al usar herramientas tecnológicas
                </p>

                <div className="border rounded-md p-4 space-y-3">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Buscar habilidades tecnológicas"
                      className="pl-9"
                      value={searchTecnologia}
                      onChange={(e) => {
                        setSearchTecnologia(e.target.value)
                        if (e.target.value) {
                          setShowTecnologiaResults(true)
                        } else {
                          setShowTecnologiaResults(false)
                        }
                      }}
                    />
                    {showTecnologiaResults && searchTecnologia && (
                      <div className="absolute z-10 mt-1 w-full bg-white dark:bg-gray-800 border rounded-md shadow-lg max-h-60 overflow-auto">
                        {tecnologias
                          .filter(
                            (tecnologia) =>
                              tecnologia.nombre.toLowerCase().includes(searchTecnologia.toLowerCase()) &&
                              !formData.tecnologias.includes(tecnologia.id),
                          )
                          .map((tecnologia) => (
                            <div
                              key={tecnologia.id}
                              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
                              onClick={() => {
                                handleTecnologiaChange(tecnologia.id, true)
                                setSearchTecnologia("")
                                setShowTecnologiaResults(false)
                              }}
                            >
                              {tecnologia.nombre}
                            </div>
                          ))}
                        {tecnologias.filter(
                          (tecnologia) =>
                            tecnologia.nombre.toLowerCase().includes(searchTecnologia.toLowerCase()) &&
                            !formData.tecnologias.includes(tecnologia.id),
                        ).length === 0 && <div className="p-2 text-muted-foreground">No se encontraron resultados</div>}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {formData.tecnologias.map((tecnologiaId) => {
                      const tecnologia = tecnologias.find((t) => t.id === tecnologiaId)
                      return (
                        <div
                          key={tecnologiaId}
                          className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100 px-3 py-1 rounded-full text-sm flex items-center"
                        >
                          {tecnologia?.nombre}
                          <X
                            className="h-3.5 w-3.5 ml-1.5 cursor-pointer"
                            onClick={() => handleTecnologiaChange(tecnologiaId, false)}
                          />
                        </div>
                      )
                    })}
                    {formData.tecnologias.length === 0 && (
                      <p className="text-sm text-muted-foreground">No has seleccionado ninguna habilidad tecnológica</p>
                    )}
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

              {oferta.puesto.toLowerCase().includes("chef") ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="experienciaDesafiante" className="font-medium">
                      ¿Cuál ha sido tu experiencia más desafiante como Chef y cómo la superaste?
                    </Label>
                    <Textarea
                      id="experienciaDesafiante"
                      value={formData.preguntasEspecificas.experienciaDesafiante}
                      onChange={(e) => {
                        handlePreguntaEspecificaChange("experienciaDesafiante", e.target.value)
                        setCharCounts({
                          ...charCounts,
                          experienciaDesafiante: e.target.value.length,
                        })
                      }}
                      placeholder="Describe tu experiencia..."
                      rows={4}
                      maxLength={2000}
                    />
                    <div className="text-right text-sm text-muted-foreground">
                      {charCounts.experienciaDesafiante}/2000
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gestionEquipo" className="font-medium">
                      ¿Cómo gestionarías un equipo de cocina de más de 20 personas?
                    </Label>
                    <Textarea
                      id="gestionEquipo"
                      value={formData.preguntasEspecificas.gestionEquipo}
                      onChange={(e) => {
                        handlePreguntaEspecificaChange("gestionEquipo", e.target.value)
                        setCharCounts({
                          ...charCounts,
                          gestionEquipo: e.target.value.length,
                        })
                      }}
                      placeholder="Describe tu enfoque..."
                      rows={4}
                      maxLength={2000}
                    />
                    <div className="text-right text-sm text-muted-foreground">{charCounts.gestionEquipo}/2000</div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="controlCostos" className="font-medium">
                      ¿Qué estrategias utilizarías para controlar costos sin sacrificar la calidad?
                    </Label>
                    <Textarea
                      id="controlCostos"
                      value={formData.preguntasEspecificas.controlCostos}
                      onChange={(e) => {
                        handlePreguntaEspecificaChange("controlCostos", e.target.value)
                        setCharCounts({
                          ...charCounts,
                          controlCostos: e.target.value.length,
                        })
                      }}
                      placeholder="Describe tus estrategias..."
                      rows={4}
                      maxLength={2000}
                    />
                    <div className="text-right text-sm text-muted-foreground">{charCounts.controlCostos}/2000</div>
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
                      onChange={(e) => {
                        handlePreguntaEspecificaChange("experienciaDesafiante", e.target.value)
                        setCharCounts({
                          ...charCounts,
                          experienciaDesafiante: e.target.value.length,
                        })
                      }}
                      placeholder="Describe tu experiencia..."
                      rows={4}
                      maxLength={2000}
                    />
                    <div className="text-right text-sm text-muted-foreground">
                      {charCounts.experienciaDesafiante}/2000
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gestionEquipo" className="font-medium">
                      ¿Cómo manejas situaciones de alta presión o estrés en el entorno hotelero?
                    </Label>
                    <Textarea
                      id="gestionEquipo"
                      value={formData.preguntasEspecificas.gestionEquipo}
                      onChange={(e) => {
                        handlePreguntaEspecificaChange("gestionEquipo", e.target.value)
                        setCharCounts({
                          ...charCounts,
                          gestionEquipo: e.target.value.length,
                        })
                      }}
                      placeholder="Describe tu enfoque..."
                      rows={4}
                      maxLength={2000}
                    />
                    <div className="text-right text-sm text-muted-foreground">{charCounts.gestionEquipo}/2000</div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="controlCostos" className="font-medium">
                      ¿Cuál consideras que es tu mayor fortaleza profesional y cómo la aplicarías en este puesto?
                    </Label>
                    <Textarea
                      id="controlCostos"
                      value={formData.preguntasEspecificas.controlCostos}
                      onChange={(e) => {
                        handlePreguntaEspecificaChange("controlCostos", e.target.value)
                        setCharCounts({
                          ...charCounts,
                          controlCostos: e.target.value.length,
                        })
                      }}
                      placeholder="Describe tu respuesta..."
                      rows={4}
                      maxLength={2000}
                    />
                    <div className="text-right text-sm text-muted-foreground">{charCounts.controlCostos}/2000</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const handleExperienciaChange = (index: number, field: string, value: any) => {
    const updatedExperiencias = [...formData.experiencias]
    updatedExperiencias[index] = { ...updatedExperiencias[index], [field]: value }
    setFormData({ ...formData, experiencias: updatedExperiencias })
  }

  const handleEliminarExperiencia = (index: number) => {
    const updatedExperiencias = [...formData.experiencias]
    updatedExperiencias.splice(index, 1)

    // Si no quedan experiencias, añadir una vacía para mantener la estructura
    if (updatedExperiencias.length === 0) {
      updatedExperiencias.push({
        empresa: "",
        puesto: "",
        fechaInicio: null,
        fechaFin: null,
        trabajaActualmente: false,
        descripcion: "",
        salario: "",
        pais: "",
        ciudad: "",
        direccionWeb: "",
        razonSalida: "",
      })
    }

    setFormData({ ...formData, experiencias: updatedExperiencias })

    // Mostrar notificación
    toast({
      title: "Experiencia eliminada",
      description: "La experiencia ha sido eliminada correctamente",
    })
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
          salario: "",
          pais: "",
          ciudad: "",
          direccionWeb: "",
          razonSalida: "",
        },
      ],
    })
  }

  const handleReferenciaChange = (index: number, field: string, value: any) => {
    const updatedReferencias = [...formData.referencias]
    updatedReferencias[index] = { ...updatedReferencias[index], [field]: value }
    setFormData({ ...formData, referencias: updatedReferencias })
  }

  const handleEliminarReferencia = (index: number) => {
    const updatedReferencias = [...formData.referencias]
    updatedReferencias.splice(index, 1)

    // Si no quedan referencias, añadir una vacía para mantener la estructura
    if (updatedReferencias.length === 0) {
      updatedReferencias.push({
        nombre: "",
        telefono: "",
        email: "",
        tipoReferencia: "",
        profesion: "",
      })
    }

    setFormData({ ...formData, referencias: updatedReferencias })

    // Mostrar notificación
    toast({
      title: "Referencia eliminada",
      description: "La referencia ha sido eliminada correctamente",
    })
  }

  const addReferencia = () => {
    setFormData({
      ...formData,
      referencias: [
        ...formData.referencias,
        {
          nombre: "",
          telefono: "",
          email: "",
          tipoReferencia: "",
          profesion: "",
        },
      ],
    })
  }

  const handleCertificacionChange = (index: number, field: string, value: any) => {
    const updatedCertificaciones = [...formData.certificaciones]
    updatedCertificaciones[index] = { ...updatedCertificaciones[index], [field]: value }
    setFormData({ ...formData, certificaciones: updatedCertificaciones })
  }

  const handleEliminarCertificacion = (index: number) => {
    const updatedCertificaciones = [...formData.certificaciones]
    updatedCertificaciones.splice(index, 1)

    // Si no quedan certificaciones, añadir una vacía para mantener la estructura
    if (updatedCertificaciones.length === 0) {
      updatedCertificaciones.push({
        titulo: "",
        institucion: "",
        fechaObtencion: null,
        fechaExpiracion: null,
        noExpira: false,
        descripcion: "",
      })
    }

    setFormData({ ...formData, certificaciones: updatedCertificaciones })

    // Mostrar notificación
    toast({
      title: "Certificación eliminada",
      description: "La certificación ha sido eliminada correctamente",
    })
  }

  const addCertificacion = () => {
    setFormData({
      ...formData,
      certificaciones: [
        ...formData.certificaciones,
        {
          titulo: "",
          institucion: "",
          fechaObtencion: null,
          fechaExpiracion: null,
          noExpira: false,
          descripcion: "",
        },
      ],
    })
  }

  const handleCompetenciaChange = (competencia: string, checked: boolean) => {
    let updatedCompetencias = [...formData.competencias]
    if (checked) {
      updatedCompetencias.push(competencia)
    } else {
      updatedCompetencias = updatedCompetencias.filter((c) => c !== competencia)
    }
    setFormData({ ...formData, competencias: updatedCompetencias })
  }

  const handleIdiomaChange = (idiomaId: string, checked: boolean) => {
    let updatedIdiomas = [...formData.idiomas]
    if (checked) {
      updatedIdiomas.push(idiomaId)
    } else {
      updatedIdiomas = updatedIdiomas.filter((id) => id !== idiomaId)
    }
    setFormData({ ...formData, idiomas: updatedIdiomas })
  }

  const handleHabilidadChange = (habilidadId: string, checked: boolean) => {
    let updatedHabilidades = [...formData.habilidades]
    if (checked) {
      updatedHabilidades.push(habilidadId)
    } else {
      updatedHabilidades = updatedHabilidades.filter((id) => id !== habilidadId)
    }
    setFormData({ ...formData, habilidades: updatedHabilidades })
  }

  const handleTecnologiaChange = (tecnologiaId: string, checked: boolean) => {
    let updatedTecnologias = [...formData.tecnologias]
    if (checked) {
      updatedTecnologias.push(tecnologiaId)
    } else {
      updatedTecnologias = updatedTecnologias.filter((id) => id !== tecnologiaId)
    }
    setFormData({ ...formData, tecnologias: updatedTecnologias })
  }

  const handlePreguntaEspecificaChange = (pregunta: string, value: string) => {
    setFormData({
      ...formData,
      preguntasEspecificas: { ...formData.preguntasEspecificas, [pregunta]: value },
    })
  }

  const handlePsicometricaChange = (pregunta: string, value: any) => {
    setFormData({
      ...formData,
      evaluacionPsicometrica: { ...formData.evaluacionPsicometrica, [pregunta]: value },
    })
  }

  const handleSeleccionPrueba = (pruebaId: string) => {
    const pruebasActuales = formData.evaluacionPsicometrica.pruebasSeleccionadas || []
    let nuevasPruebas

    if (pruebasActuales.includes(pruebaId)) {
      nuevasPruebas = pruebasActuales.filter((id) => id !== pruebaId)
    } else {
      nuevasPruebas = [...pruebasActuales, pruebaId]
    }

    setFormData({
      ...formData,
      evaluacionPsicometrica: {
        ...formData.evaluacionPsicometrica,
        pruebasSeleccionadas: nuevasPruebas,
      },
    })
  }

  if (isLoading) {
    return (
      <div className="container py-8">
        <div className="max-w-3xl mx-auto">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  if (isSubmitted) {
    return (
      <div className="container py-8">
        <div className="max-w-3xl mx-auto">
          <Card className="p-8">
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
                Tu postulación para la posición de {oferta.puesto} ha sido recibida. Te contactaremos pronto.
              </p>
              <p className="text-sm text-muted-foreground mb-6">
                Recibirás un correo electrónico de confirmación con los detalles de tu postulación.
              </p>
              <Button onClick={handleBackToOffer} className="w-[30%] mx-auto">
                Volver a la oferta
              </Button>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-8">
      <div className="max-w-3xl mx-auto">
        <Button
          variant="outline"
          size="sm"
          className="mb-4 flex items-center text-muted-foreground gap-2 px-3 bg-white"
          onClick={handleBackToOffer}
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a la oferta
        </Button>

        <Card className="p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold">Postulación: {oferta.puesto}</h1>
            <p className="text-muted-foreground">
              {oferta.empresa} - {oferta.ubicacion}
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

          {renderStep()}

          {step === 1 && selectedOption === "cv" && cvUploaded && (
            <div className="mt-6 mb-6">
              <h2 className="text-lg font-semibold mb-4">Adjuntar Documentos</h2>
              <div className="space-y-2">
                <Label htmlFor="cartaPresentacion-cv" className="font-medium">
                  Carta de Presentación (Cover Letter)
                </Label>
                <div className="border-2 border-dashed rounded-md p-6 text-center">
                  <p className="text-sm text-muted-foreground mb-2">Arrastra y suelta tu carta aquí o</p>
                  <Input
                    id="cartaPresentacion-cv"
                    type="file"
                    className="hidden"
                    accept=".pdf"
                    onChange={(e) => handleFileChange(e, "cartaPresentacion")}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById("cartaPresentacion-cv")?.click()}
                  >
                    <Upload className="h-4 w-4 mr-2 text-green-600" />
                    Seleccionar archivo
                  </Button>
                  <p className="text-xs text-muted-foreground mt-2">Formatos permitidos: PDF (Máx. 1MB)</p>
                  {formData.cartaPresentacion && (
                    <p className="text-sm font-medium mt-2 text-green-600">{formData.cartaPresentacion.name}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-between mt-6">
            {step > 1 ? (
              <Button type="button" variant="outline" onClick={handlePrevious}>
                Anterior
              </Button>
            ) : (
              <div></div>
            )}

            <Button
              type="button"
              onClick={handleNext}
              disabled={
                isSubmitting ||
                (step === 1 && selectedOption === "cv" && !cvUploaded) ||
                (step === 1 && !selectedOption)
              }
            >
              {step === totalSteps ? (isSubmitting ? "Enviando..." : "Enviar Postulación") : "Siguiente"}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
