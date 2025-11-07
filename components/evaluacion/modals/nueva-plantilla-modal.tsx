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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle, Check, X, AlertCircle, CheckCircle2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  bancoCompetencias,
  bancoObjetivos,
  banco360,
  puestosOptions,
  nivelesOptions,
  Competencia,
  Objetivo,
  Evaluacion360,
} from "@/lib/data/bancoMaestroCO";
import { Plantilla } from "@/lib/data/plantillas";
import { ConfirmarCambiosModal } from "./confirmar-cambios-modal";
import { useToast } from "@/hooks/use-toast";

interface NuevaPlantillaModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave?: (plantilla: any) => void;
  plantilla?: Plantilla | null;
}

interface ItemSeleccionado {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: string;
  peso: number;
  activo: boolean;
  tipo: "competencia" | "objetivo" | "360";
}

export function NuevaPlantillaModal({
  open,
  onOpenChange,
  onSave,
  plantilla,
}: NuevaPlantillaModalProps) {
  const { toast } = useToast();
  // Estados del formulario
  const [nombre, setNombre] = useState("");
  const [tipoPrueba, setTipoPrueba] = useState<
    "Competencias" | "Objetivos" | "360" | ""
  >("");
  const [aplicaTipo, setAplicaTipo] = useState<"puesto" | "nivel" | "">("");
  const [puestoSeleccionado, setPuestoSeleccionado] = useState("");
  const [nivelSeleccionado, setNivelSeleccionado] = useState("");
  const [itemsSeleccionados, setItemsSeleccionados] = useState<
    ItemSeleccionado[]
  >([]);

  // Estados para búsqueda y filtros
  const [busqueda, setBusqueda] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState<string>("");

  // Estados para detectar cambios
  const [valoresIniciales, setValoresIniciales] = useState<{
    nombre: string;
    tipoPrueba: string;
    aplicaTipo: string;
    puestoSeleccionado: string;
    nivelSeleccionado: string;
    itemsSeleccionados: ItemSeleccionado[];
  } | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingClose, setPendingClose] = useState(false);

  // Función para normalizar IDs (eliminar prefijos si existen)
  const normalizeId = (id: string): string => {
    if (typeof id !== "string") return String(id);
    // Eliminar prefijos comunes si existen
    if (id.startsWith("COMP-")) return id.replace("COMP-", "");
    if (id.startsWith("OBJ-")) return id.replace("OBJ-", "");
    if (id.startsWith("360-")) return id.replace("360-", "");
    if (id.startsWith("TEMA-")) return id.replace("TEMA-", "");
    // Retornar el ID tal como está (ya normalizado o numérico)
    return id;
  };

  // Cargar datos cuando se abre el modal en modo edición
  useEffect(() => {
    if (open) {
      if (plantilla) {
        // Modo edición: cargar datos de la plantilla
        const itemsNormalizados = plantilla.itemsSeleccionados.map((item: any) => ({
          id: normalizeId(item.id),
          nombre: item.nombre,
          descripcion: item.descripcion,
          categoria: item.categoria,
          peso: item.peso,
          activo: item.activo ?? true,
          tipo: item.tipo,
        }));
        setNombre(plantilla.nombre);
        setTipoPrueba(plantilla.tipoPrueba);
        setAplicaTipo(plantilla.aplicaA.tipo);
        if (plantilla.aplicaA.tipo === "puesto") {
          setPuestoSeleccionado(plantilla.aplicaA.valor);
          setNivelSeleccionado("");
        } else {
          setNivelSeleccionado(plantilla.aplicaA.valor);
          setPuestoSeleccionado("");
        }
        setItemsSeleccionados(itemsNormalizados);
        // Guardar valores iniciales
        setValoresIniciales({
          nombre: plantilla.nombre,
          tipoPrueba: plantilla.tipoPrueba,
          aplicaTipo: plantilla.aplicaA.tipo,
          puestoSeleccionado: plantilla.aplicaA.tipo === "puesto" ? plantilla.aplicaA.valor : "",
          nivelSeleccionado: plantilla.aplicaA.tipo === "nivel" ? plantilla.aplicaA.valor : "",
          itemsSeleccionados: itemsNormalizados,
        });
      } else {
        // Modo creación: resetear todo
        setNombre("");
        setTipoPrueba("");
        setAplicaTipo("");
        setPuestoSeleccionado("");
        setNivelSeleccionado("");
        setItemsSeleccionados([]);
        setBusqueda("");
        setCategoriaFiltro("");
        // Guardar valores iniciales (vacíos)
        setValoresIniciales({
          nombre: "",
          tipoPrueba: "",
          aplicaTipo: "",
          puestoSeleccionado: "",
          nivelSeleccionado: "",
          itemsSeleccionados: [],
        });
      }
    } else {
      // Resetear cuando se cierra
      setValoresIniciales(null);
      setShowConfirmModal(false);
      setPendingClose(false);
    }
  }, [open, plantilla]);

  // Obtener items según el tipo de prueba
  const getItemsDisponibles = (): (Competencia | Objetivo | Evaluacion360)[] => {
    switch (tipoPrueba) {
      case "Competencias":
        return bancoCompetencias;
      case "Objetivos":
        return bancoObjetivos;
      case "360":
        return banco360;
      default:
        return [];
    }
  };

  // Filtrar items disponibles
  const itemsDisponibles = getItemsDisponibles();
  const itemsFiltrados = itemsDisponibles.filter((item) => {
    const matchesBusqueda =
      item.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      item.descripcion.toLowerCase().includes(busqueda.toLowerCase());
    const matchesCategoria =
      categoriaFiltro === "" || item.categoria === categoriaFiltro;
    return matchesBusqueda && matchesCategoria;
  });

  // Categorías únicas
  const categorias = Array.from(
    new Set(itemsDisponibles.map((item) => item.categoria))
  );

  // Toggle de item
  const toggleItem = (item: Competencia | Objetivo | Evaluacion360) => {
    const itemIdNormalizado = normalizeId(item.id);
    const existingItem = itemsSeleccionados.find((i) => normalizeId(i.id) === itemIdNormalizado);
    if (existingItem) {
      setItemsSeleccionados(itemsSeleccionados.filter((i) => normalizeId(i.id) !== itemIdNormalizado));
    } else {
      const tipoMap = {
        Competencias: "competencia" as const,
        Objetivos: "objetivo" as const,
        "360": "360" as const,
      };
      const itemCompleto = {
        ...item,
        id: normalizeId(item.id), // Normalizar ID al agregar
        tipo: tipoMap[tipoPrueba as keyof typeof tipoMap],
        // Si es 360, no tiene peso inicial, se calculará
        peso: "peso" in item ? item.peso : 0,
        activo: "activo" in item ? item.activo : true,
      };
      setItemsSeleccionados([...itemsSeleccionados, itemCompleto]);
    }
  };

  // Calcular pesos automáticamente
  useEffect(() => {
    if (itemsSeleccionados.length > 0) {
      const pesoUniforme = 100 / itemsSeleccionados.length;
      setItemsSeleccionados((prev) =>
        prev.map((item) => ({
          ...item,
          peso: pesoUniforme,
        }))
      );
    }
  }, [itemsSeleccionados.length]);

  // Verificar si suma 100%
  const sumaPonderacion = itemsSeleccionados.reduce((sum, item) => sum + item.peso, 0);
  const sumaValida = Math.abs(sumaPonderacion - 100) < 0.01; // Tolerancia para decimales

  // Validación de guardado
  const puedeGuardar = () => {
    return (
      nombre.trim() !== "" &&
      tipoPrueba !== "" &&
      aplicaTipo !== "" &&
      (aplicaTipo === "puesto" ? puestoSeleccionado !== "" : nivelSeleccionado !== "") &&
      itemsSeleccionados.length > 0 &&
      sumaValida
    );
  };

  // Detectar si hay cambios
  const tieneCambios = () => {
    if (!valoresIniciales) return false;
    
    // Comparar valores básicos
    if (nombre !== valoresIniciales.nombre) return true;
    if (tipoPrueba !== valoresIniciales.tipoPrueba) return true;
    if (aplicaTipo !== valoresIniciales.aplicaTipo) return true;
    if (puestoSeleccionado !== valoresIniciales.puestoSeleccionado) return true;
    if (nivelSeleccionado !== valoresIniciales.nivelSeleccionado) return true;
    
    // Comparar items seleccionados (por ID y cantidad)
    if (itemsSeleccionados.length !== valoresIniciales.itemsSeleccionados.length) return true;
    
    const idsActuales = itemsSeleccionados.map(i => normalizeId(i.id)).sort();
    const idsIniciales = valoresIniciales.itemsSeleccionados.map(i => normalizeId(i.id)).sort();
    if (JSON.stringify(idsActuales) !== JSON.stringify(idsIniciales)) return true;
    
    // Comparar pesos de items
    for (const item of itemsSeleccionados) {
      const itemInicial = valoresIniciales.itemsSeleccionados.find(
        i => normalizeId(i.id) === normalizeId(item.id)
      );
      if (!itemInicial || Math.abs(item.peso - itemInicial.peso) > 0.01) return true;
    }
    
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

  const handleGuardar = () => {
    if (!puedeGuardar()) {
      toast({
        title: "Error de validación",
        description: "Por favor, complete todos los campos requeridos y asegúrese de que la suma de ponderaciones sea 100%.",
        variant: "destructive",
      });
      return;
    }
    
    const nuevaPlantilla = {
      id: plantilla?.id || `${Date.now()}`,
      nombre,
      tipoPrueba,
      aplicaA: {
        tipo: aplicaTipo,
        valor: aplicaTipo === "puesto" ? puestoSeleccionado : nivelSeleccionado,
        label: aplicaTipo === "puesto"
          ? puestosOptions.find((p) => p.value === puestoSeleccionado)?.label || ""
          : nivelesOptions.find((n) => n.value === nivelSeleccionado)?.label || "",
      },
      itemsSeleccionados,
      totalPonderacion: sumaPonderacion,
      activo: plantilla?.activo ?? true,
      fechaCreacion: plantilla?.fechaCreacion || new Date().toISOString().split("T")[0],
      fechaModificacion: new Date().toISOString().split("T")[0],
      creadoPor: plantilla?.creadoPor || "Admin",
    };

    if (onSave) {
      onSave(nuevaPlantilla);
    }
    
    toast({
      title: plantilla ? "Plantilla actualizada" : "Plantilla creada",
      description: plantilla 
        ? "La plantilla se ha actualizado exitosamente."
        : "La plantilla se ha creado exitosamente.",
    });

    setPendingClose(true);
    setTimeout(() => {
      onOpenChange(false);
    }, 1000);
  };
  //TODO: actulizar el bg de secondary 
  return (
    <>
      <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="text-start">
          <DialogTitle>
            {plantilla ? "Editar Plantilla" : "Crear Nueva Plantilla"}
          </DialogTitle>
          <DialogDescription>
            {plantilla
              ? "Modifica los datos de la plantilla"
              : "Crea una plantilla predefinida que podra ser utilizada para crear evaluaciones de desempeño de forma masiva o individual"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Información de la Plantilla */}
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nombre" className="text-base">
                  Nombre de la Plantilla *
                </Label>
                <Input
                  id="nombre"
                  placeholder='Ej: "Prueba para Personal Administrativo"'
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Indique el tipo de personal al que está orientada la plantilla
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tipo-prueba">Tipo de Prueba *</Label>
                  {tipoPrueba ? (
                    <Select value={tipoPrueba} onValueChange={(value: any) => {
                      setTipoPrueba(value);
                      setItemsSeleccionados([]); // Limpiar selección al cambiar tipo
                    }}>
                      <SelectTrigger id="tipo-prueba">
                        <SelectValue placeholder="Seleccionar tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Competencias">Prueba por Competencias</SelectItem>
                        <SelectItem value="Objetivos">Prueba por Objetivos</SelectItem>
                        <SelectItem value="360">Prueba 360°</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <Select onValueChange={(value: any) => {
                      setTipoPrueba(value);
                      setItemsSeleccionados([]); // Limpiar selección al cambiar tipo
                    }}>
                      <SelectTrigger id="tipo-prueba">
                        <SelectValue placeholder="Seleccionar tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Competencias">Prueba por Competencias</SelectItem>
                        <SelectItem value="Objetivos">Prueba por Objetivos</SelectItem>
                        <SelectItem value="360">Prueba 360°</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                </div>
              </div>

              {/* Selector condicional */}
              {aplicaTipo === "puesto" && (
                <div className="space-y-2">
                  <Label htmlFor="puesto">Puesto *</Label>
                  {puestoSeleccionado ? (
                    <Select
                      value={puestoSeleccionado}
                      onValueChange={setPuestoSeleccionado}
                    >
                      <SelectTrigger id="puesto">
                        <SelectValue placeholder="Seleccionar puesto" />
                      </SelectTrigger>
                      <SelectContent>
                        {puestosOptions.map((puesto) => (
                          <SelectItem key={puesto.value} value={puesto.value}>
                            {puesto.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : (
                    <Select onValueChange={setPuestoSeleccionado}>
                      <SelectTrigger id="puesto">
                        <SelectValue placeholder="Seleccionar puesto" />
                      </SelectTrigger>
                      <SelectContent>
                        {puestosOptions.map((puesto) => (
                          <SelectItem key={puesto.value} value={puesto.value}>
                            {puesto.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>
              )}

              {aplicaTipo === "nivel" && (
                <div className="space-y-2">
                  <Label htmlFor="nivel">Nivel *</Label>
                  {nivelSeleccionado ? (
                    <Select
                      value={nivelSeleccionado}
                      onValueChange={setNivelSeleccionado}
                    >
                      <SelectTrigger id="nivel">
                        <SelectValue placeholder="Seleccionar nivel" />
                      </SelectTrigger>
                      <SelectContent>
                        {nivelesOptions.map((nivel) => (
                          <SelectItem key={nivel.value} value={nivel.value}>
                            {nivel.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : (
                    <Select onValueChange={setNivelSeleccionado}>
                      <SelectTrigger id="nivel">
                        <SelectValue placeholder="Seleccionar nivel" />
                      </SelectTrigger>
                      <SelectContent>
                        {nivelesOptions.map((nivel) => (
                          <SelectItem key={nivel.value} value={nivel.value}>
                            {nivel.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Vinculación y Ponderación */}
          {tipoPrueba && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Vinculación y Ponderación</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Búsqueda y Filtros */}
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <Input
                        placeholder={`Buscar ${tipoPrueba.toLowerCase() === "360" ? "Componentes" : tipoPrueba.toLowerCase()}...`}
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                      />
                    </div>
                    <div className="w-48">
                      {categoriaFiltro ? (
                        <Select value={categoriaFiltro} onValueChange={setCategoriaFiltro}>
                          <SelectTrigger>
                            <SelectValue placeholder="Todas las categorías" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="">Todas las categorías</SelectItem>
                            {categorias.map((cat) => (
                              <SelectItem key={cat} value={cat}>
                                {cat}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : (
                        <Select onValueChange={setCategoriaFiltro}>
                          <SelectTrigger>
                            <SelectValue placeholder="Todas las categorías" />
                          </SelectTrigger>
                          <SelectContent>
                            {categorias.map((cat) => (
                              <SelectItem key={cat} value={cat}>
                                {cat}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    </div>
                  </div>

                  {/* Lista de Items Disponibles */}
                  <div className="border rounded-md">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Nombre</TableHead>
                          <TableHead className="hidden sm:table-cell">Descripción</TableHead>
                          <TableHead>Categoría</TableHead>
                          <TableHead className="text-center">Seleccionar</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {itemsFiltrados.length === 0 ? (
                          <TableRow>
                            <TableCell
                              colSpan={5}
                              className="text-center py-8 text-muted-foreground"
                            >
                              No se encontraron resultados
                            </TableCell>
                          </TableRow>
                        ) : (
                          itemsFiltrados.map((item) => {
                            const itemIdNormalizado = normalizeId(item.id);
                            const estaSeleccionado = itemsSeleccionados.some(
                              (i) => normalizeId(i.id) === itemIdNormalizado
                            );
                            return (
                              <TableRow key={item.id} className={estaSeleccionado ? "bg-blue-50" : ""}>
                                <TableCell>
                                  <div className="font-[400] flex items-center gap-2">
                                    {item.nombre}
                                  </div>
                                </TableCell>
                                <TableCell className="hidden sm:table-cell">
                                  <div className="text-sm text-gray-500 max-w-md truncate">
                                    {item.descripcion}
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <Badge variant="outline" className='text-xs bg-blue-50'>{item.categoria}</Badge>
                                </TableCell>
                                <TableCell className="text-center">
                                  <Button
                                    size="sm"
                                    variant={estaSeleccionado ? "default" : "outline"}
                                    onClick={() => toggleItem(item)}
                                  >
                                    {estaSeleccionado ? "Seleccionado" : "Seleccionar"}
                                  </Button>
                                </TableCell>
                              </TableRow>
                            );
                          })
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>

              {/* Items Seleccionados y Ponderación */}
              {itemsSeleccionados.length > 0 && (
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Ponderación de {tipoPrueba}</CardTitle>
                      <Badge variant="outline" className="text-lg px-3 py-1">
                        Total: {sumaPonderacion.toFixed(0)}%
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="border rounded-md">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Nombre</TableHead>
                            <TableHead>Categoría</TableHead>
                            <TableHead className="text-center">Peso (%)</TableHead>
                            <TableHead className="text-center">Estado</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {itemsSeleccionados.map((item) => (
                            <TableRow key={item.id}>
                              <TableCell>
                                <div className="font-[400]">{item.nombre}</div>
                              </TableCell>
                              <TableCell>
                                <Badge variant="outline" className='text-xs bg-blue-50'>{item.categoria}</Badge>
                              </TableCell>
                              <TableCell className="text-center">
                                  <div className="font-[500]">
                                  {item.peso.toFixed(2)}%
                                </div>
                              </TableCell>
                              <TableCell className="text-center">
                                <Badge className="bg-green-500">
                                  <Check className="h-3 w-3 mr-1" />
                                  Incluido
                                </Badge>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>

                    {/* Validación de suma */}
                    {!sumaValida && (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                          <strong>Error:</strong> La suma de las ponderaciones debe ser exactamente 100%. 
                          Actualmente suma {sumaPonderacion.toFixed(2)}%.
                        </AlertDescription>
                      </Alert>
                    )}

                    {sumaValida && (
                      <Alert className="bg-green-50 border-green-200">
                        <Check className="h-4 w-4 text-green-600" />
                        <AlertDescription className="text-green-800">
                          <strong>Validación exitosa:</strong> La suma de ponderaciones es 100%
                        </AlertDescription>
                      </Alert>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Información importante */}
              <Alert className="bg-blue-50 border-blue-200">
                <AlertTriangle className="w-5 h-5 text-blue-600" />
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-blue-900 mb-1">
                    Información importante
                  </h4>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    {tipoPrueba === "Competencias" && (
                      <>La plantilla de Competencias permite vincular competencias creadas en el sistema y aplicarlas en múltiples evaluaciones. El peso de cada competencia es calculado automáticamente por el sistema dividiendo 100% entre el número de competencias seleccionadas.</>
                    )}
                    {tipoPrueba === "Objetivos" && (
                      <>La plantilla de Objetivos permite vincular objetivos creados en el sistema y aplicarlas en múltiples evaluaciones. El peso de cada objetivo es calculado automáticamente por el sistema dividiendo 100% entre el número de objetivos seleccionados.</>
                    )}
                    {tipoPrueba === "360" && (
                      <>La plantilla 360° permite configurar una evaluación integral 360° añadiendo multiples temas desde diversas perspectivas. El peso de cada componente se calcula automáticamente dividiendo 100% entre el número de componentes seleccionados.</>
                    )}
                  </p>
                </div>
              </Alert>
            </>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => handleOpenChange(false)} className="bg-[#f8f9fc] hover:bg-[#f1f5f9]">
            Cancelar
          </Button>
          <Button
            onClick={handleGuardar}
            disabled={!puedeGuardar()}
            className="min-w-[120px]"
          >
            {plantilla ? "Guardar Cambios" : "Crear Plantilla"}
          </Button>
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

