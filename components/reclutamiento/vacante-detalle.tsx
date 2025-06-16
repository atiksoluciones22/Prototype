"use client"

import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import {
  Briefcase,
  MapPin,
  Calendar,
  Clock,
  Users,
  Edit,
  Trash,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Check,
  UserSearch,
  Download,
  Copy,
  LayoutGrid,
  List,
  Mail,
  Plus,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  Video,
  Eye,
  FileText,
  X,
} from "lucide-react"
import { GiMoneyStack } from "react-icons/gi"
import { MdBusinessCenter } from "react-icons/md"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

interface VacanteDetalleProps {
  id: string
}

export default function VacanteDetalle({ id }: VacanteDetalleProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [showSuccessDialog, setShowSuccessDialog] = useState(false)
  const [showCloseDialog, setShowCloseDialog] = useState(false)
  const [showReopenDialog, setShowReopenDialog] = useState(false)
  const [showCloseSuccessDialog, setShowCloseSuccessDialog] = useState(false)
  const [showReopenSuccessDialog, setShowReopenSuccessDialog] = useState(false)
  const [showConfirmEnviarPruebaModal, setShowConfirmEnviarPruebaModal] = useState(false)
  const [vacanteEstado, setVacanteEstado] = useState("Activa") // Estado inicial
  const [activeTab, setActiveTab] = useState<
    "candidatos" | "entrevistas" | "pruebas" | "estadisticas" | "seleccionado"
  >("candidatos")
  const [showEntrevistaCompletadaModal, setShowEntrevistaCompletadaModal] = useState(false)
  const [selectedCandidateForInterview, setSelectedCandidateForInterview] = useState<any>(null)
  const [comentariosEntrevista, setComentariosEntrevista] = useState("")
  const [showRechazoModal, setShowRechazoModal] = useState(false)
  const [comentariosRechazo, setComentariosRechazo] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  // Estados adicionales para paginación en otros tabs
  const [currentPageEntrevistas, setCurrentPageEntrevistas] = useState(1)
  const [itemsPerPageEntrevistas, setItemsPerPageEntrevistas] = useState(10)
  const [currentPagePruebas, setCurrentPagePruebas] = useState(1)
  const [itemsPerPagePruebas, setItemsPerPagePruebas] = useState(10)
  const [showResultadosEntrevistaModal, setShowResultadosEntrevistaModal] = useState(false)
  const [showEnviarPruebaModal, setShowEnviarPruebaModal] = useState(false)
  const [showProgramarEntrevistaModal, setShowProgramarEntrevistaModal] = useState(false)
  const [calificacionEntrevista, setCalificacionEntrevista] = useState<string>("")
  const [calificacionResultados, setCalificacionResultados] = useState<string>("Bueno") // Inicializado con "Bueno" para mostrar seleccionado por defecto
  const [entrevistaSeleccionada, setEntrevistaSeleccionada] = useState<any>(null)
  const [enviarPruebaExito, setEnviarPruebaExito] = useState(false)
  const [comentariosEntrevistaLength, setComentariosEntrevistaLength] = useState(0)
  const [comentariosRechazoLength, setComentariosRechazoLength] = useState(0)
  const [showProgramarEntrevistaModalSimple, setShowProgramarEntrevistaModalSimple] = useState(false)
  const [candidatoParaProgramar, setCandidatoParaProgramar] = useState<any>(null)
  const [comentariosResultados, setComentariosResultados] = useState<string>("")
  const [comentariosResultadosLength, setComentariosResultadosLength] = useState(0)
  const [entrevistaModalidad, setEntrevistaModalidad] = useState<"presencial" | "virtual">("presencial")
  const [showAdjudicarVacanteModal, setShowAdjudicarVacanteModal] = useState(false)
  const [candidatoSeleccionado, setCandidatoSeleccionado] = useState<any>(null)
  const [showFinalizarProcesoModal, setShowFinalizarProcesoModal] = useState(false)

  const { toast } = useToast()
  const router = useRouter()

  const candidatosRef = useRef<HTMLDivElement>(null)

  const [viewMode, setViewMode] = useState<"card" | "list">("list")
  const [viewModeEntrevistas, setViewModeEntrevistas] = useState<"card" | "list">("list")
  const [viewModePruebas, setViewModePruebas] = useState<"card" | "list">("list")

  // Update the onAdjudicar function to check if adjudication is allowed for the candidate's status
  const onAdjudicar = (id: string) => {
    const candidato = candidatosData.find((c) => c.id === id)
    if (candidato) {
      // Check if adjudication is allowed for this status
      const allowAdjudication = [
        "Pendiente",
        "CV revisado",
        "Entrevista programada",
        "Entrevista completada",
        "Prueba enviada",
        "Prueba completada",
      ].includes(candidato.estado)

      if (allowAdjudication) {
        setCandidatoSeleccionado(candidato)
        setShowAdjudicarVacanteModal(true)
      } else {
        toast({
          title: "Acción no permitida",
          description: "No se puede adjudicar la vacante a un candidato en estado " + candidato.estado,
          variant: "destructive",
        })
      }
    } else {
      toast({
        title: "Adjudicando vacante",
        description: `Asignando vacante al candidato ID: ${id}`,
      })
    }
  }

  // Update the onProgramar function to check if scheduling is allowed for the candidate's status
  const onProgramar = (id: string) => {
    const candidato = candidatosData.find((c) => c.id === id)
    if (candidato) {
      // Check if scheduling is allowed for this status
      const allowScheduling = ["CV revisado", "Prueba completada"].includes(candidato.estado)

      if (allowScheduling) {
        handleProgramarEntrevistaSimple(candidato)
      } else {
        toast({
          title: "Acción no permitida",
          description: "No se puede programar entrevista para un candidato en estado " + candidato.estado,
          variant: "destructive",
        })
      }
    } else {
      toast({
        title: "Programar entrevista",
        description: `Abriendo calendario para programar entrevista con candidato ID: ${id}`,
      })
    }
  }

  const onRechazar = (id: string) => {
    setSelectedCandidateForInterview(candidatosData.find((c) => c.id === id))
    setShowRechazoModal(true)
  }

  const onVerResultados = (entrevista: any) => {
    setEntrevistaSeleccionada(entrevista)
    setCalificacionResultados(entrevista.calificacion || "Bueno")
    setComentariosResultados(entrevista.comentarios || "")
    setComentariosResultadosLength(entrevista.comentarios?.length || 0)
    setShowResultadosEntrevistaModal(true)
  }

  const onEnviarPrueba = (entrevista: any) => {
    setEntrevistaSeleccionada(entrevista)
    setShowEnviarPruebaModal(true)

    // Simulación de envío de prueba
    setTimeout(() => {
      setEnviarPruebaExito(true)

      // Cerrar el modal después de 2 segundos
      setTimeout(() => {
        setEnviarPruebaExito(false)
        setShowEnviarPruebaModal(false)

        toast({
          title: "Pruebas enviadas con éxito",
          description: "El candidato ha recibido las pruebas asociadas a la vacante.",
        })
      }, 2000)
    }, 1000)
  }

  const confirmarEnviarPrueba = () => {
    // Simulación de envío de prueba
    setTimeout(() => {
      setEnviarPruebaExito(true)

      // Cerrar el modal después de 2 segundos
      setTimeout(() => {
        setEnviarPruebaExito(false)
        setShowEnviarPruebaModal(false)

        toast({
          title: "Pruebas enviadas con éxito",
          description: "El candidato ha recibido las pruebas asociadas a la vacante.",
        })
      }, 2000)
    }, 1000)
  }

  const handleProgramarEntrevista = () => {
    setShowProgramarEntrevistaModal(true)
  }

  const confirmarProgramarEntrevista = () => {
    setShowProgramarEntrevistaModal(false)

    toast({
      title: "Entrevista programada",
      description: "La entrevista ha sido programada correctamente.",
    })
  }

  // Función para determinar el color de la barra de progreso según el porcentaje
  const getMatchBarColor = (percentage: number) => {
    if (percentage >= 70) return "bg-green-500"
    if (percentage >= 40) return "bg-amber-500"
    return "bg-red-500"
  }

  // Datos de candidatos ordenados por porcentaje de match (descendente)
  const candidatosData = [
    {
      id: "1",
      nombre: "Miguel Rodriguez",
      experiencia: 8,
      ultimoEmpleo: "Chef Ejecutivo en Grand Hotel Bávaro",
      estado: "Pendiente",
      match: 95,
      tipoPostulante: "Externo",
      fechaPostulacion: "21/04/2025",
      entrevista: "-",
      pruebaPsicometrica: "-",
      codigo: "0001",
    },
    {
      id: "2",
      nombre: "Laura Sánchez",
      experiencia: 6,
      ultimoEmpleo: "Sous Chef en Royalton Punta Cana",
      estado: "CV revisado",
      match: 92,
      tipoPostulante: "Externo",
      fechaPostulacion: "20/04/2025",
      entrevista: "-",
      pruebaPsicometrica: "-",
      codigo: "",
    },
    {
      id: "3",
      nombre: "Javier Méndez",
      experiencia: 10,
      ultimoEmpleo: "Chef Ejecutivo en Iberostar Bávaro",
      estado: "Prueba completada",
      match: 88,
      tipoPostulante: "Interno",
      fechaPostulacion: "19/04/2025",
      entrevista: "✓",
      pruebaPsicometrica: "1/3",
      codigo: "0002",
    },
    {
      id: "4",
      nombre: "Ana Martínez",
      experiencia: 7,
      ultimoEmpleo: "Chef de Cocina en Excellence Punta Cana",
      estado: "Entrevista programada",
      match: 85,
      tipoPostulante: "Externo",
      fechaPostulacion: "18/04/2025",
      entrevista: "-",
      pruebaPsicometrica: "-",
      codigo: "",
    },
    {
      id: "5",
      nombre: "Carlos Jiménez",
      experiencia: 5,
      ultimoEmpleo: "Sous Chef en Meliá Caribe Beach",
      estado: "CV revisado",
      match: 82,
      tipoPostulante: "Interno",
      fechaPostulacion: "18/04/2025",
      entrevista: "-",
      pruebaPsicometrica: "-",
      codigo: "0045",
    },
    {
      id: "6",
      nombre: "María Pérez",
      experiencia: 9,
      ultimoEmpleo: "Chef Ejecutiva en Barceló Bávaro Palace",
      estado: "Prueba enviada",
      match: 80,
      tipoPostulante: "Externo",
      fechaPostulacion: "17/04/2025",
      entrevista: "-",
      pruebaPsicometrica: "-",
      codigo: "",
    },
    {
      id: "7",
      nombre: "Roberto Gómez",
      experiencia: 4,
      ultimoEmpleo: "Chef de Partida en Hard Rock Hotel",
      estado: "Pendiente",
      match: 78,
      tipoPostulante: "Interno",
      fechaPostulacion: "17/04/2025",
      entrevista: "-",
      pruebaPsicometrica: "-",
      codigo: "0078",
    },
    {
      id: "8",
      nombre: "Sofía Ramírez",
      experiencia: 6,
      ultimoEmpleo: "Chef de Cocina en Paradisus Palma Real",
      estado: "Entrevista completada",
      match: 75,
      tipoPostulante: "Externo",
      fechaPostulacion: "16/04/2025",
      entrevista: "✓",
      pruebaPsicometrica: "2/3",
      codigo: "",
    },
    {
      id: "9",
      nombre: "Eduardo Torres",
      experiencia: 7,
      ultimoEmpleo: "Chef Ejecutivo en Lopesan Costa Bávaro",
      estado: "Prueba enviada",
      match: 72,
      tipoPostulante: "Interno",
      fechaPostulacion: "15/04/2025",
      entrevista: "-",
      pruebaPsicometrica: "-",
      codigo: "",
    },
    {
      id: "10",
      nombre: "Lucía Fernández",
      experiencia: 3,
      ultimoEmpleo: "Sous Chef en Bahía Príncipe",
      estado: "CV revisado",
      match: 68,
      tipoPostulante: "Externo",
      fechaPostulacion: "15/04/2025",
      entrevista: "-",
      pruebaPsicometrica: "-",
      codigo: "",
    },
    {
      id: "11",
      nombre: "Daniel Morales",
      experiencia: 5,
      ultimoEmpleo: "Chef de Partida en Dreams Palm Beach",
      estado: "Pendiente",
      match: 65,
      tipoPostulante: "Interno",
      fechaPostulacion: "14/04/2025",
      entrevista: "-",
      pruebaPsicometrica: "-",
      codigo: "",
    },
    {
      id: "12",
      nombre: "Valentina Díaz",
      experiencia: 4,
      ultimoEmpleo: "Chef de Cocina en Riu Palace Punta Cana",
      estado: "Rechazado",
      match: 60,
      tipoPostulante: "Externo",
      fechaPostulacion: "13/04/2025",
      entrevista: "-",
      pruebaPsicometrica: "-",
      codigo: "",
    },
  ]

  // Datos de ejemplo para entrevistas
  const entrevistasData = [
    {
      id: "1",
      nombre: "Miguel Rodriguez",
      experiencia: 8,
      ultimoEmpleo: "Chef Ejecutivo en Grand Hotel Bávaro",
      match: 95,
      fechaHora: "20/04/2025 10:00",
      modalidad: "Presencial",
      estado: "Entrevista programada",
      comentarios: "",
      tipoPostulante: "Externo",
      calificacion: "",
      fecha: "20/04/2025",
      hora: "10:00 AM",
    },
    {
      id: "3",
      nombre: "Javier Méndez",
      experiencia: 10,
      ultimoEmpleo: "Chef Ejecutivo en Iberostar Bávaro",
      match: 88,
      fechaHora: "18/04/2025 15:30",
      modalidad: "Virtual",
      estado: "Entrevista completada",
      comentarios: "Excelente candidato, amplia experiencia en hoteles de lujo.",
      tipoPostulante: "Interno",
      calificacion: "Bueno",
      fecha: "18/04/2025",
      hora: "3:30 PM",
      codigo: "0002",
    },
    {
      id: "8",
      nombre: "Sofía Ramírez",
      experiencia: 6,
      ultimoEmpleo: "Chef de Cocina en Paradisus Palma Real",
      match: 75,
      fechaHora: "19/04/2025 11:15",
      modalidad: "Presencial",
      estado: "Entrevista completada",
      comentarios: "Buena candidata, pero le falta experiencia en gestión de equipos grandes.",
      tipoPostulante: "Externo",
      calificacion: "Bueno",
      fecha: "19/04/2025",
      hora: "11:15 AM",
    },
    {
      id: "13",
      nombre: "Ricardo Fernández",
      experiencia: 7,
      ultimoEmpleo: "Chef de Cocina en Meliá Punta Cana",
      match: 82,
      fechaHora: "21/04/2025 14:00",
      modalidad: "Virtual",
      estado: "Entrevista programada",
      comentarios: "",
      tipoPostulante: "Interno",
      calificacion: "",
      fecha: "21/04/2025",
      hora: "2:00 PM",
      codigo: "0045",
    },
    {
      id: "14",
      nombre: "Carmen Vega",
      experiencia: 9,
      ultimoEmpleo: "Chef Ejecutiva en Secrets Cap Cana",
      match: 79,
      fechaHora: "22/04/2025 11:30",
      modalidad: "Presencial",
      estado: "Entrevista programada",
      comentarios: "",
      tipoPostulante: "Externo",
      calificacion: "",
      fecha: "22/04/2025",
      hora: "11:30 AM",
    },
  ]

  // Datos de ejemplo para pruebas
  const pruebasData = [
    {
      id: "2",
      nombre: "Laura Sánchez",
      experiencia: 6,
      ultimoEmpleo: "Sous Chef en Royalton Punta Cana",
      match: 92,
      fechaHora: "17/04/2025 09:00",
      estado: "Prueba completada",
      tipoPostulante: "Externo",
    },
    {
      id: "6",
      nombre: "María Pérez",
      experiencia: 9,
      ultimoEmpleo: "Chef Ejecutiva en Barceló Bávaro Palace",
      match: 80,
      fechaHora: "16/04/2025 14:00",
      estado: "Prueba enviada",
      tipoPostulante: "Interno",
    },
    {
      id: "9",
      nombre: "Eduardo Torres",
      experiencia: 7,
      ultimoEmpleo: "Chef Ejecutivo en Lopesan Costa Bávaro",
      match: 72,
      fechaHora: "15/04/2025 10:30",
      estado: "Prueba enviada",
      tipoPostulante: "Externo",
    },
    {
      id: "15",
      nombre: "Alejandro Ruiz",
      experiencia: 8,
      ultimoEmpleo: "Chef de Cocina en Dreams Punta Cana",
      match: 85,
      fechaHora: "18/04/2025 13:00",
      estado: "Prueba completada",
      tipoPostulante: "Interno",
    },
    {
      id: "16",
      nombre: "Patricia Mendoza",
      experiencia: 5,
      ultimoEmpleo: "Sous Chef en Catalonia Bávaro",
      match: 78,
      fechaHora: "19/04/2025 09:30",
      estado: "Prueba enviada",
      tipoPostulante: "Externo",
    },
    {
      id: "17",
      nombre: "Gabriel Ortiz",
      experiencia: 7,
      ultimoEmpleo: "Chef de Partida en Hyatt Ziva Cap Cana",
      match: 81,
      fechaHora: "20/04/2025 11:00",
      estado: "Prueba enviada",
      tipoPostulante: "Interno",
    },
  ]

  // Datos de ejemplo - En una aplicación real, estos datos vendrían de una API
  const vacante = {
    id,
    titulo: "Recepcionista",
    departamento: "Recepción",
    ubicacion: "Punta Cana",
    fechaPublicacion: "15/03/2025",
    fechaCierre: "15/04/2025",
    salario: "RD$ 20,000 - 25,000",
    tipoContrato: "Tiempo completo",
    estado: vacanteEstado, // Usar el estado del componente
    habilidades: ["Inglés Avanzado","Portugués Intermedio","Chino Mandarín Básico", "Atención al Cliente",  "Trabajo en Equipo", "Adaptabilidad", "Resolución de Problemas", "Microsoft Office",],
    candidatos: 12,
    descripcion:
      "Buscamos un recepcionista profesional para nuestro hotel de lujo en Punta Cana. El candidato ideal debe tener excelentes habilidades de comunicación, dominio del inglés y experiencia previa en hoteles.",
    requisitos: [
      "Experiencia mínima de 2 años en posiciones similares",
      "Dominio del inglés (nivel avanzado)",
      "Conocimientos de sistemas de gestión hotelera",
      "Excelentes habilidades de comunicación y servicio al cliente",
      "Disponibilidad para trabajar en turnos rotativos",
    ],
    beneficios: [
      "Salario competitivo",
      "Seguro médico",
      "Bonificaciones por desempeño",
      "Oportunidades de crecimiento profesional",
      "Descuentos en servicios del hotel",
    ],
    candidatosRecientes: [
      {
        id: "1",
        nombre: "Luis Morales",
        iniciales: "LM",
        puesto: "Chef",
        departamento: "Cocina",
        fecha: "17/03/2025",
        estado: "En Proceso",
        email: "luis.morales@example.com",
        telefono: "+1234567891",
      },
      {
        id: "2",
        nombre: "Carlos Jiménez",
        iniciales: "CJ",
        puesto: "Chef",
        departamento: "Cocina",
        fecha: "12/03/2025",
        estado: "En Proceso",
        email: "carlos.jimenez@example.com",
        telefono: "+1234567896",
      },
      {
        id: "3",
        nombre: "María Rodríguez",
        iniciales: "MR",
        puesto: "Recepcionista",
        departamento: "Recepción",
        fecha: "18/03/2025",
        estado: "Nuevo",
        email: "maria.rodriguez@example.com",
        telefono: "+1234567890",
      },
      {
        id: "4",
        nombre: "Ana Martínez",
        iniciales: "AM",
        puesto: "Recepcionista",
        departamento: "Recepción",
        fecha: "16/03/2025",
        estado: "Entrevistado",
        email: "ana.martinez@example.com",
        telefono: "+1234567895",
      },
      {
        id: "5",
        nombre: "Pedro Almonte",
        telefono: "+1234567892",
        iniciales: "PA",
        puesto: "Camarero",
        departamento: "Servicio",
        fecha: "16/03/2025",
        estado: "Entrevistado",
        email: "pedro.almonte@example.com",
      },
      {
        id: "6",
        nombre: "Julia Hernández",
        iniciales: "JH",
        puesto: "Gerente",
        departamento: "Administración",
        fecha: "15/03/2025",
        estado: "Seleccionado",
        email: "julia.hernandez@example.com",
        telefono: "+1234567893",
      },
    ],
  }

  const handleDelete = () => {
    setShowDeleteDialog(true)
  }

  const confirmDelete = () => {
    // Cerrar el diálogo de confirmación
    setShowDeleteDialog(false)

    // Mostrar toast de procesamiento
    toast({
      title: "Procesando",
      description: "Eliminando vacante...",
    })

    // Simular tiempo de procesamiento
    setTimeout(() => {
      // Mostrar diálogo de éxito
      setShowSuccessDialog(true)
    }, 1000)
  }

  const handleSuccessClose = () => {
    setShowSuccessDialog(false)
    // Redirigir al listado de vacantes
    router.push("/reclutamiento/vacantes")
  }

  // Funciones para cerrar vacante
  const handleCloseVacancy = () => {
    setShowCloseDialog(true)
  }

  const confirmCloseVacancy = () => {
    setShowCloseDialog(false)

    toast({
      title: "Procesando",
      description: "Finalizando vacante...",
    })

    setTimeout(() => {
      setVacanteEstado("Finalizada")
      setShowCloseSuccessDialog(true)
    }, 1000)
  }

  const handleCloseSuccessClose = () => {
    setShowCloseSuccessDialog(false)
  }

  // Funciones para reabrir vacante
  const handleReopenVacancy = () => {
    setShowReopenDialog(true)
  }

  const confirmReopenVacancy = () => {
    setShowReopenDialog(false)

    toast({
      title: "Procesando",
      description: "Reabriendo vacante...",
    })

    setTimeout(() => {
      setVacanteEstado("Activa")
      setShowReopenSuccessDialog(true)
    }, 1000)
  }

  const handleReopenSuccessClose = () => {
    setShowReopenSuccessDialog(false)
  }

  const handleViewCandidates = () => {
    toast({
      title: "Desplazando",
      description: "Mostrando lista de candidatos...",
    })

    // Hacer scroll a la sección de candidatos
    if (candidatosRef.current) {
      candidatosRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  const getBadgeStyles = (estado: string) => {
    switch (estado) {
      case "Pendiente":
        return "bg-gray-50 text-gray-700 border-gray-200"
      case "CV revisado":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "Entrevista programada":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "Entrevista completada":
        return "bg-indigo-50 text-indigo-700 border-indigo-200"
      case "Prueba enviada":
        return "bg-purple-50 text-purple-700 border-purple-200"
      case "Prueba completada":
        return "bg-teal-50 text-teal-700 border-teal-200"
      case "Seleccionado":
        return "bg-green-50 text-green-700 border-green-200"
      case "Rechazado":
        return "bg-red-50 text-red-700 border-red-200"
      case "Activa":
        return "bg-green-50 text-green-700 border-green-200"
      case "Finalizada":
        return "bg-red-50 text-red-700 border-red-200"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"
    }
  }

  const getTipoPostulanteBadgeStyles = (tipo: string) => {
    switch (tipo) {
      case "Interno":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "Externo":
        return "bg-purple-50 text-purple-700 border-purple-200"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"
    }
  }

  const getCandidatoBadgeStyles = (estado: string) => {
    switch (estado) {
      case "Nuevo":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "En Proceso":
        return "bg-amber-50 text-amber-700 border-amber-200"
      case "Entrevistado":
        return "bg-purple-50 text-purple-700 border-purple-200"
      case "Seleccionado":
        return "bg-green-50 text-green-700 border-green-200"
      case "Rechazado":
        return "bg-red-50 text-red-700 border-red-200"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"
    }
  }

  // Filtrar candidatos según el tab activo para los subtabs dentro de "Candidatos"
  const filteredCandidatos = candidatosData.filter((candidato) => {
    if (activeTab === "candidatos") {
      // En el tab principal "Candidatos", no aplicamos filtros adicionales
      return true
    }
    return true
  })

  // Paginación para candidatos
  const totalPages = Math.ceil(filteredCandidatos.length / itemsPerPage)
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const paginatedCandidatos = filteredCandidatos.slice(indexOfFirstItem, indexOfLastItem)

  // Paginación para entrevistas
  const totalPagesEntrevistas = Math.ceil(entrevistasData.length / itemsPerPageEntrevistas)
  const indexOfLastItemEntrevistas = currentPageEntrevistas * itemsPerPageEntrevistas
  const indexOfFirstItemEntrevistas = indexOfLastItemEntrevistas - itemsPerPageEntrevistas
  const paginatedEntrevistas = entrevistasData.slice(indexOfFirstItemEntrevistas, indexOfLastItemEntrevistas)

  // Paginación para pruebas
  const totalPagesPruebas = Math.ceil(pruebasData.length / itemsPerPagePruebas)
  const indexOfLastItemPruebas = currentPagePruebas * itemsPerPagePruebas
  const indexOfFirstItemPruebas = indexOfLastItemPruebas - itemsPerPagePruebas
  const paginatedPruebas = pruebasData.slice(indexOfFirstItemPruebas, indexOfLastItemPruebas)

  const handleProgramarEntrevistaSimple = (candidato: any) => {
    setCandidatoParaProgramar(candidato)
    setShowProgramarEntrevistaModalSimple(true)
  }

  const today = new Date().toISOString().split("T")[0]
  const now = new Date().toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit" })

  const confirmarAdjudicacion = () => {
    setShowAdjudicarVacanteModal(false)

    toast({
      title: "Vacante adjudicada",
      description: `La vacante ha sido adjudicada a ${candidatoSeleccionado?.nombre}`,
    })

    // Aquí iría la lógica para actualizar el estado de la vacante y del candidato
    setActiveTab("seleccionado")
  }

  const handleFinalizarProceso = () => {
    setShowFinalizarProcesoModal(true)
  }

  const confirmarFinalizacionProceso = () => {
    setShowFinalizarProcesoModal(false)

    toast({
      title: "Proceso finalizado",
      description: "El proceso de selección ha sido finalizado correctamente.",
    })

    // Aquí iría la lógica para cerrar la vacante y notificar al candidato
    setVacanteEstado("Finalizada")
    router.push("/reclutamiento/vacantes")
  }

  // Dummy function for onContactar
  const onContactar = (id: string) => {
    toast({
      title: "Contactando candidato",
      description: `Enviando correo electrónico al candidato ID: ${id}`,
    })
  }

  // Replace the dropdown menu in the card view with a function that shows only allowed actions
  const renderCandidatoActions = (candidato:any) => {
    const estado = candidato.estado

    return (
      <div className="flex gap-2">
        {/* Contactar - available for all states */}
        <Button
          variant="outline"
          size="sm"
          className="px-3 py-1 h-8 text-sm font-medium"
          onClick={() => onContactar(candidato.id)}
        >
          <Mail className="h-3.5 w-3.5 mr-1" /> Contactar
        </Button>

        {/* Programar - only for CV revisado and Prueba completada */}
        {(estado === "CV revisado" || estado === "Prueba completada") && (
          <Button
            variant="outline"
            size="sm"
            className="px-3 py-1 h-8 text-sm font-medium"
            onClick={() => onProgramar(candidato.id)}
          >
            <Calendar className="h-3.5 w-3.5 mr-1" /> Programar
          </Button>
        )}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
              <Plus className="h-3.5 w-3.5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {/* Rechazar candidato - available for all states except Adjudicado */}
            {estado !== "Adjudicado" && (
              <DropdownMenuItem onClick={() => onRechazar(candidato.id)}>
                <XCircle className="h-4 w-4 mr-2" /> Rechazar candidato
              </DropdownMenuItem>
            )}

            {/* Marcar completada - only for Entrevista programada */}
            {estado === "Entrevista programada" && (
              <DropdownMenuItem
                onClick={() => {
                  setSelectedCandidateForInterview(candidato)
                  setShowEntrevistaCompletadaModal(true)
                }}
              >
                <CheckCircle className="h-4 w-4 mr-2" /> Marcar completada
              </DropdownMenuItem>
            )}

            {/* Enviar prueba - only for Entrevista completada */}
            {estado === "Entrevista completada" && (
              <DropdownMenuItem
                onClick={() => {
                  setEntrevistaSeleccionada(candidato)
                  setShowConfirmEnviarPruebaModal(true)
                }}
              >
                <FileText className="h-4 w-4 mr-2" /> Enviar prueba
              </DropdownMenuItem>
            )}

            {/* Ver resultados entrevista - for Entrevista completada and Adjudicado */}
            {(estado === "Entrevista completada" || estado === "Adjudicado") && (
              <DropdownMenuItem onClick={() => onVerResultados(candidato)}>
                <Eye className="h-4 w-4 mr-2" /> Ver resultados entrevista
              </DropdownMenuItem>
            )}

            {/* Ver resultados prueba - for Prueba completada and Adjudicado */}
            {(estado === "Prueba completada" || estado === "Adjudicado") && (
              <DropdownMenuItem onClick={() => toast({ title: "Ver resultados de prueba" })}>
                <Eye className="h-4 w-4 mr-2" /> Ver resultados prueba
              </DropdownMenuItem>
            )}

            {/* Descargar resultados - for Prueba completada and Adjudicado */}
            {(estado === "Prueba completada" || estado === "Adjudicado") && (
              <DropdownMenuItem onClick={() => toast({ title: "Descargando resultados" })}>
                <Download className="h-4 w-4 mr-2" /> Descargar resultados
              </DropdownMenuItem>
            )}

            {/* Exportar candidato - available for all states */}
            <DropdownMenuItem onClick={() => toast({ title: "Exportando candidato" })}>
              <Download className="h-4 w-4 mr-2" /> Exportar candidato
            </DropdownMenuItem>

            {/* Adjudicar vacante - for all states except Adjudicado */}
            {estado !== "Adjudicado" && (
              <DropdownMenuItem onClick={() => onAdjudicar(candidato.id)}>
                <CheckCircle className="h-4 w-4 mr-2" /> Adjudicar vacante
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Primera fila: Información principal y columna lateral */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Columna Principal */}
        <div className="lg:col-span-2">
          {/* Información Principal */}
          <Card className="overflow-hidden">
            <CardHeader className="bg-white border-b py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <Briefcase size={24} className="text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{vacante.titulo}</CardTitle>
                    <p className="text-sm text-gray-600">{vacante.departamento}</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {vacante.habilidades &&
                        vacante.habilidades.map((habilidad, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200"
                          >
                            {habilidad}
                          </span>
                        ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="flex flex-col items-end">
                    <Badge variant="outline" className={getBadgeStyles(vacante.estado)}>
                      {vacante.estado}
                    </Badge>
                    <span className="text-xs text-amber-600 font-medium mt-1">Finaliza Mañana</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Detalles de la vacante</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <p>Hotel Bávaro Resort - {vacante.ubicacion}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <p>Publicada: {vacante.fechaPublicacion}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <p>Finaliza: {vacante.fechaCierre}</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Condiciones</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <GiMoneyStack className="h-4 w-4 text-gray-400" />
                      <p>Salario: {vacante.salario}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <MdBusinessCenter className="h-4 w-4 text-gray-400" />
                      <p>Modalidad: {vacante.tipoContrato}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-gray-400" />
                      <p>Candidatos: 12 de 50</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {/* Descripción */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Acerca del Empleo</h3>
                  <div className="p-4 bg-gray-50 rounded-md">
                    <p>{vacante.descripcion}</p>
                  </div>
                </div>

                {/* Requisitos */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Requisitos</h3>
                  <div className="p-4 bg-gray-50 rounded-md">
                    <ul className="space-y-2">
                      {vacante.requisitos.map((requisito, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          <span>{requisito}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Responsabilidades */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Responsabilidades</h3>
                  <div className="p-4 bg-gray-50 rounded-md">
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Supervisar todas las operaciones de cocina del resort</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Gestionar un equipo de más de 20 cocineros y personal de cocina</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Crear y actualizar menús para los diferentes restaurantes del resort</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Asegurar el cumplimiento de los estándares de calidad y seguridad alimentaria</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Controlar costos e inventarios de alimentos</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>Participar en la selección y capacitación del personal de cocina</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Beneficios */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Qué Ofrecemos</h3>
                  <div className="p-4 bg-gray-50 rounded-md">
                    <ul className="space-y-2">
                      {vacante.beneficios.map((beneficio, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          <span>{beneficio}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Columna Lateral */}
        <div className="space-y-6">
          {/* Acciones */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Acciones</h2>
            <div className="space-y-3">
              <Button
                className="w-full"
                onClick={() => {
                  toast({
                    title: "Redirigiendo",
                    description: "Abriendo formulario de edición...",
                  })
                  router.push(`/reclutamiento/vacantes/${id}/editar`)
                }}
              >
                <Edit className="mr-2 h-4 w-4" />
                Editar Oferta
              </Button>

              <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={handleViewCandidates}>
                <UserSearch className="mr-2 h-4 w-4" />
                Ver Candidatos
              </Button>

              <Button variant="outline" className="w-full">
                <Copy className="mr-2 h-4 w-4" />
                Clonar Oferta
              </Button>

              {vacante.estado === "Activa" ? (
                <Button
                  variant="outline"
                  className="w-full bg-white border-red-600 text-red-600 hover:bg-red-50"
                  onClick={handleCloseVacancy}
                >
                  <XCircle className="mr-2 h-4 w-4" />
                  Finaliza Oferta
                </Button>
              ) : (
                <Button
                  variant="outline"
                  className="w-full bg-white border-green-600 text-green-600 hover:bg-green-50"
                  onClick={handleReopenVacancy}
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Reabrir Oferta
                </Button>
              )}

              <Button
                variant="outline"
                className="w-full bg-white border-red-600 text-red-600 hover:bg-red-50"
                onClick={handleDelete}
              >
                <Trash className="mr-2 h-4 w-4" />
                Eliminar Oferta
              </Button>
            </div>
          </Card>

          {/* Resumen */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Resumen</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-1.5">
                <span className="text-gray-600">Responsable</span>
                <span className="font-medium">Carlos Méndez</span>
              </div>
              <div className="flex justify-between items-center py-1.5">
                <span className="text-gray-600">Fecha de creación</span>
                <span className="font-medium">{vacante.fechaPublicacion}</span>
              </div>
              <div className="flex justify-between items-center py-1.5">
                <span className="text-gray-600">Cierre de postulaciones</span>
                <span className="font-medium">{vacante.fechaCierre}</span>
              </div>
              <div className="flex justify-between items-center py-1.5">
                <span className="text-gray-600">Candidatos</span>
                <span className="font-medium">{vacante.candidatos} de 50</span>
              </div>
              <div className="flex justify-between items-center py-1.5">
                <span className="text-gray-600">Entrevistas Programadas</span>
                <span className="font-medium">2</span>
              </div>
              <div className="flex justify-between items-center py-1.5">
                <span className="text-gray-600">Entrevistas Realizadas</span>
                <span className="font-medium">1</span>
              </div>
              <div className="flex justify-between items-center py-1.5">
                <span className="text-gray-600">Pruebas Psicométricas</span>
                <span className="font-medium">1</span>
              </div>
               <div className="flex justify-between items-center py-1.5">
                <span className="text-gray-600">Adjudicado</span>
                <span className="font-medium">0</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
      {/* Segunda fila: Candidatos (ancho completo) */}
      <Card ref={candidatosRef}>
        <CardHeader className="pb-0">
          <CardTitle className="text-xl font-bold">Candidatos ({candidatosData.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            {/* Tabs de navegación principal */}
            <div className="flex justify-between items-center">
              <div className="flex border rounded-md overflow-hidden">
                <button
                  className={`px-4 py-2 text-[14px] font-medium ${
                    activeTab === "candidatos" ? "bg-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                  onClick={() => setActiveTab("candidatos")}
                >
                  Candidatos ({candidatosData.length})
                </button>
                <button
                  className={`px-4 py-2 text-[14px] font-medium ${
                    activeTab === "entrevistas" ? "bg-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                  onClick={() => setActiveTab("entrevistas")}
                >
                  Entrevistas ({entrevistasData.length})
                </button>
                <button
                  className={`px-4 py-2 text-[14px] font-medium ${
                    activeTab === "pruebas" ? "bg-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                  onClick={() => setActiveTab("pruebas")}
                >
                  Pruebas ({pruebasData.length})
                </button>
                <button
                  className={`px-4 py-2 text-[14px] font-medium ${
                    activeTab === "estadisticas" ? "bg-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                  onClick={() => setActiveTab("estadisticas")}
                >
                  Estadísticas
                </button>
                <button
                  className={`px-4 py-2 text-[14px] font-medium ${
                    activeTab === "seleccionado" ? "bg-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                  onClick={() => setActiveTab("seleccionado")}
                >
                  Adjudicado (1)
                </button>
              </div>
              <div className="flex items-center gap-3">
                {activeTab === "candidatos" && (
                  <>
                    <div className="flex border rounded-md overflow-hidden">
                      <button
                        className={`px-3 py-2 text-[14px] font-medium ${
                          viewMode === "card"
                            ? "bg-blue-600 text-white hover:bg-blue-700"
                            : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                        }`}
                        onClick={() => setViewMode("card")}
                        aria-label="Ver como tarjetas"
                      >
                        <LayoutGrid className="h-4 w-4" />
                      </button>
                      <button
                        className={`px-3 py-2 text-[14px] font-medium ${
                          viewMode === "list"
                            ? "bg-blue-600 text-white hover:bg-blue-700"
                            : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                        }`}
                        onClick={() => setViewMode("list")}
                        aria-label="Ver como lista"
                      >
                        <List className="h-4 w-4" />
                      </button>
                    </div>
                    <Button variant="outline" size="sm" className="gap-2 px-3 bg-white">
                      <Download className="h-4 w-4 mr-2" />
                      Descargar
                    </Button>
                  </>
                )}
                {activeTab === "entrevistas" && (
                  <>
                    <div className="flex border rounded-md overflow-hidden">
                      <button
                        className={`px-3 py-2 text-[14px] font-medium ${
                          viewModeEntrevistas === "card"
                            ? "bg-blue-600 text-white hover:bg-blue-700"
                            : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                        }`}
                        onClick={() => setViewModeEntrevistas("card")}
                        aria-label="Ver como tarjetas"
                      >
                        <LayoutGrid className="h-4 w-4" />
                      </button>
                      <button
                        className={`px-3 py-2 text-[14px] font-medium ${
                          viewModeEntrevistas === "list"
                            ? "bg-blue-600 text-white hover:bg-blue-700"
                            : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                        }`}
                        onClick={() => setViewModeEntrevistas("list")}
                        aria-label="Ver como lista"
                      >
                        <List className="h-4 w-4" />
                      </button>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex items-center gap-2"
                      onClick={handleProgramarEntrevista}
                    >
                      <Calendar className="h-4 w-4 mr-2" />
                      Programar Nueva
                    </Button>
                  </>
                )}
                {activeTab === "pruebas" && (
                  <>
                    <div className="flex border rounded-md overflow-hidden">
                      <button
                        className={`px-3 py-2 text-[14px] font-medium ${
                          viewModePruebas === "card"
                            ? "bg-blue-600 text-white hover:bg-blue-700"
                            : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                        }`}
                        onClick={() => setViewModePruebas("card")}
                        aria-label="Ver como tarjetas"
                      >
                        <LayoutGrid className="h-4 w-4" />
                      </button>
                      <button
                        className={`px-3 py-2 text-[14px] font-medium ${
                          viewModePruebas === "list"
                            ? "bg-blue-600 text-white hover:bg-blue-700"
                            : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                        }`}
                        onClick={() => setViewModePruebas("list")}
                        aria-label="Ver como lista"
                      >
                        <List className="h-4 w-4" />
                      </button>
                    </div>
                    <Button variant="outline" size="sm" className="flex items-center gap-2">
                      <Download className="h-4 w-4 mr-2" />
                      Exportar Resultados
                    </Button>
                  </>
                )}
                {activeTab === "estadisticas" && (
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <Download className="h-4 w-4 mr-2" />
                    Descargar Informe
                  </Button>
                )}
              </div>
            </div>

            {/* Contenido según el tab seleccionado */}
            {activeTab === "candidatos" && (
              <>
                {viewMode === "card" ? (
                  <div className="space-y-4">
                    {paginatedCandidatos.map((candidato) => (
                      <div
                        key={candidato.id}
                        className="bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden border p-4"
                      >
                        <div className="flex justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-lg font-bold">{candidato.nombre}</h4>
                              <Badge variant="outline" className={getBadgeStyles(candidato.estado)}>
                                {candidato.estado}
                              </Badge>
                              <Badge
                                variant="outline"
                                className={getTipoPostulanteBadgeStyles(candidato.tipoPostulante)}
                              >
                                {candidato.tipoPostulante}
                              </Badge>
                            </div>
                            {candidato.codigo && candidato.tipoPostulante !== "Externo" && (
                              <div className="text-xs text-gray-400">Código {candidato.codigo}</div>
                            )}
                          </div>
                          <div className="flex gap-2 items-center self-start">
                            {/* Espacio para otros elementos si se necesitan en el futuro */}
                          </div>
                        </div>

                        <div className="flex justify-between">
                          <div className="space-y-2">
                            <div className="flex items-center text-sm text-gray-600">
                              <Briefcase className="h-4 w-4 mr-2 text-blue-600" />
                              <span>Experiencia: {candidato.experiencia} años</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                              <span>{candidato.ultimoEmpleo}</span>
                            </div>
                          </div>

                          <div className="flex flex-col items-end justify-center">
                            <div className="mb-2">
                              <div className="text-right mb-1">
                                <span className="text-sm font-medium mr-2">Match</span>
                                <span className="text-sm font-medium">{candidato.match}%</span>
                              </div>
                              <div className="w-24 bg-gray-200 rounded-full h-2">
                                <div
                                  className={`h-2 rounded-full ${getMatchBarColor(candidato.match)}`}
                                  style={{ width: `${candidato.match}%` }}
                                ></div>
                              </div>
                            </div>

                            {renderCandidatoActions(candidato)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <div className="inline-block min-w-full align-middle">
                      <div className="overflow-hidden border rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider"
                              >
                                Nombre
                              </th>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider w-[300px]"
                              >
                                Experiencia y Último Empleo
                              </th>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider"
                              >
                                % Match
                              </th>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider"
                              >
                                Entrevista y Prueba Psicométrica
                              </th>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider"
                              >
                                Estado
                              </th>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider"
                              >
                                Acciones
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {paginatedCandidatos.map((candidato) => (
                              <tr key={candidato.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-[14px] font-medium">{candidato.nombre}</div>
                                  {candidato.codigo && candidato.tipoPostulante === "Interno" && (
                                    <div className="text-xs text-gray-400">Cód. {candidato.codigo}</div>
                                  )}
                                  <div className="text-xs text-gray-400">
                                    F. Postulación: {candidato.fechaPostulacion}
                                  </div>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="text-[14px]">Experiencia: {candidato.experiencia} años</div>
                                  <div className="text-[14px] text-gray-600">{candidato.ultimoEmpleo}</div>
                                  <Badge
                                    variant="outline"
                                    className={`mt-1 ${getTipoPostulanteBadgeStyles(candidato.tipoPostulante)}`}
                                  >
                                    {candidato.tipoPostulante}
                                  </Badge>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center gap-2">
                                    <div className="w-24 bg-gray-200 rounded-full h-2">
                                      <div
                                        className={`h-2 rounded-full ${getMatchBarColor(candidato.match)}`}
                                        style={{ width: `${candidato.match}%` }}
                                      ></div>
                                    </div>
                                    <span className="text-[14px] font-medium">{candidato.match}%</span>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex flex-col gap-1">
                                    <div className="flex items-center">
                                      <span className="text-gray-500 text-sm mr-2">Entrevista:</span>
                                      {candidato.entrevista === "✓" ? (
                                        <Check className="h-5 w-5 text-green-600" />
                                      ) : (
                                        <span className="text-gray-400">{candidato.entrevista}</span>
                                      )}
                                    </div>
                                    <div className="flex items-center">
                                      <span className="text-gray-500 text-sm mr-2">Prueba:</span>
                                      {candidato.pruebaPsicometrica && candidato.pruebaPsicometrica.includes("/") ? (
                                        <div className="flex items-center">
                                          <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                                            {candidato.pruebaPsicometrica}
                                          </span>
                                          <Check className="h-4 w-4 text-green-600 ml-1" />
                                        </div>
                                      ) : (
                                        <span className="text-gray-400">{candidato.pruebaPsicometrica}</span>
                                      )}
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <Badge variant="outline" className={getBadgeStyles(candidato.estado)}>
                                    {candidato.estado}
                                  </Badge>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                      <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                                        <Plus className="h-3.5 w-3.5" />
                                      </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                      {/* Contactar - available for all states */}
                                      <DropdownMenuItem onClick={() => onContactar(candidato.id)}>
                                        <Mail className="h-4 w-4 mr-2" /> Contactar
                                      </DropdownMenuItem>

                                      {/* Programar entrevista - only for CV revisado and Prueba completada */}
                                      {(candidato.estado === "CV revisado" ||
                                        candidato.estado === "Prueba completada") && (
                                        <DropdownMenuItem onClick={() => onProgramar(candidato.id)}>
                                          <Calendar className="h-4 w-4 mr-2" /> Programar Entrevista
                                        </DropdownMenuItem>
                                      )}

                                      {/* Marcar completada - only for Entrevista programada */}
                                      {candidato.estado === "Entrevista programada" && (
                                        <DropdownMenuItem
                                          onClick={() => {
                                            setSelectedCandidateForInterview(candidato)
                                            setShowEntrevistaCompletadaModal(true)
                                          }}
                                        >
                                          <CheckCircle className="h-4 w-4 mr-2" /> Marcar completada
                                        </DropdownMenuItem>
                                      )}

                                      {/* Enviar prueba - only for Entrevista completada */}
                                      {candidato.estado === "Entrevista completada" && (
                                        <DropdownMenuItem
                                          onClick={() => {
                                            setEntrevistaSeleccionada(candidato)
                                            setShowConfirmEnviarPruebaModal(true)
                                          }}
                                        >
                                          <FileText className="h-4 w-4 mr-2" /> Enviar prueba
                                        </DropdownMenuItem>
                                      )}

                                      {/* Ver resultados entrevista - for Entrevista completada and Adjudicado */}
                                      {(candidato.estado === "Entrevista completada" ||
                                        candidato.estado === "Adjudicado") && (
                                        <DropdownMenuItem onClick={() => onVerResultados(candidato)}>
                                          <Eye className="h-4 w-4 mr-2" /> Ver resultados entrevista
                                        </DropdownMenuItem>
                                      )}

                                      {/* Ver resultados prueba - for Prueba completada and Adjudicado */}
                                      {(candidato.estado === "Prueba completada" ||
                                        candidato.estado === "Adjudicado") && (
                                        <DropdownMenuItem onClick={() => toast({ title: "Ver resultados de prueba" })}>
                                          <Eye className="h-4 w-4 mr-2" /> Ver resultados prueba
                                        </DropdownMenuItem>
                                      )}

                                      {/* Descargar resultados - for Prueba completada and Adjudicado */}
                                      {(candidato.estado === "Prueba completada" ||
                                        candidato.estado === "Adjudicado") && (
                                        <DropdownMenuItem onClick={() => toast({ title: "Descargando resultados" })}>
                                          <Download className="h-4 w-4 mr-2" /> Descargar resultados
                                        </DropdownMenuItem>
                                      )}

                                      {/* Exportar candidato - available for all states */}
                                      <DropdownMenuItem onClick={() => toast({ title: "Exportando candidato" })}>
                                        <Download className="h-4 w-4 mr-2" /> Exportar candidato
                                      </DropdownMenuItem>

                                      {/* Rechazar candidato - available for all states except Adjudicado */}
                                      {candidato.estado !== "Adjudicado" && (
                                        <DropdownMenuItem onClick={() => onRechazar(candidato.id)}>
                                          <XCircle className="h-4 w-4 mr-2" /> Rechazar candidato
                                        </DropdownMenuItem>
                                      )}

                                      {/* Adjudicar vacante - for all states except Adjudicado */}
                                      {candidato.estado !== "Adjudicado" && (
                                        <DropdownMenuItem onClick={() => onAdjudicar(candidato.id)}>
                                          <CheckCircle className="h-4 w-4 mr-2" /> Adjudicar vacante
                                        </DropdownMenuItem>
                                      )}
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
                <div className="flex flex-col sm:flex-row items-center mt-4 gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">
                      Mostrando {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredCandidatos.length)} de{" "}
                      {filteredCandidatos.length} resultados
                    </span>

                    <Select
                      value={itemsPerPage.toString()}
                      onValueChange={(value) => {
                        setItemsPerPage(Number.parseInt(value))
                        setCurrentPage(1)
                      }}
                    >
                      <SelectTrigger className="w-[80px] h-8 text-xs bg-white">
                        <SelectValue placeholder="Filas" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10">10</SelectItem>
                        <SelectItem value="25">25</SelectItem>
                        <SelectItem value="50">50</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex-1"></div>

                  <div className="flex items-center gap-2 ml-auto">
                    <nav className="flex items-center gap-1">
                      {/* First page button */}
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-9"
                        onClick={() => setCurrentPage(1)}
                        disabled={currentPage === 1 || totalPages === 0}
                        title="Primera página"
                      >
                        <ChevronsLeft size={16} />
                      </Button>

                      {/* Previous page button */}
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                        disabled={currentPage === 1 || totalPages === 0}
                        title="Página anterior"
                      >
                        <ChevronLeft size={16} />
                      </Button>

                      {/* Page numbers */}
                      <div className="hidden sm:flex items-center gap-1">
                        {Array.from({ length: totalPages }).map((_, index) => {
                          const pageNumber = index + 1

                          // Show first page, last page, current page, and pages around current page
                          if (
                            pageNumber === 1 ||
                            pageNumber === totalPages ||
                            (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                          ) {
                            return (
                              <Button
                                key={pageNumber}
                                variant={currentPage === pageNumber ? "default" : "outline"}
                                size="icon"
                                className={`h-8 w-8 ${currentPage === pageNumber ? "bg-blue-600 text-white hover:bg-blue-700" : ""}`}
                                onClick={() => setCurrentPage(pageNumber)}
                                disabled={totalPages === 0}
                              >
                                {pageNumber}
                              </Button>
                            )
                          }

                          // Show ellipsis for skipped pages
                          if (
                            (pageNumber === 2 && currentPage > 3) ||
                            (pageNumber === totalPages - 1 && currentPage < totalPages - 2)
                          ) {
                            return (
                              <span key={pageNumber} className="px-1 text-gray-500">
                                ...
                              </span>
                            )
                          }

                          return null
                        })}
                      </div>

                      {/* Mobile page indicator */}
                      <span className="text-sm text-gray-500 sm:hidden px-1">
                        {currentPage}/{Math.max(1, totalPages)}
                      </span>

                      {/* Next page button */}
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages || totalPages === 0}
                        title="Página siguiente"
                      >
                        <ChevronRight size={16} />
                      </Button>

                      {/* Last page button */}
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 hidden sm:flex"
                        onClick={() => setCurrentPage(totalPages)}
                        disabled={currentPage === totalPages || totalPages === 0}
                        title="Última página"
                      >
                        <ChevronsRight size={16} />
                      </Button>
                    </nav>
                  </div>
                </div>
              </>
            )}

            {activeTab === "entrevistas" && (
              <>
                {viewModeEntrevistas === "card" ? (
                  <div className="space-y-4">
                    {paginatedEntrevistas.map((entrevista) => (
                      <div
                        key={entrevista.id}
                        className="bg-white rounded-lg border shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden p-6"
                      >
                        <div className="flex flex-col space-y-4">
                          {/* Encabezado con nombre, estado y match */}
                          <div className="flex justify-between items-start">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="text-lg font-bold">{entrevista.nombre}</h4>
                                <Badge
                                  className={`${
                                    entrevista.estado === "Entrevista programada"
                                      ? "bg-blue-100 text-blue-700 hover:bg-blue-100"
                                      : "bg-green-100 text-green-700 hover:bg-green-100"
                                  } border-none`}
                                >
                                  {entrevista.estado}
                                </Badge>
                                <Badge
                                  className={`${
                                    entrevista.tipoPostulante === "Interno"
                                      ? "bg-blue-50 text-blue-700 hover:bg-blue-50"
                                      : "bg-purple-50 text-purple-700 hover:bg-purple-50"
                                  } border-none`}
                                >
                                  {entrevista.tipoPostulante}
                                </Badge>
                              </div>
                              {entrevista.tipoPostulante === "Interno" && entrevista.codigo && (
                                <div className="text-xs text-gray-500">Cód. {entrevista.codigo}</div>
                              )}
                            </div>
                            <div className="flex flex-col items-end">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium">Match</span>
                                <span className="text-sm font-medium">{entrevista.match}%</span>
                              </div>
                              <div className="w-24 bg-gray-200 rounded-full h-2" style={{ margin: 0 }}>
                                <div
                                  className="h-2 rounded-full bg-green-500"
                                  style={{ width: `${entrevista.match}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>

                          {/* Información del candidato en dos columnas */}
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <div className="flex items-center text-sm text-gray-800">
                                <Briefcase className="h-4 w-4 mr-2 text-blue-600" />
                                <span>Experiencia: {entrevista.experiencia} años</span>
                              </div>
                              <div className="flex items-center text-sm text-gray-800">
                                <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                                <span>{entrevista.ultimoEmpleo}</span>
                              </div>
                              <div className="flex items-center text-sm text-gray-800">
                                <Video className="h-4 w-4 mr-2 text-blue-600" />
                                <span>Modalidad: {entrevista.modalidad}</span>
                              </div>
                              <div className="flex items-center text-sm text-gray-800">
                                <Calendar className="h-4 w-4 mr-2 text-blue-600" />
                                <span>
                                  {entrevista.fecha} {entrevista.hora}
                                </span>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="flex items-center text-sm text-gray-800">
                                <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                                <span>
                                  Dirección:{" "}
                                  {entrevista.estado === "Entrevista completada" ? "web" : "11506 Santo Domingo Este"}
                                </span>
                              </div>
                              <div className="flex items-center text-sm text-gray-800">
                                <FileText className="h-4 w-4 mr-2 text-blue-600" />
                                <span>
                                  Calificación:{" "}
                                  {entrevista.estado === "Entrevista completada" ? (
                                    <div className="flex items-center gap-2">
                                      <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs">
                                        {entrevista.calificacion}
                                      </span>
                                      <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs">
                                        4/5
                                      </span>
                                    </div>
                                  ) : (
                                    "-"
                                  )}
                                </span>
                              </div>
                              {entrevista.comentarios && (
                                <div className="text-sm text-gray-600 mt-1 line-clamp-2" title={entrevista.comentarios}>
                                  <span className="text-gray-500">
                                    Buena candidata, pero le falta experiencia en gestión de equipos grandes.
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Botones de acción */}
                          <div className="flex justify-end gap-2 mt-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-gray-700"
                              onClick={() => onContactar(entrevista.id)}
                            >
                              <Mail className="mr-2 h-4 w-4" /> Contactar
                            </Button>

                            {entrevista.estado === "Entrevista programada" ? (
                              <Button
                                variant="default"
                                size="sm"
                                className="bg-blue-600 hover:bg-blue-700"
                                onClick={() => {
                                  setSelectedCandidateForInterview(entrevista)
                                  setShowEntrevistaCompletadaModal(true)
                                }}
                              >
                                <CheckCircle className="mr-2 h-4 w-4" /> Completar Entrevista
                              </Button>
                            ) : (
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-gray-700"
                                onClick={() => onVerResultados(entrevista)}
                              >
                                <Eye className="mr-2 h-4 w-4" /> Ver resultados
                              </Button>
                            )}

                            {entrevista.estado === "Entrevista completada" ? (
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="outline" size="sm" className="px-2">
                                    <Plus className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem onClick={() => onVerResultados(entrevista)}>
                                    <Eye className="h-4 w-4 mr-2" /> Ver resultados entrevista
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() => {
                                      setEntrevistaSeleccionada(entrevista)
                                      setShowConfirmEnviarPruebaModal(true)
                                    }}
                                  >
                                    <FileText className="h-4 w-4 mr-2" /> Enviar prueba
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => onRechazar(entrevista.id)}>
                                    <XCircle className="h-4 w-4 mr-2" /> Rechazar candidato
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            ) : (
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="outline" size="sm" className="px-2">
                                    <Plus className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem
                                    onClick={() => {
                                      setSelectedCandidateForInterview(entrevista)
                                      setShowEntrevistaCompletadaModal(true)
                                    }}
                                  >
                                    <CheckCircle className="h-4 w-4 mr-2" /> Marcar completada
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() => {
                                      setSelectedCandidateForInterview(entrevista)
                                      setShowRechazoModal(true)
                                    }}
                                  >
                                    <XCircle className="h-4 w-4 mr-2" /> Rechazar candidato
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <div className="inline-block min-w-full align-middle">
                      <div className="overflow-hidden border rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider"
                              >
                                Nombre
                              </th>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider w-[300px]"
                              >
                                Experiencia y Último Empleo
                              </th>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider"
                              >
                                Entrevista
                              </th>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider"
                              >
                                % Match
                              </th>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider"
                              >
                                Modalidad
                              </th>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider"
                              >
                                Calificación
                              </th>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider"
                              >
                                Acciones
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {paginatedEntrevistas.map((entrevista) => (
                              <tr key={entrevista.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-[14px] font-medium">{entrevista.nombre}</div>
                                  <div className="text-xs text-gray-400">F. Postulación: {entrevista.fecha}</div>
                                  {entrevista.tipoPostulante === "Interno" && entrevista.codigo && (
                                    <div className="text-xs text-gray-400">Cód. {entrevista.codigo}</div>
                                  )}
                                </td>
                                <td className="px-6 py-4">
                                  <div className="text-[14px]">Experiencia: {entrevista.experiencia} años</div>
                                  <div className="text-[14px] text-gray-600">{entrevista.ultimoEmpleo}</div>
                                  <Badge
                                    variant="outline"
                                    className={`mt-1 ${getTipoPostulanteBadgeStyles(entrevista.tipoPostulante)}`}
                                  >
                                    {entrevista.tipoPostulante}
                                  </Badge>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <Badge
                                    variant="outline"
                                    className={
                                      entrevista.estado === "Entrevista programada"
                                        ? "bg-blue-50 text-blue-700 border-blue-200"
                                        : "bg-green-50 text-green-700 border-green-200"
                                    }
                                  >
                                    {entrevista.estado}
                                  </Badge>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center gap-2">
                                    <div className="w-16 bg-gray-200 rounded-full h-2">
                                      <div
                                        className={`h-2 rounded-full ${getMatchBarColor(entrevista.match)}`}
                                        style={{ width: `${entrevista.match}%` }}
                                      ></div>
                                    </div>
                                    <span className="text-[14px] font-medium">{entrevista.match}%</span>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-[14px]">{entrevista.modalidad}</div>
                                  <div className="text-xs text-gray-500">{entrevista.fechaHora}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  {entrevista.estado === "Entrevista completada" ? (
                                    <div>
                                      <div className="flex gap-2 items-center">
                                        <Badge className="bg-blue-50 text-blue-700 border-blue-200">
                                          {entrevista.calificacion}
                                        </Badge>
                                        <Badge className="bg-blue-50 text-blue-700 border-blue-200">4/5</Badge>
                                      </div>
                                      {entrevista.comentarios && (
                                        <div
                                          className="text-xs text-gray-500 mt-1 max-w-[150px] truncate"
                                          title={entrevista.comentarios}
                                        >
                                          {entrevista.comentarios.substring(0, 30)}...
                                        </div>
                                      )}
                                    </div>
                                  ) : (
                                    <span className="text-gray-400">-</span>
                                  )}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  {entrevista.estado === "Entrevista completada" ? (
                                    <DropdownMenu>
                                      <DropdownMenuTrigger asChild>
                                        <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                                          <Plus className="h-3.5 w-3.5" />
                                        </Button>
                                      </DropdownMenuTrigger>
                                      <DropdownMenuContent align="end">
                                        <DropdownMenuItem onClick={() => onVerResultados(entrevista)}>
                                          <Eye className="h-4 w-4 mr-2" /> Ver resultados entrevista
                                        </DropdownMenuItem>
                                        <DropdownMenuItem
                                          onClick={() => {
                                            setEntrevistaSeleccionada(entrevista)
                                            setShowConfirmEnviarPruebaModal(true)
                                          }}
                                        >
                                          <FileText className="h-4 w-4 mr-2" /> Enviar prueba
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => onRechazar(entrevista.id)}>
                                          <XCircle className="h-4 w-4 mr-2" /> Rechazar candidato
                                        </DropdownMenuItem>
                                      </DropdownMenuContent>
                                    </DropdownMenu>
                                  ) : (
                                    <DropdownMenu>
                                      <DropdownMenuTrigger asChild>
                                        <Button variant="outline" size="sm" title="Ver opciones">
                                          <Plus className="h-4 w-4" />
                                        </Button>
                                      </DropdownMenuTrigger>
                                      <DropdownMenuContent align="end">
                                        <DropdownMenuItem
                                          onClick={() => {
                                            setSelectedCandidateForInterview(entrevista)
                                            setShowEntrevistaCompletadaModal(true)
                                          }}
                                        >
                                          <CheckCircle className="h-4 w-4 mr-2" /> Marcar completada
                                        </DropdownMenuItem>
                                        <DropdownMenuItem
                                          onClick={() => {
                                            setSelectedCandidateForInterview(entrevista)
                                            setShowRechazoModal(true)
                                          }}
                                        >
                                          <XCircle className="h-4 w-4 mr-2" /> Rechazar candidato
                                        </DropdownMenuItem>
                                      </DropdownMenuContent>
                                    </DropdownMenu>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
                <div className="flex flex-col sm:flex-row items-center mt-4 gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">
                      Mostrando {indexOfFirstItemEntrevistas + 1}-
                      {Math.min(indexOfLastItemEntrevistas, entrevistasData.length)} de {entrevistasData.length}{" "}
                      resultados
                    </span>

                    <Select
                      value={itemsPerPageEntrevistas.toString()}
                      onValueChange={(value) => {
                        setItemsPerPageEntrevistas(Number.parseInt(value))
                        setCurrentPageEntrevistas(1)
                      }}
                    >
                      <SelectTrigger className="w-[80px] h-8 text-xs bg-white">
                        <SelectValue placeholder="Filas" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10">10</SelectItem>
                        <SelectItem value="25">25</SelectItem>
                        <SelectItem value="50">50</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex-1"></div>

                  <div className="flex items-center gap-2 ml-auto">
                    <nav className="flex items-center gap-1">
                      {/* First page button */}
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-9"
                        onClick={() => setCurrentPageEntrevistas(1)}
                        disabled={currentPageEntrevistas === 1 || totalPagesEntrevistas === 0}
                        title="Primera página"
                      >
                        <ChevronsLeft size={16} />
                      </Button>

                      {/* Previous page button */}
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => setCurrentPageEntrevistas((prev) => Math.max(1, prev - 1))}
                        disabled={currentPageEntrevistas === 1 || totalPagesEntrevistas === 0}
                        title="Página anterior"
                      >
                        <ChevronLeft size={16} />
                      </Button>

                      {/* Page numbers */}
                      <div className="hidden sm:flex items-center gap-1">
                        {Array.from({ length: totalPagesEntrevistas }).map((_, index) => {
                          const pageNumber = index + 1

                          // Show first page, last page, current page, and pages around current page
                          if (
                            pageNumber === 1 ||
                            pageNumber === totalPagesEntrevistas ||
                            (pageNumber >= currentPageEntrevistas - 1 && pageNumber <= currentPageEntrevistas + 1)
                          ) {
                            return (
                              <Button
                                key={pageNumber}
                                variant={currentPageEntrevistas === pageNumber ? "default" : "outline"}
                                size="icon"
                                className={`h-8 w-8 ${currentPageEntrevistas === pageNumber ? "bg-blue-600 text-white hover:bg-blue-700" : ""}`}
                                onClick={() => setCurrentPageEntrevistas(pageNumber)}
                                disabled={totalPagesEntrevistas === 0}
                              >
                                {pageNumber}
                              </Button>
                            )
                          }

                          // Show ellipsis for skipped pages
                          if (
                            (pageNumber === 2 && currentPageEntrevistas > 3) ||
                            (pageNumber === totalPagesEntrevistas - 1 &&
                              currentPageEntrevistas < totalPagesEntrevistas - 2)
                          ) {
                            return (
                              <span key={pageNumber} className="px-1 text-gray-500">
                                ...
                              </span>
                            )
                          }

                          return null
                        })}
                      </div>

                      {/* Mobile page indicator */}
                      <span className="text-sm text-gray-500 sm:hidden px-1">
                        {currentPageEntrevistas}/{Math.max(1, totalPagesEntrevistas)}
                      </span>

                      {/* Next page button */}
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => setCurrentPageEntrevistas((prev) => Math.min(totalPagesEntrevistas, prev + 1))}
                        disabled={currentPageEntrevistas === totalPagesEntrevistas || totalPagesEntrevistas === 0}
                        title="Página siguiente"
                      >
                        <ChevronRight size={16} />
                      </Button>

                      {/* Last page button */}
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 hidden sm:flex"
                        onClick={() => setCurrentPageEntrevistas(totalPagesEntrevistas)}
                        disabled={currentPageEntrevistas === totalPagesEntrevistas || totalPagesEntrevistas === 0}
                        title="Última página"
                      >
                        <ChevronsRight size={16} />
                      </Button>
                    </nav>
                  </div>
                </div>
              </>
            )}

            {activeTab === "pruebas" && (
              <>
                {viewModePruebas === "card" ? (
                  <div className="space-y-4">
                    {paginatedPruebas.map((prueba) => (
                      <div
                        key={prueba.id}
                        className="bg-white rounded-lg border shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden p-6"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-lg font-bold">{prueba.nombre}</h4>
                              <Badge
                                variant="outline"
                                className={
                                  prueba.estado === "Prueba enviada"
                                    ? "bg-blue-50 text-blue-700 border-blue-200"
                                    : "bg-green-50 text-green-700 border-green-200"
                                }
                              >
                                {prueba.estado}
                              </Badge>
                              <Badge variant="outline" className={getTipoPostulanteBadgeStyles(prueba.tipoPostulante)}>
                                {prueba.tipoPostulante}
                              </Badge>
                            </div>
                            {prueba.tipoPostulante === "Interno" && (
                              <div className="text-xs text-gray-500 mt-1">Cód. 0002</div>
                            )}
                          </div>
                          <div className="flex flex-col items-end">
                            <div className="text-sm font-medium">Match</div>
                            <div className="flex items-center gap-2">
                              <div className="w-24 bg-gray-200 rounded-full h-2" style={{ margin: 0 }}>
                                <div
                                  className={`h-2 rounded-full ${getMatchBarColor(prueba.match)}`}
                                  style={{ width: `${prueba.match}%` }}
                                ></div>
                              </div>
                              <span className="text-sm font-medium">{prueba.match}%</span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center text-sm text-gray-600">
                              <Briefcase className="h-4 w-4 mr-2 text-blue-600" />
                              <span>Experiencia: {prueba.experiencia} años</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                              <span>{prueba.ultimoEmpleo}</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                              <span>
                                Dirección: {prueba.estado === "Prueba completada" ? "11506 Santo Domingo Este" : "web"}
                              </span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <FileText className="h-4 w-4 mr-2 text-blue-600" />
                              <span>
                                Prueba:{" "}
                                {prueba.estado === "Prueba completada" ? (
                                  <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full text-xs">
                                    1/3 ✓
                                  </span>
                                ) : (
                                  "Pendiente"
                                )}
                              </span>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center text-sm text-gray-600">
                              <Video className="h-4 w-4 mr-2 text-blue-600" />
                              <span>Modalidad: {prueba.estado === "Prueba completada" ? "Presencial" : "Virtual"}</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <Calendar className="h-4 w-4 mr-2 text-blue-600" />
                              <span>{prueba.fechaHora}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-end gap-2 mt-4">
                          {prueba.estado === "Prueba completada" ? (
                            <>
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                onClick={() => toast({ title: "Ver resultados" })}
                              >
                                <Eye className="h-4 w-4" /> Ver resultados
                              </Button>
                              <Button
                                variant="default"
                                size="sm"
                                className="gap-2 bg-blue-600 hover:bg-blue-700"
                                onClick={() => onAdjudicar(prueba.id)}
                              >
                                <CheckCircle className="h-4 w-4" /> Adjudicar vacante
                              </Button>
                              <Button variant="outline" size="sm" className="px-2 h-8 w-8">
                                <Plus className="h-4 w-4" />
                              </Button>
                            </>
                          ) : (
                            <>
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                onClick={() => onContactar(prueba.id)}
                              >
                                <Mail className="h-4 w-4" /> Contactar
                              </Button>
                              <Button variant="outline" size="sm" className="px-2 h-8 w-8">
                                <Plus className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <div className="inline-block min-w-full align-middle">
                      <div className="overflow-hidden border rounded-lg">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider"
                              >
                                Nombre
                              </th>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider"
                              >
                                Experiencia y Último Empleo
                              </th>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider"
                              >
                                Prueba
                              </th>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider"
                              >
                                % Match
                              </th>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider"
                              >
                                Modalidad
                              </th>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider"
                              >
                                Calificación
                              </th>
                              <th
                                scope="col"
                                className="px-6 py-3 text-left text-[14px] font-medium text-gray-500 tracking-wider"
                              >
                                Acciones
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {paginatedPruebas.map((prueba) => (
                              <tr key={prueba.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-[14px] font-medium">{prueba.nombre}</div>
                                  {prueba.tipoPostulante === "Interno" && (
                                    <div className="text-xs text-gray-400">Cód. 0002</div>
                                  )}
                                  <div className="text-xs text-gray-400">
                                    F. Postulación: {prueba.fechaHora.split(" ")[0]}
                                  </div>
                                  <Badge
                                    variant="outline"
                                    className={`mt-1 ${getTipoPostulanteBadgeStyles(prueba.tipoPostulante)}`}
                                  >
                                    {prueba.tipoPostulante}
                                  </Badge>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="text-[14px]">Experiencia: {prueba.experiencia} años</div>
                                  <div className="text-[14px] text-gray-600">{prueba.ultimoEmpleo}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <Badge
                                    variant="outline"
                                    className={
                                      prueba.estado === "Prueba enviada"
                                        ? "bg-blue-50 text-blue-700 border-blue-200"
                                        : "bg-green-50 text-green-700 border-green-200"
                                    }
                                  >
                                    {prueba.estado}
                                  </Badge>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center gap-2">
                                    <div className="w-16 bg-gray-200 rounded-full h-2">
                                      <div
                                        className={`h-2 rounded-full ${getMatchBarColor(prueba.match)}`}
                                        style={{ width: `${prueba.match}%` }}
                                      ></div>
                                    </div>
                                    <span className="text-[14px] font-medium">{prueba.match}%</span>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-[14px]">
                                    {prueba.estado === "Prueba completada" ? (
                                      <div>
                                        <div>Múltiples pruebas</div>
                                        <div className="text-xs text-gray-500">
                                          Enviado: {prueba.fechaHora.split(" ")[0]}
                                        </div>
                                      </div>
                                    ) : (
                                      <div>
                                        <div>Prueba única</div>
                                        <div className="text-xs text-gray-500">Enviado: 22/04/2025</div>
                                      </div>
                                    )}
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  {prueba.estado === "Prueba completada" ? (
                                    <div className="flex items-center">
                                      <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full text-xs">
                                        1/3
                                      </span>
                                      <Check className="h-4 w-4 text-green-600 ml-1" />
                                    </div>
                                  ) : (
                                    <span className="text-gray-400">-</span>
                                  )}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                                    <Plus className="h-3.5 w-3.5" />
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
                <div className="flex flex-col sm:flex-row items-center mt-4 gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">
                      Mostrando {indexOfFirstItemPruebas + 1}-{Math.min(indexOfLastItemPruebas, pruebasData.length)} de{" "}
                      {pruebasData.length} resultados
                    </span>

                    <Select
                      value={itemsPerPagePruebas.toString()}
                      onValueChange={(value) => {
                        setItemsPerPagePruebas(Number.parseInt(value))
                        setCurrentPagePruebas(1)
                      }}
                    >
                      <SelectTrigger className="w-[80px] h-8 text-xs bg-white">
                        <SelectValue placeholder="Filas" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10">10</SelectItem>
                        <SelectItem value="25">25</SelectItem>
                        <SelectItem value="50">50</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex-1"></div>

                  <div className="flex items-center gap-2 ml-auto">
                    <nav className="flex items-center gap-1">
                      {/* First page button */}
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-9"
                        onClick={() => setCurrentPagePruebas(1)}
                        disabled={currentPagePruebas === 1 || totalPagesPruebas === 0}
                        title="Primera página"
                      >
                        <ChevronsLeft size={16} />
                      </Button>

                      {/* Previous page button */}
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => setCurrentPagePruebas((prev) => Math.max(1, prev - 1))}
                        disabled={currentPagePruebas === 1 || totalPagesPruebas === 0}
                        title="Página anterior"
                      >
                        <ChevronLeft size={16} />
                      </Button>

                      {/* Page numbers */}
                      <div className="hidden sm:flex items-center gap-1">
                        {Array.from({ length: totalPagesPruebas }).map((_, index) => {
                          const pageNumber = index + 1

                          // Show first page, last page, current page, and pages around current page
                          if (
                            pageNumber === 1 ||
                            pageNumber === totalPagesPruebas ||
                            (pageNumber >= currentPagePruebas - 1 && pageNumber <= currentPagePruebas + 1)
                          ) {
                            return (
                              <Button
                                key={pageNumber}
                                variant={currentPagePruebas === pageNumber ? "default" : "outline"}
                                size="icon"
                                className={`h-8 w-8 ${currentPagePruebas === pageNumber ? "bg-blue-600 text-white hover:bg-blue-700" : ""}`}
                                onClick={() => setCurrentPagePruebas(pageNumber)}
                                disabled={totalPagesPruebas === 0}
                              >
                                {pageNumber}
                              </Button>
                            )
                          }

                          // Show ellipsis for skipped pages
                          if (
                            (pageNumber === 2 && currentPagePruebas > 3) ||
                            (pageNumber === totalPagesPruebas - 1 && currentPagePruebas < totalPagesPruebas - 2)
                          ) {
                            return (
                              <span key={pageNumber} className="px-1 text-gray-500">
                                ...
                              </span>
                            )
                          }

                          return null
                        })}
                      </div>

                      {/* Mobile page indicator */}
                      <span className="text-sm text-gray-500 sm:hidden px-1">
                        {currentPagePruebas}/{Math.max(1, totalPagesPruebas)}
                      </span>

                      {/* Next page button */}
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => setCurrentPagePruebas((prev) => Math.min(totalPagesPruebas, prev + 1))}
                        disabled={currentPagePruebas === totalPagesPruebas || totalPagesPruebas === 0}
                        title="Página siguiente"
                      >
                        <ChevronRight size={16} />
                      </Button>

                      {/* Last page button */}
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 hidden sm:flex"
                        onClick={() => setCurrentPagePruebas(totalPagesPruebas)}
                        disabled={currentPagePruebas === totalPagesPruebas || totalPagesPruebas === 0}
                        title="Última página"
                      >
                        <ChevronsRight size={16} />
                      </Button>
                    </nav>
                  </div>
                </div>
              </>
            )}

            {/* Actualizar esta sección */}
            {activeTab === "estadisticas" && (
              <div className="space-y-6 p-6 bg-white rounded-lg border">
                <h2 className="text-xl font-bold">Estadísticas de la Oferta</h2>

                <div className="space-y-2 mt-6">
                  <h3 className="text-base font-medium">Progreso de Reclutamiento</h3>
                  <p className="text-sm text-gray-600">48 de 50 candidatos</p>
                  <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: "96%" }}></div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-gray-600">CV Recibidos</p>
                    <p className="text-4xl font-bold mt-2">48</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-gray-600">Entrevistas</p>
                    <p className="text-4xl font-bold mt-2">12</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <p className="text-sm text-gray-600">Pruebas realizadas</p>
                    <p className="text-4xl font-bold mt-2">5</p>
                  </div>
                </div>

                <div className="space-y-4 mt-6">
                  <h3 className="text-base font-medium">Fuentes de Candidatos</h3>

                  <div className="space-y-1 mt-4">
                    <div className="flex justify-between text-sm">
                      <span>LinkedIn</span>
                      <span>20 (42%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: "42%" }}></div>
                    </div>
                  </div>

                  <div className="space-y-1 mt-4">
                    <div className="flex justify-between text-sm">
                      <span>Sitio Web</span>
                      <span>15 (31%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: "31%" }}></div>
                    </div>
                  </div>

                  <div className="space-y-1 mt-4">
                    <div className="flex justify-between text-sm">
                      <span>Referidos</span>
                      <span>8 (17%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: "17%" }}></div>
                    </div>
                  </div>

                  <div className="space-y-1 mt-4">
                    <div className="flex justify-between text-sm">
                      <span>Otros</span>
                      <span>5 (10%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: "10%" }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {activeTab === "seleccionado" && (
              <div>
                {/* Banner de felicitación */}
                <div className="bg-[#ecfdf5] p-6 rounded-lg text-center mb-6">
                  <div className="flex justify-center gap-3 text-[#22c55e] mb-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                        stroke="#22c55e"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M7.5 12L10.5 15L16.5 9"
                        stroke="#22c55e"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M12 15C15.866 15 19 12.3137 19 9C19 5.68629 15.866 3 12 3C8.13401 3 5 5.68629 5 9C5 12.3137 8.13401 15 12 15Z"
                        stroke="#22c55e"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M8.21 13.89L7 23L12 20L17 23L15.79 13.88"
                        stroke="#22c55e"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M8 21H16"
                        stroke="#22c55e"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M12 17V21"
                        stroke="#22c55e"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path d="M20 8H4" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path
                        d="M20 12H4"
                        stroke="#22c55e"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M15 3H9C8.44772 3 8 3.44772 8 4V8C8 8.55228 8.44772 9 9 9H15C15.5523 9 16 8.55228 16 8V4C16 3.44772 15.5523 3 15 3Z"
                        stroke="#22c55e"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M16 17H8C7.44772 17 7 16.5523 7 16V12C7 11.4477 7.44772 11 8 11H16C16.5523 11 17 11.4477 17 12V16C17 16.5523 16.5523 17 16 17Z"
                        stroke="#22c55e"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-medium text-gray-700 mb-2">
                    ¡Felicidades por encontrar al candidato ideal!
                  </h3>
                  <p className="text-gray-600 max-w-3xl mx-auto">
                    Tu dedicación y esfuerzo a lo largo del proceso de selección han dado fruto. Has encontrado al
                    profesional perfecto para el puesto de Chef Ejecutivo.
                  </p>
                </div>

                <div className="flex justify-end mb-4">
                  <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50">
                    <Download className="h-4 w-4" />
                    <span>Exportar</span>
                  </button>
                </div>

                {/* Tarjeta del candidato seleccionado */}
                <div className="border-l-4 border-[#22c55e] rounded-lg p-6 mb-6 shadow-sm">
                  <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div className="flex items-start gap-4 mb-4 md:mb-0">
                      <div className="h-14 w-14 rounded-full bg-[#ecfdf5] flex items-center justify-center text-lg font-medium text-gray-700">
                        MR
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-xl font-bold text-gray-700">Miguel Rodriguez</h4>
                          <span className="bg-[#22c55e] text-white text-xs px-2 py-0.5 rounded uppercase font-medium">
                            Seleccionado
                          </span>
                        </div>
                        <p className="text-gray-600">Experiencia: 8 años</p>
                        <p className="text-gray-600">Último empleo: Chef Ejecutivo en Grand Hotel Bávaro</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50">
                        <Mail className="h-4 w-4" />
                        <span>Contactar</span>
                      </button>
                      <button className="flex items-center gap-2 px-6 py-2 rounded-md text-white bg-[#22c55e] hover:bg-[#1ea750]">
                        <Calendar className="h-4 w-4" />
                        <span>Programar</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-6 flex items-start gap-2">
                    <span className="text-amber-500 mt-0.5">✨</span>
                    <p className="text-gray-600">
                      Candidato destacado con habilidades excepcionales de liderazgo y creatividad culinaria.
                    </p>
                  </div>
                </div>

                <div className="flex justify-center">
                  <button
                    className="flex items-center gap-2 px-6 py-2 rounded-md text-white bg-[#22c55e] hover:bg-[#1ea750]"
                    onClick={handleFinalizarProceso}
                  >
                    <Check className="h-4 w-4" />
                    <span>Finalizar proceso de selección</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
      ;(
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-500" />
              Eliminar oferta
            </DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea eliminar esta oferta? Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      ){" "}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        (
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center justify-center py-4">
            <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <DialogTitle className="text-center text-xl">Oferta eliminada con éxito</DialogTitle>
            <DialogDescription className="text-center mt-2 mb-6">
              La oferta "{vacante.titulo}" ha sido eliminada correctamente del sistema.
            </DialogDescription>
            <Button className="w-full" onClick={handleSuccessClose}>
              Volver al listado de ofertas
            </Button>
          </div>
        </DialogContent>
        )
      </Dialog>
      <Dialog open={showCloseDialog} onOpenChange={setShowCloseDialog}>
        (
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <XCircle className="h-5 w-5 text-red-500" />
              Finalizar oferta
            </DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea cerrar esta oferta? Los candidatos ya no podrán aplicar a esta posición.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCloseDialog(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmCloseVacancy}>
              Finalizar Oferta
            </Button>
          </DialogFooter>
        </DialogContent>
        )
      </Dialog>
      <Dialog open={showCloseSuccessDialog} onOpenChange={setShowCloseSuccessDialog}>
        (
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center justify-center py-4">
            <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <DialogTitle className="text-center text-xl">Oferta finalizada con éxito</DialogTitle>
            <DialogDescription className="text-center mt-2 mb-6">
              La oferta "{vacante.titulo}" ha sido finalizada correctamente. Ya no recibirá nuevas aplicaciones.
            </DialogDescription>
            <Button className="w-full" onClick={handleCloseSuccessClose}>
              Entendido
            </Button>
          </div>
        </DialogContent>
        )
      </Dialog>
      <Dialog open={showReopenDialog} onOpenChange={setShowReopenDialog}>
        (
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              Reabrir oferta
            </DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea reabrir esta oferta? La posición volverá a estar disponible para recibir
              aplicaciones.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowReopenDialog(false)}>
              Cancelar
            </Button>
            <Button variant="default" onClick={confirmReopenVacancy}>
              Reabrir Oferta
            </Button>
          </DialogFooter>
        </DialogContent>
        )
      </Dialog>
      <Dialog open={showReopenSuccessDialog} onOpenChange={setShowReopenSuccessDialog}>
        (
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center justify-center py-4">
            <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <DialogTitle className="text-center text-xl">Oferta reabierta con éxito</DialogTitle>
            <DialogDescription className="text-center mt-2 mb-6">
              La oferta "{vacante.titulo}" ha sido reabierta correctamente. Ahora puede recibir nuevas aplicaciones.
            </DialogDescription>
            <Button className="w-full" onClick={handleReopenSuccessClose}>
              Entendido
            </Button>
          </div>
        </DialogContent>
        )
      </Dialog>
      ;
      <Dialog open={showEntrevistaCompletadaModal} onOpenChange={setShowEntrevistaCompletadaModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Completar Entrevista</DialogTitle>
            <DialogDescription>
              Sus comentarios son fundamentales para evaluar al candidato y tomar decisiones de contratación acertadas.
            </DialogDescription>
          </DialogHeader>
          <div className="py-2">
            <div className="mb-2">Por favor, proporcione información detallada sobre:</div>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>Desempeño general del candidato durante la entrevista</li>
              <li>Experiencia relevante para el puesto</li>
              <li>Áreas de mejora o preocupación</li>
              <li>Impresión general y recomendación</li>
            </ul>
          </div>

          <div className="py-2">
            <Label>¿Cómo califica al candidato?</Label>

            <div className="grid grid-cols-5 gap-1 mt-2">
              <Button
                type="button"
                variant={calificacionEntrevista === "Muy Malo" ? "default" : "outline"}
                onClick={() => setCalificacionEntrevista("Muy Malo")}
                className={`text-xs py-1 px-2 h-8 ${
                  calificacionEntrevista === "Muy Malo"
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-white hover:bg-gray-50 text-black"
                }`}
              >
                Muy Malo
              </Button>
              <Button
                type="button"
                variant={calificacionEntrevista === "Malo" ? "default" : "outline"}
                onClick={() => setCalificacionEntrevista("Malo")}
                className={`text-xs py-1 px-2 h-8 ${
                  calificacionEntrevista === "Malo"
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-white hover:bg-gray-50 text-black"
                }`}
              >
                Malo
              </Button>
              <Button
                type="button"
                variant={calificacionEntrevista === "Regular" ? "default" : "outline"}
                onClick={() => setCalificacionEntrevista("Regular")}
                className={`text-xs py-1 px-2 h-8 ${
                  calificacionEntrevista === "Regular"
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-white hover:bg-gray-50 text-black"
                }`}
              >
                Regular
              </Button>
              <Button
                type="button"
                variant={calificacionEntrevista === "Bueno" ? "default" : "outline"}
                onClick={() => setCalificacionEntrevista("Bueno")}
                className={`text-xs py-1 px-2 h-8 ${
                  calificacionEntrevista === "Bueno"
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-white hover:bg-gray-50 text-black"
                }`}
              >
                Bueno
              </Button>
              <Button
                type="button"
                variant={calificacionEntrevista === "Muy Bueno" ? "default" : "outline"}
                onClick={() => setCalificacionEntrevista("Muy Bueno")}
                className={`text-xs py-1 px-2 h-8 ${
                  calificacionEntrevista === "Muy Bueno"
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-white hover:bg-gray-50 text-black"
                }`}
              >
                Muy Bueno
              </Button>
            </div>
          </div>

          <div className="py-2">
            <Label htmlFor="comentarios">Comentarios de la entrevista</Label>
            <Textarea
              id="comentarios"
              value={comentariosEntrevista}
              onChange={(e) => {
                setComentariosEntrevista(e.target.value)
                setComentariosEntrevistaLength(e.target.value.length)
              }}
              placeholder="Ingrese sus comentarios sobre la entrevista..."
              className="mt-2"
              rows={5}
              maxLength={2000}
            />
            <div className="text-xs text-gray-500 text-right mt-1">{comentariosEntrevistaLength}/2000</div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEntrevistaCompletadaModal(false)}>
              Cancelar
            </Button>
            <Button
              onClick={() => {
                toast({
                  title: "Entrevista completada",
                  description: "La entrevista ha sido marcada como completada.",
                })
                setShowEntrevistaCompletadaModal(false)
                setComentariosEntrevista("")
                setCalificacionEntrevista("")
              }}
              disabled={!comentariosEntrevista.trim() || !calificacionEntrevista}
            >
              Guardar y Completar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      ;
      <Dialog open={showRechazoModal} onOpenChange={setShowRechazoModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Rechazar Candidato</DialogTitle>
            <DialogDescription>
              Sus comentarios son importantes para documentar las razones del rechazo y mejorar nuestros procesos de
              selección.
            </DialogDescription>
          </DialogHeader>
          <div className="py-2">
            <div className="mb-2">Por favor, indique los motivos del rechazo:</div>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
              <li>Falta de experiencia o habilidades requeridas</li>
              <li>Desajuste con la cultura organizacional</li>
              <li>Expectativas salariales fuera de rango</li>
              <li>Disponibilidad incompatible con el puesto</li>
              <li>Desempeño insatisfactorio en la entrevista</li>
            </ul>
          </div>
          <div className="py-4">
            <Label htmlFor="comentariosRechazo">Motivo del rechazo</Label>
            <Textarea
              id="comentariosRechazo"
              value={comentariosRechazo}
              onChange={(e) => {
                setComentariosRechazo(e.target.value)
                setComentariosRechazoLength(e.target.value.length)
              }}
              placeholder="Ingrese los motivos para rechazar al candidato..."
              className="mt-2"
              rows={5}
              maxLength={2000}
            />
            <div className="text-xs text-gray-500 text-right mt-1">{comentariosRechazoLength}/2000</div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRechazoModal(false)}>
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                toast({
                  title: "Candidato rechazado",
                  description: "El candidato ha sido marcado como rechazado.",
                })
                setShowRechazoModal(false)
                setComentariosRechazo("")
              }}
              disabled={!comentariosRechazo.trim()}
            >
              Confirmar Rechazo
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      ;
      <Dialog open={showResultadosEntrevistaModal} onOpenChange={setShowResultadosEntrevistaModal}>
        <DialogContent className="sm:max-w-md">
          <button
            onClick={() => setShowResultadosEntrevistaModal(false)}
            className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Cerrar</span>
          </button>
          <DialogHeader>
            <DialogTitle>Resultados de la Entrevista</DialogTitle>
            <DialogDescription>Calificación y comentarios del reclutador</DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <div>
              <h4 className="text-sm font-medium mb-2">Calificación del candidato en la entrevista</h4>
              <div className="grid grid-cols-5 gap-1">
                <Button
                  type="button"
                  variant="outline"
                  disabled
                  className={`text-xs py-1 px-2 h-8 ${
                    calificacionResultados === "Muy Malo" ? "bg-blue-600 text-white" : "bg-white text-black"
                  }`}
                >
                  Muy Malo
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled
                  className={`text-xs py-1 px-2 h-8 ${
                    calificacionResultados === "Malo" ? "bg-blue-600 text-white" : "bg-white text-black"
                  }`}
                >
                  Malo
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled
                  className={`text-xs py-1 px-2 h-8 ${
                    calificacionResultados === "Regular" ? "bg-blue-600 text-white" : "bg-white text-black"
                  }`}
                >
                  Regular
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled
                  className={`text-xs py-1 px-2 h-8 ${
                    calificacionResultados === "Bueno" ? "bg-blue-600 text-white" : "bg-white text-black"
                  }`}
                >
                  Bueno
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled
                  className={`text-xs py-1 px-2 h-8 ${
                    calificacionResultados === "Muy Bueno" ? "bg-blue-600 text-white" : "bg-white text-black"
                  }`}
                >
                  Muy Bueno
                </Button>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium mb-2">Comentarios del candidato</h4>
              <div className="border rounded-md p-3 bg-gray-50 text-sm text-gray-700 min-h-[120px]">
                El candidato tuvo un desempeño aceptable durante la entrevista y su experiencia parece estar alineada
                con lo requerido para el puesto, procederemos a enviar una prueba para evaluar sus resultados y
                considerarlo en los siguientes pasos del proceso de selección
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowResultadosEntrevistaModal(false)}>
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      ;
      <Dialog open={showProgramarEntrevistaModalSimple} onOpenChange={setShowProgramarEntrevistaModalSimple}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Programar Entrevista</DialogTitle>
            <DialogDescription>
              Complete los datos para programar una entrevista con {candidatoParaProgramar?.nombre}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fecha">Fecha</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                  <Input id="fecha" type="date" className="pl-10" required defaultValue={today} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="hora">Hora</Label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                  <Input id="hora" type="time" className="pl-10" required defaultValue={now} />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Tipo de entrevista</Label>
              <div className="flex space-x-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="presencial"
                    name="tipo"
                    value="presencial"
                    className="h-4 w-4"
                    defaultChecked
                    onChange={() => setEntrevistaModalidad("presencial")}
                  />
                  <Label htmlFor="presencial" className="flex items-center">
                    <MapPin className="mr-1 h-4 w-4 text-gray-500" />
                    Presencial
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="virtual"
                    name="tipo"
                    value="virtual"
                    className="h-4 w-4"
                    onChange={() => setEntrevistaModalidad("virtual")}
                  />
                  <Label htmlFor="virtual" className="flex items-center">
                    <Video className="mr-1 h-4 w-4 text-gray-500" />
                    Virtual
                  </Label>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="ubicacion">
                {entrevistaModalidad === "presencial" ? "Ubicación" : "Enlace de reunión"}
              </Label>
              <Input
                id="ubicacion"
                placeholder={
                  entrevistaModalidad === "presencial"
                    ? "Ej: Oficina Principal, Punta Cana"
                    : "Ej: https://meet.google.com/xxx-xxxx-xxx o Zoom"
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="entrevistador">Entrevistador</Label>
              <Input id="entrevistador" placeholder="Ingrese el nombre del entrevistador" required />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowProgramarEntrevistaModalSimple(false)}>
              Cancelar
            </Button>
            <Button
              onClick={() => {
                toast({
                  title: "Entrevista programada",
                  description: "La entrevista ha sido programada correctamente.",
                })
                setShowProgramarEntrevistaModalSimple(false)
              }}
            >
              Programar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      ;
      <Dialog open={showConfirmEnviarPruebaModal} onOpenChange={setShowConfirmEnviarPruebaModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Confirmar envío de prueba</DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea enviar una solicitud al candidato para que presente las pruebas asociadas a la
              vacante?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setShowConfirmEnviarPruebaModal(false)}>
              Cancelar
            </Button>
            <Button
              onClick={() => {
                setShowConfirmEnviarPruebaModal(false)
                onEnviarPrueba(entrevistaSeleccionada)
              }}
            >
              Enviar prueba
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      ;
      <Dialog open={showProgramarEntrevistaModal} onOpenChange={setShowProgramarEntrevistaModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Programar entrevista</DialogTitle>
            <DialogDescription>
              Programa una entrevista con María Rodríguez para el puesto de Chef Ejecutivo.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>Seleccione candidato</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccione candidato" />
                </SelectTrigger>
                <SelectContent>
                  {candidatosData.map((candidato) => (
                    <SelectItem key={candidato.id} value={candidato.id}>
                      {candidato.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Modalidad de entrevista</Label>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="presencial"
                    name="modalidad"
                    value="presencial"
                    className="h-4 w-4"
                    defaultChecked
                  />
                  <Label htmlFor="presencial" className="flex items-center">
                    <MapPin className="mr-1 h-4 w-4 text-gray-500" />
                    Presencial
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="radio" id="virtual" name="modalidad" value="virtual" className="h-4 w-4" />
                  <Label htmlFor="virtual" className="flex items-center">
                    <Video className="mr-1 h-4 w-4 text-gray-500" />
                    Virtual
                  </Label>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Fecha</Label>
                  <div className="relative">
                    <Input type="date" defaultValue="2025-04-21" className="pl-10" />
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Hora</Label>
                  <div className="relative">
                    <Input type="time" defaultValue="10:00" className="pl-10" />
                    <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowProgramarEntrevistaModal(false)}>
                Cancelar
              </Button>
              <Button onClick={confirmarProgramarEntrevista}>Programar entrevista</Button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
      ;
      <Dialog open={showEnviarPruebaModal} onOpenChange={setShowEnviarPruebaModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Enviar Prueba</DialogTitle>
            <DialogDescription>
              Enviar prueba psicométrica al candidato {entrevistaSeleccionada?.nombre}
            </DialogDescription>
          </DialogHeader>
          {enviarPruebaExito ? (
            <div className="flex flex-col items-center justify-center py-8">
              <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                <Check className="h-8 w-8 text-green-600" />
              </div>
              <p className="text-center font-medium text-lg">¡Prueba enviada con éxito!</p>
              <p className="text-center text-gray-500 mt-2">
                El candidato recibirá un correo electrónico con las instrucciones para realizar la prueba.
              </p>
            </div>
          ) : (
            <>
              <div className="py-4 space-y-4">
                <div className="space-y-2">
                  <Label>Seleccione prueba</Label>
                  <Select defaultValue="psicometrica">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="psicometrica">Prueba Psicométrica Estándar</SelectItem>
                      <SelectItem value="personalidad">Test de Personalidad</SelectItem>
                      <SelectItem value="aptitud">Prueba de Aptitud</SelectItem>
                      <SelectItem value="tecnica">Evaluación Técnica</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Fecha límite</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                    <Input type="date" className="pl-10" defaultValue="2025-04-28" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mensaje">Mensaje para el candidato (opcional)</Label>
                  <Textarea
                    id="mensaje"
                    placeholder="Escriba un mensaje personalizado para el candidato..."
                    className="resize-none"
                    rows={3}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowEnviarPruebaModal(false)}>
                  Cancelar
                </Button>
                <Button onClick={confirmarEnviarPrueba}>Enviar Prueba</Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
      <Dialog open={showAdjudicarVacanteModal} onOpenChange={setShowAdjudicarVacanteModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader className="space-y-2">
            <DialogTitle>Adjudicar vacante</DialogTitle>
            <DialogDescription>
              Al adjudicar la vacante, el candidato seleccionado será notificado y pasará a la fase final del proceso.
              Podrás contactarlo para coordinar su incorporación.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm">
              ¿Confirmas que deseas adjudicar la vacante de Chef Ejecutivo a {candidatoSeleccionado?.nombre}?
            </p>
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md text-blue-700 text-sm">
              <p>Esta acción notificará al candidato seleccionado y cerrará el proceso para los demás candidatos.</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAdjudicarVacanteModal(false)}>
              Cancelar
            </Button>
            <Button onClick={confirmarAdjudicacion} className="bg-blue-600 hover:bg-blue-700">
              Adjudicar vacante
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={showFinalizarProcesoModal} onOpenChange={setShowFinalizarProcesoModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader className="space-y-2">
            <DialogTitle>Finalizar proceso de selección</DialogTitle>
            <DialogDescription>
              Al finalizar el proceso de selección, se cerrará la vacante y se notificará al candidato seleccionado.
              Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p>¿Estás seguro de que deseas finalizar el proceso de selección para el puesto de Chef Ejecutivo?</p>
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md text-blue-700 text-sm">
              <p>
                Al confirmar, se cerrará la vacante y se iniciará el proceso de incorporación del candidato
                seleccionado.
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowFinalizarProcesoModal(false)}>
              Cancelar
            </Button>
            <Button onClick={confirmarFinalizacionProceso} className="bg-blue-600 hover:bg-blue-700">
              Finalizar proceso de selección
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
