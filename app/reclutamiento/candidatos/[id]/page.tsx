"use client"

import { DialogFooter } from "@/components/ui/dialog"

import { useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import {
  ArrowLeft,
  Calendar,
  Download,
  Edit,
  Mail,
  MapPin,
  Phone,
  User,
  Briefcase,
  Building,
  Clock,
  FileText,
  CheckCircle,
  XCircle,
  Brain,
  BarChart,
  PieChart,
  LineChart,
  AlertCircle,
  Plus,
  Video,
  X,
  Award,
} from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toast } from "sonner"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input"

export default function CandidatoDetallePage() {
  const params = useParams()
  const candidatoId = params.id as string
  const [activeTab, setActiveTab] = useState("perfil")

  // Estados para el modal de rechazo
  const [showRejectionModal, setShowRejectionModal] = useState(false)
  const [rejectionReason, setRejectionReason] = useState("")
  const [showConfirmation, setShowConfirmation] = useState(false)

  // Estados para el modal de adjudicación
  const [showAdjudicacionModal, setShowAdjudicacionModal] = useState(false)
  const [showAdjudicacionConfirmation, setShowAdjudicacionConfirmation] = useState(false)

  // Estados para el modal de entrevista
  const [showEntrevistaModal, setShowEntrevistaModal] = useState(false)
  const [entrevistaForm, setEntrevistaForm] = useState({
    modalidad: "presencial",
    fecha: "",
    hora: "",
  })

  const [showEditButton, setShowEditButton] = useState(false)

  const [showCongratulationsPopup, setShowCongratulationsPopup] = useState(false)

  // Estado para el modal de prueba psicométrica
  const [showPruebaPsicometricaModal, setShowPruebaPsicometricaModal] = useState(false)

  // Estado para el modal de confirmación final de prueba psicométrica
  const [showFinalConfirmationModal, setShowFinalConfirmationModal] = useState(false)

  // Datos de ejemplo del candidato
  const candidato = {
    id: candidatoId,
    nombre: "María Rodríguez",
    apellidos: "Rodríguez",
    iniciales: "MR",
    puesto: "Chef Ejecutivo",
    departamento: "Cocina",
    fechaAplicacion: "15/03/2025",
    estado: "En Proceso",
    email: "maria.rodriguez@example.com",
    telefono: "+1 (555) 123-4567",
    ubicacion: "Santo Domingo, República Dominicana",
    experiencia: "5 años",
    educacion: "Licenciatura en Gastronomía",
    habilidades: ["Cocina internacional", "Gestión de equipos", "Planificación de menús", "Control de costos"],
    puntuacion: 85,
    notas: "Candidata con excelente actitud y experiencia relevante en el sector hotelero.",
    datosPersonales:
      {fechaNacimiento: "1990-05-15",
        sexo: "Masculino",
        estadoCivil: "Soltero",
        nacionalidad: "Dominicana",
        tipoDocumento: "Cédula",
        numeroDocumento: "00112233445",
        cantidadHijos: "0",
        telefono: "",
        celular: "+1 809-555-1234",
        email: "juan.perez@example.com",
        profesion: "Profesional de Hotelería y Turismo",
      }
    ,
    direccion:{
       provincia: "Santo Domingo",
      municipio: "Distrito Nacional",
      distrito: "Zona Colonial",
      seccion: "Centro de la ciudad",
      sector: "Ciudad Colonial",
      domicilio: "Calle Las Mercedes #25, Apto 3B",
    },
    experiencias:[
       {
      id: 1,
      empresa: "Hotel Playa Dorada Resort & Spa",
      puesto: "Supervisor de Recepción",
      fechaInicio: "2022-01-15",
      fechaFin: "2023-12-31",
      salario: "65000",
      responsabilidades:
        "Supervisión del personal de recepción. Gestión de reservas y check-in/check-out de huéspedes. Resolución de incidencias y atención personalizada a clientes VIP.",
      pais: "República Dominicana",
      ciudad: "Puerto Plata",
      direccionWeb: "https://playadoradaresort.com",
      razonSalida: "Búsqueda de nuevos desafíos profesionales",
    },
    {
      id: 2,
      empresa: "Caribbean Luxury Hotels",
      puesto: "Recepcionista",
      fechaInicio: "2019-03-10",
      fechaFin: "2021-12-15",
      salario: "45000",
      responsabilidades:
        "Atención al cliente y gestión de reservas. Manejo de sistema de gestión hotelera. Coordinación con departamentos de limpieza y restauración para garantizar la satisfacción del huésped.",
      pais: "República Dominicana",
      ciudad: "Punta Cana",
      direccionWeb: "https://caribbeanluxuryhotels.com",
      razonSalida: "Crecimiento profesional",
    },
    ],
    educations:[
    {
      id: 1,
      titulo: "Licenciatura en Gestión Hotelera",
      institucion: "Universidad Autónoma de Santo Domingo",
      fechaInicio: "2014-09-01",
      fechaFin: "2018-06-30",
      pais: "República Dominicana",
      ciudad: "Santo Domingo",
    },
    {
      id: 2,
      titulo: "Diplomado en Administración de Empresas Turísticas",
      institucion: "Instituto de Turismo y Hotelería",
      fechaInicio: "2019-01-15",
      fechaFin: "2020-12-20",
      pais: "República Dominicana",
      ciudad: "Santo Domingo",
    },
  ],
  referencias:[
    {
      id: 1,
      nombre: "María Rodríguez",
      telefono: "+1 809-555-6789",
      email: "maria.rodriguez@hotelplaya.com",
      tipoReferencia: "Profesional",
      profesion: "Gerente de Operaciones Hoteleras",
    },
    {
      id: 2,
      nombre: "Carlos Méndez",
      telefono: "+1 809-555-4321",
      email: "carlos.mendez@caribbeanhotels.com",
      tipoReferencia: "Profesional",
      profesion: "Director de Alimentos y Bebidas",
    },
  ],
    historial: [
      {
        fecha: "15/03/2025",
        accion: "Aplicación recibida",
        responsable: "Sistema",
      },
      {
        fecha: "16/03/2025",
        accion: "CV revisado",
        responsable: "Carlos Méndez",
      },
      {
        fecha: "18/03/2025",
        accion: "Entrevista programada",
        responsable: "Ana Jiménez",
      },
    ],
    entrevistas: [
      {
        fecha: "20/03/2025",
        hora: "10:00 AM",
        tipo: "Primera entrevista",
        tipoEntrevista: "Técnica",
        duracion: "45 minutos",
        entrevistador: "Ana Jiménez",
        ubicacion: "Sala de reuniones 3, Edificio Principal",
        notas:
          "Preparar preguntas sobre experiencia en gestión de equipos y resolución de conflictos. Revisar portafolio de trabajos anteriores.",
        estado: "Programada",
      },
    ],
    documentos: [
      {
        nombre: "Curriculum Vitae",
        tipo: "PDF",
        fecha: "15/03/2025",
      },
      {
        nombre: "Carta de presentación",
        tipo: "DOCX",
        fecha: "15/03/2025",
      },
      {
        nombre: "Certificado de idiomas",
        tipo: "PDF",
        fecha: "15/03/2025",
      },
    ],
    experienciaLaboral: [
      {
        puesto: "Sous Chef",
        empresa: "Resort Playa Dorada",
        periodo: "Enero 2020 - Presente",
        descripcion: "Responsable de la cocina principal del resort, supervisando un equipo de 15 cocineros.",
      },
      {
        puesto: "Chef de Partida",
        empresa: "Hotel Meliá",
        periodo: "Marzo 2018 - Diciembre 2019",
        descripcion: "Encargado de la sección de cocina caliente, especializado en cocina mediterránea.",
      },
    ],
    educacionDetallada: [
      {
        titulo: "Licenciatura en Gastronomía",
        institucion: "Universidad Gastronómica Internacional",
        periodo: "2014 - 2018",
      },
    ],
    certificaciones: ["Certificación en Cocina Internacional", "Gestión de Cocinas", "Seguridad Alimentaria"],
    pruebaPsicometrica: {
      fecha: "19/03/2025",
      estado: "Completada",
      resultados: {
        liderazgo: 85,
        trabajoEnEquipo: 92,
        resolucionProblemas: 78,
        adaptabilidad: 88,
        comunicacion: 90,
      },
      personalidad: {
        tipo: "ENFJ - El Protagonista",
        descripcion: "Líder carismático y inspirador, con gran capacidad para motivar a los demás.",
      },
      aptitudes: [
        { nombre: "Razonamiento lógico", valor: 82 },
        { nombre: "Creatividad", valor: 95 },
        { nombre: "Organización", valor: 88 },
        { nombre: "Toma de decisiones", valor: 79 },
      ],
      observaciones:
        "Candidata con un perfil muy adecuado para posiciones de liderazgo. Muestra excelentes habilidades de comunicación y trabajo en equipo. Se recomienda considerar para roles que requieran gestión de personal.",
    },
    postulacion: {
      fechaPostulacion: "15/03/2025",
      fechaCierre: "30/03/2025",
      codigoVacante: "VAC-2025-0342",
      nombreVacante: "Chef Ejecutivo - Resort Playa Dorada",
      cantidadCandidatos: 24,
      habilidadesMatch: [
        { nombre: "Cocina internacional", match: true },
        { nombre: "Gestión de equipos", match: true },
        { nombre: "Planificación de menús", match: true },
        { nombre: "Control de costos", match: true },
        { nombre: "Cocina molecular", match: false },
        { nombre: "Pastelería avanzada", match: false },
      ],
      certificacionesMatch: [
        { nombre: "Certificación en Cocina Internacional", match: true },
        { nombre: "Gestión de Cocinas", match: true },
        { nombre: "Seguridad Alimentaria", match: true },
        { nombre: "Sommelier Profesional", match: false },
      ],
      preguntasRespuestas: [
        {
          pregunta: "¿Tiene disponibilidad para trabajar en horario nocturno?",
          respuesta:
            "Sí, tengo total disponibilidad para trabajar en cualquier horario según las necesidades del resort.",
        },
        {
          pregunta: "¿Cuenta con experiencia en gestión de personal?",
          respuesta:
            "Sí, en mi posición actual superviso un equipo de 15 cocineros y en mi experiencia anterior coordinaba un equipo de 8 personas.",
        },
        {
          pregunta: "¿Cuál es su especialidad culinaria?",
          respuesta:
            "Mi especialidad es la cocina mediterránea fusionada con ingredientes locales del Caribe, creando platos innovadores que respetan las tradiciones culinarias.",
        },
      ],
    },
  }

  const getBadgeStyles = (estado: string) => {
    switch (estado) {
      case "Nuevo":
        return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800"
      case "En Proceso":
        return "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-300 dark:border-amber-800"
      case "Entrevistado":
        return "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-800"
      case "Seleccionado":
        return "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800"
      case "Rechazado":
        return "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-300 dark:border-red-800"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700"
    }
  }

  const handleProgramarEntrevista = () => {
    // Inicializar con la fecha de hoy
    const today = new Date()
    const formattedDate = today.toISOString().split("T")[0]

    setEntrevistaForm({
      modalidad: "presencial",
      fecha: formattedDate,
      hora: "10:00",
    })
    setShowEntrevistaModal(true)
  }

  const handleEnviarPruebaPsicometrica = () => {
    setShowPruebaPsicometricaModal(true)
  }

  // Función para mostrar el diálogo de confirmación final
  const handleConfirmPruebaPsicometrica = () => {
    // Mostrar el diálogo de confirmación final
    setShowFinalConfirmationModal(true)
  }

  // Función para confirmar finalmente el envío de la prueba psicométrica
  const handleFinalConfirmPruebaPsicometrica = () => {
    // Aquí iría la lógica para enviar la prueba psicométrica
    console.log(`Enviando prueba psicométrica a ${candidato.nombre}`)

    // Cerrar ambos modales
    setShowPruebaPsicometricaModal(false)
    setShowFinalConfirmationModal(false)

    // Mostrar mensaje de confirmación
    toast.success(`Prueba psicométrica enviada a ${candidato.nombre}`)
  }

  const handleSubmitEntrevista = () => {
    // Aquí iría la lógica para guardar la entrevista
    console.log("Programando entrevista:", entrevistaForm)

    // Cerrar el modal
    setShowEntrevistaModal(false)

    // Mostrar mensaje de confirmación
    toast.success(
      `Entrevista ${entrevistaForm.modalidad} programada para el ${entrevistaForm.fecha} a las ${entrevistaForm.hora}`,
    )
  }

  // Función para abrir el modal de adjudicación
  const handleAdjudicarVacante = () => {
    setShowAdjudicacionModal(true)
  }

  // Función para confirmar la adjudicación
  const handleConfirmAdjudicacion = () => {
    // Aquí iría la lógica para adjudicar la vacante al candidato
    console.log(`Vacante adjudicada a ${candidato.nombre}`)

    // Cerrar el modal
    setShowAdjudicacionModal(false)

    // Mostrar popup de felicitación
    setShowCongratulationsPopup(true)

    // Ocultar popup después de 5 segundos
    setTimeout(() => {
      setShowCongratulationsPopup(false)
    }, 5000)
  }

  // Función para abrir el modal de rechazo
  const handleRechazarCandidato = () => {
    setRejectionReason("")
    setShowRejectionModal(true)
  }

  // Función para confirmar el rechazo
  const handleConfirmRejection = () => {
    // Aquí iría la lógica para rechazar al candidato en la base de datos
    console.log(`Candidato ${candidato.nombre} rechazado por: ${rejectionReason}`)

    // Cerrar el modal
    setShowRejectionModal(false)

    // Mostrar mensaje de confirmación
    setShowConfirmation(true)

    // Ocultar mensaje después de 3 segundos
    setTimeout(() => {
      setShowConfirmation(false)
    }, 3000)
  }

  return (
    <div className="p-6 bg-[#F8F9FC] dark:bg-gray-900 min-h-screen">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2 px-3 bg-white" asChild>
            <Link href="/reclutamiento">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <h1 className="text-2xl font-bold">Detalle del Candidato y Postulación</h1>
        </div>
        <div className="flex items-center gap-2">
          {showEditButton && (
            <Button variant="outline" asChild>
              <Link href={`/reclutamiento/candidatos/editar/${candidatoId}`}>
                <Edit className="mr-2 h-4 w-4" />
                Editar
              </Link>
            </Button>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="flex items-center gap-1 cursor-pointer">
                <Plus className="h-4 w-4" />
                <span>Acciones</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleProgramarEntrevista} className="cursor-pointer">
                <Calendar className="mr-2 h-4 w-4" />
                Programar entrevista
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleEnviarPruebaPsicometrica} className="cursor-pointer">
                <Brain className="mr-2 h-4 w-4" />
                Enviar Prueba Psicométrica
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleAdjudicarVacante} className="text-green-600 cursor-pointer">
                <CheckCircle className="mr-2 h-4 w-4" />
                Adjudicar vacante
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleRechazarCandidato} className="text-red-600 cursor-pointer">
                <XCircle className="mr-2 h-4 w-4" />
                Rechazar candidato
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer">
                <Download className="mr-2 h-4 w-4" />
                Descargar CV
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardContent className="p-6 relative">
              <Badge variant="outline" className={`absolute top-4 right-4 ${getBadgeStyles(candidato.estado)}`}>
                {candidato.estado}
              </Badge>
              <div className="flex flex-col items-center text-center">
                <Avatar className="h-24 w-24 mb-4">
                  <AvatarFallback className="text-2xl bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-200">
                    {candidato.iniciales}
                  </AvatarFallback>
                </Avatar>
                <h2 className="text-xl font-bold">{candidato.nombre}</h2>
                <p className="text-muted-foreground">{candidato.puesto}</p>

                <div className="w-full mt-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm">{candidato.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm">{candidato.telefono}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm">{candidato.ubicacion}</span>
                  </div>
                </div>

                {/* Se ha eliminado la sección de % Match y los campos relacionados */}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Habilidades</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {candidato.habilidades.map((habilidad, index) => (
                  <Badge key={index} variant="secondary">
                    {habilidad}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Certificaciones</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {candidato.certificaciones.map((certificacion, index) => (
                  <Badge key={index} variant="secondary" className="py-1.5">
                    <Award className="h-3.5 w-3.5 mr-1.5" />
                    {certificacion}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Documentos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {candidato.documentos.slice(0, 2).map((documento, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="text-sm font-medium">{documento.nombre}</p>
                        <p className="text-xs text-muted-foreground">
                          {documento.tipo} • {documento.fecha}
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-5 gap-2 mb-4">
              <TabsTrigger value="perfil">Perfil</TabsTrigger>
              <TabsTrigger value="perfilExtendido">Perfil Extendido</TabsTrigger>
              <TabsTrigger value="postulacion">Postulación</TabsTrigger>
              <TabsTrigger value="entrevistas">Entrevista</TabsTrigger>
              <TabsTrigger value="pruebaPsicometrica">Prueba Psicométrica</TabsTrigger>
            </TabsList>
            <TabsContent value="perfil">
              <Card>
                <CardHeader className="flex flex-row justify-between items-start">
                  <div>
                    <CardTitle>Información del Candidato</CardTitle>
                    
                  </div>
                  <div className="flex flex-col items-end">
                    <p className="text-sm font-medium">
                      <span className="text-muted-foreground">Match:</span>{" "}
                      <span
                        className={`text-xl font-bold ${
                          candidato.puntuacion >= 67
                            ? "text-green-600"
                            : candidato.puntuacion >= 34
                              ? "text-amber-600"
                              : "text-red-600"
                        }`}
                      >
                        {candidato.puntuacion}%
                      </span>
                    </p>
                    <div className="w-24 mt-1 bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                      <div
                        className={`h-2 rounded-full ${
                          candidato.puntuacion >= 67
                            ? "bg-green-500"
                            : candidato.puntuacion >= 34
                              ? "bg-amber-500"
                              : "bg-red-500"
                        }`}
                        style={{ width: `${candidato.puntuacion}%` }}
                      ></div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium mb-3">Información Profesional</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Puesto solicitado</p>
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-4 w-4 text-blue-600" />
                          <p className="font-medium">{candidato.puesto}</p>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Departamento</p>
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4 text-blue-600" />
                          <p className="font-medium">{candidato.departamento}</p>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Experiencia</p>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-blue-600" />
                          <p className="font-medium">{candidato.experiencia}</p>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Educación</p>
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-blue-600" />
                          <p className="font-medium">{candidato.educacion}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Separator />
                  <div>
                    <h3 className="text-lg font-medium mb-3">Experiencia Laboral</h3>
                    <div className="space-y-4">
                      {candidato.experienciaLaboral.map((exp, index) => (
                        <div key={index} className="border rounded-lg p-4">
                          <div className="flex flex-col sm:flex-row sm:justify-between mb-2">
                            <div>
                              <h4 className="font-medium text-base">{exp.puesto}</h4>
                              <p className="text-sm text-muted-foreground">{exp.empresa}</p>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1 sm:mt-0">{exp.periodo}</p>
                          </div>
                          <p className="text-sm mt-2">{exp.descripcion}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-lg font-medium mb-3">Educación</h3>
                    <div className="space-y-4">
                      {candidato.educacionDetallada.map((edu, index) => (
                        <div key={index} className="border rounded-lg p-4">
                          <div className="flex flex-col sm:flex-row sm:justify-between mb-2">
                            <div>
                              <h4 className="font-medium text-base">{edu.titulo}</h4>
                              <p className="text-sm text-muted-foreground">{edu.institucion}</p>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1 sm:mt-0">{edu.periodo}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="perfilExtendido">
              <Card>
                <CardHeader className="flex flex-row justify-between items-start">
                  <div>
                    <CardTitle>Información extendida del Candidato</CardTitle>
                    <CardDescription>Detalles completos del perfil del candidato</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Nombre</p>
                    <p className="font-medium">{candidato.nombre}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Apellidos</p>
                    <p className="font-medium">{candidato.apellidos}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Fecha de Nacimiento</p>
                    <p className="font-medium">{candidato.datosPersonales.fechaNacimiento}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Sexo</p>
                    <p className="font-medium">{candidato.datosPersonales.sexo}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Estado Civil</p>
                    <p className="font-medium">{candidato.datosPersonales.estadoCivil}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Nacionalidad</p>
                    <p className="font-medium">{candidato.datosPersonales.nacionalidad}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Tipo de Documento</p>
                    <p className="font-medium">{candidato.datosPersonales.tipoDocumento}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Número de Documento</p>
                    <p className="font-medium">{candidato.datosPersonales.numeroDocumento}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Cantidad de Hijos</p>
                    <p className="font-medium">{candidato.datosPersonales.cantidadHijos}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Teléfono</p>
                    <p className="font-medium">{candidato.datosPersonales.telefono}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Celular</p>
                    <p className="font-medium">{candidato.datosPersonales.celular}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Correo Electrónico</p>
                    <p className="font-medium">{candidato.datosPersonales.email}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">Profesión</p>
                    <p className="font-medium">{candidato.datosPersonales.profesion}</p>
                  </div>
                </div>

                  <Separator />
                  <h3 className="text-lg font-medium mb-3">Dirección de Residencia</h3> 
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Provincia</p>
                      <p className="font-medium">{candidato.direccion.provincia}</p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Municipio</p>
                      <p className="font-medium">{candidato.direccion.municipio}</p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Distrito</p>
                      <p className="font-medium">{candidato.direccion.distrito}</p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Sección</p>
                      <p className="font-medium">{candidato.direccion.seccion}</p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Sector</p>
                      <p className="font-medium">{candidato.direccion.sector}</p>
                    </div>

                    <div className="space-y-1 md:col-span-3">
                      <p className="text-sm text-muted-foreground">Domicilio</p>
                      <p className="font-medium">{candidato.direccion.domicilio}</p>
                    </div>
                  </div>


                  <Separator />

                 
                  <h3 className="text-lg font-medium mb-3">Experiencia Laboral</h3> 
                  <div className="grid gap-2">
                    {candidato.experiencias.map((exp) => (
                      <div key={exp.id} className="border rounded-md p-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Empresa</p>
                            <p className="font-medium">{exp.empresa}</p>
                          </div>

                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Fecha de inicio</p>
                            <p className="font-medium">{exp.fechaInicio}</p>
                          </div>

                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Fecha de salida</p>
                            <p className="font-medium">{exp.fechaFin}</p>
                          </div>

                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Puesto</p>
                            <p className="font-medium">{exp.puesto}</p>
                          </div>

                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Salario</p>
                            <p className="font-medium">{exp.salario}</p>
                          </div>

                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">País</p>
                            <p className="font-medium">{exp.pais}</p>
                          </div>

                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Ciudad</p>
                            <p className="font-medium">{exp.ciudad}</p>
                          </div>

                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Dirección web</p>
                            <p className="font-medium">{exp.direccionWeb}</p>
                          </div>

                          <div className="space-y-1 md:col-span-3">
                            <p className="text-sm text-muted-foreground">Responsabilidades</p>
                            <p className="font-medium whitespace-pre-line">{exp.responsabilidades}</p>
                          </div>

                          <div className="space-y-1 md:col-span-3">
                            <p className="text-sm text-muted-foreground">Razón de salida</p>
                            <p className="font-medium whitespace-pre-line">{exp.razonSalida}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Separator />

                    <h3 className="text-lg font-medium mb-3">Educación</h3>
                  <div className="grid gap-2">
                    {candidato.educations.map((edu) => (
                      <div key={edu.id} className="border rounded-md p-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Título</p>
                            <p className="font-medium">{edu.titulo}</p>
                          </div>

                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Institución</p>
                            <p className="font-medium">{edu.institucion}</p>
                          </div>

                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Fecha de inicio</p>
                            <p className="font-medium">{edu.fechaInicio}</p>
                          </div>

                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Fecha de finalización</p>
                            <p className="font-medium">{edu.fechaFin}</p>
                          </div>

                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">País</p>
                            <p className="font-medium">{edu.pais}</p>
                          </div>

                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Ciudad</p>
                            <p className="font-medium">{edu.ciudad}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator />
                  <h3 className="text-lg font-medium mb-3">Habilidades</h3>
                  <div className="grid gap-2">
                    {candidato.referencias.map((ref) => (
                      <div key={ref.id} className="border rounded-md p-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Nombre</p>
                            <p className="font-medium">{ref.nombre}</p>
                          </div>

                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Teléfono</p>
                            <p className="font-medium">{ref.telefono}</p>
                          </div>

                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Correo electrónico</p>
                            <p className="font-medium">{ref.email}</p>
                          </div>

                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Tipo de referencia</p>
                            <p className="font-medium">{ref.tipoReferencia}</p>
                          </div>

                          <div className="space-y-1">
                            <p className="text-sm text-muted-foreground">Profesión</p>
                            <p className="font-medium">{ref.profesion}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="entrevistas">
              <Card>
                <CardHeader>
                  <CardTitle>Entrevistas</CardTitle>
                  <CardDescription>Historial y programación de entrevistas</CardDescription>
                </CardHeader>
                <CardContent>
                  {candidato.entrevistas.length > 0 ? (
                    <div className="space-y-4">
                      {candidato.entrevistas.map((entrevista, index) => (
                        <div
                          key={index}
                          className="border rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-colors"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <Calendar className="h-5 w-5 text-blue-600" />
                              <h4 className="font-medium">{entrevista.tipo}</h4>
                            </div>
                            <Badge
                              variant="outline"
                              className={
                                entrevista.estado === "Programada"
                                  ? "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800"
                                  : entrevista.estado === "Completada"
                                    ? "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800"
                                    : "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-300 dark:border-amber-800"
                              }
                            >
                              {entrevista.estado}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                            <div>
                              <span className="text-muted-foreground">Fecha:</span> {entrevista.fecha}
                            </div>
                            <div>
                              <span className="text-muted-foreground">Hora:</span> {entrevista.hora}
                            </div>
                            <div>
                              <span className="text-muted-foreground">Tipo de entrevista:</span>{" "}
                              {entrevista.tipoEntrevista}
                            </div>
                            <div>
                              <span className="text-muted-foreground">Duración:</span> {entrevista.duracion}
                            </div>
                            <div>
                              <span className="text-muted-foreground">Entrevistador:</span> {entrevista.entrevistador}
                            </div>
                            <div>
                              <span className="text-muted-foreground">Ubicación:</span> {entrevista.ubicacion}
                            </div>
                            <div className="md:col-span-2 mt-2">
                              <span className="text-muted-foreground">Notas:</span>
                              <p className="mt-1">{entrevista.notas}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Calendar className="h-12 w-12 mx-auto mb-3 opacity-20" />
                      <p>No hay entrevistas programadas</p>
                      <Button variant="outline" className="mt-4" onClick={handleProgramarEntrevista}>
                        <Calendar className="mr-2 h-4 w-4" />
                        Programar entrevista
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="pruebaPsicometrica">
              <Card>
                <CardHeader>
                  <CardTitle>Prueba Psicométrica</CardTitle>
                  <CardDescription>Resultados de la evaluación psicométrica del candidato</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                    <div>
                      <p className="text-sm text-muted-foreground">Fecha de realización</p>
                      <p className="font-medium">{candidato.pruebaPsicometrica.fecha}</p>
                    </div>
                    <Badge
                      variant="outline"
                      className="bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800 mt-2 sm:mt-0"
                    >
                      {candidato.pruebaPsicometrica.estado}
                    </Badge>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-lg font-medium mb-4 flex items-center">
                      <Brain className="h-5 w-5 mr-2 text-blue-600" />
                      Perfil de Personalidad
                    </h3>
                    <div className="border rounded-lg p-4 bg-slate-50 dark:bg-slate-900/50">
                      <h4 className="font-medium text-base mb-2">{candidato.pruebaPsicometrica.personalidad.tipo}</h4>
                      <p className="text-sm">{candidato.pruebaPsicometrica.personalidad.descripcion}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-4 flex items-center">
                      <BarChart className="h-5 w-5 mr-2 text-blue-600" />
                      Competencias
                    </h3>
                    <div className="space-y-4">
                      {Object.entries(candidato.pruebaPsicometrica.resultados).map(([key, value], index) => {
                        const label = key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())
                        return (
                          <div key={index} className="space-y-1">
                            <div className="flex justify-between items-center">
                              <p className="text-sm font-medium">{label}</p>
                              <p className="text-sm font-medium">{value}%</p>
                            </div>
                            <Progress value={value} className="h-2" />
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-4 flex items-center">
                      <PieChart className="h-5 w-5 mr-2 text-blue-600" />
                      Aptitudes
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {candidato.pruebaPsicometrica.aptitudes.map((aptitud, index) => (
                        <div key={index} className="border rounded-lg p-3">
                          <p className="text-sm font-medium mb-1">{aptitud.nombre}</p>
                          <div className="flex items-center gap-2">
                            <Progress value={aptitud.valor} className="h-2 flex-1" />
                            <span className="text-sm font-medium w-8 text-right">{aptitud.valor}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-lg font-medium mb-3 flex items-center">
                      <LineChart className="h-5 w-5 mr-2 text-blue-600" />
                      Observaciones
                    </h3>
                    <div className="border rounded-lg p-4 bg-slate-50 dark:bg-slate-900/50">
                      <p className="text-sm">{candidato.pruebaPsicometrica.observaciones}</p>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Resultado Wonderlic
                    </Button>
                    <Button variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Resultado 16PF
                    </Button>
                    <Button variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Resultado Int. Emocional
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="postulacion">
              <Card>
                <CardHeader>
                  <CardTitle>Información de Postulación</CardTitle>
                  <CardDescription>Detalles de la vacante y la aplicación del candidato</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Fecha de postulación</p>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-blue-600" />
                        <p className="font-medium">{candidato.postulacion.fechaPostulacion}</p>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Fecha de cierre</p>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-blue-600" />
                        <p className="font-medium">{candidato.postulacion.fechaCierre}</p>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Código de vacante</p>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-blue-600" />
                        <p className="font-medium">{candidato.postulacion.codigoVacante}</p>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">Candidatos postulados</p>
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-blue-600" />
                        <p className="font-medium">{candidato.postulacion.cantidadCandidatos}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Vacante</p>
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-blue-600" />
                      <p className="font-medium">{candidato.postulacion.nombreVacante}</p>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-lg font-medium mb-3">Habilidades requeridas</h3>
                    <div className="flex flex-wrap gap-2">
                      {candidato.postulacion.habilidadesMatch.map((habilidad, index) => (
                        <Badge
                          key={index}
                          variant={habilidad.match ? "default" : "outline"}
                          className={
                            habilidad.match
                              ? "bg-green-100 text-green-800 hover:bg-green-200 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800"
                              : ""
                          }
                        >
                          {habilidad.match && <CheckCircle className="h-3.5 w-3.5 mr-1.5" />}
                          {!habilidad.match && <XCircle className="h-3.5 w-3.5 mr-1.5 text-gray-400" />}
                          {habilidad.nombre}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-3">Certificaciones requeridas</h3>
                    <div className="flex flex-wrap gap-2">
                      {candidato.postulacion.certificacionesMatch.map((certificacion, index) => (
                        <Badge
                          key={index}
                          variant={certificacion.match ? "default" : "outline"}
                          className={
                            certificacion.match
                              ? "bg-green-100 text-green-800 hover:bg-green-200 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800 py-1.5"
                              : "py-1.5"
                          }
                        >
                          <Award className="h-3.5 w-3.5 mr-1.5" />
                          {certificacion.nombre}
                          {certificacion.match && <CheckCircle className="h-3.5 w-3.5 ml-1.5 text-green-600" />}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-lg font-medium mb-3">Preguntas de la oferta</h3>
                    <div className="space-y-4">
                      {candidato.postulacion.preguntasRespuestas.map((item, index) => (
                        <div key={index} className="border rounded-lg p-4">
                          <p className="font-medium text-base mb-2">{item.pregunta}</p>
                          <p className="text-sm">{item.respuesta}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Modal de confirmación de rechazo */}
      <Dialog open={showRejectionModal} onOpenChange={setShowRejectionModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Rechazar candidato</DialogTitle>
            <DialogDescription>
              Estás a punto de rechazar a {candidato.nombre} para el puesto de {candidato.puesto}. Por favor, selecciona
              el motivo del rechazo.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Select value={rejectionReason} onValueChange={setRejectionReason}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Selecciona un motivo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="no_requisitos">No cumple con los requisitos</SelectItem>
                <SelectItem value="falta_experiencia">Falta de experiencia</SelectItem>
                <SelectItem value="falta_habilidades">Falta de habilidades técnicas</SelectItem>
                <SelectItem value="no_cultura">No se ajusta a la cultura de la empresa</SelectItem>
                <SelectItem value="mejor_candidato">Se seleccionó un mejor candidato</SelectItem>
                <SelectItem value="expectativas_salariales">Expectativas salariales fuera de rango</SelectItem>
                <SelectItem value="otro">Otro motivo</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRejectionModal(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={handleConfirmRejection} disabled={!rejectionReason}>
              Confirmar rechazo
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal de confirmación de adjudicación */}
      <Dialog open={showAdjudicacionModal} onOpenChange={setShowAdjudicacionModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Adjudicar vacante</DialogTitle>
            <DialogDescription>
              Estás a punto de adjudicar la vacante de {candidato.puesto} a {candidato.nombre}. Esta acción iniciará el
              proceso de contratación.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setShowAdjudicacionModal(false)}>
              Cancelar
            </Button>
            <Button variant="default" className="bg-green-600 hover:bg-green-700" onClick={handleConfirmAdjudicacion}>
              Confirmar adjudicación
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Mensaje de confirmación de rechazo */}
      {showConfirmation && (
        <Alert className="fixed bottom-4 right-4 w-96 border-red-500 bg-red-50 text-red-800 shadow-lg animate-in slide-in-from-right">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Candidato rechazado</AlertTitle>
          <AlertDescription>{candidato.nombre} ha sido rechazado correctamente.</AlertDescription>
        </Alert>
      )}

      {/* Popup de felicitación */}
      <Dialog open={showCongratulationsPopup} onOpenChange={setShowCongratulationsPopup}>
        <DialogContent className="sm:max-w-md text-center">
          <div className="py-10 px-4 flex flex-col items-center">
            <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
            <DialogTitle className="text-2xl mb-2">¡Buen trabajo!</DialogTitle>
            <DialogDescription className="text-lg">
              Felicitaciones por adjudicar la vacante de {candidato.puesto} a {candidato.nombre}.
              <br />
              <br />
              El proceso de contratación ha sido iniciado.
            </DialogDescription>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 px-3 bg-white"
              onClick={() => setShowCongratulationsPopup(false)}
            >
              Continuar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* Mensaje de confirmación de adjudicación */}
      {/* {showAdjudicacionConfirmation && (
        <Alert className="fixed bottom-4 right-4 w-96 border-green-500 bg-green-50 text-green-800 shadow-lg animate-in slide-in-from-right">
          <CheckCircle className="h-4 w-4" />
          <AlertTitle>Vacante adjudicada</AlertTitle>
          <AlertDescription>La vacante ha sido adjudicada a {candidato.nombre} correctamente.</AlertDescription>
        </Alert>
      )} */}

      {/* Modal para programar entrevista */}
      <Dialog open={showEntrevistaModal} onOpenChange={setShowEntrevistaModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Programar entrevista</DialogTitle>
            <DialogDescription>
              Programa una entrevista con {candidato.nombre} para el puesto de {candidato.puesto}.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>Modalidad de entrevista</Label>
              <RadioGroup
                value={entrevistaForm.modalidad}
                onValueChange={(value) => setEntrevistaForm({ ...entrevistaForm, modalidad: value })}
                className="flex space-x-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="presencial" id="presencial" />
                  <Label htmlFor="presencial" className="flex items-center">
                    <MapPin className="mr-1 h-4 w-4 text-gray-500" />
                    Presencial
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="virtual" id="virtual" />
                  <Label htmlFor="virtual" className="flex items-center">
                    <Video className="mr-1 h-4 w-4 text-gray-500" />
                    Virtual
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fecha">Fecha</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                  <Input
                    id="fecha"
                    type="date"
                    value={entrevistaForm.fecha}
                    onChange={(e) => setEntrevistaForm({ ...entrevistaForm, fecha: e.target.value })}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="hora">Hora</Label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                  <Input
                    id="hora"
                    type="time"
                    value={entrevistaForm.hora}
                    onChange={(e) => setEntrevistaForm({ ...entrevistaForm, hora: e.target.value })}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEntrevistaModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSubmitEntrevista}>Programar entrevista</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* Modal para enviar prueba psicométrica */}
      <Dialog open={showPruebaPsicometricaModal} onOpenChange={setShowPruebaPsicometricaModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Enviar Prueba Psicométrica</DialogTitle>
            <DialogDescription>
              Se enviará una notificación a {candidato.nombre} para que realice la prueba psicométrica. El candidato
              recibirá un correo electrónico con las instrucciones y el enlace para acceder a la prueba.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setShowPruebaPsicometricaModal(false)}>
              Cancelar
            </Button>
            <Button onClick={handleConfirmPruebaPsicometrica}>Enviar Prueba</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* Modal de confirmación final para enviar prueba psicométrica */}
      <Dialog open={showFinalConfirmationModal} onOpenChange={setShowFinalConfirmationModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-xl">Confirmación de envío</DialogTitle>
            <button
              className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
              onClick={() => setShowFinalConfirmationModal(false)}
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Cerrar</span>
            </button>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center py-6 px-4 text-center">
            <div className="rounded-full bg-green-100 p-3 mb-4">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <h2 className="text-xl font-semibold text-green-600 mb-2">¡Envío exitoso!</h2>
            <p className="text-gray-600 mb-6">
              La prueba psicométrica ha sido enviada a {candidato.nombre} correctamente.
            </p>
            <Button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              onClick={handleFinalConfirmPruebaPsicometrica}
            >
              Aceptar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
