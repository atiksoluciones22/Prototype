"use client"

import { useState } from "react"
import {
  Calendar,
  Clock,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Edit,
  Trash,
  Video,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

// Datos de ejemplo
const entrevistasData = [
  {
    id: "1",
    candidato: "María Rodríguez",
    iniciales: "MR",
    puesto: "Recepcionista",
    departamento: "Recepción",
    fecha: "20/03/2025",
    hora: "09:00 AM",
    duracion: "45 min",
    tipo: "Presencial",
    ubicacion: "Oficina Principal, Punta Cana",
    entrevistador: "Carlos Méndez",
    entrevistadorIniciales: "CM",
    estado: "Programada",
  },
  {
    id: "2",
    candidato: "Luis Morales",
    iniciales: "LM",
    puesto: "Chef",
    departamento: "Cocina",
    fecha: "21/03/2025",
    hora: "10:30 AM",
    duracion: "60 min",
    tipo: "Presencial",
    ubicacion: "Cocina Central, Bávaro",
    entrevistador: "Ana Jiménez",
    entrevistadorIniciales: "AJ",
    estado: "Programada",
  },
  {
    id: "3",
    candidato: "Pedro Almonte",
    iniciales: "PA",
    puesto: "Camarero",
    departamento: "Servicio",
    fecha: "19/03/2025",
    hora: "11:00 AM",
    duracion: "30 min",
    tipo: "Virtual",
    ubicacion: "Zoom",
    entrevistador: "Roberto Sánchez",
    entrevistadorIniciales: "RS",
    estado: "Completada",
  },
  {
    id: "4",
    candidato: "Julia Hernández",
    iniciales: "JH",
    puesto: "Gerente",
    departamento: "Administración",
    fecha: "22/03/2025",
    hora: "02:00 PM",
    duracion: "90 min",
    tipo: "Presencial",
    ubicacion: "Sala de Juntas, Santo Domingo",
    entrevistador: "Miguel Torres",
    entrevistadorIniciales: "MT",
    estado: "Programada",
  },
  {
    id: "5",
    candidato: "Roberto Sánchez",
    iniciales: "RS",
    puesto: "Mantenimiento",
    departamento: "Mantenimiento",
    fecha: "18/03/2025",
    hora: "10:00 AM",
    duracion: "45 min",
    tipo: "Virtual",
    ubicacion: "Google Meet",
    entrevistador: "Carlos Méndez",
    entrevistadorIniciales: "CM",
    estado: "Cancelada",
  },
]

export default function EntrevistasTable() {
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [selectedEntrevista, setSelectedEntrevista] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const { toast } = useToast()

  // Paginación
  const totalPages = Math.ceil(entrevistasData.length / itemsPerPage)
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = entrevistasData.slice(indexOfFirstItem, indexOfLastItem)

  const handleDelete = (id: string) => {
    setSelectedEntrevista(id)
    setShowDeleteDialog(true)
  }

  const confirmDelete = () => {
    setIsDeleting(true)

    // Simulación de eliminación
    setTimeout(() => {
      toast({
        title: "Entrevista cancelada",
        description: "La entrevista ha sido cancelada correctamente.",
      })
      setIsDeleting(false)
      setShowDeleteDialog(false)
    }, 1500)
  }

  const getBadgeStyles = (estado: string) => {
    switch (estado) {
      case "Programada":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "Completada":
        return "bg-green-50 text-green-700 border-green-200"
      case "Cancelada":
        return "bg-red-50 text-red-700 border-red-200"
      case "Reprogramada":
        return "bg-amber-50 text-amber-700 border-amber-200"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"
    }
  }

  return (
    <>
      <div className="overflow-x-auto border rounded-md bg-white">
        <table className="w-full border-collapse">
          <thead className="bg-gray-50">
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700 w-[8%]">ID</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700 min-w-[180px] w-[15%]">Candidato</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Puesto</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Fecha y Hora</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Tipo</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Entrevistador</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Estado</th>
              <th className="text-center py-3 px-4 text-sm font-bold text-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.length > 0 ? (
              currentItems.map((entrevista) => (
                <tr key={entrevista.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-2.5 px-4 text-[14px] font-medium text-gray-700">
                    ENT-{entrevista.id.padStart(6, "0")}
                  </td>
                  <td className="py-2.5 px-4 text-sm">
                    <div className="flex items-center">
                      <Avatar className="h-8 w-8 mr-3">
                        <AvatarFallback className="bg-blue-100 text-blue-600">{entrevista.iniciales}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{entrevista.candidato}</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-sm">
                    <div className="flex flex-col">
                      <span>{entrevista.puesto}</span>
                      <span className="text-xs text-gray-500">{entrevista.departamento}</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-sm">
                    <div className="flex flex-col">
                      <div className="flex items-center">
                        <Calendar size={14} className="text-gray-400 mr-1" />
                        <span>{entrevista.fecha}</span>
                      </div>
                      <div className="flex items-center mt-1">
                        <Clock size={14} className="text-gray-400 mr-1" />
                        <span>
                          {entrevista.hora} ({entrevista.duracion})
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-sm">
                    <div className="flex flex-col">
                      <div className="flex items-center">
                        {entrevista.tipo === "Virtual" ? (
                          <Video size={14} className="text-gray-400 mr-1" />
                        ) : (
                          <MapPin size={14} className="text-gray-400 mr-1" />
                        )}
                        <span>{entrevista.tipo}</span>
                      </div>
                      <span className="text-xs text-gray-500 mt-1">{entrevista.ubicacion}</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-sm">
                    <div className="flex items-center">
                      <Avatar className="h-6 w-6 mr-2">
                        <AvatarFallback className="bg-gray-100 text-gray-600 text-xs">
                          {entrevista.entrevistadorIniciales}
                        </AvatarFallback>
                      </Avatar>
                      <span>{entrevista.entrevistador}</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-4">
                    <Badge variant="outline" className={getBadgeStyles(entrevista.estado)}>
                      {entrevista.estado}
                    </Badge>
                  </td>
                  <td className="py-2.5 px-4 text-sm">
                    <div className="flex items-center gap-2 justify-end">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          toast({
                            title: "Ver detalles",
                            description: "Abriendo detalles de la entrevista...",
                          })
                        }}
                      >
                        Ver detalles
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => {
                          toast({
                            title: "Editando entrevista",
                            description: "Abriendo formulario de edición...",
                          })
                        }}
                      >
                        <Edit size={16} />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 text-red-500 hover:text-red-700"
                        onClick={() => handleDelete(entrevista.id)}
                      >
                        <Trash size={16} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="py-6 text-center text-gray-500">
                  No hay entrevistas para mostrar
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col sm:flex-row items-center mt-4 gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">
            Mostrando {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, entrevistasData.length)} de{" "}
            {entrevistasData.length} resultados
          </span>

          <Select
            value={itemsPerPage.toString()}
            onValueChange={(value) => {
              setItemsPerPage(Number.parseInt(value))
              setCurrentPage(1)
            }}
          >
            <SelectTrigger className="w-[80px] h-8 text-xs">
              <SelectValue placeholder="Filas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex-1"></div>

        <div className="flex items-center gap-2 ml-auto">
          <nav className="flex items-center gap-1">
            {/* First page button */}
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 hidden sm:flex"
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1 || totalPages === 0}
              title="Primera página"
            >
              <ChevronsLeft size={16} />
            </Button>

            {/* Previous page button */}
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1 || totalPages === 0}
              title="Página anterior"
            >
              <ChevronLeft size={16} />
            </Button>

            {/* Page numbers */}
            <div className="hidden sm:flex items-center gap-1">
              {Array.from({ length: totalPages }).map((_, index) => {
                const pageNumber = index + 1

                // Show first page, last page, current page, and pages around current page
                if (
                  pageNumber === 1 ||
                  pageNumber === totalPages ||
                  (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                ) {
                  return (
                    <Button
                      key={pageNumber}
                      variant={currentPage === pageNumber ? "default" : "outline"}
                      size="icon"
                      className={`h-8 w-8 ${
                        currentPage === pageNumber ? "bg-blue-600 text-white hover:bg-blue-700" : ""
                      }`}
                      onClick={() => setCurrentPage(pageNumber)}
                      disabled={totalPages === 0}
                    >
                      {pageNumber}
                    </Button>
                  )
                }

                // Show ellipsis for skipped pages
                if (
                  (pageNumber === 2 && currentPage > 3) ||
                  (pageNumber === totalPages - 1 && currentPage < totalPages - 2)
                ) {
                  return (
                    <span key={pageNumber} className="px-1 text-gray-500">
                      ...
                    </span>
                  )
                }

                return null
              })}
            </div>

            {/* Mobile page indicator */}
            <span className="text-sm text-gray-500 sm:hidden px-1">
              {currentPage}/{Math.max(1, totalPages)}
            </span>

            {/* Next page button */}
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages || totalPages === 0}
              title="Página siguiente"
            >
              <ChevronRight size={16} />
            </Button>

            {/* Last page button */}
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 hidden sm:flex"
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages || totalPages === 0}
              title="Última página"
            >
              <ChevronsRight size={16} />
            </Button>
          </nav>
        </div>
      </div>

      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancelar entrevista</DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea cancelar esta entrevista? Esta acción notificará a todos los participantes.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)} disabled={isDeleting}>
              No, mantener
            </Button>
            <Button variant="destructive" onClick={confirmDelete} disabled={isDeleting}>
              {isDeleting ? "Cancelando..." : "Sí, cancelar"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
