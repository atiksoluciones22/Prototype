"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Edit,
  Trash,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ArrowRight,
  Briefcase,
  MapPin,
  Calendar,
  DollarSign,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

// Datos de ejemplo
const vacantesData = [
  {
    id: "1",
    titulo: "Recepcionista",
    departamento: "Recepción",
    ubicacion: "Punta Cana",
    fechaPublicacion: "15/03/2025",
    fechaCierre: "15/04/2025",
    salario: "RD$ 20,000 - 25,000",
    tipoContrato: "Tiempo completo",
    estado: "Abierta",
    candidatos: 12,
  },
  {
    id: "2",
    titulo: "Chef",
    departamento: "Cocina",
    ubicacion: "Bávaro",
    fechaPublicacion: "10/03/2025",
    fechaCierre: "10/04/2025",
    salario: "RD$ 35,000 - 45,000",
    tipoContrato: "Tiempo completo",
    estado: "Abierta",
    candidatos: 8,
  },
  {
    id: "3",
    titulo: "Camarero",
    departamento: "Servicio",
    ubicacion: "Punta Cana",
    fechaPublicacion: "14/03/2025",
    fechaCierre: "14/04/2025",
    salario: "RD$ 18,000 - 22,000",
    tipoContrato: "Tiempo completo",
    estado: "Abierta",
    candidatos: 15,
  },
  {
    id: "4",
    titulo: "Gerente de Operaciones",
    departamento: "Administración",
    ubicacion: "Santo Domingo",
    fechaPublicacion: "05/03/2025",
    fechaCierre: "05/04/2025",
    salario: "RD$ 60,000 - 80,000",
    tipoContrato: "Tiempo completo",
    estado: "Cerrada",
    candidatos: 6,
  },
  {
    id: "5",
    titulo: "Técnico de Mantenimiento",
    departamento: "Mantenimiento",
    ubicacion: "Punta Cana",
    fechaPublicacion: "12/03/2025",
    fechaCierre: "12/04/2025",
    salario: "RD$ 25,000 - 30,000",
    tipoContrato: "Tiempo completo",
    estado: "Abierta",
    candidatos: 4,
  },
]

export default function VacantesTable() {
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [selectedVacante, setSelectedVacante] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const { toast } = useToast()

  // Paginación
  const totalPages = Math.ceil(vacantesData.length / itemsPerPage)
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = vacantesData.slice(indexOfFirstItem, indexOfLastItem)

  const handleDelete = (id: string) => {
    setSelectedVacante(id)
    setShowDeleteDialog(true)
  }

  const confirmDelete = () => {
    setIsDeleting(true)

    // Simulación de eliminación
    setTimeout(() => {
      toast({
        title: "Vacante eliminada",
        description: "La vacante ha sido eliminada correctamente.",
      })
      setIsDeleting(false)
      setShowDeleteDialog(false)
    }, 1500)
  }

  const getBadgeStyles = (estado: string) => {
    switch (estado) {
      case "Abierta":
        return "bg-green-50 text-green-700 border-green-200"
      case "Cerrada":
        return "bg-red-50 text-red-700 border-red-200"
      case "En Pausa":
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
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700 min-w-[180px] w-[15%]">Puesto</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Departamento</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Ubicación</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Fechas</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Salario</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Candidatos</th>
              <th className="text-left py-3 px-4 text-sm font-bold text-gray-700">Estado</th>
              <th className="text-center py-3 px-4 text-sm font-bold text-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.length > 0 ? (
              currentItems.map((vacante) => (
                <tr key={vacante.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-2.5 px-4 text-[14px] font-medium text-gray-700">
                    VAC-{vacante.id.padStart(6, "0")}
                  </td>
                  <td className="py-2.5 px-4 text-sm">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center">
                        <Briefcase size={20} className="text-blue-600" />
                      </div>
                      <span className="ml-3 font-medium">{vacante.titulo}</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-sm">{vacante.departamento}</td>
                  <td className="py-2.5 px-4 text-sm">
                    <div className="flex items-center">
                      <MapPin size={14} className="text-gray-400 mr-1" />
                      <span>{vacante.ubicacion}</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-sm">
                    <div className="flex flex-col">
                      <div className="flex items-center">
                        <Calendar size={14} className="text-gray-400 mr-1" />
                        <span className="text-xs">Publicación: {vacante.fechaPublicacion}</span>
                      </div>
                      <div className="flex items-center mt-1">
                        <Calendar size={14} className="text-gray-400 mr-1" />
                        <span className="text-xs">Cierre: {vacante.fechaCierre}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-sm">
                    <div className="flex items-center">
                      <DollarSign size={14} className="text-gray-400 mr-1" />
                      <span>{vacante.salario}</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-4 text-sm">
                    <div className="flex items-center">
                      <Users size={14} className="text-gray-400 mr-1" />
                      <span>{vacante.candidatos}</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-4">
                    <Badge variant="outline" className={getBadgeStyles(vacante.estado)}>
                      {vacante.estado}
                    </Badge>
                  </td>
                  <td className="py-2.5 px-4 text-sm">
                    <div className="flex items-center gap-2 justify-end">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/reclutamiento/vacantes/${vacante.id}`}>
                          Ver detalles
                          <ArrowRight size={16} className="ml-1" />
                        </Link>
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => {
                          toast({
                            title: "Editando vacante",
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
                        onClick={() => handleDelete(vacante.id)}
                      >
                        <Trash size={16} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={9} className="py-6 text-center text-gray-500">
                  No hay vacantes para mostrar
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col sm:flex-row items-center mt-4 gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">
            Mostrando {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, vacantesData.length)} de {vacantesData.length}{" "}
            resultados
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
            <DialogTitle>Eliminar vacante</DialogTitle>
            <DialogDescription>
              ¿Está seguro que desea eliminar esta vacante? Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)} disabled={isDeleting}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmDelete} disabled={isDeleting}>
              {isDeleting ? "Eliminando..." : "Eliminar"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
