"use client";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, AlertTriangle, Check, ChevronDown, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Alert } from "@/components/ui/alert";
import { cn } from "@/lib/utils";
import { ConfirmarCambiosModal } from "./confirmar-cambios-modal";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

interface NuevaEvaluacionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tipoEvaluacion: "360" | "competencias" | "objetivos";
}

// Datos de ejemplo para usuarios
const mockUsuarios = [
  { id: "1", codigo: "001", nombre: "Juan Pérez", puesto: "Gerente", departamento: "Ventas", nivel: "Gerencial" },
  { id: "2", codigo: "002", nombre: "María García", puesto: "Analista", departamento: "RRHH", nivel: "Profesional" },
  { id: "3", codigo: "003", nombre: "Carlos López", puesto: "Supervisor", departamento: "Operaciones", nivel: "Supervisión" },
  { id: "4", codigo: "004", nombre: "Ana Martínez", puesto: "Asistente", departamento: "Administración", nivel: "Operativo" },
  { id: "5", codigo: "005", nombre: "Luis Rodríguez", puesto: "Coordinador", departamento: "Ventas", nivel: "Profesional" },
  { id: "6", codigo: "006", nombre: "Patricia Fernández", puesto: "Directora", departamento: "RRHH", nivel: "Gerencial" },
  { id: "7", codigo: "007", nombre: "Roberto Sánchez", puesto: "Analista Senior", departamento: "Operaciones", nivel: "Profesional" },
  { id: "8", codigo: "008", nombre: "Laura González", puesto: "Asistente", departamento: "Ventas", nivel: "Operativo" },
  { id: "9", codigo: "009", nombre: "Miguel Torres", puesto: "Supervisor", departamento: "Administración", nivel: "Supervisión" },
  { id: "10", codigo: "010", nombre: "Carmen Ruiz", puesto: "Coordinadora", departamento: "RRHH", nivel: "Profesional" },
  { id: "11", codigo: "011", nombre: "Francisco Morales", puesto: "Gerente", departamento: "Operaciones", nivel: "Gerencial" },
  { id: "12", codigo: "012", nombre: "Isabel Ramírez", puesto: "Analista", departamento: "Ventas", nivel: "Profesional" },
  { id: "13", codigo: "013", nombre: "Diego Castro", puesto: "Asistente", departamento: "RRHH", nivel: "Operativo" },
  { id: "14", codigo: "014", nombre: "Sofía Jiménez", puesto: "Supervisora", departamento: "Ventas", nivel: "Supervisión" },
  { id: "15", codigo: "015", nombre: "Andrés Vargas", puesto: "Coordinador", departamento: "Operaciones", nivel: "Profesional" },
  { id: "16", codigo: "016", nombre: "Gabriela Ortiz", puesto: "Gerente", departamento: "Administración", nivel: "Gerencial" },
  { id: "17", codigo: "017", nombre: "Ricardo Mendoza", puesto: "Analista", departamento: "RRHH", nivel: "Profesional" },
  { id: "18", codigo: "018", nombre: "Valentina Cruz", puesto: "Asistente", departamento: "Operaciones", nivel: "Operativo" },
  { id: "19", codigo: "019", nombre: "Sebastián Flores", puesto: "Supervisor", departamento: "Ventas", nivel: "Supervisión" },
  { id: "20", codigo: "020", nombre: "Camila Reyes", puesto: "Coordinadora", departamento: "Administración", nivel: "Profesional" },
];

