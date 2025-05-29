"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import * as XLSX from "xlsx";
import {
  Plus,
  Search,
  LayoutGrid,
  List,
  Users,
  CalendarIcon,
  CheckCircle,
  Briefcase,
  Eye,
  MapPin,
  Building,
  Clock,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ChevronsLeft,
  ChevronsRight,
  Edit,
  Copy,
  XCircle,
  Download,
  FilterX,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { toast } from "@/components/ui/use-toast"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import type { DateRange } from "react-day-picker"
import { format, isWithinInterval, parse } from "date-fns"
import { es } from "date-fns/locale"

// Estilos personalizados para botones
const customButtonStyles = `
  .custom-button-styles {
    -webkit-text-size-adjust: 100%;
    tab-size: 4;
    font-feature-settings: normal;
    font-variation-settings: normal;
    -webkit-tap-highlight-color: transparent;
    --radius: 0.5rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    white-space: nowrap;
    border-radius: calc(var(--radius) - 2px);
    padding-left: 0.75rem;
    padding-right: 0.75rem;
    font-size: 0.875rem;
    line-height: 1.25rem;
    font-weight: 500;
    transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }
  
  .custom-button-styles:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }
`

// Función para calcular días restantes
const calcularDiasRestantes = (fechaCierre: string) => {
  const [dia, mes, anio] = fechaCierre.split("/").map(Number)
  const fechaCierreObj = new Date(anio, mes - 1, dia) // Mes es 0-indexado en JavaScript
  const hoy = new Date()

  // Resetear las horas para comparar solo fechas
  fechaCierreObj.setHours(0, 0, 0, 0)
  hoy.setHours(0, 0, 0, 0)

  const diferenciaMilisegundos = fechaCierreObj.getTime() - hoy.getTime()
  const diasRestantes = Math.ceil(diferenciaMilisegundos / (1000 * 60 * 60 * 24))

  return diasRestantes
}

// Datos de ejemplo para las vacantes
const vacantes = [
  {
    id: "1",
    codigo: "CHF-2025-001",
    titulo: "Chef Ejecutivo",
    descripcion:
      "Buscamos un Chef Ejecutivo con experiencia en cocina internacional y gestión de equipos para nuestro resort de lujo en Punta Cana.",
    departamento: "Cocina",
    ubicacion: "Punta Cana",
    modalidad: "Presencial",
    fechaPublicacion: "01/03/2025",
    fechaCierre: "31/03/2025",
    estado: "Activa",
    candidatos: 48,
    progreso: 96,
    tags: ["Lujo", "Internacional", "Equipo"],
    empresa: "Grupo Puntacana",
    sucursal: "Puntacana Resort & Club",
  },
  {
    id: "2",
    codigo: "MKT-2025-002",
    titulo: "Especialista en Marketing Turístico",
    descripcion:
      "Buscamos un especialista en marketing digital con experiencia en el sector turístico para desarrollar estrategias de promoción para nuestros hoteles.",
    departamento: "Marketing",
    ubicacion: "Santo Domingo",
    modalidad: "Híbrido",
    fechaPublicacion: "05/03/2025",
    fechaCierre: "05/04/2025",
    estado: "Activa",
    candidatos: 32,
    progreso: 64,
    tags: ["Digital", "Turismo", "Estrategias"],
    empresa: "Meliá Hotels",
    sucursal: "Oficina Central",
  },
  {
    id: "3",
    codigo: "OPS-2025-003",
    titulo: "Gerente de Operaciones",
    descripcion:
      "Buscamos un Gerente de Operaciones con experiencia en el sector hotelero para supervisar todas las operaciones diarias de nuestro hotel en La Romana.",
    departamento: "Administración",
    ubicacion: "La Romana",
    modalidad: "Presencial",
    fechaPublicacion: "10/03/2025",
    fechaCierre: "10/04/2025",
    estado: "Activa",
    candidatos: 18,
    progreso: 36,
    tags: ["Hotelero", "Supervisión", "Operaciones"],
    empresa: "Casa de Campo",
    sucursal: "Resort La Romana",
  },
  {
    id: "4",
    codigo: "REC-2025-004",
    titulo: "Recepcionista",
    descripcion:
      "Buscamos recepcionista con experiencia en atención al cliente y manejo de sistemas de reservas para nuestro hotel en Punta Cana.",
    departamento: "Recepción",
    ubicacion: "Punta Cana",
    modalidad: "Presencial",
    fechaPublicacion: "15/05/2025",
    fechaCierre: "15/06/2025",
    estado: "Finalizada",
    candidatos: 25,
    progreso: 100,
    tags: ["Atención al cliente", "Reservas"],
    empresa: "Hoteles ACME",
    sucursal: "ACME Punta Cana",
  },
  {
    id: "5",
    codigo: "MNT-2025-005",
    titulo: "Técnico de Mantenimiento",
    descripcion:
      "Buscamos técnico de mantenimiento con experiencia en instalaciones hoteleras para nuestro resort en La Romana.",
    departamento: "Mantenimiento",
    ubicacion: "La Romana",
    modalidad: "Presencial",
    fechaPublicacion: "20/05/2025",
    fechaCierre: "20/06/2025",
    estado: "Finalizada",
    candidatos: 15,
    progreso: 100,
    tags: ["Instalaciones", "Hotelería"],
    empresa: "Hoteles ACME",
    sucursal: "ACME La Romana",
  },
  {
    id: "6",
    codigo: "SRV-2025-006",
    titulo: "Camarero",
    descripcion:
      "Buscamos camarero con experiencia en restaurantes de alta categoría para nuestro hotel en Santo Domingo.",
    departamento: "Servicio",
    ubicacion: "Santo Domingo",
    modalidad: "Presencial",
    fechaPublicacion: "25/05/2025",
    fechaCierre: "25/06/2025",
    estado: "Activa",
    candidatos: 30,
    progreso: 60,
    tags: ["Restaurante", "Atención al cliente"],
    empresa: "InterContinental",
    sucursal: "InterContinental Santo Domingo",
  },
  {
    id: "7",
    codigo: "EVT-2025-007",
    titulo: "Coordinador de Eventos",
    descripcion:
      "Buscamos coordinador de eventos con experiencia en organización de bodas y eventos corporativos para nuestro hotel en Punta Cana.",
    departamento: "Eventos",
    ubicacion: "Punta Cana",
    modalidad: "Presencial",
    fechaPublicacion: "01/05/2025",
    fechaCierre: "01/06/2025",
    estado: "Activa",
    candidatos: 22,
    progreso: 44,
    tags: ["Eventos", "Bodas", "Corporativo"],
    empresa: "Hard Rock Hotel",
    sucursal: "Hard Rock Punta Cana",
  },
  {
    id: "8",
    codigo: "SPA-2025-008",
    titulo: "Terapeuta de Spa",
    descripcion:
      "Buscamos terapeuta de spa con experiencia en masajes y tratamientos corporales para nuestro resort en Bávaro.",
    departamento: "Spa & Wellness",
    ubicacion: "Bávaro",
    modalidad: "Presencial",
    fechaPublicacion: "03/05/2025",
    fechaCierre: "03/06/2025",
    estado: "Activa",
    candidatos: 14,
    progreso: 28,
    tags: ["Spa", "Masajes", "Bienestar"],
    empresa: "Barceló Hotels",
    sucursal: "Barceló Bávaro Palace",
  },
  {
    id: "9",
    codigo: "FIN-2025-009",
    titulo: "Analista Financiero",
    descripcion:
      "Buscamos analista financiero con experiencia en el sector hotelero para nuestra oficina central en Santo Domingo.",
    departamento: "Finanzas",
    ubicacion: "Santo Domingo",
    modalidad: "Híbrido",
    fechaPublicacion: "05/05/2025",
    fechaCierre: "05/06/2025",
    estado: "Activa",
    candidatos: 10,
    progreso: 20,
    tags: ["Finanzas", "Análisis", "Reportes"],
    empresa: "Grupo Piñero",
    sucursal: "Oficina Central",
  },
  {
    id: "10",
    codigo: "SEC-2025-010",
    titulo: "Supervisor de Seguridad",
    descripcion: "Buscamos supervisor de seguridad con experiencia en hoteles para nuestro resort en Cap Cana.",
    departamento: "Seguridad",
    ubicacion: "Cap Cana",
    modalidad: "Presencial",
    fechaPublicacion: "08/05/2025",
    fechaCierre: "08/06/2025",
    estado: "Activa",
    candidatos: 8,
    progreso: 16,
    tags: ["Seguridad", "Supervisión", "Protocolos"],
    empresa: "Sanctuary Cap Cana",
    sucursal: "Sanctuary Resort",
  },
  {
    id: "11",
    codigo: "IT-2025-011",
    titulo: "Técnico de Soporte IT",
    descripcion:
      "Buscamos técnico de soporte IT con experiencia en sistemas hoteleros para nuestro hotel en Juan Dolio.",
    departamento: "Tecnología",
    ubicacion: "Juan Dolio",
    modalidad: "Presencial",
    fechaPublicacion: "10/05/2025",
    fechaCierre: "10/06/2025",
    estado: "Finalizada",
    candidatos: 12,
    progreso: 100,
    tags: ["IT", "Soporte", "Sistemas"],
    empresa: "Coral Hospitality",
    sucursal: "Coral Costa Caribe",
  },
  {
    id: "12",
    codigo: "RH-2025-012",
    titulo: "Especialista en Recursos Humanos",
    descripcion:
      "Buscamos especialista en RRHH con experiencia en reclutamiento y selección para nuestra oficina en Santo Domingo.",
    departamento: "Recursos Humanos",
    ubicacion: "Santo Domingo",
    modalidad: "Híbrido",
    fechaPublicacion: "15/05/2025",
    fechaCierre: "15/06/2025",
    estado: "Finalizada",
    candidatos: 20,
    progreso: 100,
    tags: ["RRHH", "Reclutamiento", "Selección"],
    empresa: "Hoteles ACME",
    sucursal: "Oficina Central",
  },
]

export default function VacantesPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [currentPage, setCurrentPage] = useState(1)
  const [activeTab, setActiveTab] = useState("activas")
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const itemsPerPageOptions = [10, 25, 50]

  const [departmentFilter, setDepartmentFilter] = useState("todos")
  const [locationFilter, setLocationFilter] = useState("todos")
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined)

  // Moved the useEffect hook inside the component
  useEffect(() => {
    // Agregar estilos al documento
    const style = document.createElement("style")
    style.innerHTML = customButtonStyles
    document.head.appendChild(style)

    // Cleanup function to remove the style when component unmounts
    return () => {
      if (style.parentNode) {
        style.parentNode.removeChild(style)
      }
    }
  }, [])

  // Modificar la función formatDateRange para que sea más simple
  const formatDateRange = () => {
    if (!dateRange?.from) {
      return "Filtrar por fecha"
    }
    if (dateRange.to) {
      return `${format(dateRange.from, "dd/MM/yyyy")} - ${format(dateRange.to, "dd/MM/yyyy")}`
    }
    return format(dateRange.from, "dd/MM/yyyy")
  }

  const clearDateFilter = () => {
    setDateRange(undefined)
    toast({
      title: "Filtro eliminado",
      description: "Se ha eliminado el filtro de fechas",
      duration: 3000,
    })
  }

  // Verificar si hay filtros activos
  const hasActiveFilters =
    searchTerm !== "" || departmentFilter !== "todos" || locationFilter !== "todos" || !!dateRange?.from

  // Función para limpiar todos los filtros
  const clearAllFilters = () => {
    setSearchTerm("")
    setDepartmentFilter("todos")
    setLocationFilter("todos")
    setDateRange(undefined)
    setCurrentPage(1)
    toast({
      title: "Filtros eliminados",
      description: "Se han eliminado todos los filtros aplicados",
      duration: 3000,
    })
  }

  // Filtrar vacantes según el término de búsqueda, el tab activo, departamento y ubicación
  const filteredVacantes = vacantes.filter((vacante) => {
    const matchesSearch =
      vacante.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vacante.departamento.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vacante.ubicacion.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vacante.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vacante.empresa.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesTab = activeTab === "activas" ? vacante.estado === "Activa" : vacante.estado === "Finalizada"

    const matchesDepartment =
      departmentFilter === "todos" || vacante.departamento.toLowerCase() === departmentFilter.toLowerCase()

    const matchesLocation =
      locationFilter === "todos" || vacante.ubicacion.toLowerCase() === locationFilter.toLowerCase()

    // Verificar si la fecha de cierre está dentro del rango seleccionado
    let matchesDateRange = true
    if (dateRange?.from) {
      const fechaCierre = parse(vacante.fechaCierre, "dd/MM/yyyy", new Date())
      if (dateRange.to) {
        // Si hay un rango completo, verificar si la fecha está dentro del intervalo
        matchesDateRange = isWithinInterval(fechaCierre, {
          start: dateRange.from,
          end: dateRange.to,
        })
      } else {
        // Si solo hay fecha de inicio, verificar si la fecha es igual o posterior
        matchesDateRange = fechaCierre >= dateRange.from
      }
    }

    return matchesSearch && matchesTab && matchesDepartment && matchesLocation && matchesDateRange
  })

  // Paginación
  const totalPages = Math.ceil(filteredVacantes.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedVacantes = filteredVacantes.slice(startIndex, startIndex + itemsPerPage)

  // Estadísticas para los KPIs
  const stats = {
    ofertasActivas: vacantes.filter((v) => v.estado === "Activa").length,
    totalCandidatos: vacantes.reduce((sum, v) => sum + v.candidatos, 0),
    entrevistas: 28, // Valor de ejemplo
    contrataciones: 12, // Valor de ejemplo
  }

  const getBadgeColor = (estado: string) => {
    return estado === "Activa"
      ? "bg-green-100 text-green-800 hover:bg-green-100"
      : "bg-red-100 text-red-800 hover:bg-red-100"
  }

  const getDepartmentColor = (departamento: string) => {
    const colors: Record<string, string> = {
      Cocina: "bg-blue-100 text-blue-800 hover:bg-blue-100",
      Marketing: "bg-purple-100 text-purple-800 hover:bg-purple-100",
      Administración: "bg-amber-100 text-amber-800 hover:bg-amber-100",
      Recepción: "bg-pink-100 text-pink-800 hover:bg-pink-100",
      Mantenimiento: "bg-emerald-100 text-emerald-800 hover:bg-emerald-100",
      Servicio: "bg-indigo-100 text-indigo-800 hover:bg-indigo-100",
      Eventos: "bg-rose-100 text-rose-800 hover:bg-rose-100",
    }
    return colors[departamento] || "bg-gray-100 text-gray-800 hover:bg-gray-100"
  }

  const exportToXLSX = () => {
  if (paginatedVacantes.length === 0) return;

  const data = paginatedVacantes.map((vacante) => ({
    Código: vacante.codigo.split("-").pop(),
    "Oferta de trabajo": vacante.titulo,
    "Departamento/Área": vacante.departamento,
    "Empresa/Sucursal": `${vacante.empresa} / ${vacante.sucursal}`,
    Modalidad: vacante.modalidad,
    Fechas: `Publicada: ${vacante.fechaPublicacion}`,
    Candidatos: `${vacante.candidatos}/50`,
    Estado: vacante.estado,
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Vacantes");

  XLSX.writeFile(workbook, "vacantes.xlsx");
};


  return (
    <div className="w-full max-w-full overflow-hidden">
      <div className="flex flex-col gap-6">
        {/* Encabezado y botón de nueva oferta */}
        <div className="flex flex-col sm:flex-row justify-between w-full mb-2 gap-4">
          <div className="flex items-center gap-3 sm:gap-6">
            <Button variant="outline" asChild className="gap-2 px-3">
              <Link href="/reclutamiento">
                <ChevronLeft className="h-5 w-5" />
                Volver
              </Link>
            </Button>
            <div>
              <h1 className="text-xl font-semibold">Gestión de Ofertas de Trabajo</h1>
              <p className="text-subtitle text-muted-foreground mt-1">
                Gestiona todas tus ofertas de trabajo desde aquí
              </p>
            </div>
          </div>
          <div className="w-full sm:w-auto">
            {/* Modificar el botón "Nueva Oferta" para que redirija a la nueva ruta */}
            <Button className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto" asChild>
              <Link href="/reclutamiento/vacantes/nueva" prefetch={false}>
                <Plus className="mr-2 h-4 w-4" />Nueva Oferta
              </Link>
            </Button>

            {/* Modificar el botón "Nuevo" para que también redirija a la nueva ruta */}
          </div>
        </div>

        {/* Filtros y controles - MOVIDO AQUÍ PARA ESTANDARIZAR */}
        <div className="flex flex-col gap-4 bg-white p-6 rounded-lg border shadow-sm sm:flex-row sm:items-center sm:justify-between">
          {/* Input de búsqueda */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre de oferta de trabajo, código..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 bg-white"
            />
          </div>

          {/* Filtros y botón */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-2">
            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger className="w-full sm:w-[180px] bg-white">
                <SelectValue placeholder="Filtrar por departamento" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos los departamentos</SelectItem>
                <SelectItem value="cocina">Cocina</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
                <SelectItem value="administración">Administración</SelectItem>
                <SelectItem value="recepción">Recepción</SelectItem>
                <SelectItem value="mantenimiento">Mantenimiento</SelectItem>
                <SelectItem value="servicio">Servicio</SelectItem>
                <SelectItem value="eventos">Eventos</SelectItem>
                <SelectItem value="spa & wellness">Spa & Wellness</SelectItem>
                <SelectItem value="finanzas">Finanzas</SelectItem>
                <SelectItem value="seguridad">Seguridad</SelectItem>
                <SelectItem value="tecnología">Tecnología</SelectItem>
                <SelectItem value="recursos humanos">Recursos Humanos</SelectItem>
              </SelectContent>
            </Select>
          <div className="flex w-full sm:w-auto gap-2">
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="w-full sm:w-[180px] bg-white">
                <SelectValue placeholder="Filtrar por ubicación" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todas las Sucursales</SelectItem>
                <SelectItem value="punta cana">Punta Cana</SelectItem>
                <SelectItem value="santo domingo">Santo Domingo</SelectItem>
                <SelectItem value="la romana">La Romana</SelectItem>
                <SelectItem value="bávaro">Bávaro</SelectItem>
                <SelectItem value="cap cana">Cap Cana</SelectItem>
                <SelectItem value="juan dolio">Juan Dolio</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              size="icon"
              onClick={clearAllFilters}
              disabled={!hasActiveFilters}
              className="bg-white border-gray-200 text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              title="Limpiar filtros"
            >
              <FilterX className="h-4 w-4" />
            </Button>
            </div>
          </div>
        </div>


        {/* KPIs */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard
            title="Ofertas Activas"
            value={stats.ofertasActivas}
            icon={Briefcase}
            color="text-blue-500"
            bgColor="bg-blue-50 dark:bg-blue-900/20"
          />
          <KpiCard
            title="Total Candidatos"
            value={stats.totalCandidatos}
            icon={Users}
            color="text-amber-500"
            bgColor="bg-amber-50 dark:bg-amber-900/20"
          />
          <KpiCard
            title="Entrevistas Programadas"
            value={stats.entrevistas}
            icon={CalendarIcon}
            color="text-green-500"
            bgColor="bg-green-50 dark:bg-green-900/20"
          />
          <KpiCard
            title="Contrataciones"
            value={stats.contrataciones}
            icon={CheckCircle}
            color="text-purple-500"
            bgColor="bg-purple-50 dark:bg-purple-900/20"
          />
        </div>


        {/* Tabs */}
        <Tabs defaultValue="activas" onValueChange={setActiveTab} className="w-full text-sm">
          <div className="mb-4">
            <h2 className="text-lg font-semibold mb-3">Listado Ofertas de Trabajo</h2>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
            {/* Tabs */}
            <TabsList className="grid grid-cols-2 w-full sm:w-1/3 bg-gray-100 rounded-md overflow-hidden p-0.5 text-sm">
              <TabsTrigger
                value="activas"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-sm py-1.5 text-sm"
              >
                Ofertas Activas
              </TabsTrigger>
              <TabsTrigger
                value="finalizadas"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-sm py-1.5 text-sm"
              >
                Ofertas Finalizadas
              </TabsTrigger>
            </TabsList>

            {/* Acciones */}
            <div className="flex flex-row flex-wrap gap-2 items-center justify-end sm:flex-grow">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="bg-white flex gap-2 justify-start max-w-full sm:max-w-[220px] truncate"
                  >
                    <CalendarIcon className="h-4 w-4" />
                    <span className="truncate">{formatDateRange()}</span>
                    {dateRange?.from && (
                      <X
                        className="h-4 w-4 ml-auto text-gray-500 hover:text-gray-700"
                        onClick={(e) => {
                          e.stopPropagation()
                          clearDateFilter()
                        }}
                      />
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="end">
                  <Calendar
                    initialFocus
                    mode="range"
                    defaultMonth={dateRange?.from}
                    selected={dateRange}
                    onSelect={setDateRange}
                    numberOfMonths={2}
                    locale={es}
                    onClear={clearDateFilter}
                  />
                </PopoverContent>
              </Popover>

              <Button
                variant="outline"
                className="bg-white whitespace-nowrap"
                onClick={exportToXLSX}
              >
                <Download className="h-4 w-4 mr-2" />
                Descargar
              </Button>

              <div className="flex border rounded-md overflow-hidden">
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("grid")}
                  className="rounded-none"
                >
                  <LayoutGrid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                  className="rounded-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>


          </div>

          <TabsContent value="activas" className="mt-0">
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {paginatedVacantes.length === 0 ? (
                  <div className="col-span-full text-center py-8 text-muted-foreground">
                    No se encontraron vacantes activas con los filtros seleccionados
                  </div>
                ) : (
                  paginatedVacantes.map((vacante) => <VacanteCard key={vacante.id} vacante={vacante} />)
                )}
              </div>
            ) : (
              <div className="overflow-x-auto border rounded-md border-gray-200">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200">
                      <th className="w-[8%] px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-400 border-r border-gray-100 last:border-r-0">
                        Código
                      </th>
                      <th className="w-[3%] px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-400 border-r border-gray-100 last:border-r-0">
                        Oferta de trabajo
                      </th>
                      <th className="w-[8%] px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-400 border-r border-gray-100 last:border-r-0">
                        Departamento/Área
                      </th>
                      <th className="w-[8%] px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-400 border-r border-gray-100 last:border-r-0">
                        Empresa/Sucursal
                      </th>
                      <th className="w-[8%] px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-400 border-r border-gray-100 last:border-r-0">
                        Modalidad
                      </th>
                      <th className="w-[8%] px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-400 border-r border-gray-100 last:border-r-0">
                        Fechas
                      </th>
                      <th className="w-[8%] px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-400 border-r border-gray-100 last:border-r-0">
                        Candidatos
                      </th>
                      <th className="w-[8%] px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-400 border-r border-gray-100 last:border-r-0">
                        Estado
                      </th>
                      <th className="w-[8%] px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-400 border-r border-gray-100 last:border-r-0">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
                    {paginatedVacantes.length === 0 ? (
                      <tr>
                        <td colSpan={9} className="px-4 py-8 text-center text-muted-foreground">
                          No se encontraron vacantes con los filtros seleccionados
                        </td>
                      </tr>
                    ) : (
                      paginatedVacantes.map((vacante) => (
                        <tr
                          key={vacante.id}
                          className="hover:bg-gray-50 dark:hover:bg-gray-800 border-b border-gray-200 last:border-b-0"
                        >
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="font-medium text-gray-600">{vacante.codigo.split("-").pop()}</div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="font-medium flex items-center">
                              <div className="p-1.5 rounded-full bg-blue-50 mr-2 flex items-center justify-center">
                                <Briefcase className="h-4 w-4 text-blue-500" />
                              </div>
                              {vacante.titulo}
                            </div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="text-gray-700">{vacante.departamento}</div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="flex flex-col">
                              <div className="flex items-center">
                                <Building className="h-3 w-3 mr-1 text-muted-foreground" />
                                <span className="font-medium">{vacante.empresa}</span>
                              </div>
                              <div className="flex items-center mt-1">
                                <MapPin className="h-3 w-3 mr-1 text-muted-foreground" />
                                <span className="text-sm text-muted-foreground">{vacante.sucursal}</span>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <Clock className="h-3 w-3 mr-1 text-muted-foreground" />
                              <span>{vacante.modalidad}</span>
                            </div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="text-sm">
                              <div>Publicada: {vacante.fechaPublicacion}</div>
                              {vacante.estado !== "Finalizada" && (
                                <div className="text-muted-foreground">
                                  {calcularDiasRestantes(vacante.fechaCierre) <= 1
                                    ? "Finaliza mañana"
                                    : `Finaliza ${calcularDiasRestantes(vacante.fechaCierre)} días`}
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <span>{vacante.candidatos}/50</span>
                              <div className="w-20">
                                <Progress value={vacante.progreso} className="h-2 bg-gray-200 [&>div]:bg-[#afd3ff]" />
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <Badge variant="outline" className={getBadgeColor(vacante.estado)}>
                              {vacante.estado}
                            </Badge>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                asChild
                                className="bg-gray-50 hover:bg-gray-100 text-black border border-gray-200"
                              >
                                <Link href={`/reclutamiento/vacantes/${vacante.id}`}>
                                  Ver detalles
                                  <ArrowRight className="ml-1 h-3 w-3" />
                                </Link>
                              </Button>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="outline" size="icon" className="h-8 w-8">
                                    <Plus className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem asChild>
                                    <Link href={`/reclutamiento/vacantes/${vacante.id}/editar`}>
                                      <Edit className="mr-2 h-4 w-4" />
                                      Editar oferta
                                    </Link>
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() => {
                                      toast({
                                        title: "Clonando oferta",
                                        description: "Redirigiendo al formulario de creación...",
                                      })
                                      // En una implementación real, aquí se pasarían los datos de la vacante
                                      router.push(`/reclutamiento/vacantes/crear?clone=${vacante.id}`)
                                    }}
                                  >
                                    <Copy className="mr-2 h-4 w-4" />
                                    Clonar
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() => {
                                      toast({
                                        title: "Cerrando oferta",
                                        description: "Abriendo confirmación...",
                                      })
                                      // Aquí se abriría el modal de confirmación
                                    }}
                                  >
                                    <XCircle className="mr-2 h-4 w-4" />
                                    Cerrar oferta
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </TabsContent>

          <TabsContent value="finalizadas" className="mt-0">
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {paginatedVacantes.length === 0 ? (
                  <div className="col-span-full text-center py-8 text-muted-foreground">
                    No se encontraron vacantes finalizadas con los filtros seleccionados
                  </div>
                ) : (
                  paginatedVacantes.map((vacante) => (
                    <Card key={vacante.id} className="border shadow-sm h-full flex flex-col">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <Badge variant="outline" className={getBadgeColor(vacante.estado)}>
                            {vacante.estado}
                          </Badge>
                          {vacante.estado !== "Finalizada" && (
                            <span className="text-sm text-muted-foreground">
                              {calcularDiasRestantes(vacante.fechaCierre) <= 1
                                ? "Finaliza mañana"
                                : `Finaliza ${calcularDiasRestantes(vacante.fechaCierre)} días`}
                            </span>
                          )}
                        </div>
                        <CardTitle className="text-lg mt-2 min-h-[3rem] line-clamp-2 flex items-start">
                          {vacante.titulo}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{vacante.descripcion}</p>
                      </CardHeader>
                      <CardContent className="pb-2 flex-grow">
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {vacante.tags.map((tag, tagIndex) => (
                            <Badge
                              key={tagIndex}
                              variant="outline"
                              className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 text-xs py-0.5 px-2"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="mt-3 text-sm">
                          <div className="flex items-center gap-1 mb-1">
                            <Building className="h-3 w-3 text-muted-foreground" />
                            <span className="font-medium">{vacante.empresa}</span>
                          </div>
                          <div className="flex items-center gap-1 mb-1">
                            <MapPin className="h-3 w-3 text-muted-foreground" />
                            <span className="text-muted-foreground">{vacante.sucursal}</span>
                          </div>
                        </div>
                        <div className="mt-6">
                          <div className="flex justify-between mb-1">
                            <span className="text-sm">{vacante.candidatos}/50 candidatos</span>
                          </div>
                          <Progress value={vacante.progreso} className="h-2 bg-gray-200 [&>div]:bg-[#afd3ff]" />
                        </div>
                      </CardContent>
                      <CardFooter className="pt-2 px-4 pb-4">
                        <div className="grid grid-cols-2 gap-2 w-full">
                          <Button
                            className="bg-gray-50 hover:bg-gray-100 text-black border border-gray-200 text-sm h-9 px-2"
                            asChild
                          >
                            <Link
                              href={`/reclutamiento/vacantes/${vacante.id}`}
                              className="flex items-center justify-center"
                            >
                              <span className="truncate">Ver detalles</span>
                              <ArrowRight className="ml-1 h-4 w-4 flex-shrink-0" />
                            </Link>
                          </Button>
                          <Button variant="outline" className="text-sm h-9 px-2" asChild>
                            <Link
                              href={`/reclutamiento?vacante=${encodeURIComponent(vacante.titulo)}`}
                              className="flex items-center justify-center"
                            >
                              <Eye className="mr-1 h-4 w-4 flex-shrink-0" />
                              <span className="truncate">Ver Candidatos</span>
                            </Link>
                          </Button>
                        </div>
                      </CardFooter>
                    </Card>
                  ))
                )}
              </div>
            ) : (
              <div className="overflow-x-auto border rounded-md border-gray-200">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200">
                      <th className="w-[8%] px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-400 border-r border-gray-100 last:border-r-0">
                        Código
                      </th>
                      <th className="w-[3%] px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-400 border-r border-gray-100 last:border-r-0">
                        Oferta de trabajo
                      </th>
                      <th className="w-[8%] px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-400 border-r border-gray-100 last:border-r-0">
                        Departamento/Área
                      </th>
                      <th className="w-[8%] px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-400 border-r border-gray-100 last:border-r-0">
                        Empresa/Sucursal
                      </th>
                      <th className="w-[8%] px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-400 border-r border-gray-100 last:border-r-0">
                        Modalidad
                      </th>
                      <th className="w-[8%] px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-400 border-r border-gray-100 last:border-r-0">
                        Fechas
                      </th>
                      <th className="w-[8%] px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-400 border-r border-gray-100 last:border-r-0">
                        Candidatos
                      </th>
                      <th className="w-[8%] px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-400 border-r border-gray-100 last:border-r-0">
                        Estado
                      </th>
                      <th className="w-[8%] px-4 py-3 text-left text-sm font-bold text-gray-700 dark:text-gray-400 border-r border-gray-100 last:border-r-0">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
                    {paginatedVacantes.length === 0 ? (
                      <tr>
                        <td colSpan={9} className="px-4 py-8 text-center text-muted-foreground">
                          No se encontraron vacantes con los filtros seleccionados
                        </td>
                      </tr>
                    ) : (
                      paginatedVacantes.map((vacante) => (
                        <tr
                          key={vacante.id}
                          className="hover:bg-gray-50 dark:hover:bg-gray-800 border-b border-gray-200 last:border-b-0"
                        >
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="font-medium text-gray-600">{vacante.codigo.split("-").pop()}</div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="font-medium flex items-center">
                              <div className="p-1.5 rounded-full bg-blue-50 mr-2 flex items-center justify-center">
                                <Briefcase className="h-4 w-4 text-blue-500" />
                              </div>
                              {vacante.titulo}
                            </div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="text-gray-700">{vacante.departamento}</div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="flex flex-col">
                              <div className="flex items-center">
                                <Building className="h-3 w-3 mr-1 text-muted-foreground" />
                                <span className="font-medium">{vacante.empresa}</span>
                              </div>
                              <div className="flex items-center mt-1">
                                <MapPin className="h-3 w-3 mr-1 text-muted-foreground" />
                                <span className="text-sm text-muted-foreground">{vacante.sucursal}</span>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <Clock className="h-3 w-3 mr-1 text-muted-foreground" />
                              <span>{vacante.modalidad}</span>
                            </div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="text-sm">
                              <div>Publicada: {vacante.fechaPublicacion}</div>
                              {vacante.estado !== "Finalizada" && (
                                <div className="text-muted-foreground">
                                  {calcularDiasRestantes(vacante.fechaCierre) <= 1
                                    ? "Finaliza mañana"
                                    : `Finaliza ${calcularDiasRestantes(vacante.fechaCierre)} días`}
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <span>{vacante.candidatos}/50</span>
                              <div className="w-20">
                                <Progress value={vacante.progreso} className="h-2 bg-gray-200 [&>div]:bg-[#afd3ff]" />
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <Badge variant="outline" className={getBadgeColor(vacante.estado)}>
                              {vacante.estado}
                            </Badge>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                asChild
                                className="bg-gray-50 hover:bg-gray-100 text-black border border-gray-200"
                              >
                                <Link href={`/reclutamiento/vacantes/${vacante.id}`}>
                                  Ver detalles
                                  <ArrowRight className="ml-1 h-3 w-3" />
                                </Link>
                              </Button>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="outline" size="icon" className="h-8 w-8">
                                    <Plus className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem asChild>
                                    <Link href={`/reclutamiento/vacantes/${vacante.id}/editar`}>
                                      <Edit className="mr-2 h-4 w-4" />
                                      Editar oferta
                                    </Link>
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() => {
                                      toast({
                                        title: "Clonando oferta",
                                        description: "Redirigiendo al formulario de creación...",
                                      })
                                      // En una implementación real, aquí se pasarían los datos de la vacante
                                      router.push(`/reclutamiento/vacantes/crear?clone=${vacante.id}`)
                                    }}
                                  >
                                    <Copy className="mr-2 h-4 w-4" />
                                    Clonar
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() => {
                                      toast({
                                        title: "Reabriendo oferta",
                                        description: "Abriendo confirmación...",
                                      })
                                      // Aquí se abriría el modal de confirmación para reabrir
                                    }}
                                  >
                                    <CheckCircle className="mr-2 h-4 w-4" />
                                    Reabrir oferta
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Paginación */}
        {filteredVacantes.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center-center mt-4 gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">
                Mostrando {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredVacantes.length)} de{" "}
                {filteredVacantes.length} vacantes
              </span>
              <Select
                value={itemsPerPage.toString()}
                onValueChange={(value) => {
                  setItemsPerPage(Number(value))
                  setCurrentPage(1)
                }}
              >
                <SelectTrigger className="w-[80px] h-8 text-xs bg-white">
                  <SelectValue>{itemsPerPage}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {itemsPerPageOptions.map((option) => (
                    <SelectItem key={option} value={option.toString()}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1"></div>
            <div className="flex items-center gap-2 ml-auto">
              <nav className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-9 bg-white"
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                  title="Primera página"
                >
                  <ChevronsLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 bg-white"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  title="Página anterior"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                <div className="hidden sm:flex items-center gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    // Show pages around current page
                    let pageNum = 1
                    if (totalPages <= 5) {
                      pageNum = i + 1
                    } else if (currentPage <= 3) {
                      pageNum = i + 1
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i
                    } else {
                      pageNum = currentPage - 2 + i
                    }

                    return (
                      <Button
                        key={pageNum}
                        variant={currentPage === pageNum ? "default" : "outline"}
                        size="icon"
                        className={`h-8 w-8 ${
                          currentPage === pageNum ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-white"
                        }`}
                        onClick={() => setCurrentPage(pageNum)}
                      >
                        {pageNum}
                      </Button>
                    )
                  })}
                </div>

                <span className="text-sm text-gray-500 sm:hidden px-1">
                  {currentPage}/{totalPages}
                </span>

                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 bg-white"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages || totalPages === 0}
                  title="Página siguiente"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 bg-white"
                  onClick={() => setCurrentPage(totalPages)}
                  disabled={currentPage === totalPages || totalPages === 0}
                  title="Última página"
                >
                  <ChevronsRight className="h-4 w-4" />
                </Button>
              </nav>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// Componente para las tarjetas de KPI
function KpiCard({
  title,
  value,
  icon: Icon,
  color,
  bgColor,
}: {
  title: string
  value: string | number
  icon: any
  color: string
  bgColor: string
}) {
  return (
    <Card className="border shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold mt-1">{value}</p>
          </div>
          <div className={`p-3 rounded-full ${bgColor}`}>
            <Icon className={`h-6 w-6 ${color}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Componente para las tarjetas de vacantes
function VacanteCard({ vacante }: { vacante: any }) {
  const getBadgeColor = (estado: string) => {
    return estado === "Activa"
      ? "bg-green-100 text-green-800 hover:bg-green-100"
      : "bg-red-100 text-red-800 hover:bg-red-100"
  }

  const getDepartmentColor = (departamento: string) => {
    const colors: Record<string, string> = {
      Cocina: "bg-blue-100 text-blue-800 hover:bg-blue-100",
      Marketing: "bg-purple-100 text-purple-800 hover:bg-purple-100",
      Administración: "bg-amber-100 text-amber-800 hover:bg-amber-100",
      Recepción: "bg-pink-100 text-pink-800 hover:bg-pink-100",
      Mantenimiento: "bg-emerald-100 text-emerald-800 hover:bg-emerald-100",
      Servicio: "bg-indigo-100 text-indigo-800 hover:bg-indigo-100",
      Eventos: "bg-rose-100 text-rose-800 hover:bg-rose-100",
    }
    return colors[departamento] || "bg-gray-100 text-gray-800 hover:bg-gray-100"
  }

  const getLocationColor = () => {
    return "bg-violet-100 text-violet-800 hover:bg-violet-100"
  }

  const getModalityColor = () => {
    return "bg-orange-100 text-orange-800 hover:bg-orange-100"
  }

  const diasRestantes = calcularDiasRestantes(vacante.fechaCierre)

  return (
    <Card className="border shadow-sm h-full flex flex-col">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <Badge variant="outline" className={getBadgeColor(vacante.estado)}>
            {vacante.estado}
          </Badge>
          {vacante.estado !== "Finalizada" && (
            <div className="text-sm text-muted-foreground text-right">
              <div>
                Creada el {" "}
                {new Date(vacante.fechaPublicacion).toLocaleDateString("es-ES", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                })}
              </div>
              <div>
                {diasRestantes < 0 ? "Finalizada" : `Faltan ${diasRestantes} días`}
              </div>
            </div>
          )}
        </div>
        <CardTitle className="text-lg mt-2 min-h-[3rem] line-clamp-2 flex items-start">{vacante.titulo}</CardTitle>
        <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{vacante.descripcion}</p>
      </CardHeader>
      <CardContent className="pb-2 flex-grow">
        <div className="flex flex-wrap gap-1.5 mt-2">
          {vacante.tags.map((tag, tagIndex) => (
            <Badge
              key={tagIndex}
              variant="outline"
              className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 text-xs py-0.5 px-2"
            >
              {tag}
            </Badge>
          ))}
        </div>
        <div className="mt-3 text-sm">
          <div className="flex items-center gap-1 mb-1">
            <Building className="h-3 w-3 text-muted-foreground" />
            <span className="font-medium">{vacante.empresa}</span>
          </div>
          <div className="flex items-center gap-1 mb-1">
            <MapPin className="h-3 w-3 text-muted-foreground" />
            <span className="text-muted-foreground">{vacante.sucursal}</span>
          </div>
        </div>
        <div className="mt-6">
          <div className="flex justify-between mb-1">
            <span className="text-sm">{vacante.candidatos}/50 candidatos</span>
          </div>
          <Progress value={vacante.progreso} className="h-2 bg-gray-200 [&>div]:bg-[#afd3ff]" />
        </div>
      </CardContent>
      <CardFooter className="pt-2 px-4 pb-4">
        <div className="grid grid-cols-2 gap-2 w-full">
          <Button className="bg-gray-50 hover:bg-gray-100 text-black border border-gray-200 text-sm h-9 px-2" asChild>
            <Link href={`/reclutamiento/vacantes/${vacante.id}`} className="flex items-center justify-center">
              <span className="truncate">Ver detalles</span>
              <ArrowRight className="ml-1 h-4 w-4 flex-shrink-0" />
            </Link>
          </Button>
          <Button variant="outline" className="text-sm h-9 px-2" asChild>
            <Link
              href={`/reclutamiento?vacante=${encodeURIComponent(vacante.titulo)}`}
              className="flex items-center justify-center"
            >
              <Eye className="mr-1 h-4 w-4 flex-shrink-0" />
              <span className="truncate">Ver Candidatos</span>
            </Link>
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
