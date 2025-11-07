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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, Info } from "lucide-react";
import {
  Competencia,
  Objetivo,
  Tema,
  getPonderacionPorDefecto,
  getTipoEscala,
} from "@/lib/data/bancoMaestroCO";
import { ConfirmarCambiosModal } from "./confirmar-cambios-modal";
import { useToast } from "@/hooks/use-toast";

interface BancoCOTModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tipo: "Competencias" | "Objetivos" | "Temas";
  item?: Tema | null;
  onSave: (item: Tema) => void;
}

export function BancoCOTModal({
  open,
  onOpenChange,
  tipo,
  item,
  onSave,
}: BancoCOTModalProps) {
  const { toast } = useToast();
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [categoria, setCategoria] = useState("");
  const [tiposAplicables, setTiposAplicables] = useState<
    ("Competencia" | "Objetivo" | "Componente") | null
  >(null);
  const [cursoRecomendado, setCursoRecomendado] = useState("");
  const [activo, setActivo] = useState(true);
  const [ponderacion, setPonderacion] = useState(0);
  const [bono, setBono] = useState<"Remunerado" | "No remunerado" | undefined>(
    undefined
  );

  // Estados para detectar cambios
  const [valoresIniciales, setValoresIniciales] = useState<{
    nombre: string;
    descripcion: string;
    categoria: string;
    tiposAplicables: string | null;
    cursoRecomendado: string;
    activo: boolean;
    ponderacion: number;
    bono: "Remunerado" | "No remunerado" | undefined;
  } | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingClose, setPendingClose] = useState(false);

  // Resetear cuando se abre el modal
  useEffect(() => {
    if (open) {
      if (item) {
        // Modo edición
        const tiposAplicablesValue = item.tiposAplicables && item.tiposAplicables.length > 0
          ? (item.tiposAplicables[0] as "Competencia" | "Objetivo" | "Componente")
          : null;
        setNombre(item.nombre);
        setDescripcion(item.descripcion);
        setCategoria(item.categoria);
        setTiposAplicables(tiposAplicablesValue);
        setCursoRecomendado(item.cursoRecomendado || "");
        setActivo(item.activo);
        setPonderacion(item.escalaEvaluacion);
        setBono((item as any).bono);
        // Guardar valores iniciales
        setValoresIniciales({
          nombre: item.nombre,
          descripcion: item.descripcion,
          categoria: item.categoria,
          tiposAplicables: tiposAplicablesValue,
          cursoRecomendado: item.cursoRecomendado || "",
          activo: item.activo,
          ponderacion: item.escalaEvaluacion,
          bono: (item as any).bono,
        });
      } else {
        // Modo creación
        setNombre("");
        setDescripcion("");
        setCategoria("");
        setTiposAplicables(null);
        setCursoRecomendado("");
        setActivo(true);
        setPonderacion(0);
        setBono(undefined);
        // Guardar valores iniciales (vacíos)
        setValoresIniciales({
          nombre: "",
          descripcion: "",
          categoria: "",
          tiposAplicables: null,
          cursoRecomendado: "",
          activo: true,
          ponderacion: 0,
          bono: undefined,
        });
      }
    } else {
      // Resetear cuando se cierra
      setValoresIniciales(null);
      setShowConfirmModal(false);
      setPendingClose(false);
    }
  }, [open, item]);

  const toggleTipoAplicable = (
    tipoCheck: "Competencia" | "Objetivo" | "Componente"
  ) => {
    // Si el tipo ya está seleccionado, deseleccionarlo. Si no, seleccionarlo (y deseleccionar los otros)
    setTiposAplicables(tiposAplicables === tipoCheck ? null : tipoCheck);
  };

  // Detectar si hay cambios
  const tieneCambios = () => {
    if (!valoresIniciales) return false;
    
    if (nombre !== valoresIniciales.nombre) return true;
    if (descripcion !== valoresIniciales.descripcion) return true;
    if (categoria !== valoresIniciales.categoria) return true;
    if (tiposAplicables !== valoresIniciales.tiposAplicables) return true;
    if (cursoRecomendado !== valoresIniciales.cursoRecomendado) return true;
    if (activo !== valoresIniciales.activo) return true;
    if (Math.abs(ponderacion - valoresIniciales.ponderacion) > 0.01) return true;
    if (bono !== valoresIniciales.bono) return true;
    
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

  const handleSave = () => {
    if (!nombre.trim() || !descripcion.trim()) {
      toast({
        title: "Error de validación",
        description: "Por favor, complete los campos de título y descripción.",
        variant: "destructive",
      });
      return;
    }

    if (!tiposAplicables) {
      toast({
        title: "Error de validación",
        description: "Por favor, seleccione al menos un tipo aplicable.",
        variant: "destructive",
      });
      return;
    }

    const baseItem = {
      id: item?.id || `${tipo.charAt(0).toUpperCase()}-${Date.now()}`,
      nombre: nombre.trim(),
      descripcion: descripcion.trim(),
      categoria: categoria || "General",
      activo,
      tiposAplicables: tiposAplicables ? [tiposAplicables] : [],
      cursoRecomendado: cursoRecomendado.trim() || undefined,
      escalaEvaluacion: getPonderacionPorDefecto(
        tipo as "Competencias" | "Objetivos" | "360"
      ),
      fechaCreacion:
        item?.fechaCreacion || new Date().toISOString().split("T")[0],
      fechaModificacion: new Date().toISOString().split("T")[0],
    };

    if (tipo === "Competencias" || tipo === "Objetivos") {
      onSave({
        ...baseItem,
        peso: (item as Competencia | Objetivo)?.peso || 0, // Se calculará automáticamente en la plantilla
      } as Tema);
    } else {
      onSave(baseItem as Tema);
    }

    toast({
      title: item ? "Item actualizado" : "Item creado",
      description: item 
        ? `El ${tipo.toLowerCase()} se ha actualizado exitosamente.`
        : `El ${tipo.toLowerCase()} se ha creado exitosamente.`,
    });

    setPendingClose(true);
    setTimeout(() => {
      onOpenChange(false);
    }, 1000);
  };

  const escalaInfo = getTipoEscala(
    tipo as "Competencias" | "Objetivos" | "360"
  );

  const getTipoTexto = () => {
    // Usar tiposAplicables si está disponible, si no usar tipo como fallback
    const tipoActual =
      tiposAplicables ||
      (tipo === "Competencias"
        ? "Competencia"
        : tipo === "Objetivos"
        ? "Objetivo"
        : "Componente");
    switch (tipoActual) {
      case "Competencia":
        return {
          singular: "competencia",
          articulo: "La",
          activo: "activa",
          inactivo: "inactiva",
        };
      case "Objetivo":
        return {
          singular: "objetivo",
          articulo: "El",
          activo: "activo",
          inactivo: "inactivo",
        };
      case "Componente":
        return {
          singular: "componente",
          articulo: "El/La",
          activo: "activo",
          inactivo: "inactivo",
        };
      default:
        return {
          singular: "competencia",
          articulo: "La",
          activo: "activa",
          inactivo: "inactiva",
        };
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className='max-w-3xl max-h-[90vh] overflow-y-auto'>
        <DialogHeader className="text-start">
          <DialogTitle>
            {item
              ? "Editar Competencia/Objetivo/Componente"
              : "Crear Nuevo Competencia/Objetivo/Componente"}
          </DialogTitle>
          <DialogDescription>
            {item
              ? `Modifica los datos de Competencia/Objetivo/Componente`
              : `Crea un nuevo Competencia, Objetivo o Componente que podra ser utilizado en las pruebas de desempeño`}
          </DialogDescription>
        </DialogHeader>

        <div className='space-y-6'>
          {/* Campos obligatorios RF-C-100 */}
          <Card>
            <CardContent className='pt-6 space-y-4'>
              <div className='space-y-2'>
                <Label htmlFor='nombre'>
                  Título <span className='text-red-500'>*</span>
                </Label>
                <Input
                  id='nombre'
                  placeholder={`Nombre de la Competencia, Objetivo o Componente`}
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='descripcion'>
                  Descripción <span className='text-red-500'>*</span>
                </Label>
                <Textarea
                  id='descripcion'
                  placeholder={`Descripción detallada de la Competencia, Objetivo o Componente`}
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  rows={4}
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='categoria'>Categoría</Label>
                <span className='text-xs text-muted-foreground block !mt-0'>
                  La categoría es la clasificación de la competencia, objetivo o
                  componente
                </span>
                <Input
                  id='categoria'
                  placeholder='Ej: Liderazgo, Comunicación, etc.'
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Tipos Aplicables RF-C-100 */}
          <Card>
            <CardContent className='pt-6 space-y-4'>
              <div className='space-y-3'>
                <Label>Tipos de Prueba Aplicables</Label>
                <p className='text-sm text-muted-foreground'>
                  Selecciona los tipos de evaluación donde aplica esta
                  Competencia, Objetivo o Componente:
                </p>

                <div className='grid grid-cols-1 md:grid-cols-3 gap-2'>
                  {(["Competencia", "Objetivo", "Componente"] as const).map(
                    (tipoCheck) => (
                      <div
                        key={tipoCheck}
                        className='flex items-center gap-2 p-2 hover:bg-gray-50 rounded justify-between md:justify-center'
                      >
                        <Label
                          htmlFor={`tipo-${tipoCheck}`}
                          className='text-sm cursor-pointer'
                        >
                          {tipoCheck}
                        </Label>
                        <Switch
                          id={`tipo-${tipoCheck}`}
                          checked={tiposAplicables === tipoCheck}
                          onCheckedChange={() =>
                            toggleTipoAplicable(
                              tipoCheck as
                                | "Competencia"
                                | "Objetivo"
                                | "Componente"
                            )
                          }
                        />
                      </div>
                    )
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
          {tiposAplicables === "Objetivo" && (
            <>
              {/* RF-C-101: Información de Ponderación */}
              <Card>
                <CardContent className='pt-6 space-y-4'>
                  <AlertTitle>Valor esperado del objetivo (%)</AlertTitle>
                  <AlertDescription>
                    <div className='space-y-2'>
                      <span className='text-xs text-muted-foreground block !mt-0'>
                        El valor esperado del objetivo es la cantidad que se
                        espera alcanzar en la evaluación del objetivo
                      </span>
                      <Input
                        type='number'
                        min='0'
                        max='100'
                        id='ponderacion'
                        placeholder='Ej: 100'
                        value={ponderacion}
                        onChange={(e) => setPonderacion(Number(e.target.value))}
                      />
                    </div>
                  </AlertDescription>
                </CardContent>
              </Card>

              {/* Bonos */}
              <Card>
                <CardContent className='pt-6 space-y-4'>
                  <div className='space-y-3'>
                    <Label>Aplicar bono (remunerado o no remunerado)</Label>
                    <p className='text-sm text-muted-foreground'>
                      Selecciona si el bono es remunerado o no remunerado al
                      alcanzar el objetivo
                    </p>

                    <div className='grid grid-cols-2 gap-2'>
                      {(["Remunerado", "No remunerado"] as const).map(
                        (tipoCheck) => (
                          <div
                            key={tipoCheck}
                            className='flex items-center gap-2 p-2 hover:bg-gray-50 rounded justify-center'
                          >
                            <Label
                              htmlFor={`bono-${tipoCheck}`}
                              className='text-sm cursor-pointer'
                            >
                              {tipoCheck}
                            </Label>
                            <Switch
                              id={`bono-${tipoCheck}`}
                              checked={bono === tipoCheck}
                              onCheckedChange={() =>
                                setBono(
                                  bono === tipoCheck ? undefined : tipoCheck
                                )
                              }
                            />
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {/* RF-C-102: Vinculación con Formación */}
          {tiposAplicables === "Competencia" && (
            <Card>
              <CardContent className='pt-6 space-y-4'>
                <div className='space-y-2'>
                  <Label htmlFor='curso'>Curso Recomendado (Opcional)</Label>
                  <Input
                    id='curso'
                    placeholder='Ej: Curso 001 - Gestión de Recepción Hotelera'
                    value={cursoRecomendado}
                    onChange={(e) => setCursoRecomendado(e.target.value)}
                  />
                  <p className='text-xs text-muted-foreground'>
                    Se recomendará automáticamente si el evaluado obtiene un
                    resultado deficiente
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Estado */}
          {item && (
            <div className='flex items-center justify-between p-4 border rounded-md bg-gray-50'>
              <div>
                <Label>Estado</Label>
                <p className='text-sm text-muted-foreground'>
                  {(() => {
                    const tipoTexto = getTipoTexto();
                    return activo
                      ? `${tipoTexto.articulo} ${tipoTexto.singular} está ${tipoTexto.activo} y disponible para uso`
                      : `${tipoTexto.articulo} ${tipoTexto.singular} está ${tipoTexto.inactivo}`;
                  })()}
                </p>
              </div>
              <Badge 
                variant={activo ? "default" : "outline"}
                className={activo ? "bg-green-50 text-green-700 border-green-200" : "bg-red-50 text-red-700 border-red-200"}
              >
                {activo ? "Activo" : "Inactivo"}
              </Badge>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant='outline' onClick={() => handleOpenChange(false)}>
            Cancelar
          </Button>
          <Button
            onClick={handleSave}
            disabled={!nombre.trim() || !descripcion.trim()}
            className='capitalize'
          >
            {item ? "Guardar Cambios" : `Crear ${tiposAplicables === null ? "" : tiposAplicables}`}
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
