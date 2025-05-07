"use client"

import { useState, useEffect } from "react"
import SolicitudesStats from "@/components/solicitudes/solicitudes-stats"
import SolicitudesTable from "@/components/solicitudes/solicitudes-table"
import SolicitudesCards from "@/components/solicitudes/solicitudes-cards"
import SolicitudesFilters, { type SolicitudesFilters as FilterType } from "@/components/solicitudes/solicitudes-filters"
import SolicitudesTabs from "@/components/solicitudes/solicitudes-tabs"
import { toast } from "sonner"
import { ChevronLeft, PlusIcon } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Calendar,
  Home,
  Stethoscope,
  Umbrella,
  User,
  Clock,
  Mail,
  AlarmClock,
  ArrowRightLeft,
  Coins,
  Banknote,
  Tag,
} from "lucide-react"
import SolicitudFormModal from "@/components/solicitudes/solicitud-form-modal"
import { useMobile } from "@/hooks/use-mobile"
import { useUserRole } from "@/components/sidebar"

// Definir los tipos de solicitudes disponibles
const tiposSolicitud = [
  {
    id: "vacaciones",
    nombre: "Vacaciones",
    icono: <Umbrella className="h-4 w-4 text-blue-600" />,
    descripcion: "Solicitud de días libres remunerados",
    categoria: "ausencias",
  },
  {
    id: "permiso",
    nombre: "Permiso",
    icono: <Calendar className="h-4 w-4 text-blue-600" />,
    descripcion: "Solicitud para ausentarse por tiempo limitado",
    categoria: "ausencias",
  },
  {
    id: "licencia",
    nombre: "Licencia Médica",
    icono: <Stethoscope className="h-4 w-4 text-blue-600" />,
    descripcion: "Ausencia por motivos de salud",
    categoria: "ausencias",
  },
  {
    id: "suspension",
    nombre: "Suspensión",
    icono: <Clock className="h-4 w-4 text-blue-600" />,
    descripcion: "Solicitud de suspensión temporal",
    categoria: "ausencias",
  },
  {
    id: "cambio-horario",
    nombre: "Cambio de Horario",
    icono: <AlarmClock className="h-4 w-4 text-blue-600" />,
    descripcion: "Modificación de horario laboral",
    categoria: "cambios",
  },
  {
    id: "cambio-posicion",
    nombre: "Cambio de Posición",
    icono: <ArrowRightLeft className="h-4 w-4 text-blue-600" />,
    descripcion: "Solicitud de transferencia o cambio de puesto",
    categoria: "cambios",
  },
  {
    id: "cambio-propina",
    nombre: "Cambio de Propina",
    icono: <Coins className="h-4 w-4 text-blue-600" />,
    descripcion: "Ajuste en la distribución de propinas",
    categoria: "cambios",
  },
  {
    id: "prestamo",
    nombre: "Avances",
    icono: <Banknote className="h-4 w-4 text-blue-600" />,
    descripcion: "Solicitud de avance o adelanto de salario",
    categoria: "cambios",
  },
  {
    id: "cartas",
    nombre: "Cartas",
    icono: <Mail className="h-4 w-4 text-blue-600" />,
    descripcion: "Solicitud de documentos oficiales",
    categoria: "documentos",
  },
  {
    id: "uniforme",
    nombre: "Uniforme",
    icono: <Tag className="h-4 w-4 text-blue-600" />,
    descripcion: "Solicitud de uniforme de trabajo",
    categoria: "otros",
  },
  {
    id: "alojamiento",
    nombre: "Cambio de Alojamiento",
    icono: <Home className="h-4 w-4 text-blue-600" />,
    descripcion: "Solicitud de cambio de alojamiento",
    categoria: "otros",
  },
  {
    id: "actualizacion",
    nombre: "Salida",
    icono: <User className="h-4 w-4 text-blue-600" />,
    descripcion: "Solicitud de salida o terminación de contrato",
    categoria: "otros",
  },
]

