"use client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import Evaluacion360TableNuevo from "../360/evaluacion-360-table-nuevo";
import EvaluacionCompetenciaNuevo from "../competencia/evaluacion-competencia-nuevo";
import EvaluacionObjetivosNuevo from "../objetivos/evaluacion-objetivos-nuevo";

interface AplicarNuevaEvaluacionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AplicarNuevaEvaluacionModal({
  open,
  onOpenChange,
}: AplicarNuevaEvaluacionModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-4xl max-h-[90vh] overflow-y-auto'>
        <DialogHeader>
          <DialogTitle>Nueva Evaluación</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue='360' className='w-full'>
          <TabsList className='grid w-full grid-cols-3'>
            <TabsTrigger value='360'>Evaluación 360°</TabsTrigger>
            <TabsTrigger value='competencias'>Por Competencias</TabsTrigger>
            <TabsTrigger value='objetivos'>Por Objetivos</TabsTrigger>
          </TabsList>

          <TabsContent value='360' className='mt-4 space-y-4'>
            <Evaluacion360TableNuevo />
          </TabsContent>

          <TabsContent value='competencias' className='mt-4 space-y-4'>
            <EvaluacionCompetenciaNuevo />
          </TabsContent>

          <TabsContent value='objetivos' className='mt-4 space-y-4'>
            <EvaluacionObjetivosNuevo />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
