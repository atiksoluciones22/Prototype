"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ConfirmarCambiosModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onContinuar: () => void;
  onSalir: () => void;
}

export function ConfirmarCambiosModal({
  open,
  onOpenChange,
  onContinuar,
  onSalir,
}: ConfirmarCambiosModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>¿Está seguro?</DialogTitle>
          <DialogDescription>
            Tiene cambios sin guardar. Si cierra el formulario, perderá todos los datos ingresados.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="mt-4 flex gap-2">
          <Button
            variant="outline"
            onClick={onSalir}
            className="flex-1"
          >
            Salir sin guardar
          </Button>
          <Button
            onClick={onContinuar}
            className="flex-1 bg-blue-600 hover:bg-blue-700"
          >
            Continuar editando
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

