"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

// Datos de ejemplo para empleados internos
const empleadosInternos = [
  {
    id: 1,
    nombre: "Miguel Rodríguez",
    puesto: "Chef Ejecutivo en Grand Hotel Bávaro",
    experiencia: "8 años",
    match: 95,
  },
  {
    id: 2,
    nombre: "Javier Méndez",
    puesto: "Chef Ejecutivo en Iberostar Bávaro",
    experiencia: "10 años",
    match: 92,
  },
  {
    id: 3,
    nombre: "Sofía Guzmán",
    puesto: "Chef Ejecutivo en Meliá Caribe Beach",
    experiencia: "9 años",
    match: 90,
  },
  {
    id: 4,
    nombre: "Laura Sánchez",
    puesto: "Sous Chef en Royalton Punta Cana",
    experiencia: "6 años",
    match: 88,
  },
  {
    id: 5,
    nombre: "Ana Martínez",
    puesto: "Chef de Cocina en Excellence Punta Cana",
    experiencia: "7 años",
    match: 85,
  },
  {
    id: 6,
    nombre: "Pedro Almonte",
    puesto: "Sous Chef en Barceló Bávaro Palace",
    experiencia: "5 años",
    match: 78,
  },
]

interface CandidatosInternosModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  vacante: {
    id: number
    titulo: string
  }
}

export function CandidatosInternosModal({ open, onOpenChange, vacante }: CandidatosInternosModalProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [empresa, setEmpresa] = useState("todas")
  const [sucursal, setSucursal] = useState("todas")
  const [nivelAprobacion, setNivelAprobacion] = useState("todos")

  // Filtrar empleados basados en la búsqueda
  const filteredEmpleados = empleadosInternos.filter(
    (empleado) =>
      empleado.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      empleado.puesto.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAñadirCandidato = (empleado: (typeof empleadosInternos)[0]) => {
    toast({
      title: "Candidato añadido",
      description: `${empleado.nombre} ha sido añadido como candidato para ${vacante.titulo}`,
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[900px]">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-xl font-bold">Candidatos para {vacante.titulo}</DialogTitle>
          {/* Botón X eliminado ya que existe otro igual más arriba */}
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Filtros */}
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar candidato..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <Select value={empresa} onValueChange={setEmpresa}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Empresa" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todas">Todas las empresas</SelectItem>
                <SelectItem value="grand">Grand Hotel</SelectItem>
                <SelectItem value="iberostar">Iberostar</SelectItem>
                <SelectItem value="melia">Meliá</SelectItem>
                <SelectItem value="royalton">Royalton</SelectItem>
                <SelectItem value="excellence">Excellence</SelectItem>
                <SelectItem value="barcelo">Barceló</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sucursal} onValueChange={setSucursal}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sucursal" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todas">Todas las sucursales</SelectItem>
                <SelectItem value="bavaro">Bávaro</SelectItem>
                <SelectItem value="punta-cana">Punta Cana</SelectItem>
                <SelectItem value="la-romana">La Romana</SelectItem>
                <SelectItem value="santo-domingo">Santo Domingo</SelectItem>
              </SelectContent>
            </Select>

            <Select value={nivelAprobacion} onValueChange={setNivelAprobacion}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Nivel de Aprobación" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos los niveles</SelectItem>
                <SelectItem value="1">Nivel 1</SelectItem>
                <SelectItem value="2">Nivel 2</SelectItem>
                <SelectItem value="3">Nivel 3</SelectItem>
                <SelectItem value="4">Nivel 4</SelectItem>
                <SelectItem value="5">Nivel 5</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Tabla de candidatos */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Candidato</TableHead>
                  <TableHead>Experiencia</TableHead>
                  <TableHead>% Match</TableHead>
                  <TableHead>Añadir Candidato</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEmpleados.map((empleado) => (
                  <TableRow key={empleado.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{empleado.nombre}</div>
                        <div className="text-sm text-muted-foreground">{empleado.puesto}</div>
                      </div>
                    </TableCell>
                    <TableCell>{empleado.experiencia}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span
                          className={`font-medium ${
                            empleado.match >= 90
                              ? "text-green-600"
                              : empleado.match >= 80
                                ? "text-blue-600"
                                : "text-orange-600"
                          }`}
                        >
                          {empleado.match}%
                        </span>
                        <div className="w-24 h-2 bg-gray-200 rounded-full mt-1">
                          <div
                            className={`h-2 rounded-full ${
                              empleado.match >= 90
                                ? "bg-green-600"
                                : empleado.match >= 80
                                  ? "bg-blue-600"
                                  : "bg-orange-600"
                            }`}
                            style={{ width: `${empleado.match}%` }}
                          />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="outline" onClick={() => handleAñadirCandidato(empleado)}>
                        Añadir
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
