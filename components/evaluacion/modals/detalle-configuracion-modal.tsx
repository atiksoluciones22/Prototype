"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface ConfiguracionEvaluacion {
  id: string;
  codigo: string;
  titulo: string;
  descripcion: string;
  fechaCreacion: string;
  creadorResponsable: string;
  estado: string;
}

interface DetalleConfiguracionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  configuracion: ConfiguracionEvaluacion | null;
}

export function DetalleConfiguracionModal({
  open,
  onOpenChange,
  configuracion,
}: DetalleConfiguracionModalProps) {
  if (!configuracion) return null;

  const getBadgeStyles = (estado: string) => {
    switch (estado.toLowerCase()) {
      case "activo":
        return "bg-green-50 text-green-700 border-green-200";
      case "completado":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "en proceso":
        return "bg-orange-50 text-orange-700 border-orange-200";
      case "borrador":
        return "bg-gray-50 text-gray-700 border-gray-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Detalle de Configuración</DialogTitle>
          <DialogDescription>
            Información detallada de la configuración de evaluación
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{configuracion.titulo}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {configuracion.descripcion}
                  </p>
                </div>
                <Badge
                  variant="outline"
                  className={getBadgeStyles(configuracion.estado)}
                >
                  {configuracion.estado}
                </Badge>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Código
                  </label>
                  <p className="text-sm font-semibold text-blue-600">
                    {configuracion.codigo}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Estado
                  </label>
                  <p className="text-sm">{configuracion.estado}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Fecha de Creación
                  </label>
                  <p className="text-sm">
                    {new Date(configuracion.fechaCreacion).toLocaleDateString(
                      "es-ES",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      }
                    )}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">
                    Creador/Responsable
                  </label>
                  <p className="text-sm font-medium">
                    {configuracion.creadorResponsable}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}

