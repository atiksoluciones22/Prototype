"use client"

import { useState } from "react"
import NuevoCandidatoModal from "./modals/nuevo-candidato-modal"
import NuevaVacanteModal from "./modals/nueva-vacante-modal"

export default function ReclutamientoHeader() {
  const [showCandidatoModal, setShowCandidatoModal] = useState(false)
  const [showVacanteModal, setShowVacanteModal] = useState(false)

  return (
    <>
      {showCandidatoModal && (
        <NuevoCandidatoModal open={showCandidatoModal} onClose={() => setShowCandidatoModal(false)} />
      )}

      {showVacanteModal && <NuevaVacanteModal open={showVacanteModal} onClose={() => setShowVacanteModal(false)} />}
    </>
  )
}
