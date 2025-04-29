"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Star, X, ChevronRight } from "lucide-react"

interface RecomendarCandidatoModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  empleado: {
    id: number
    nombre: string
    puesto: string
    experiencia: string
    iniciales: string
  }
}

// Datos de ejemplo para las vacantes
const vacantes = [
  {
    id: 1,
    titulo: "Chef Ejecutivo",
    empresa: "Hotel Playa Dorada",
    sucursal: "Punta Cana",
    departamento: "Cocina",
    fechaInicio: "01/12/2023",
    fechaFin: "21/12/2023",
    prioridad: "Alta",
  },
  {
    id: 2,
    titulo: "Chef Ejecutivo",
    empresa: "Resort Las Américas",
    sucursal: "Santo Domingo",
    departamento: "Cocina",
    fechaInicio: "05/12/2023",
    fechaFin: "25/12/2023",
    prioridad: "Media",
  },
  {
    id: 3,
    titulo: "Chef Ejecutivo",
    empresa: "Grand Beach Resort",
    sucursal: "Puerto Plata",
    departamento: "Cocina",
    fechaInicio: "10/12/2023",
    fechaFin: "30/12/2023",
    prioridad: "Alta",
  },
  {
    id: 4,
    titulo: "Chef Ejecutivo",
    empresa: "Ocean Blue Luxury",
    sucursal: "Bávaro",
    departamento: "Cocina",
    fechaInicio: "15/12/2023",
    fechaFin: "15/01/2024",
    prioridad: "Baja",
  },
  {
    id: 5,
    titulo: "Chef Ejecutivo",
    empresa: "Marina Beach Club",
    sucursal: "La Romana",
    departamento: "Cocina",
    fechaInicio: "01/01/2024",
    fechaFin: "31/01/2024",
    prioridad: "Media",
  },
]

export function RecomendarCandidatoModal({ open, onOpenChange, empleado }: RecomendarCandidatoModalProps) {
  const [selectedVacancies, setSelectedVacancies] = useState<number[]>([])
  const [searchTerm, setSearchTerm] = useState("")

  const handleCheckboxChange = (vacanteId: number) => {
    setSelectedVacancies((prev) =>
      prev.includes(vacanteId) ? prev.filter((id) => id !== vacanteId) : [...prev, vacanteId],
    )
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedVacancies(vacantes.map((v) => v.id))
    } else {
      setSelectedVacancies([])
    }
  }

  const filteredVacantes = vacantes.filter((vacante) => vacante.titulo.toLowerCase().includes(searchTerm.toLowerCase()))

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[900px] p-0 overflow-hidden">
        <DialogHeader className="bg-blue-600 text-white p-4 flex flex-row items-center justify-between">
          <DialogTitle className="text-xl font-bold flex items-center">
            <Star className="mr-2 h-5 w-5" /> Recomendar Candidato
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onOpenChange(false)}
            className="h-8 w-8 p-0 text-white hover:bg-blue-700"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="p-6 space-y-6">
          {/* Información del candidato */}
          <div className="flex items-center space-x-4 bg-blue-50 p-4 rounded-md border-l-4 border-blue-600">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
              {empleado.iniciales}
            </div>
            <div>
              <h3 className="font-bold text-lg">{empleado.nombre}</h3>
              <p className="text-gray-600">
                {empleado.puesto} · {empleado.experiencia} años de experiencia
              </p>
            </div>
          </div>

          {/* Selección de vacante */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Seleccione vacante</label>
              <Select defaultValue="chef-ejecutivo">
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Seleccionar vacante" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="chef-ejecutivo">Chef Ejecutivo</SelectItem>
                  <SelectItem value="chef-cocina">Chef de Cocina</SelectItem>
                  <SelectItem value="sous-chef">Sous Chef</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <div className="relative">
                <Input
                  type="search"
                  placeholder="Buscar vacantes..."
                  className="pl-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className="absolute inset-y-0 left-0 flex items-center pl-2 pointer-events-none">
                  <svg
                    className="w-4 h-4 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Tabla de vacantes */}
            <div className="border rounded-md">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <Checkbox
                        checked={selectedVacancies.length === vacantes.length}
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                    <TableHead>VACANTE</TableHead>
                    <TableHead>EMPRESA/SUCURSAL</TableHead>
                    <TableHead>DEPARTAMENTO</TableHead>
                    <TableHead>VIGENCIA</TableHead>
                    <TableHead>PRIORIDAD</TableHead>
                    <TableHead className="w-24"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredVacantes.map((vacante) => (
                    <TableRow key={vacante.id}>
                      <TableCell>
                        <Checkbox
                          checked={selectedVacancies.includes(vacante.id)}
                          onCheckedChange={() => handleCheckboxChange(vacante.id)}
                        />
                      </TableCell>
                      <TableCell className="font-medium">{vacante.titulo}</TableCell>
                      <TableCell>
                        {vacante.empresa} / {vacante.sucursal}
                      </TableCell>
                      <TableCell>{vacante.departamento}</TableCell>
                      <TableCell>
                        {vacante.fechaInicio} - {vacante.fechaFin}
                      </TableCell>
                      <TableCell>
                        {vacante.prioridad === "Alta" && (
                          <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
                            <span className="mr-1">●</span> Alta
                          </Badge>
                        )}
                        {vacante.prioridad === "Media" && (
                          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Media</Badge>
                        )}
                        {vacante.prioridad === "Baja" && (
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Baja</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <Button size="sm" variant="outline" className="flex items-center gap-1">
                          Detalles <ChevronRight className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>

        {/* Footer con botones */}
        <div className="flex justify-end gap-2 p-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700" disabled={selectedVacancies.length === 0}>
            Asignar <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
