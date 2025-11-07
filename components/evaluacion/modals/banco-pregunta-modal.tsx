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
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, Info } from "lucide-react";
import {
  bancoCompetencias,
  bancoObjetivos,
  bancoTemas,
  Competencia,
  Objetivo,
  Tema,
} from "@/lib/data/bancoMaestroCO";
import { BancoPregunta } from "@/lib/data/bancoPreguntas";
import { Badge } from "@/components/ui/badge";
import { ConfirmarCambiosModal } from "./confirmar-cambios-modal";
import { useToast } from "@/hooks/use-toast";

interface BancoPreguntaModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pregunta?: BancoPregunta | null;
  onSave: (pregunta: BancoPregunta) => void;
  preguntasExistentes?: BancoPregunta[]; // Para validar límite RF-C-202
}

export function BancoPreguntaModal({
  open,
  onOpenChange,
  pregunta,
  onSave,
  preguntasExistentes = [],
}: BancoPreguntaModalProps) {
  const { toast } = useToast();
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [vinculoTipo, setVinculoTipo] = useState<
    "Competencia" | "Objetivo" | "Componente" | ""
  >("");
  const [vinculoId, setVinculoId] = useState("");
  const [escalaNumerica, setEscalaNumerica] = useState(5);
  const [activo, setActivo] = useState(true);
  const [errorValidacion, setErrorValidacion] = useState("");

  // Estados para detectar cambios
  const [valoresIniciales, setValoresIniciales] = useState<{
    titulo: string;
    descripcion: string;
    vinculoTipo: string;
    vinculoId: string;
    escalaNumerica: number;
    activo: boolean;
  } | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingClose, setPendingClose] = useState(false);

  // Resetear cuando se abre el modal
  useEffect(() => {
    if (open) {
      if (pregunta) {
        // Modo edición
        setTitulo(pregunta.titulo);
        setDescripcion(pregunta.descripcion || "");
        setVinculoTipo(pregunta.vinculoTipo);
        setVinculoId(pregunta.vinculoId);
        setEscalaNumerica(pregunta.escalaNumerica);
        setActivo(pregunta.activo);
        setErrorValidacion("");
        // Guardar valores iniciales
        setValoresIniciales({
          titulo: pregunta.titulo,
          descripcion: pregunta.descripcion || "",
          vinculoTipo: pregunta.vinculoTipo,
          vinculoId: pregunta.vinculoId,
          escalaNumerica: pregunta.escalaNumerica,
          activo: pregunta.activo,
        });
      } else {
        // Modo creación
        setTitulo("");
        setDescripcion("");
        setVinculoTipo("");
        setVinculoId("");
        setEscalaNumerica(5);
        setActivo(true);
        setErrorValidacion("");
        // Guardar valores iniciales (vacíos)
        setValoresIniciales({
          titulo: "",
          descripcion: "",
          vinculoTipo: "",
          vinculoId: "",
          escalaNumerica: 5,
          activo: true,
        });
      }
    } else {
      // Resetear cuando se cierra
      setValoresIniciales(null);
      setShowConfirmModal(false);
      setPendingClose(false);
    }
  }, [open, pregunta]);

  // Detectar si hay cambios
  const tieneCambios = () => {
    if (!valoresIniciales) return false;
    
    if (titulo !== valoresIniciales.titulo) return true;
    if (descripcion !== valoresIniciales.descripcion) return true;
    if (vinculoTipo !== valoresIniciales.vinculoTipo) return true;
    if (vinculoId !== valoresIniciales.vinculoId) return true;
    if (escalaNumerica !== valoresIniciales.escalaNumerica) return true;
    if (activo !== valoresIniciales.activo) return true;
    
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

  // Obtener opciones según el tipo de vínculo
  const getOpcionesVinculo = () => {
    if (vinculoTipo === "Competencia") {
      return bancoCompetencias.map((c) => ({
        id: c.id,
        nombre: c.nombre,
      }));
    } else if (vinculoTipo === "Objetivo") {
      return bancoObjetivos.map((o) => ({
        id: o.id,
        nombre: o.nombre,
      }));
    } else if (vinculoTipo === "Componente") {
      return bancoTemas.map((t) => ({
        id: t.id,
        nombre: t.nombre,
      }));
    }
    return [];
  };

  // Obtener opciones de respuesta según el tipo de vinculación
  const getOpcionesRespuesta = () => {
    switch (vinculoTipo) {
      case "Componente":
        return {
          titulo: "Opciones de respuesta (Componente)",
          opciones: [
            { valor: 1, texto: "Totalmente en desacuerdo" },
            { valor: 2, texto: "En desacuerdo" },
            { valor: 3, texto: "Neutral / Ni de acuerdo ni en desacuerdo" },
            { valor: 4, texto: "De acuerdo" },
            { valor: 5, texto: "Totalmente de acuerdo" },
          ],
        };
      case "Competencia":
        return {
          titulo: "Opciones de respuesta (Test Por Competencias)",
          opciones: [
            { valor: 1, texto: "Insuficiente (No cumple en absoluto)" },
            { valor: 2, texto: "Necesita Desarrollo (Cumple mínimamente)" },
            { valor: 3, texto: "Satisfactorio (Cumple las expectativas)" },
            { valor: 4, texto: "Bueno (Supera las expectativas)" },
            { valor: 5, texto: "Sobresaliente (Modelo a seguir)" },
          ],
        };
      case "Objetivo":
        return {
          titulo: "Opciones de respuesta (Test Por Objetivos)",
          opciones: [
            { valor: 1, texto: "No Alcanzado (0% - 25% de la meta)" },
            {
              valor: 2,
              texto: "Parcialmente Alcanzado (26% - 75% de la meta)",
            },
            { valor: 3, texto: "Alcanzado (76% - 100% de la meta)" },
            { valor: 4, texto: "Supera Ligeramente (101% - 110% de la meta)" },
            {
              valor: 5,
              texto: "Supera Significativamente (Más de 110% de la meta)",
            },
          ],
        };
      default:
        return {
          titulo: "Escala de Evaluación",
          opciones: [],
        };
    }
  };

  const handleSave = () => {
    setErrorValidacion("");

    // Validaciones
    if (!titulo.trim()) {
      setErrorValidacion("El título es obligatorio");
      toast({
        title: "Error de validación",
        description: "El título de la pregunta es obligatorio.",
        variant: "destructive",
      });
      return;
    }

    if (!vinculoTipo || !vinculoId) {
      setErrorValidacion("Debe seleccionar un vínculo a C/O/T");
      toast({
        title: "Error de validación",
        description: "Debe seleccionar un vínculo a Competencia, Objetivo o Componente.",
        variant: "destructive",
      });
      return;
    }

    // RF-C-202: Validar límite de 10 preguntas por competencia (solo para nuevas)
    if (!pregunta && vinculoTipo === "Competencia") {
      const count = preguntasExistentes.filter(
        (p) => p.vinculoId === vinculoId && p.vinculoTipo === "Competencia"
      ).length;
      if (count >= 10) {
        setErrorValidacion(
          "Se ha alcanzado el límite de 10 preguntas para esta competencia"
        );
        toast({
          title: "Límite alcanzado",
          description: "Se ha alcanzado el límite de 10 preguntas para esta competencia.",
          variant: "destructive",
        });
        return;
      }
    }

    const nuevaPregunta: BancoPregunta = {
      id: pregunta?.id || `${Date.now()}`,
      titulo: titulo.trim(),
      descripcion: descripcion.trim() || undefined,
      vinculoTipo,
      vinculoId,
      vinculoNombre:
        getOpcionesVinculo().find((o) => o.id === vinculoId)?.nombre || "",
      escalaNumerica,
      activo,
      fechaCreacion:
        pregunta?.fechaCreacion || new Date().toISOString().split("T")[0],
      fechaModificacion: new Date().toISOString().split("T")[0],
      creadoPor: pregunta?.creadoPor || "Admin",
    };

    onSave(nuevaPregunta);
    
    toast({
      title: pregunta ? "Pregunta actualizada" : "Pregunta creada",
      description: pregunta 
        ? "La pregunta se ha actualizado exitosamente."
        : "La pregunta se ha creado exitosamente.",
    });

    setPendingClose(true);
    setTimeout(() => {
      onOpenChange(false);
    }, 1000);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className='max-w-3xl max-h-[90vh] overflow-y-auto'>
        <DialogHeader className="text-start">
          <DialogTitle>
            {pregunta ? "Editar Pregunta" : "Crear Nueva Pregunta"}
          </DialogTitle>
          <DialogDescription>
            {pregunta
              ? "Modifica los datos de la pregunta"
              : "Crea una nueva pregunta y vincúlala a un C/O/C para poder ser utilizada en las evaluaciones"}
          </DialogDescription>
        </DialogHeader>

        <div className='space-y-6'>
          {/* RF-C-200: Campos obligatorios y opcionales */}
          <Card>
            <CardContent className='pt-6 space-y-4'>
              <div className='space-y-2'>
                <Label htmlFor='titulo'>
                  Título de pregunta <span className='text-red-500'>*</span>
                </Label>
                <Input
                  id='titulo'
                  placeholder='Ej: Demuestra capacidad para tomar decisiones estratégicas'
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='descripcion'>Descripción (Opcional)</Label>
                <Textarea
                  id='descripcion'
                  placeholder='Descripción adicional de la pregunta'
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* RF-C-200: Vínculo a C/O/T */}
          <Card>
            <CardContent className='pt-6 space-y-4'>
              <div className='space-y-3'>
                <Label>
                  Vínculo a C/O/C <span className='text-red-500'>*</span>
                </Label>
                <p className='text-sm text-muted-foreground !mt-0'>
                  Selecciona el tipo y la unidad evaluable asociada:
                </p>

                <div className='grid grid-cols-2 gap-4'>
                  <div className='space-y-2'>
                    <Label htmlFor='tipo-vinculo'>Tipo</Label>
                    {vinculoTipo ? (
                      <Select
                        value={vinculoTipo}
                        onValueChange={(value: any) => {
                          setVinculoTipo(value);
                          setVinculoId(""); // Resetear cuando cambia el tipo
                        }}
                      >
                        <SelectTrigger id='tipo-vinculo'>
                          <SelectValue placeholder='Seleccionar tipo' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='Competencia'>
                            Competencia
                          </SelectItem>
                          <SelectItem value='Objetivo'>Objetivo</SelectItem>
                          <SelectItem value='Componente'>Componente</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <Select
                        onValueChange={(value: any) => {
                          setVinculoTipo(value);
                          setVinculoId(""); // Resetear cuando cambia el tipo
                        }}
                      >
                        <SelectTrigger id='tipo-vinculo'>
                          <SelectValue placeholder='Seleccionar tipo' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value='Competencia'>
                            Competencia
                          </SelectItem>
                          <SelectItem value='Objetivo'>Objetivo</SelectItem>
                          <SelectItem value='Componente'>Componente</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  </div>

                  <div className='space-y-2'>
                    <Label htmlFor='vinculo'>C/O/C</Label>
                    {vinculoTipo ? (
                      vinculoId ? (
                        <Select value={vinculoId} onValueChange={setVinculoId}>
                          <SelectTrigger id='vinculo'>
                            <SelectValue placeholder='Seleccionar...' />
                          </SelectTrigger>
                          <SelectContent>
                            {getOpcionesVinculo().map((opcion) => (
                              <SelectItem key={opcion.id} value={opcion.id}>
                                {opcion.nombre}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : (
                        <Select onValueChange={setVinculoId}>
                          <SelectTrigger id='vinculo'>
                            <SelectValue placeholder='Seleccionar...' />
                          </SelectTrigger>
                          <SelectContent>
                            {getOpcionesVinculo().map((opcion) => (
                              <SelectItem key={opcion.id} value={opcion.id}>
                                {opcion.nombre}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )
                    ) : (
                      <Select onValueChange={setVinculoId} disabled>
                        <SelectTrigger id='vinculo'>
                          <SelectValue placeholder='Primero seleccione el tipo' />
                        </SelectTrigger>
                      </Select>
                    )}
                  </div>
                </div>

                {/* RF-C-202: Mostrar conteo de preguntas si es Competencia */}
                {vinculoTipo === "Competencia" && vinculoId && (
                  <div className='text-sm text-blue-600 bg-blue-50 p-2 rounded-md'>
                    <Info className='h-4 w-4 inline mr-2' />
                    Preguntas para esta competencia:{" "}
                    {
                      preguntasExistentes.filter(
                        (p) =>
                          p.vinculoId === vinculoId &&
                          p.vinculoTipo === "Competencia"
                      ).length
                    }{" "}
                    / 10 (máximo)
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* RF-C-201: Escala numérica estandarizada */}
          {vinculoTipo && (
            <Card>
              <CardContent className='pt-6 space-y-4'>
                <div className='space-y-3'>
                  <Label>Escala de Evaluación</Label>
                  <Alert>
                    <AlertTitle>{getOpcionesRespuesta().titulo}</AlertTitle>
                    <AlertDescription>
                      <div className='mt-2'>
                        {getOpcionesRespuesta().opciones.map((opcion) => (
                          <p key={opcion.valor} className='text-sm'>
                            <strong>{opcion.valor}:</strong> {opcion.texto}
                          </p>
                        ))}
                      </div>
                    </AlertDescription>
                  </Alert>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Error de validación */}
          {errorValidacion && (
            <Alert variant='destructive'>
              <AlertCircle className='h-4 w-4' />
              <AlertTitle>Error de validación</AlertTitle>
              <AlertDescription>{errorValidacion}</AlertDescription>
            </Alert>
          )}

          {/* Estado */}
          {pregunta && (
            <div className='flex items-center justify-between p-4 border rounded-md bg-gray-50'>
              <div>
                <Label>Estado</Label>
                <p className='text-sm text-muted-foreground'>
                  {activo
                    ? "La pregunta está activa y disponible para uso"
                    : "La pregunta está inactiva"}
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
          <Button onClick={handleSave} disabled={!titulo.trim()}>
            {pregunta ? "Guardar Cambios" : "Crear Pregunta"}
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
