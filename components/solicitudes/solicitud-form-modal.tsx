"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { CalendarIcon, Upload, X, Check, Clock, AlertTriangle, Search, User } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import { useUserRole } from "../sidebar"

interface SolicitudFormModalProps {
  open: boolean
  onClose: () => void
  tipo: string
}

// Interfaz para los datos de empleado
interface Employee {
  id: string
  code: string
  name: string
  position: string
  department: string
}

// Datos de ejemplo para empleados
const mockEmployees: Employee[] = [
  {
    id: "1",
    code: "Código 001",
    name: "María Rodríguez",
    position: "Recepcionista",
    department: "Recepción",
  },
  {
    id: "2",
    code: "Código 002",
    name: "Luis Morales",
    position: "Chef",
    department: "Cocina",
  },
  {
    id: "3",
    code: "Código 003",
    name: "Ana Martínez",
    position: "Camarera",
    department: "Servicio",
  },
  {
    id: "4",
    code: "Código 004",
    name: "Pedro Almonte",
    position: "Bartender",
    department: "Bar",
  },
  {
    id: "5",
    code: "Código 005",
    name: "Julia Hernández",
    position: "Ama de llaves",
    department: "Limpieza",
  },
  {
    id: "6",
    code: "Código 006",
    name: "Carlos Jiménez",
    position: "Mantenimiento",
    department: "Mantenimiento",
  },
  {
    id: "7",
    code: "Código 007",
    name: "Laura Gómez",
    position: "Contadora",
    department: "Finanzas",
  },
  {
    id: "8",
    code: "Código 008",
    name: "Roberto Sánchez",
    position: "Seguridad",
    department: "Seguridad",
  },
  {
    id: "9",
    code: "Código 009",
    name: "Carmen Díaz",
    position: "Recursos Humanos",
    department: "RRHH",
  },
  {
    id: "10",
    code: "Código 010",
    name: "Jorge Pérez",
    position: "Gerente",
    department: "Administración",
  },
]

