"use client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import PlantillaTable from "../plantilla-table";
import TemaTable from "../tema-table";
import PreguntasTable from "../preguntas-table";

interface ConfiguracionEvaluacionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ConfiguracionEvaluacionModal({
  open,
  onOpenChange,
}: ConfiguracionEvaluacionModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-6xl max-h-[90vh] overflow-y-auto w-[95vw] sm:w-full'>
        <DialogHeader>
          <DialogTitle>Configuración de Evaluación</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue='360' className='w-full'>
          <TabsList className='grid w-full grid-cols-3'>
            <TabsTrigger value='360'>Plantillas</TabsTrigger>
            <TabsTrigger value='competencias' className="line-clamp-1">Competencias/Objetivos/Componentes</TabsTrigger>
            <TabsTrigger value='objetivos'>Preguntas</TabsTrigger>
          </TabsList>

          <TabsContent value='360' className='mt-4 space-y-4'>
            <PlantillaTable />
          </TabsContent>

          <TabsContent value='competencias' className='mt-4 space-y-4'>
            <TemaTable />
          </TabsContent>

          <TabsContent value='objetivos' className='mt-4 space-y-4'>
            <PreguntasTable />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
