"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Search,
  Download,
  FileText,
  Check,
  Plus,
  Mail,
  ChevronLeft,
  ChevronsLeft,
  ChevronRight,
  ChevronsRight,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"

export default function PostulacionesPage() {
  const { toast } = useToast()
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)

  // Datos actualizados según la imagen proporcionada
  const postulaciones = [
    {
      id: "SOL-000001",
      candidato: "Miguel Rodríguez",
      email: "miguel.rodriguez@email.com",
      telefono: "+1 (809) 555-0123",
      experiencia: "Gestión de cocina internacional, ...",
      pruebas: "95/100",
      educacion: "Licenciatura en Gastronomía",
      certificaciones: "Certificación en Cocina...",
      match: "95%",
      estado: "programada",
      fecha: "25/03/2023",
      icon: "calendar",
    },
    {
      id: "SOL-000002",
      candidato: "Ricardo Herrera",
      email: "ricardo.herrera@email.com",
      telefono: "+1 (809) 555-0129",
      experiencia: "Chef ejecutivo internacional con...",
      pruebas: "92/100",
      educacion: "Maestría en Administración Hotelera y Gastronomía",
      certificaciones: "Gestión Culinaria Internacional,...",
      match: "93%",
      estado: "completada",
      fecha: "21/03/2023",
      icon: "briefcase",
    },
    {
      id: "SOL-000003",
      candidato: "Javier Méndez",
      email: "javier.mendez@email.com",
      telefono: "+1 (809) 555-0189",
      experiencia: "Especialista en cocina de autor y...",
      pruebas: "88/100",
      educacion: "Maestría en Artes Culinarias",
      certificaciones: "Sommelier Certificado, Gestió...",
      match: "92%",
      estado: "completada",
      fecha: "20/03/2023",
      icon: "file",
    },
    {
      id: "SOL-000004",
      candidato: "Carlos Jiménez",
      email: "carlos.jimenez@email.com",
      telefono: "+1 (809) 555-0127",
      experiencia: "Especialista en cocina...",
      pruebas: "85/100",
      educacion: "Licenciatura en Gastronomía",
      certificaciones: "Cocina Internacional,...",
      match: "89%",
      estado: "programada",
      fecha: "26/03/2023",
      icon: "clock",
    },
    {
      id: "SOL-000005",
      candidato: "Alejandro Medina",
      email: "alejandro.medina@email.com",
      telefono: "+1 (809) 555-0185",
      experiencia: "Especialista en cocina italiana y...",
      pruebas: "85/100",
      educacion: "Maestría en Gastronomía Mediterránea",
      certificaciones: "Cocina Italiana Auténtica, Pastas...",
      match: "89%",
      estado: "programada",
      fecha: "28/03/2023",
      icon: "calendar",
    },
    {
      id: "SOL-000006",
      candidato: "Laura Sánchez",
      email: "laura.sanchez@email.com",
      telefono: "+1 (809) 555-0145",
      experiencia: "Sous Chef en restaurantes de lujo",
      pruebas: "90/100",
      educacion: "Técnico Superior en Artes Culinarias",
      certificaciones: "Pastelería Avanzada, Cocina...",
      match: "88%",
      estado: "CV revisado",
      fecha: "",
      icon: "clock",
    },
  ]

  const handleApprove = (id: string) => {
    toast({
      title: "Postulación aprobada",
      description: `La postulación ${id} ha sido aprobada.`,
    })
  }

  const handleReject = (id: string) => {
    toast({
      title: "Postulación rechazada",
      description: `La postulación ${id} ha sido rechazada.`,
      variant: "destructive",
    })
  }

  const handleDelete = (id: string) => {
    toast({
      title: "Postulación eliminada",
      description: `La postulación ${id} ha sido eliminada.`,
      variant: "destructive",
    })
  }

  const totalPages = Math.ceil(postulaciones.length / itemsPerPage)
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = postulaciones.slice(indexOfFirstItem, indexOfLastItem)

  // Función para obtener la clase de estado según la etapa
  const getStatusClass = (estado: string) => {
    if (estado === "CV revisado") {
      return "bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400"
    } else if (estado === "completada") {
      return "bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400"
    } else if (estado === "programada") {
      return "bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400"
    } else {
      return "bg-gray-50 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400"
    }
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between w-full mb-6">
        <div className="flex items-center gap-6">
          <Button variant="outline" asChild className="gap-2 px-3">
            <Link href="/reclutamiento">
              <ChevronLeft className="h-5 w-5" />
              Volver
            </Link>
          </Button>
          <div className="flex-1">
            <h1 className="text-xl font-semibold">Gestión de Postulaciones</h1>
            <p className="text-subtitle text-muted-foreground mt-1">
              Administra todas las postulaciones a tus ofertas de trabajo
            </p>
          </div>
        </div>
        <Button asChild>
          <Link href="/reclutamiento/postulaciones/nueva">
            <Plus className="mr-2 h-4 w-4" /> Nueva Postulación
          </Link>
        </Button>
      </div>

      <Card className="shadow-sm">
        <CardContent className="py-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            <div className="relative bg-white dark:bg-slate-950 rounded-md">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar por candidato o puesto"
                className="pl-8 w-full bg-white dark:bg-slate-950"
              />
            </div>
            <div className="flex items-center bg-white dark:bg-slate-950 rounded-md">
              <Select>
                <SelectTrigger className="bg-white dark:bg-slate-950">
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="programada">Programada</SelectItem>
                  <SelectItem value="completada">Completada</SelectItem>
                  <SelectItem value="cv-revisado">CV Revisado</SelectItem>
                  <SelectItem value="todos">Todos los estados</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center bg-white dark:bg-slate-950 rounded-md">
              <Select>
                <SelectTrigger className="bg-white dark:bg-slate-950">
                  <SelectValue placeholder="Educación" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="licenciatura">Licenciatura</SelectItem>
                  <SelectItem value="maestria">Maestría</SelectItem>
                  <SelectItem value="tecnico">Técnico Superior</SelectItem>
                  <SelectItem value="todos">Todos los niveles</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center bg-white dark:bg-slate-950 rounded-md">
              <Select>
                <SelectTrigger className="bg-white dark:bg-slate-950">
                  <SelectValue placeholder="% Match" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="90-100">90% - 100%</SelectItem>
                  <SelectItem value="80-90">80% - 90%</SelectItem>
                  <SelectItem value="70-80">70% - 80%</SelectItem>
                  <SelectItem value="todos">Todos los porcentajes</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="bg-white dark:bg-slate-950 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
        <div className="border-b border-gray-200 dark:border-gray-800">
          <div className="flex">
            <button className="px-6 py-3 font-medium text-sm border-b-2 border-primary text-primary">Todas</button>
            <button className="px-6 py-3 font-medium text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100">
              Programadas
            </button>
            <button className="px-6 py-3 font-medium text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100">
              Completadas
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Postulaciones</h2>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" /> Exportar
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-900/50 text-left">
                <tr>
                  <th className="px-4 py-3 text-sm font-medium text-gray-600 dark:text-gray-400">Candidato</th>
                  <th className="px-4 py-3 text-sm font-medium text-gray-600 dark:text-gray-400">Última Experiencia</th>
                  <th className="px-4 py-3 text-sm font-medium text-gray-600 dark:text-gray-400">
                    Pruebas psicométricas
                  </th>
                  <th className="px-4 py-3 text-sm font-medium text-gray-600 dark:text-gray-400">Educación</th>
                  <th className="px-4 py-3 text-sm font-medium text-gray-600 dark:text-gray-400">% Match</th>
                  <th className="px-4 py-3 text-sm font-medium text-gray-600 dark:text-gray-400">Estado</th>
                  <th className="px-4 py-3 text-sm font-medium text-gray-600 dark:text-gray-400 text-right">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {currentItems.map((postulacion) => (
                  <tr key={postulacion.id} className="hover:bg-gray-50 dark:hover:bg-gray-900/50">
                    <td className="px-4 py-4">
                      <div className="font-medium">{postulacion.candidato}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{postulacion.email}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{postulacion.telefono}</div>
                    </td>
                    <td className="px-4 py-4 text-sm">{postulacion.experiencia}</td>
                    <td className="px-4 py-4 text-sm font-medium">{postulacion.pruebas}</td>
                    <td className="px-4 py-4 text-sm">{postulacion.educacion}</td>
                    <td className="px-4 py-4">
                      <div className="font-medium text-sm">{postulacion.match}</div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-col">
                        <span
                          className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${getStatusClass(postulacion.estado)}`}
                        >
                          {postulacion.estado}
                        </span>
                        {postulacion.fecha && (
                          <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">{postulacion.fecha}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-end space-x-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <FileText className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Mail className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-green-600">
                          <Check className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col sm:flex-row items-center mt-4 gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">
                Mostrando {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, postulaciones.length)} de{" "}
                {postulaciones.length} resultados
              </span>
              <Select
                value={itemsPerPage.toString()}
                onValueChange={(value) => setItemsPerPage(Number.parseInt(value))}
              >
                <SelectTrigger className="w-[80px] h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1"></div>
            <div className="flex items-center gap-2 ml-auto">
              <nav className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-9"
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                  title="Primera página"
                >
                  <ChevronsLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  title="Página anterior"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                <div className="hidden sm:flex items-center gap-1">
                  {Array.from({ length: Math.min(3, totalPages) }, (_, i) => {
                    const pageNumber = i + 1
                    return (
                      <Button
                        key={pageNumber}
                        variant={currentPage === pageNumber ? "default" : "outline"}
                        size="icon"
                        className={`h-8 w-8 ${currentPage === pageNumber ? "bg-blue-600 text-white hover:bg-blue-700" : ""}`}
                        onClick={() => setCurrentPage(pageNumber)}
                      >
                        {pageNumber}
                      </Button>
                    )
                  })}
                </div>

                <span className="text-sm text-gray-500 sm:hidden px-1">
                  {currentPage}/{totalPages}
                </span>

                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  title="Página siguiente"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 hidden sm:flex"
                  onClick={() => setCurrentPage(totalPages)}
                  disabled={currentPage === totalPages}
                  title="Última página"
                >
                  <ChevronsRight className="h-4 w-4" />
                </Button>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