export default function SolicitudFormModal({ open, onClose, tipo }: SolicitudFormModalProps) {
  const [startDate, setStartDate] = useState<Date>()
  const [endDate, setEndDate] = useState<Date>()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [tipoLicencia, setTipoLicencia] = useState("")
  // Estado para el tipo de salida (para solicitudes de salida)
  const [tipoSalida, setTipoSalida] = useState("")
  // Estado para el tipo de carta (para solicitudes de cartas)
  const [tipoCarta, setTipoCarta] = useState("")
  // Estado para el destinatario (para solicitudes de cartas)
  const [destinatario, setDestinatario] = useState("")
  const [motivo, setMotivo] = useState("")
  const [comentarios, setComentarios] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showCloseConfirmModal, setShowCloseConfirmModal] = useState(false)
  const [cantidadDias, setCantidadDias] = useState<string>("")
  const [calendarOpen, setCalendarOpen] = useState(false)

  // Estado para el selector de empleados
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [employeeSearchOpen, setEmployeeSearchOpen] = useState<boolean>(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>(mockEmployees)
  const { isAdmin } = useUserRole()
  // Estado para simular si el usuario es administrador
  const [isAdmini, setIsAdmini] = useState(true) // Simulación: true para mostrar el selector

  // Tipos de solicitudes que requieren fechas de inicio y fin
  const tiposConFechas = ["vacaciones", "permiso", "licencia", "suspension"]

  // Tipos de solicitudes que requieren solo fecha de inicio
  const tiposSoloFechaInicio = [
    "cambio-horario",
    "cambio-posicion",
    "cambio-propina",
    "prestamo",
    "cartas",
    "uniforme",
    "cambio-alojamiento",
  ]

  // Verificar si el tipo actual requiere fechas de inicio y fin
  const requiereFechas = tiposConFechas.includes(tipo.toLowerCase())

  // Verificar si el tipo actual requiere solo fecha de inicio
  const requiereSoloFechaInicio = tiposSoloFechaInicio.includes(tipo.toLowerCase())

  // Agregar al inicio del componente, después de las declaraciones de estado
  const searchRef = useRef<HTMLDivElement>(null)

  // Agregar este useEffect para manejar clics fuera del componente
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setEmployeeSearchOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  // Filtrar empleados basado en la búsqueda
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredEmployees(mockEmployees)
    } else {
      const query = searchQuery.toLowerCase()
      const filtered = mockEmployees.filter(
        (employee) => employee.name.toLowerCase().includes(query) || employee.code.toLowerCase().includes(query),
      )
      setFilteredEmployees(filtered)
    }
  }, [searchQuery])

  const validateForm = (field?: string): boolean => {
    const newErrors: Record<string, string> = { ...errors }

    // Si se proporciona un campo específico, solo validar ese campo
    if (field === "motivo" || !field) {
      if (!motivo.trim()) {
        newErrors.motivo = "El motivo de la solicitud es obligatorio"
      } else {
        delete newErrors.motivo
      }
    }

    // Validar fechas para tipos que requieren inicio y fin
    if ((field === "startDate" || !field) && requiereFechas) {
      if (!startDate) {
        newErrors.startDate = "La fecha de inicio es obligatoria"
      } else {
        delete newErrors.startDate
      }
    }

    if ((field === "cantidadDias" || !field) && requiereFechas) {
      if (!cantidadDias || Number.parseInt(cantidadDias) <= 0) {
        newErrors.cantidadDias = "La cantidad de días debe ser mayor a cero"
      } else {
        delete newErrors.cantidadDias
      }
    }

    // Validar fecha de inicio para tipos que solo requieren esta fecha
    if ((field === "startDate" || !field) && requiereSoloFechaInicio && !requiereFechas) {
      if (!startDate) {
        newErrors.startDate = "La fecha de inicio es obligatoria"
      } else {
        delete newErrors.startDate
      }
    }

    // Validar tipo de licencia para licencias médicas
    if ((field === "tipoLicencia" || !field) && tipo.toLowerCase() === "licencia") {
      if (!tipoLicencia) {
        newErrors.tipoLicencia = "El tipo de licencia es obligatorio"
      } else {
        delete newErrors.tipoLicencia
      }
    }

    // Validar tipo de salida para solicitudes de salida
    if ((field === "tipoSalida" || !field) && tipo.toLowerCase() === "actualizacion") {
      if (!tipoSalida) {
        newErrors.tipoSalida = "El tipo de salida es obligatorio"
      } else {
        delete newErrors.tipoSalida
      }
    }

    // Validar tipo de carta para solicitudes de cartas
    if ((field === "tipoCarta" || !field) && tipo.toLowerCase() === "cartas") {
      if (!tipoCarta) {
        newErrors.tipoCarta = "El tipo de carta es obligatorio"
      } else {
        delete newErrors.tipoCarta
      }
    }

    // Validar destinatario para solicitudes de cartas
    if ((field === "destinatario" || !field) && tipo.toLowerCase() === "cartas") {
      if (!destinatario.trim()) {
        newErrors.destinatario = "El destinatario es obligatorio"
      } else {
        delete newErrors.destinatario
      }
    }

    // Validar selección de empleado para administradores
    if ((field === "employee" || !field) && isAdmini) {
      if (!selectedEmployee) {
        newErrors.employee = "Debe seleccionar un empleado"
      } else {
        delete newErrors.employee
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validar formulario
    if (!validateForm()) {
      toast.error("Por favor, complete todos los campos obligatorios")
      return
    }

    // Mostrar el modal de confirmación
    setShowConfirmModal(true)
  }

  const submitForm = () => {
    setIsSubmitting(true)
    setShowConfirmModal(false)

    // Simulación de envío
    setTimeout(() => {
      setIsSubmitting(false)
      setShowSuccessModal(true)
    }, 1500)
  }

  const handleSuccessClose = () => {
    setShowSuccessModal(false)

    // Limpiar formulario y cerrar modal
    setStartDate(undefined)
    setEndDate(undefined)
    setCantidadDias("")
    setTipoLicencia("")
    setTipoSalida("")
    setTipoCarta("")
    setDestinatario("")
    setMotivo("")
    setComentarios("")
    setFile(null)
    setSelectedEmployee(null)
    setEmployeeSearchOpen(false)
    onClose()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      // Validar tamaño (5MB máximo)
      if (selectedFile.size > 5 * 1024 * 1024) {
        toast.error("El archivo excede el tamaño máximo permitido (5MB)")
        return
      }

      // Validar formato
      const validFormats = ["application/pdf", "image/jpeg", "image/jpg", "image/png"]
      if (!validFormats.includes(selectedFile.type)) {
        toast.error("Formato de archivo no permitido. Use PDF, JPG, PNG o JPEG")
        return
      }

      setFile(selectedFile)
    }
  }

  const removeFile = () => {
    setFile(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const getTipoSolicitudTitle = () => {
    switch (tipo) {
      case "vacaciones":
        return "Solicitud de Vacaciones"
      case "permiso":
        return "Solicitud de Permiso"
      case "licencia":
        return "Solicitud de Licencia Médica"
      case "suspension":
        return "Solicitud de Suspensión"
      case "cambio-horario":
        return "Solicitud de Cambio de Horario"
      case "cambio-posicion":
        return "Solicitud de Cambio de Posición"
      case "cambio-propina":
        return "Solicitud de Cambio de Propina"
      case "cambio-salario":
        return "Solicitud de Cambio de Salario"
      case "prestamo":
        return "Solicitud de Avances"
      case "cartas":
        return "Solicitud de Cartas"
      case "uniforme":
        return "Solicitud de Uniforme"
      case "alojamiento":
        return "Solicitud de Cambio de Alojamiento"
      case "actualizacion":
        return "Solicitud de Salida"
      default:
        return "Nueva Solicitud"
    }
  }

  const getAlertMessage = () => {
    switch (tipo) {
      case "vacaciones":
        return "Las solicitudes de vacaciones deben realizarse con al menos 15 días de anticipación."
      case "permiso":
        return "Los permisos deben solicitarse con al menos 48 horas de anticipación, salvo en casos de emergencia debidamente justificados."
      case "licencia":
        return "Para solicitudes de licencia médica, es necesario adjuntar documentación que respalde su solicitud. Las solicitudes sin documentación podrían ser rechazadas."
      case "suspension":
        return "Las solicitudes de suspensión deben incluir una justificación detallada y serán evaluadas por el departamento de Recursos Humanos."
      case "cambio-horario":
        return "Los cambios de horario están sujetos a la disponibilidad y necesidades operativas de la empresa. Se recomienda coordinar previamente con su supervisor."
      case "cambio-posicion":
        return "Las solicitudes de cambio de posición serán evaluadas según su perfil, experiencia y las vacantes disponibles en la empresa."
      case "cambio-propina":
        return "Los cambios en la distribución de propinas deben ser aprobados por la gerencia y comunicados a todos los empleados afectados."
      case "cambio-salario":
        return "Las solicitudes de cambio de salario serán evaluadas por el departamento de Recursos Humanos y la gerencia, considerando su desempeño y las políticas de la empresa."
      case "cartas":
        return "Especifique claramente el tipo de carta que necesita y el propósito para el cual será utilizada."
      case "uniforme":
        return "Indique las tallas correctas y la cantidad de piezas necesarias. La entrega está sujeta a disponibilidad en inventario."
      case "alojamiento":
        return "Las solicitudes de cambio de alojamiento serán evaluadas según disponibilidad y políticas de la empresa."
      case "actualizacion":
        return "Las solicitudes de salida o terminación de contrato deben incluir la fecha efectiva y el motivo detallado. Asegúrese de cumplir con los plazos de preaviso establecidos en su contrato."
      default:
        return "Complete todos los campos requeridos para procesar su solicitud correctamente."
    }
  }

  const handleClose = () => {
    // Verificar si hay datos en el formulario
    const hasData =
      startDate ||
      endDate ||
      tipoLicencia ||
      tipoSalida ||
      tipoCarta ||
      destinatario.trim() ||
      motivo.trim() ||
      comentarios.trim() ||
      file ||
      selectedEmployee

    if (hasData) {
      // Si hay datos, mostrar modal de confirmación
      setShowCloseConfirmModal(true)
    } else {
      // Si no hay datos, cerrar directamente
      onClose()
    }
  }

  // Función para calcular la fecha de fin
  const calcularFechaFin = (): Date | undefined => {
    if (!startDate || !cantidadDias || Number.parseInt(cantidadDias) <= 0) {
      return undefined
    }

    const dias = Number.parseInt(cantidadDias)
    // Usar directamente la fecha de inicio sin verificar si es anterior a la fecha actual
    const fechaFin = new Date(startDate)
    fechaFin.setDate(fechaFin.getDate() + dias - 1) // Restamos 1 porque el día inicial cuenta
    return fechaFin
  }

  useEffect(() => {
    if (open) {
      // Forzar el cierre del listado cuando se abre el modal
      setTimeout(() => {
        setEmployeeSearchOpen(false)
      }, 100)
    }
  }, [open])

  const hasChanges = Boolean(
    startDate ||
      endDate ||
      tipoLicencia ||
      tipoSalida ||
      tipoCarta ||
      destinatario.trim() ||
      motivo.trim() ||
      comentarios.trim() ||
      file ||
      selectedEmployee,
  )

  return (
    <>
      <Dialog
        open={open}
        onOpenChange={(newOpen) => {
          if (!newOpen) {
            handleClose()
          }
        }}
        onPointerDownOutside={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogContent
          className="sm:max-w-[600px] w-[95vw] max-h-[90vh] overflow-y-auto px-4 sm:px-6"
          onInteractOutside={(e) => e.preventDefault()}
        >
                  <DialogHeader>
                    <DialogTitle>{getTipoSolicitudTitle()}</DialogTitle>
                    <DialogDescription>Complete los detalles de su solicitud</DialogDescription>
                  </DialogHeader>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 mt-4 w-full max-w-full overflow-x-hidden 
                [&_input]:bg-white 
                [&_textarea]:bg-white 
                [&_button.popover-trigger]:bg-white 
                [&_.select-trigger]:bg-white"
            >
            {/* Selector de empleado (solo para administradores) */}
            {isAdmin && (
              <div className="space-y-2">
                <Label htmlFor="employee" className="flex items-center">
                  Seleccionar Empleado <span className="text-red-500 ml-1">*</span>
                </Label>
                <div className="relative" ref={searchRef}>
                  <div className="flex items-center border rounded-md px-3 py-2 bg-white">
                    <Search className="h-4 w-4 text-gray-400 mr-2" style={{ willChange: "auto" }} />
                    {selectedEmployee ? (
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center">
                          <div>
                            <div className="font-medium text-sm">{selectedEmployee.name}</div>
                            <div className="text-xs text-gray-500">
                              {selectedEmployee.code} | {selectedEmployee.position}
                            </div>
                          </div>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedEmployee(null)
                          }}
                          className="text-gray-500 hover:text-gray-700 p-0 h-auto"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <input
                        type="text"
                        placeholder="Buscar empleado por nombre o código"
                        className="flex-1 outline-none bg-white text-[14px]"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onClick={() => setEmployeeSearchOpen(true)}
                        style={{
                          fontSmooth: "always",
                          WebkitFontSmoothing: "antialiased",
                          fontSize: "14px",
                        }}
                      />
                    )}
                  </div>
                  {employeeSearchOpen && !selectedEmployee && (
                    <div
                      className="absolute z-10 w-full mt-1 bg-white rounded-md border shadow-lg max-h-60 overflow-auto"
                      style={{
                        fontSize: "14px !important",
                        transform: "translateZ(0)",
                      }}
                    >
                      {filteredEmployees.length === 0 ? (
                        <div className="p-2 text-sm text-gray-500" style={{ fontSize: "14px !important" }}>
                          No se encontraron empleados
                        </div>
                      ) : (
                        <div className="py-1">
                          {filteredEmployees.map((employee) => (
                            <div
                              key={employee.id}
                              className="px-2 py-1.5 hover:bg-gray-100 cursor-pointer"
                              onClick={() => {
                                setSelectedEmployee(employee)
                                setSearchQuery("")
                                setEmployeeSearchOpen(false)
                                // Validar este campo específico
                                setErrors((prev) => {
                                  const newErrors = { ...prev }
                                  delete newErrors.employee
                                  return newErrors
                                })
                              }}
                              style={{
                                transform: "translateZ(0)",
                                fontSize: "14px !important",
                              }}
                            >
                              <div className="flex items-center">
                                <User className="h-4 w-4 mr-2 text-gray-500" style={{ willChange: "auto" }} />
                                <div style={{ fontSize: "14px !important" }}>
                                  <div className="font-medium text-sm" style={{ fontSize: "14px !important" }}>
                                    {employee.name}{" "}
                                    <span
                                      className="font-normal text-gray-500 text-xs"
                                      style={{ fontSize: "14px !important" }}
                                    >
                                      {employee.code}
                                    </span>
                                  </div>
                                  <div className="text-xs text-gray-500" style={{ fontSize: "14px !important" }}>
                                    {employee.position} - {employee.department}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
                {errors.employee && <p className="text-red-500 text-sm mt-1">{errors.employee}</p>}
              </div>
            )}

            {/* Selector de tipo de salida (solo para solicitudes de salida) */}
            {tipo === "actualizacion" && (
              (selectedEmployee || !isAdmin)  ?
              <div className="space-y-2">
                <Label htmlFor="tipoSalida" className="flex items-center">
                  Tipo de salida <span className="text-red-500 ml-1">*</span>
                </Label>
                <Select
                  value={tipoSalida}
                  onValueChange={(value) => {
                    setTipoSalida(value)
                    // Validar este campo específico
                    if (value) {
                      setErrors((prev) => {
                        const newErrors = { ...prev }
                        delete newErrors.tipoSalida
                        return newErrors
                      })
                    }
                  }}
                >
                  <SelectTrigger className={cn("bg-white", errors.tipoSalida ? "border-red-500" : "")}>
                    <SelectValue placeholder="Seleccione el tipo de salida" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="renuncia">Renuncia</SelectItem>
                    {isAdmin ?
                      <>
                      <SelectItem value="desahucio">Desahucio</SelectItem>
                      <SelectItem value="terminacion">Terminación de contrato</SelectItem>
                      <SelectItem value="despido">Despido</SelectItem>
                      </> : <></>
                    }
                    
                  </SelectContent>
                </Select>
                {errors.tipoSalida && <p className="text-red-500 text-sm mt-1">{errors.tipoSalida}</p>}
              </div> : <></>
            )}

            {/* Campo de fecha para solicitudes de salida */}
            {tipo === "actualizacion" && (
              selectedEmployee ?
              <div className="space-y-2">
                <Label htmlFor="fechaSalida" className="flex items-center">
                  Fecha de salida <span className="text-red-500 ml-1">*</span>
                </Label>
                <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      id="fechaSalida"
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal bg-white",
                        !startDate && "text-muted-foreground",
                        errors.startDate && "border-red-500",
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {startDate ? format(startDate, "PPP", { locale: es }) : "Seleccionar fecha"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <div>
                      <Calendar
                        mode="single"
                        selected={startDate}
                        onSelect={(date) => {
                          setStartDate(date)
                          if (date) {
                            setErrors((prev) => {
                              const newErrors = { ...prev }
                              delete newErrors.startDate
                              return newErrors
                            })
                          }

                          return () => setCalendarOpen(false)
                        }}
                        locale={es}
                      />
                    </div>
                  </PopoverContent>
                </Popover>
                {errors.startDate && <p className="text-red-500 text-sm mt-1">{errors.startDate}</p>}
              </div> : <></>
            )}

            {/* Campos de fechas en una sola fila */}
            {requiereFechas && (
              (selectedEmployee || !isAdmin) ?
              <div className="space-y-2">
                <div className="flex flex-wrap sm:flex-nowrap items-end gap-4">
                  
                  <div className="w-full sm:w-auto sm:flex-[1.5]">
                    <Label htmlFor="startDate" className="flex items-center mb-2 text-[14px]">
                      {tiposSoloFechaInicio.includes(tipo.toLowerCase()) || tipo.toLowerCase() === "actualizacion"
                        ? "Fecha de efectividad"
                        : "Fecha de inicio"}{" "}
                      <span className="text-red-500 ml-1">*</span>
                    </Label>

                    <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal bg-white text-[14px] h-10",
                            !startDate && "text-muted-foreground",
                            errors.startDate && "border-red-500",
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {startDate ? format(startDate, "PPP", { locale: es }) : "Seleccionar fecha"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <div>
                          <Calendar
                            mode="single"
                            selected={startDate}
                            onSelect={(date) => {
                              setCalendarOpen(false)

                              setStartDate(date)
                              // Recalcular fecha de fin si cambia la fecha de inicio
                              if (date && cantidadDias && Number.parseInt(cantidadDias) > 0) {
                                const dias = Number.parseInt(cantidadDias)
                                // Usar directamente la fecha seleccionada sin verificar si es anterior a la fecha actual
                                const nuevaFechaFin = new Date(date)
                                nuevaFechaFin.setDate(nuevaFechaFin.getDate() + dias - 1)
                                setEndDate(nuevaFechaFin)
                              }
                              // Validar este campo específico
                              if (date) {
                                setErrors((prev) => {
                                  const newErrors = { ...prev }
                                  delete newErrors.startDate
                                  return newErrors
                                })
                              }
                            }}
                            initialFocus
                            locale={es}
                          />
                        </div>
                      </PopoverContent>
                    </Popover>
                    {errors.startDate && <p className="text-red-500 text-sm mt-1">{errors.startDate}</p>}
                  </div>

                  <div className=" flex-[0.8]">
                    <Label htmlFor="cantidadDias" className="flex items-center mb-2 text-[14px]">
                      Cant. días <span className="text-red-500 ml-1">*</span>
                    </Label>
                    <Select
                      value={cantidadDias}
                      onValueChange={(value) => {
                        setCantidadDias(value)
                        // Recalcular fecha de fin si cambia la cantidad de días
                        if (startDate && value && Number.parseInt(value) > 0) {
                          const dias = Number.parseInt(value)
                          // Usar directamente la fecha de inicio sin verificar si es anterior a la fecha actual
                          const nuevaFechaFin = new Date(startDate)
                          nuevaFechaFin.setDate(nuevaFechaFin.getDate() + dias - 1)
                          setEndDate(nuevaFechaFin)
                          // Validar este campo específico
                          setErrors((prev) => {
                            const newErrors = { ...prev }
                            delete newErrors.cantidadDias
                            return newErrors
                          })
                        } else {
                          setEndDate(undefined)
                        }
                      }}
                    >
                      <SelectTrigger className={cn("bg-white h-10", errors.cantidadDias ? "border-red-500" : "")}>
                        <SelectValue placeholder="Seleccione" />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 30 }, (_, i) => i + 1).map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num} {num === 1 ? "día" : "días"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.cantidadDias && <p className="text-red-500 text-sm mt-1">{errors.cantidadDias}</p>}
                  </div>

                  <div className="flex-[1.5]">
                    <Label className="flex items-center mb-2 text-[14px]">Fecha de fin calculada</Label>
                    <div className="px-3 py-2 border rounded-md bg-white text-[14px] h-10 flex items-center">
                      {startDate && cantidadDias && Number.parseInt(cantidadDias) > 0 ? (
                        <>
                          {format(calcularFechaFin() as Date, "PPP", {
                            locale: es,
                          })}
                          {/* Se ha ocultado el texto de ajuste de fecha */}
                        </>
                      ) : (
                        "Pendiente de cálculo"
                      )}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  La fecha de fin se calcula automáticamente basada en la fecha de inicio y la cantidad de días.
                </p>
              </div>
              : <></>
            )}

            {/* Campos específicos para cartas */}
            {tipo === "cartas" && (
              (selectedEmployee || !isAdmin) ?
              <>
                <div className="space-y-2">
                  <Label htmlFor="tipoCarta" className="flex items-center">
                    Tipo de Carta <span className="text-red-500 ml-1">*</span>
                  </Label>
                  <Select
                    value={tipoCarta}
                    onValueChange={(value) => {
                      setTipoCarta(value)
                      // Validar este campo específico
                      if (value) {
                        setErrors((prev) => {
                          const newErrors = { ...prev }
                          delete newErrors.tipoCarta
                          return newErrors
                        })
                      }
                    }}
                  >
                    <SelectTrigger className={cn("bg-white", errors.tipoCarta ? "border-red-500" : "")}>
                      <SelectValue placeholder="Seleccione el tipo de carta" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="trabajo">Carta de Trabajo</SelectItem>
                      <SelectItem value="ingresos">Carta de Ingresos</SelectItem>
                      <SelectItem value="recomendacion">Carta de Recomendación</SelectItem>
                      <SelectItem value="bancaria">Carta para Banco</SelectItem>
                      <SelectItem value="visa">Carta para Visa</SelectItem>
                      <SelectItem value="otro">Otro tipo de carta</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.tipoCarta && <p className="text-red-500 text-sm mt-1">{errors.tipoCarta}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="destinatario" className="flex items-center">
                    Destinatario <span className="text-red-500 ml-1">*</span>
                  </Label>
                  <input
                    id="destinatario"
                    type="text"
                    value={destinatario}
                    onChange={(e) => {
                      setDestinatario(e.target.value)
                      // Validar este campo específico
                      if (e.target.value.trim()) {
                        setErrors((prev) => {
                          const newErrors = { ...prev }
                          delete newErrors.destinatario
                          return newErrors
                        })
                      }
                    }}
                    placeholder="Nombre de la persona o institución destinataria"
                    className={cn("w-full px-3 py-2 border rounded-md", errors.destinatario && "border-red-500")}
                  />
                  {errors.destinatario && <p className="text-red-500 text-sm mt-1">{errors.destinatario}</p>}
                </div>
              </> : <></>
            )}

            {/* Campo de fecha de inicio para tipos que solo requieren esta fecha */}
            {requiereSoloFechaInicio && !requiereFechas && (
              (selectedEmployee  || !isAdmin) ?
              <div className="space-y-2">
                <Label htmlFor="startDate" className="flex items-center">
                  {tiposSoloFechaInicio.includes(tipo.toLowerCase()) || tipo.toLowerCase() === "actualizacion"
                    ? "Fecha de efectividad"
                    : "Fecha de inicio"}{" "}
                  <span className="text-red-500 ml-1">*</span>
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal bg-white",
                        !startDate && "text-muted-foreground",
                        errors.startDate && "border-red-500",
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {startDate ? format(startDate, "PPP", { locale: es }) : "Seleccionar fecha"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <div>
                      <Calendar mode="single" selected={startDate} onSelect={setStartDate} locale={es} />
                    </div>
                  </PopoverContent>
                </Popover>
                {errors.startDate && <p className="text-red-500 text-sm mt-1">{errors.startDate}</p>}
              </div> : <></>
            )}

            {/* Campos específicos para licencia */}
            {tipo === "licencia" && (
              (selectedEmployee || !isAdmin) ?
              <>
                <div className="space-y-2">
                  <Label htmlFor="tipoLicencia" className="flex items-center">
                    Tipo de licencia <span className="text-red-500 ml-1">*</span>
                  </Label>
                  <Select
                    value={tipoLicencia}
                    onValueChange={(value) => {
                      setTipoLicencia(value)
                      // Validar este campo específico
                      if (value) {
                        setErrors((prev) => {
                          const newErrors = { ...prev }
                          delete newErrors.tipoLicencia
                          return newErrors
                        })
                      }
                    }}
                  >
                    <SelectTrigger className={cn("bg-white", errors.tipoLicencia ? "border-red-500" : "")}>
                      <SelectValue placeholder="Seleccione el tipo de licencia" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="maternidad">Licencia por Maternidad</SelectItem>
                      <SelectItem value="paternidad">Licencia por Paternidad</SelectItem>
                      <SelectItem value="enfermedad">Licencia por Enfermedad</SelectItem>
                      <SelectItem value="accidente">Licencia por Accidente</SelectItem>
                      <SelectItem value="familiar">Licencia por Cuidado familiar</SelectItem>
                      <SelectItem value="otro">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.tipoLicencia && <p className="text-red-500 text-sm mt-1">{errors.tipoLicencia}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="motivo" className="flex items-center">
                    Motivo de la solicitud <span className="text-red-500 ml-1">*</span>
                  </Label>
                  <Textarea
                    id="motivo"
                    value={motivo}
                    onChange={(e) => {
                      setMotivo(e.target.value)
                      // Validar este campo específico
                      if (e.target.value.trim()) {
                        setErrors((prev) => {
                          const newErrors = { ...prev }
                          delete newErrors.motivo
                          return newErrors
                        })
                      }
                    }}
                    placeholder="Describa el motivo de su solicitud de licencia"
                    className={cn("min-h-[100px]", errors.motivo && "border-red-500")}
                    maxLength={1000}
                    showCount
                    maxCount={1000}
                  />
                  {errors.motivo && <p className="text-red-500 text-sm mt-1">{errors.motivo}</p>}
                </div>

                <div className="space-y-2">
                  <Label>Adjuntar documento</Label>
                  {!file ? (
                    <div className="border-2 border-dashed rounded-md p-6 text-center">
                      <input
                        type="file"
                        id="fileUpload"
                        className="hidden"
                        onChange={handleFileChange}
                        ref={fileInputRef}
                        accept=".pdf,.jpg,.jpeg,.png"
                      />
                      <label htmlFor="fileUpload" className="flex flex-col items-center justify-center cursor-pointer">
                        <Upload className="h-10 w-10 text-gray-400 mb-2" />
                        <p className="text-sm font-medium">Haga clic para subir o arrastre y suelte</p>
                        <p className="text-xs text-gray-500 mt-1">PDF, JPG, PNG, JPEG (máx. 5MB)</p>
                      </label>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between p-3 border rounded-md">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-blue-50 rounded-md flex items-center justify-center">
                          <span className="text-xs font-medium text-blue-600">
                            {file.name.split(".").pop()?.toUpperCase()}
                          </span>
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium truncate max-w-[300px]">{file.name}</p>
                          <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={removeFile}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <X className="h-4 w-4" />
                        <span className="ml-1">Eliminar</span>
                      </Button>
                    </div>
                  )}
                </div>
              </> : <></>
            )}

            {/* Campos para otros tipos de solicitud */}
            {tipo !== "licencia" && (
              (selectedEmployee  || !isAdmin) ? 
              <>
                <div className="space-y-2">
                  <Label htmlFor="motivo" className="flex items-center">
                    Motivo de la solicitud <span className="text-red-500 ml-1">*</span>
                  </Label>
                  <Textarea
                    id="motivo"
                    value={motivo}
                    onChange={(e) => {
                      setMotivo(e.target.value)
                      // Validar este campo específico
                      if (e.target.value.trim()) {
                        setErrors((prev) => {
                          const newErrors = { ...prev }
                          delete newErrors.motivo
                          return newErrors
                        })
                      }
                    }}
                    placeholder="Describa el motivo de su solicitud"
                    className={cn("min-h-[100px]", errors.motivo && "border-red-500")}
                    maxLength={1000}
                    showCount
                    maxCount={1000}
                  />
                  {errors.motivo && <p className="text-red-500 text-sm mt-1">{errors.motivo}</p>}
                </div>

                <div className="space-y-2">
                  <Label>Adjunto documento</Label>
                  {!file ? (
                    <div className="border-2 border-dashed rounded-md p-6 text-center">
                      <input
                        type="file"
                        id="fileUpload"
                        className="hidden"
                        onChange={handleFileChange}
                        ref={fileInputRef}
                        accept=".pdf,.jpg,.jpeg,.png"
                      />
                      <label htmlFor="fileUpload" className="flex flex-col items-center justify-center cursor-pointer">
                        <Upload className="h-10 w-10 text-gray-400 mb-2" />
                        <p className="text-sm font-medium">Haga clic para subir o arrastre y suelte</p>
                        <p className="text-xs text-gray-500 mt-1">PDF, JPG, PNG, JPEG (máx. 5MB)</p>
                      </label>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between p-3 border rounded-md">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-blue-50 rounded-md flex items-center justify-center">
                          <span className="text-xs font-medium text-blue-600">
                            {file.name.split(".").pop()?.toUpperCase()}
                          </span>
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium truncate max-w-[300px]">{file.name}</p>
                          <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={removeFile}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <X className="h-4 w-4" />
                        <span className="ml-1">Eliminar</span>
                      </Button>
                    </div>
                  )}
                </div>
              </>
              : <></>
            )}

            <div
              className="relative w-full rounded-lg border p-4 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground [&>svg~*]:pl-7 text-foreground bg-blue-50 border-blue-200"
              role="alert"
            >
              <AlertTriangle className="h-4 w-4 text-blue-600" />
              <h5 className="mb-1 font-medium leading-none tracking-tight text-blue-600">Información importante</h5>
              <div className="text-sm [&_p]:leading-relaxed text-blue-700">{getAlertMessage()}</div>
            </div>

            <div className="flex justify-end space-x-2 pt-4">
              <Button type="button" variant="outline" onClick={handleClose}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isSubmitting} className="bg-blue-600 hover:bg-blue-700">
                {isSubmitting ? "Enviando..." : "Enviar solicitud"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Modal de confirmación */}
      <Dialog
        open={showConfirmModal}
        onOpenChange={setShowConfirmModal}
        onPointerDownOutside={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogContent className="sm:max-w-[425px]" onInteractOutside={(e) => e.preventDefault()}>
          <DialogHeader>
            <DialogTitle>Confirmar envío</DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea enviar esta solicitud? Una vez enviada, no podrá modificarla.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4">
            <Button type="button" variant="outline" onClick={() => setShowConfirmModal(false)} disabled={isSubmitting}>
              Cancelar
            </Button>
            <Button
              type="button"
              onClick={submitForm}
              disabled={isSubmitting}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isSubmitting ? (
                <>
                  <Clock className="mr-2 h-4 w-4 animate-spin" />
                  Enviando...
                </>
              ) : (
                "Confirmar"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal de éxito */}
      <Dialog
        open={showSuccessModal}
        onOpenChange={setShowSuccessModal}
        onPointerDownOutside={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogContent className="sm:max-w-[425px]" onInteractOutside={(e) => e.preventDefault()}>
          <DialogHeader>
            <DialogTitle></DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
              <Check className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-lg font-medium text-green-700 mb-2">¡Solicitud enviada con éxito!</h3>
            <p className="text-gray-500">Su solicitud ha sido enviada y será procesada a la brevedad.</p>
          </div>
          <DialogFooter>
            <Button onClick={handleSuccessClose} className="w-full bg-blue-600 hover:bg-blue-700">
              Aceptar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal de confirmación de cierre */}
      <Dialog
        open={showCloseConfirmModal}
        onOpenChange={setShowCloseConfirmModal}
        onPointerDownOutside={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogContent className="sm:max-w-[425px]" onInteractOutside={(e) => e.preventDefault()}>
          <DialogHeader>
            <DialogTitle>¿Está seguro?</DialogTitle>
            <DialogDescription>
              Tiene cambios sin guardar. Si cierra el formulario, perderá todos los datos ingresados.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
            <Button
              type="button"
              className="w-full sm:w-auto bg-blue-600 text-white hover:bg-blue-700"
              onClick={() => setShowCloseConfirmModal(false)}
            >
              Continuar editando
            </Button>
            <Button
              type="button"
              onClick={() => {
                setShowCloseConfirmModal(false)
                onClose()
              }}
              className="w-full sm:w-auto bg-white text-black border border-gray-300 hover:bg-red-500 hover:text-white transition-colors"
            >
              Salir sin guardar
            </Button>
          </DialogFooter>

        </DialogContent>
      </Dialog>
    </>
  )
}
