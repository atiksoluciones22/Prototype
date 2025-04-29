"use client"

import { useState } from "react"
import { Edit } from "lucide-react"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import SolicitudFormModal from "./solicitud-form-modal"

interface EditSolicitudActionProps {
  solicitudId: string
  tipo: string
  status: string
}

export function EditSolicitudAction({ solicitudId, tipo, status }: EditSolicitudActionProps) {
  const [showEditModal, setShowEditModal] = useState(false)

  return (
    <>
      {status !== "Aprobada" && status !== "Rechazada" && (
        <DropdownMenuItem
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            setShowEditModal(true)
          }}
          className="flex items-center cursor-pointer"
        >
          <Edit size={16} className="mr-2" />
          Editar solicitud
        </DropdownMenuItem>
      )}

      {showEditModal && (
        <SolicitudFormModal
          open={showEditModal}
          onClose={() => setShowEditModal(false)}
          tipo={tipo}
          isEditing={true}
          solicitudId={solicitudId}
        />
      )}
    </>
  )
}