const tiposSolicitudEmpleado = [
  {
    id: "vacaciones",
    nombre: "Vacaciones",
    icono: <Umbrella className="h-4 w-4 text-blue-600" />,
    descripcion: "Solicitud de días libres remunerados",
    categoria: "ausencias",
  },
  {
    id: "permiso",
    nombre: "Permiso",
    icono: <Calendar className="h-4 w-4 text-blue-600" />,
    descripcion: "Solicitud para ausentarse por tiempo limitado",
    categoria: "ausencias",
  },
  {
    id: "licencia",
    nombre: "Licencia Médica",
    icono: <Stethoscope className="h-4 w-4 text-blue-600" />,
    descripcion: "Ausencia por motivos de salud",
    categoria: "ausencias",
  },
  {
    id: "cambio-horario",
    nombre: "Cambio de Horario",
    icono: <AlarmClock className="h-4 w-4 text-blue-600" />,
    descripcion: "Modificación de horario laboral",
    categoria: "cambios",
  },
  {
    id: "cambio-posicion",
    nombre: "Cambio de Posición",
    icono: <ArrowRightLeft className="h-4 w-4 text-blue-600" />,
    descripcion: "Solicitud de transferencia o cambio de puesto",
    categoria: "cambios",
  },
  {
    id: "cambio-propina",
    nombre: "Cambio de Propina",
    icono: <Coins className="h-4 w-4 text-blue-600" />,
    descripcion: "Ajuste en la distribución de propinas",
    categoria: "cambios",
  },
  {
    id: "prestamo",
    nombre: "Avances",
    icono: <Banknote className="h-4 w-4 text-blue-600" />,
    descripcion: "Solicitud de avance o adelanto de salario",
    categoria: "cambios",
  },
  {
    id: "cartas",
    nombre: "Cartas",
    icono: <Mail className="h-4 w-4 text-blue-600" />,
    descripcion: "Solicitud de documentos oficiales",
    categoria: "documentos",
  },
  {
    id: "uniforme",
    nombre: "Uniforme",
    icono: <Tag className="h-4 w-4 text-blue-600" />,
    descripcion: "Solicitud de uniforme de trabajo",
    categoria: "otros",
  },
  {
    id: "alojamiento",
    nombre: "Cambio de Alojamiento",
    icono: <Home className="h-4 w-4 text-blue-600" />,
    descripcion: "Solicitud de cambio de alojamiento",
    categoria: "otros",
  },
  {
    id: "actualizacion",
    nombre: "Salida",
    icono: <User className="h-4 w-4 text-blue-600" />,
    descripcion: "Solicitud de salida o terminación de contrato",
    categoria: "otros",
  },
]

