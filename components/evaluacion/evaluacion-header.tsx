"use client";

import { ConfiguracionEvaluacionModal } from "./modals/configuracion-evaluacion-modal";
import { AplicarNuevaEvaluacionModal } from "./modals/aplicar-nueva-evaluacion-modal";

interface EvaluacionHeaderProps {
  showConfigModal: boolean
  setShowConfigModal: (show: boolean) => void
  showNuevaEvaluacionModal: boolean
  setShowNuevaEvaluacionModal: (show: boolean) => void
}

export function EvaluacionHeader({
  showConfigModal,
  setShowConfigModal,
  showNuevaEvaluacionModal,
  setShowNuevaEvaluacionModal
}: EvaluacionHeaderProps) {
  return (
    <>
      {showNuevaEvaluacionModal && (
        <AplicarNuevaEvaluacionModal
          open={showNuevaEvaluacionModal}
          onOpenChange={setShowNuevaEvaluacionModal}
        />
      )}

      {showConfigModal && (
        <ConfiguracionEvaluacionModal
          open={showConfigModal}
          onOpenChange={setShowConfigModal}
        />
      )}
    </>
  );
}
