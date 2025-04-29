"use client"

import { Mail, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

// Tipos para los candidatos
interface Candidato {
  id: string
  nombre: string
  experiencia: number
  ultimoEmpleo: string
  estado: "Entrevista programada" | "CV revisado" | "Entrevista completada" | "Prueba técnica" | string
}

interface CandidatosCardsProps {
  candidatos: Candidato[]
  onContactar: (id: string) => void
  onProgramar: (id: string) => void
  onAñadirCandidato: () => void
  showAddButton?: boolean
}

export function CandidatosCards({
  candidatos,
  onContactar,
  onProgramar,
  onAñadirCandidato,
  showAddButton = false,
}: CandidatosCardsProps) {
  // Función para obtener el estilo de la etiqueta según el estado
  const getBadgeStyles = (estado: string) => {
    switch (estado) {
      case "Entrevista programada":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "CV revisado":
        return "bg-gray-50 text-gray-700 border-gray-200"
      case "Entrevista completada":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "Prueba técnica":
        return "bg-purple-50 text-purple-700 border-purple-200"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"
    }
  }

  return (
    <div className="bg-white rounded-lg border p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold">Candidatos ({candidatos.length})</h3>
        {showAddButton && (
          <Button onClick={onAñadirCandidato} className="gap-2">
            <span className="text-lg">+</span> Añadir Candidato
          </Button>
        )}
      </div>

      <div className="space-y-4">
        {candidatos.map((candidato) => (
          <div
            key={candidato.id}
            className="border rounded-lg p-4 flex flex-col md:flex-row md:items-center md:justify-between"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between md:justify-start">
                <h4 className="font-medium text-lg">{candidato.nombre}</h4>
                <Badge variant="outline" className={`ml-4 md:ml-6 ${getBadgeStyles(candidato.estado)}`}>
                  {candidato.estado}
                </Badge>
              </div>
              <p className="text-gray-600">Experiencia: {candidato.experiencia} años</p>
              <p className="text-gray-600">Último empleo: {candidato.ultimoEmpleo}</p>
            </div>

            <div className="flex gap-2 mt-4 md:mt-0">
              <Button variant="outline" className="flex-1 md:flex-none" onClick={() => onContactar(candidato.id)}>
                <Mail className="mr-2 h-4 w-4" /> Contactar
              </Button>
              <Button variant="outline" className="flex-1 md:flex-none" onClick={() => onProgramar(candidato.id)}>
                <Calendar className="mr-2 h-4 w-4" /> Programar
              </Button>
            </div>
          </div>
        ))}

        {candidatos.length === 0 && (
          <div className="text-center py-8 text-gray-500">No hay candidatos para esta vacante</div>
        )}
      </div>
    </div>
  )
}