export function NuevaEvaluacionModal({
  open,
  onOpenChange,
  tipoEvaluacion,
}: NuevaEvaluacionModalProps) {
  const { toast } = useToast();
  const router = useRouter();
  // Estados principales
  const [aplicarMasiva, setAplicarMasiva] = useState(false);
  const [aplicarIndividual, setAplicarIndividual] = useState(false);
  const [asignarPor, setAsignarPor] = useState<"jerarquia" | "nivel" | "">("");
  
  // Estados para filtros jerárquicos (ahora arrays para múltiple selección)
  const [empresa, setEmpresa] = useState<string[]>([]);
  const [sucursal, setSucursal] = useState<string[]>([]);
  const [departamento, setDepartamento] = useState<string[]>([]);
  const [seccion, setSeccion] = useState<string[]>([]);
  const [unidad, setUnidad] = useState<string[]>([]);
  const [nivel, setNivel] = useState<string[]>([]);
  
  // Estados para búsqueda individual
  const [busquedaIndividual, setBusquedaIndividual] = useState("");
  
  // Estados para búsqueda en tabla
  const [busquedaTabla, setBusquedaTabla] = useState("");
  
  // Estados para usuarios seleccionados
  const [usuariosSeleccionados, setUsuariosSeleccionados] = useState<string[]>([]);
  
  // Estados para campos generales
  const [fechaEvaluacion, setFechaEvaluacion] = useState("");
  const [fechaLimite, setFechaLimite] = useState("");
  const [evaluador, setEvaluador] = useState("");
  const [plantilla, setPlantilla] = useState("");
  const [instrucciones, setInstrucciones] = useState("");
  const [cantAutoEvaluados, setCantAutoEvaluados] = useState("1");
  const [cantSuperiores, setCantSuperiores] = useState("");
  const [cantColaboradores, setCantColaboradores] = useState("");
  
  // Estados para paginación
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Estados para detectar cambios
  const [valoresIniciales, setValoresIniciales] = useState<any>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingClose, setPendingClose] = useState(false);

  // Guardar valores iniciales cuando se abre el modal
  useEffect(() => {
    if (open) {
      // Resetear todos los valores cuando se abre
      setAplicarMasiva(false);
      setAplicarIndividual(false);
      setAsignarPor("");
      setEmpresa([]);
      setSucursal([]);
      setDepartamento([]);
      setSeccion([]);
      setUnidad([]);
      setNivel([]);
      setBusquedaIndividual("");
      setUsuariosSeleccionados([]);
      setFechaEvaluacion("");
      setFechaLimite("");
      setEvaluador("");
      setPlantilla("");
      setInstrucciones("");
      setCantAutoEvaluados("1");
      setCantSuperiores("");
      setCantColaboradores("");
      
      // Guardar valores iniciales (todos vacíos/false)
      setValoresIniciales({
        aplicarMasiva: false,
        aplicarIndividual: false,
        asignarPor: "",
        empresa: [],
        sucursal: [],
        departamento: [],
        seccion: [],
        unidad: [],
        nivel: [],
        busquedaIndividual: "",
        usuariosSeleccionados: [],
        fechaEvaluacion: "",
        fechaLimite: "",
        evaluador: "",
        plantilla: "",
        instrucciones: "",
        cantAutoEvaluados: "1",
        cantSuperiores: "",
        cantColaboradores: "",
      });
    } else {
      setValoresIniciales(null);
      setShowConfirmModal(false);
      setPendingClose(false);
    }
  }, [open]);

  // Detectar si hay cambios
  const tieneCambios = () => {
    if (!valoresIniciales) return false;
    
    const compararArrays = (arr1: string[], arr2: string[]) => {
      if (arr1.length !== arr2.length) return true;
      const sorted1 = [...arr1].sort();
      const sorted2 = [...arr2].sort();
      return JSON.stringify(sorted1) !== JSON.stringify(sorted2);
    };
    
    if (aplicarMasiva !== valoresIniciales.aplicarMasiva) return true;
    if (aplicarIndividual !== valoresIniciales.aplicarIndividual) return true;
    if (asignarPor !== valoresIniciales.asignarPor) return true;
    if (compararArrays(empresa, valoresIniciales.empresa)) return true;
    if (compararArrays(sucursal, valoresIniciales.sucursal)) return true;
    if (compararArrays(departamento, valoresIniciales.departamento)) return true;
    if (compararArrays(seccion, valoresIniciales.seccion)) return true;
    if (compararArrays(unidad, valoresIniciales.unidad)) return true;
    if (compararArrays(nivel, valoresIniciales.nivel)) return true;
    if (busquedaIndividual !== valoresIniciales.busquedaIndividual) return true;
    if (compararArrays(usuariosSeleccionados, valoresIniciales.usuariosSeleccionados)) return true;
    if (fechaEvaluacion !== valoresIniciales.fechaEvaluacion) return true;
    if (fechaLimite !== valoresIniciales.fechaLimite) return true;
    if (evaluador !== valoresIniciales.evaluador) return true;
    if (plantilla !== valoresIniciales.plantilla) return true;
    if (instrucciones !== valoresIniciales.instrucciones) return true;
    if (cantAutoEvaluados !== valoresIniciales.cantAutoEvaluados) return true;
    if (cantSuperiores !== valoresIniciales.cantSuperiores) return true;
    if (cantColaboradores !== valoresIniciales.cantColaboradores) return true;
    
    return false;
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen && tieneCambios() && !pendingClose) {
      setShowConfirmModal(true);
      return;
    }
    
    if (newOpen || pendingClose) {
      onOpenChange(newOpen);
    }
  };

  const handleContinuarEditando = () => {
    setShowConfirmModal(false);
  };

  const handleSalirSinGuardar = () => {
    setPendingClose(true);
    setShowConfirmModal(false);
    onOpenChange(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validaciones básicas
    if (!fechaEvaluacion || !fechaLimite) {
      toast({
        title: "Error de validación",
        description: "Por favor, complete las fechas de evaluación.",
        variant: "destructive",
      });
      return;
    }

    if (!plantilla) {
      toast({
        title: "Error de validación",
        description: "Por favor, seleccione una plantilla.",
        variant: "destructive",
      });
      return;
    }

    if (tipoEvaluacion === "360" && (!cantSuperiores || !cantColaboradores)) {
      toast({
        title: "Error de validación",
        description: "Por favor, especifique la cantidad de superiores y colaboradores.",
        variant: "destructive",
      });
      return;
    }

    if (!aplicarMasiva && !aplicarIndividual) {
      toast({
        title: "Error de validación",
        description: "Por favor, seleccione un tipo de aplicación (masiva o individual).",
        variant: "destructive",
      });
      return;
    }

    if (aplicarMasiva && !asignarPor) {
      toast({
        title: "Error de validación",
        description: "Por favor, seleccione cómo asignar la evaluación (por jerarquía o nivel).",
        variant: "destructive",
      });
      return;
    }

    if (aplicarIndividual && usuariosSeleccionados.length === 0) {
      toast({
        title: "Error de validación",
        description: "Por favor, seleccione al menos un usuario para la evaluación individual.",
        variant: "destructive",
      });
      return;
    }

    // Simular guardado
    toast({
      title: "Evaluación creada",
      description: "La evaluación se ha creado exitosamente.",
    });
    
    setPendingClose(true);
    setTimeout(() => {
      onOpenChange(false);
      // Opcional: recargar o redirigir
      // router.refresh();
    }, 1000);
  };

  // Filtrar usuarios según los criterios
  const usuariosFiltrados = mockUsuarios.filter((usuario) => {
    // Primero aplicar filtros de tipo de búsqueda
    let matchesTipoBusqueda = false;
    
    if (aplicarIndividual && busquedaIndividual) {
      matchesTipoBusqueda = (
        usuario.nombre.toLowerCase().includes(busquedaIndividual.toLowerCase()) ||
        usuario.codigo.toLowerCase().includes(busquedaIndividual.toLowerCase())
      );
    } else if (aplicarMasiva && asignarPor === "nivel" && nivel.length > 0) {
      matchesTipoBusqueda = nivel.includes(usuario.nivel);
    } else if (aplicarMasiva && asignarPor === "jerarquia") {
      matchesTipoBusqueda = true;
      if (departamento.length > 0) {
        matchesTipoBusqueda = matchesTipoBusqueda && departamento.includes(usuario.departamento);
      }
      // Aquí se pueden agregar más filtros jerárquicos si es necesario
    } else if (aplicarMasiva || aplicarIndividual) {
      matchesTipoBusqueda = true;
    }

    // Luego aplicar filtro de búsqueda en tabla (si hay usuarios que coinciden con el tipo de búsqueda)
    if (matchesTipoBusqueda && busquedaTabla) {
      return (
        usuario.nombre.toLowerCase().includes(busquedaTabla.toLowerCase()) ||
        usuario.codigo.toLowerCase().includes(busquedaTabla.toLowerCase()) ||
        usuario.puesto.toLowerCase().includes(busquedaTabla.toLowerCase()) ||
        usuario.departamento.toLowerCase().includes(busquedaTabla.toLowerCase())
      );
    }

    return matchesTipoBusqueda;
  });

  // Paginación
  const totalPages = Math.ceil(usuariosFiltrados.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const usuariosPaginados = usuariosFiltrados.slice(startIndex, startIndex + itemsPerPage);

  const toggleUsuario = (id: string) => {
    setUsuariosSeleccionados((prev) =>
      prev.includes(id) ? prev.filter((userId) => userId !== id) : [...prev, id]
    );
  };

  const getTitulo = () => {
    switch (tipoEvaluacion) {
      case "360":
        return "Nueva Evaluación 360°";
      case "competencias":
        return "Nueva Evaluación por Competencias";
      case "objetivos":
        return "Nueva Evaluación por Objetivos";
    }
  };

  const getSubtitulo = () => {
    switch (tipoEvaluacion) {
      case "360":
        return "Evaluación integral con retroalimentación de múltiples perspectivas";
      case "competencias":
        return "Medición de competencias técnicas y comportamentales del colaborador";
      case "objetivos":
        return "Evaluación del cumplimiento de metas y objetivos asignados";
    }
  };

  const getTextoInformativo = () => {
    switch (tipoEvaluacion) {
      case "360":
        return "La evaluación 360° permite obtener retroalimentación de múltiples fuentes (superiores, pares, subordinados y autoevaluación) para evaluar competencias, comportamientos y desempeño del colaborador desde diferentes perspectivas.";
      case "competencias":
        return "La evaluación por competencias mide el nivel de dominio de las competencias técnicas y transversales requeridas para cada puesto, identificando fortalezas y áreas de desarrollo del colaborador.";
      case "objetivos":
        return "La evaluación por objetivos mide el cumplimiento de las metas y objetivos específicos asignados al colaborador durante un período determinado, enfocándose en resultados medibles y alcanzables.";
    }
  };

  // Función auxiliar para obtener el label de una opción
  const getOptionLabel = (value: string, options: { value: string; label: string }[]) => {
    return options.find(opt => opt.value === value)?.label || value;
  };

  // Datos de las opciones
  const empresaOptions = [
    { value: "empresa1", label: "Empresa Principal" },
    { value: "empresa2", label: "Sucursal Norte" },
  ];

  const sucursalOptions = [
    { value: "sucursal1", label: "Sucursal Centro" },
    { value: "sucursal2", label: "Sucursal Este" },
  ];

  const departamentoOptions = [
    { value: "Ventas", label: "Ventas" },
    { value: "RRHH", label: "RRHH" },
    { value: "Operaciones", label: "Operaciones" },
    { value: "Administración", label: "Administración" },
  ];

  const seccionOptions = [
    { value: "seccion1", label: "Sección A" },
    { value: "seccion2", label: "Sección B" },
  ];

  const unidadOptions = [
    { value: "unidad1", label: "Unidad 1" },
    { value: "unidad2", label: "Unidad 2" },
  ];

  const nivelOptions = [
    { value: "Gerencial", label: "Gerencial" },
    { value: "Supervisión", label: "Supervisión" },
    { value: "Profesional", label: "Profesional" },
    { value: "Operativo", label: "Operativo" },
  ];

  // Toggle función para multi-select
  const toggleMultiSelect = (value: string, current: string[], setter: (value: string[]) => void) => {
    if (current.includes(value)) {
      setter(current.filter(item => item !== value));
    } else {
      setter([...current, value]);
    }
  };

  // Función para eliminar una opción
  const removeOption = (value: string, current: string[], setter: (value: string[]) => void) => {
    setter(current.filter(item => item !== value));
  };

  // Función para limpiar todas las opciones
  const clearAll = (setter: (value: string[]) => void) => {
    setter([]);
  };
  
  return (
    <>
      <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className='max-w-4xl max-h-[90vh] overflow-y-auto'>
        <DialogHeader>
          <DialogTitle>{getTitulo()}</DialogTitle>
          <DialogDescription>{getSubtitulo()}</DialogDescription>
        </DialogHeader>

        <div className='space-y-6'>
          {/* Tipo de Aplicación */}
          <Card>
            <CardContent className='pt-6 space-y-4'>
              {/* Aplicar Masiva */}
              <div className='flex items-center justify-between space-x-2'>
                <div className='space-y-0.5'>
                  <Label htmlFor='masiva' className='text-base'>Aplicar Prueba MASIVA</Label>
                  <p className='text-sm text-muted-foreground'>
                    Asignar la evaluación a múltiples empleados según criterios
                  </p>
                </div>
                <Switch
                  id='masiva'
                  checked={aplicarMasiva}
                  onCheckedChange={(checked) => {
                    setAplicarMasiva(checked);
                    if (checked) setAplicarIndividual(false);
                  }}
                />
              </div>

              {/* Aplicar Individual */}
              <div className='flex items-center justify-between space-x-2'>
                <div className='space-y-0.5'>
                  <Label htmlFor='individual' className='text-base'>Aplicar Prueba INDIVIDUAL</Label>
                  <p className='text-sm text-muted-foreground'>
                    Buscar y seleccionar empleados específicos
                  </p>
                </div>
                <Switch
                  id='individual'
                  checked={aplicarIndividual}
                  onCheckedChange={(checked) => {
                    setAplicarIndividual(checked);
                    if (checked) setAplicarMasiva(false);
                  }}
                />
              </div>

              {/* Opciones para Masiva */}
              {aplicarMasiva && (
                <div className='space-y-4 pl-4'>
                  <div className='space-y-2'>
                    <Label htmlFor='asignar-por'>Asignar por</Label>
                    <Select value={asignarPor} onValueChange={(value: any) => setAsignarPor(value)}>
                      <SelectTrigger id='asignar-por'>
                        <SelectValue placeholder='Seleccionar criterio' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='jerarquia'>Empresa, Sucursal, Departamento, Sección, Unidad</SelectItem>
                        <SelectItem value='nivel'>Por Nivel</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Selectores Jerárquicos */}
                  {asignarPor === "jerarquia" && (
                    <div className='grid grid-cols-2 gap-4'>
                      <div className='space-y-2'>
                        <Label>Empresa</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <div className='min-h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm flex items-center gap-2 cursor-pointer hover:border-accent'>
                              {empresa.length === 0 ? (
                                <span className='text-muted-foreground flex-1 text-left'>Seleccionar...</span>
                              ) : (
                                <div className='flex flex-wrap gap-1 flex-1'>
                                  {empresa.map((val) => (
                                    <Badge key={val} variant='secondary' className='pr-1'>
                                      {getOptionLabel(val, empresaOptions)}
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          removeOption(val, empresa, setEmpresa);
                                        }}
                                        className='ml-1 hover:bg-muted rounded-full p-0.5'
                                      >
                                        <X className='h-3 w-3' />
                                      </button>
                                    </Badge>
                                  ))}
                                </div>
                              )}
                              <ChevronDown className='h-4 w-4 shrink-0 opacity-50' />
                            </div>
                          </PopoverTrigger>
                          <PopoverContent className='w-[300px] p-0' align='start'>
                            <div className='p-2'>
                              {empresa.length > 0 && (
                                <div className='pb-2 border-b'>
                                  <button
                                    onClick={() => clearAll(setEmpresa)}
                                    className='text-xs text-blue-600 hover:text-blue-800'
                                  >
                                    Limpiar todo
                                  </button>
                                </div>
                              )}
                              <div className='space-y-2 mt-2'>
                                {empresaOptions.map((option) => (
                                  <label
                                    key={option.value}
                                    className='flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded'
                                  >
                                    <Checkbox
                                      checked={empresa.includes(option.value)}
                                      onCheckedChange={() => toggleMultiSelect(option.value, empresa, setEmpresa)}
                                    />
                                    <span className='text-sm'>{option.label}</span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div className='space-y-2'>
                        <Label>Sucursal</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <div className='min-h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm flex items-center gap-2 cursor-pointer hover:border-accent'>
                              {sucursal.length === 0 ? (
                                <span className='text-muted-foreground flex-1 text-left'>Seleccionar...</span>
                              ) : (
                                <div className='flex flex-wrap gap-1 flex-1'>
                                  {sucursal.map((val) => (
                                    <Badge key={val} variant='secondary' className='pr-1'>
                                      {getOptionLabel(val, sucursalOptions)}
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          removeOption(val, sucursal, setSucursal);
                                        }}
                                        className='ml-1 hover:bg-muted rounded-full p-0.5'
                                      >
                                        <X className='h-3 w-3' />
                                      </button>
                                    </Badge>
                                  ))}
                                </div>
                              )}
                              <ChevronDown className='h-4 w-4 shrink-0 opacity-50' />
                            </div>
                          </PopoverTrigger>
                          <PopoverContent className='w-[300px] p-0' align='start'>
                            <div className='p-2'>
                              {sucursal.length > 0 && (
                                <div className='pb-2 border-b'>
                                  <button
                                    onClick={() => clearAll(setSucursal)}
                                    className='text-xs text-blue-600 hover:text-blue-800'
                                  >
                                    Limpiar todo
                                  </button>
                                </div>
                              )}
                              <div className='space-y-2 mt-2'>
                                {sucursalOptions.map((option) => (
                                  <label
                                    key={option.value}
                                    className='flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded'
                                  >
                                    <Checkbox
                                      checked={sucursal.includes(option.value)}
                                      onCheckedChange={() => toggleMultiSelect(option.value, sucursal, setSucursal)}
                                    />
                                    <span className='text-sm'>{option.label}</span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div className='space-y-2'>
                        <Label>Departamento</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <div className='min-h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm flex items-center gap-2 cursor-pointer hover:border-accent'>
                              {departamento.length === 0 ? (
                                <span className='text-muted-foreground flex-1 text-left'>Seleccionar...</span>
                              ) : (
                                <div className='flex flex-wrap gap-1 flex-1'>
                                  {departamento.map((val) => (
                                    <Badge key={val} variant='secondary' className='pr-1'>
                                      {getOptionLabel(val, departamentoOptions)}
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          removeOption(val, departamento, setDepartamento);
                                        }}
                                        className='ml-1 hover:bg-muted rounded-full p-0.5'
                                      >
                                        <X className='h-3 w-3' />
                                      </button>
                                    </Badge>
                                  ))}
                                </div>
                              )}
                              <ChevronDown className='h-4 w-4 shrink-0 opacity-50' />
                            </div>
                          </PopoverTrigger>
                          <PopoverContent className='w-[300px] p-0' align='start'>
                            <div className='p-2'>
                              {departamento.length > 0 && (
                                <div className='pb-2 border-b'>
                                  <button
                                    onClick={() => clearAll(setDepartamento)}
                                    className='text-xs text-blue-600 hover:text-blue-800'
                                  >
                                    Limpiar todo
                                  </button>
                                </div>
                              )}
                              <div className='space-y-2 mt-2'>
                                {departamentoOptions.map((option) => (
                                  <label
                                    key={option.value}
                                    className='flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded'
                                  >
                                    <Checkbox
                                      checked={departamento.includes(option.value)}
                                      onCheckedChange={() => toggleMultiSelect(option.value, departamento, setDepartamento)}
                                    />
                                    <span className='text-sm'>{option.label}</span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div className='space-y-2'>
                        <Label>Sección</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <div className='min-h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm flex items-center gap-2 cursor-pointer hover:border-accent'>
                              {seccion.length === 0 ? (
                                <span className='text-muted-foreground flex-1 text-left'>Seleccionar...</span>
                              ) : (
                                <div className='flex flex-wrap gap-1 flex-1'>
                                  {seccion.map((val) => (
                                    <Badge key={val} variant='secondary' className='pr-1'>
                                      {getOptionLabel(val, seccionOptions)}
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          removeOption(val, seccion, setSeccion);
                                        }}
                                        className='ml-1 hover:bg-muted rounded-full p-0.5'
                                      >
                                        <X className='h-3 w-3' />
                                      </button>
                                    </Badge>
                                  ))}
                                </div>
                              )}
                              <ChevronDown className='h-4 w-4 shrink-0 opacity-50' />
                            </div>
                          </PopoverTrigger>
                          <PopoverContent className='w-[300px] p-0' align='start'>
                            <div className='p-2'>
                              {seccion.length > 0 && (
                                <div className='pb-2 border-b'>
                                  <button
                                    onClick={() => clearAll(setSeccion)}
                                    className='text-xs text-blue-600 hover:text-blue-800'
                                  >
                                    Limpiar todo
                                  </button>
                                </div>
                              )}
                              <div className='space-y-2 mt-2'>
                                {seccionOptions.map((option) => (
                                  <label
                                    key={option.value}
                                    className='flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded'
                                  >
                                    <Checkbox
                                      checked={seccion.includes(option.value)}
                                      onCheckedChange={() => toggleMultiSelect(option.value, seccion, setSeccion)}
                                    />
                                    <span className='text-sm'>{option.label}</span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div className='space-y-2'>
                        <Label>Unidad</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <div className='min-h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm flex items-center gap-2 cursor-pointer hover:border-accent'>
                              {unidad.length === 0 ? (
                                <span className='text-muted-foreground flex-1 text-left'>Seleccionar...</span>
                              ) : (
                                <div className='flex flex-wrap gap-1 flex-1'>
                                  {unidad.map((val) => (
                                    <Badge key={val} variant='secondary' className='pr-1'>
                                      {getOptionLabel(val, unidadOptions)}
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          removeOption(val, unidad, setUnidad);
                                        }}
                                        className='ml-1 hover:bg-muted rounded-full p-0.5'
                                      >
                                        <X className='h-3 w-3' />
                                      </button>
                                    </Badge>
                                  ))}
                                </div>
                              )}
                              <ChevronDown className='h-4 w-4 shrink-0 opacity-50' />
                            </div>
                          </PopoverTrigger>
                          <PopoverContent className='w-[300px] p-0' align='start'>
                            <div className='p-2'>
                              {unidad.length > 0 && (
                                <div className='pb-2 border-b'>
                                  <button
                                    onClick={() => clearAll(setUnidad)}
                                    className='text-xs text-blue-600 hover:text-blue-800'
                                  >
                                    Limpiar todo
                                  </button>
                                </div>
                              )}
                              <div className='space-y-2 mt-2'>
                                {unidadOptions.map((option) => (
                                  <label
                                    key={option.value}
                                    className='flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded'
                                  >
                                    <Checkbox
                                      checked={unidad.includes(option.value)}
                                      onCheckedChange={() => toggleMultiSelect(option.value, unidad, setUnidad)}
                                    />
                                    <span className='text-sm'>{option.label}</span>
                                  </label>
                                ))}
                              </div>
                            </div>
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>
                  )}

                  {/* Selector por Nivel */}
                  {asignarPor === "nivel" && (
                    <div className='space-y-2'>
                      <Label>Nivel</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <div className='min-h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm flex items-center gap-2 cursor-pointer hover:border-accent'>
                            {nivel.length === 0 ? (
                              <span className='text-muted-foreground flex-1 text-left'>Seleccionar...</span>
                            ) : (
                              <div className='flex flex-wrap gap-1 flex-1'>
                                {nivel.map((val) => (
                                  <Badge key={val} variant='secondary' className='pr-1'>
                                    {getOptionLabel(val, nivelOptions)}
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        removeOption(val, nivel, setNivel);
                                      }}
                                      className='ml-1 hover:bg-muted rounded-full p-0.5'
                                    >
                                      <X className='h-3 w-3' />
                                    </button>
                                  </Badge>
                                ))}
                              </div>
                            )}
                            <ChevronDown className='h-4 w-4 shrink-0 opacity-50' />
                          </div>
                        </PopoverTrigger>
                        <PopoverContent className='w-[300px] p-0' align='start'>
                          <div className='p-2'>
                            {nivel.length > 0 && (
                              <div className='pb-2 border-b'>
                                <button
                                  onClick={() => clearAll(setNivel)}
                                  className='text-xs text-blue-600 hover:text-blue-800'
                                >
                                  Limpiar todo
                                </button>
                              </div>
                            )}
                            <div className='space-y-2 mt-2'>
                              {nivelOptions.map((option) => (
                                <label
                                  key={option.value}
                                  className='flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded'
                                >
                                  <Checkbox
                                    checked={nivel.includes(option.value)}
                                    onCheckedChange={() => toggleMultiSelect(option.value, nivel, setNivel)}
                                  />
                                  <span className='text-sm'>{option.label}</span>
                                </label>
                              ))}
                            </div>
                          </div>
                        </PopoverContent>
                      </Popover>
                    </div>
                  )}
                </div>
              )}

              {/* Buscador Individual */}
              {aplicarIndividual && (
                <div className='space-y-2 pl-4'>
                  <Label>Buscar Empleado</Label>
                  <div className='relative'>
                    <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400' />
                    <Input
                      placeholder='Buscar por nombre o código...'
                      value={busquedaIndividual}
                      onChange={(e) => setBusquedaIndividual(e.target.value)}
                      className='pl-10'
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Listado de Usuarios */}
          {(aplicarMasiva || aplicarIndividual) && (
            <Card>
              <CardContent className='pt-6'>
                <div className='space-y-4'>
                  <div className='flex items-center justify-between'>
                    <h3 className='font-semibold text-lg'>Empleados Disponibles</h3>
                    <Badge variant='outline'>
                      {usuariosSeleccionados.length} seleccionados
                    </Badge>
                  </div>

                  {/* Buscador en tabla */}
                  <div className='relative'>
                    <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400' />
                    <Input
                      placeholder='Buscar por código, nombre, puesto o departamento...'
                      value={busquedaTabla}
                      onChange={(e) => {
                        setBusquedaTabla(e.target.value);
                        setCurrentPage(1); // Reset a la primera página al buscar
                      }}
                      className='pl-10'
                    />
                  </div>

                  <div className='rounded-md border'>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Código</TableHead>
                          <TableHead>Nombre</TableHead>
                          <TableHead>Puesto</TableHead>
                          <TableHead>Departamento</TableHead>
                          <TableHead className='text-center'>Acción</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {usuariosFiltrados.length === 0 ? (
                          <TableRow>
                            <TableCell
                              colSpan={5}
                              className='text-center py-8 text-muted-foreground'
                            >
                              No se encontraron empleados
                            </TableCell>
                          </TableRow>
                        ) : (
                          usuariosPaginados.map((usuario) => {
                          const isSelected = usuariosSeleccionados.includes(usuario.id);
                          return (
                            <TableRow
                              key={usuario.id}
                              className={isSelected ? 'bg-blue-50' : ''}
                            >
                              <TableCell>
                                <div className='font-bold text-blue-600'>
                                  {usuario.codigo}
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className='font-medium'>{usuario.nombre}</div>
                              </TableCell>
                              <TableCell>
                                <div className='text-sm text-gray-600'>{usuario.puesto}</div>
                              </TableCell>
                              <TableCell>
                                <div className='text-sm text-gray-600'>{usuario.departamento}</div>
                              </TableCell>
                              <TableCell className='text-center'>
                                <Button
                                  size='sm'
                                  variant={isSelected ? 'default' : 'outline'}
                                  onClick={() => toggleUsuario(usuario.id)}
                                >
                                  {isSelected ? 'Seleccionado' : 'Seleccionar'}
                                </Button>
                              </TableCell>
                            </TableRow>
                          );
                        })
                        )}
                      </TableBody>
                    </Table>
                  </div>

                  {/* Paginación */}
                  {totalPages > 1 && (
                    <div className='flex items-center justify-between'>
                      <div className='text-sm text-gray-500'>
                        Mostrando {startIndex + 1}-
                        {Math.min(startIndex + itemsPerPage, usuariosFiltrados.length)}{" "}
                        de {usuariosFiltrados.length} empleados
                      </div>
                      <div className='flex items-center gap-2'>
                        <Button
                          variant='outline'
                          size='icon'
                          className='h-8 w-8'
                          onClick={() => setCurrentPage(1)}
                          disabled={currentPage === 1}
                        >
                          <ChevronsLeft className='h-4 w-4' />
                        </Button>
                        <Button
                          variant='outline'
                          size='icon'
                          className='h-8 w-8'
                          onClick={() => setCurrentPage(currentPage - 1)}
                          disabled={currentPage === 1}
                        >
                          <ChevronLeft className='h-4 w-4' />
                        </Button>
                        <span className='text-sm px-2'>
                          Página {currentPage} de {totalPages}
                        </span>
                        <Button
                          variant='outline'
                          size='icon'
                          className='h-8 w-8'
                          onClick={() => setCurrentPage(currentPage + 1)}
                          disabled={currentPage === totalPages}
                        >
                          <ChevronRight className='h-4 w-4' />
                        </Button>
                        <Button
                          variant='outline'
                          size='icon'
                          className='h-8 w-8'
                          onClick={() => setCurrentPage(totalPages)}
                          disabled={currentPage === totalPages}
                        >
                          <ChevronsRight className='h-4 w-4' />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Campos Generales */}
          <Card>
            <CardContent className='pt-6 space-y-4'>
              <h3 className='font-semibold text-lg'>Configuración General</h3>

              <div className='grid grid-cols-2 gap-4'>
                <div className='space-y-2'>
                  <Label htmlFor='fecha-evaluacion'>Fecha de Evaluación</Label>
                  <Input
                    id='fecha-evaluacion'
                    type='date'
                    value={fechaEvaluacion}
                    onChange={(e) => setFechaEvaluacion(e.target.value)}
                  />
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='fecha-limite'>Fecha Límite de Evaluación</Label>
                  <Input
                    id='fecha-limite'
                    type='date'
                    value={fechaLimite}
                    onChange={(e) => setFechaLimite(e.target.value)}
                  />
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='evaluador'>Evaluador</Label>
                  <Select value={evaluador} onValueChange={setEvaluador}>
                    <SelectTrigger id='evaluador'>
                      <SelectValue placeholder='Seleccionar evaluador' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='eval1'>María López - Gerente RRHH</SelectItem>
                      <SelectItem value='eval2'>Carlos Méndez - Director</SelectItem>
                      <SelectItem value='eval3'>Ana Rodríguez - Supervisora</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className='space-y-2'>
                  <Label htmlFor='plantilla'>Seleccionar Plantilla</Label>
                  <Select value={plantilla} onValueChange={setPlantilla}>
                    <SelectTrigger id='plantilla'>
                      <SelectValue placeholder='Seleccionar plantilla' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='plantilla1'>Plantilla 360° Estándar</SelectItem>
                      <SelectItem value='plantilla2'>Plantilla Competencias 2024</SelectItem>
                      <SelectItem value='plantilla3'>Plantilla Objetivos Anuales</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className='space-y-2'>
                <Label htmlFor='instrucciones'>Instrucciones de la Prueba</Label>
                <Textarea
                  id='instrucciones'
                  placeholder='Ingrese las instrucciones para los evaluados...'
                  value={instrucciones}
                  onChange={(e) => setInstrucciones(e.target.value)}
                  rows={4}
                />
              </div>

              {/* Grilla de cantidades de evaluadores */}
              <div className='grid grid-cols-3 gap-4'>
                <div className='space-y-2'>
                  <Label htmlFor='cantAutoEvaluados'>Cant. Auto-Evaluados</Label>
                  <Input
                    id='cantAutoEvaluados'
                    type='number'
                    value={cantAutoEvaluados}
                    disabled
                    className='bg-gray-100'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='cantSuperiores'>Cant. Superiores</Label>
                  <Input
                    id='cantSuperiores'
                    type='number'
                    min='1'
                    max='3'
                    value={cantSuperiores}
                    onChange={(e) => {
                      const value = e.target.value;
                      if (value === '' || (parseInt(value) >= 1 && parseInt(value) <= 3)) {
                        setCantSuperiores(value);
                      }
                    }}
                    required
                    placeholder='Ej: 1'
                  />
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='cantColaboradores'>Cant. Colaboradores</Label>
                  <Input
                    id='cantColaboradores'
                    type='number'
                    min='1'
                    max='3'
                    value={cantColaboradores}
                    onChange={(e) => {
                      const value = e.target.value;
                      if (value === '' || (parseInt(value) >= 1 && parseInt(value) <= 3)) {
                        setCantColaboradores(value);
                      }
                    }}
                    required
                    placeholder='Ej: 1'
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Información importante */}
          <Alert className='bg-blue-50 border-blue-200'>
            <div className='flex gap-3'>
              <div className='flex-shrink-0 mt-0.5'>
                <AlertTriangle className='w-5 h-5 text-blue-600' />
              </div>
              <div className='flex-1'>
                <h4 className='text-sm font-semibold text-blue-900 mb-1'>
                  Información importante
                </h4>
                <p className='text-sm text-blue-800 leading-relaxed'>
                  {getTextoInformativo()}
                </p>
              </div>
            </div>
          </Alert>
        </div>

        <DialogFooter>
          <Button variant='outline' onClick={() => handleOpenChange(false)}>
            Cancelar
          </Button>
          <Button type='submit' onClick={handleSubmit}>Crear Evaluación</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <ConfirmarCambiosModal
      open={showConfirmModal}
      onOpenChange={setShowConfirmModal}
      onContinuar={handleContinuarEditando}
      onSalir={handleSalirSinGuardar}
    />
    </>
  );
}