export default function SolicitudesPage() {
  const isMobile = useMobile()
  const [viewMode, setViewMode] = useState<"list" | "grid">("list")
  const [activeTab, setActiveTab] = useState("todas")
  const [showExportDialog, setShowExportDialog] = useState(false)
  const [filters, setFilters] = useState<FilterType>({
    searchTerm: "",
    tipoSeleccionado: [],
    estadoSeleccionado: [],
  })
  const [showTiposModal, setShowTiposModal] = useState(false)
  const [showFormModal, setShowFormModal] = useState(false)
  const [selectedTipo, setSelectedTipo] = useState<string>("")
  const { isAdmin } = useUserRole()
  // Establecer el modo de visualización predeterminado según el dispositivo
  useEffect(() => {
    setViewMode(isMobile ? "grid" : "list")
  }, [isMobile])

  const getTiposFiltrados = () => {
    return tiposSolicitud
  }

  const handleViewChange = (view: "list" | "grid") => {
    setViewMode(view)
  }

  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
  }

  // Modificar la función handleFiltersChange para evitar actualizaciones innecesarias
  const handleFiltersChange = (newFilters: FilterType) => {
    // Solo actualizar si los filtros realmente cambiaron
    if (
      newFilters.searchTerm !== filters.searchTerm ||
      JSON.stringify(newFilters.tipoSeleccionado) !== JSON.stringify(filters.tipoSeleccionado) ||
      JSON.stringify(newFilters.estadoSeleccionado) !== JSON.stringify(filters.estadoSeleccionado)
    ) {
      setFilters(newFilters)
    }
  }

  const handleExport = () => {
    // Lógica de exportación
    toast({
      title: "Exportando datos",
      description: "Preparando archivo para descarga...",
    })
    setTimeout(() => {
      toast({
        title: "Exportación completada",
        description: "Los datos se han exportado correctamente.",
      })
      setShowExportDialog(false)
    }, 1500)
  }

  const handleTipoSolicitudClick = (tipo: string) => {
    setSelectedTipo(tipo)
    // Cerrar primero el modal de tipos
    setShowTiposModal(false)
    // Luego abrir el modal de formulario en el siguiente ciclo
    setTimeout(() => {
      setShowFormModal(true)
    }, 0)
  }

  const handleFormClose = () => {
    // Primero cerrar el modal
    setShowFormModal(false)
    // Luego, en el siguiente ciclo, limpiar el tipo seleccionado
    setTimeout(() => {
      setSelectedTipo("")
    }, 0)
  }

  // Asegurarse de que se muestren todos los tipos cuando la categoría es "todas"

  return (
    <div className="w-full max-w-full overflow-hidden">
      <div className="flex flex-col sm:flex-row justify-between w-full mb-2 gap-4">
        <div className="flex items-center gap-3 sm:gap-6">
          <Button variant="outline" asChild className="gap-1 sm:gap-2 px-2 sm:px-3 h-9 sm:h-10">
            <Link href="/">
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="text-sm sm:text-base">Volver</span>
            </Link>
          </Button>
          <div>
            <h1 className="text-lg sm:text-xl font-semibold">Solicitudes</h1>
            <p className="text-subtitle text-sm mt-0.5 sm:mt-1">Gestiona todas tus solicitudes desde aquí</p>
          </div>
        </div>
        <div className="w-full sm:w-auto">
          <Button className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto" onClick={() => setShowTiposModal(true)}>
            <PlusIcon className="mr-2 h-4 w-4" /> Nueva Solicitud
          </Button>
        </div>
      </div>
      <div className="mt-6">
        <SolicitudesFilters onFiltersChange={handleFiltersChange} />
      </div>
      <div className="mt-6">
        <SolicitudesStats />
      </div>
      <div className="mt-6 bg-white rounded-lg rounded-sm shadow-sm border p-4 sm:p-6">
        <h2 className="text-xl font-semibold mb-4">Listado de Solicitudes</h2>
        <SolicitudesTabs
          onViewChange={handleViewChange}
          onTabChange={handleTabChange}
          showExportDialog={showExportDialog}
          setShowExportDialog={setShowExportDialog}
          onExport={handleExport}
          currentViewMode={viewMode}
        />
        <div className="mt-4 w-full overflow-x-auto">
          {viewMode === "list" ? (
            <SolicitudesTable
              activeTab={activeTab}
              filters={filters}
              itemsPerPage={10}
              allowedStates={["Pendiente", "Aprobada", "Rechazada"]}
            />
          ) : (
            <SolicitudesCards
              activeTab={activeTab}
              filters={filters}
              itemsPerPage={isMobile ? 3 : 6}
              allowedStates={["Pendiente", "Aprobada", "Rechazada"]}
            />
          )}
        </div>
      </div>

      {/* Modal de Tipos de Solicitudes */}
      <Dialog open={showTiposModal} onOpenChange={setShowTiposModal}>
        <DialogContent
          className="sm:max-w-5xl w-[95vw] max-h-[90vh] overflow-y-auto"
          onInteractOutside={(e) => e.preventDefault()}
        >
          
          <DialogHeader>
            <DialogTitle>Selecciona el tipo de solicitud</DialogTitle>
            <DialogDescription>Elige el tipo de solicitud que deseas crear</DialogDescription>
          </DialogHeader>

          <div className="py-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 py-2">
              {(isAdmin ? tiposSolicitud : tiposSolicitudEmpleado).map((tipo) => (
                <Button
                  key={tipo.id}
                  variant="outline"
                  className="flex flex-col items-start justify-start h-auto py-2 px-3 text-left bg-white hover:bg-blue-50 hover:border-blue-200 transition-all group"
                  onClick={() => handleTipoSolicitudClick(tipo.id)}
                >
                  <div className="flex items-center w-full mb-1">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-50 group-hover:bg-blue-100 transition-colors">
                      {tipo.icono}
                    </div>
                    <span className="font-medium ml-2 text-sm">{tipo.nombre}</span>
                  </div>
                  <div className="flex flex-row w-full min-h-[1.75rem] items-center flex-wrap">
                    <p className="text-xs text-muted-foreground w-full flex-1 font-normal leading-normal whitespace-normal break-words">
                      {tipo.descripcion}
                    </p>
                  </div>
                </Button>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>


      {/* Modal de Formulario de Solicitud */}
      {showFormModal && selectedTipo && (
        <SolicitudFormModal open={showFormModal} onClose={handleFormClose} tipo={selectedTipo} />
      )}
    </div>
  )
}
