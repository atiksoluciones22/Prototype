"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search } from "lucide-react"
import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { FileText } from "lucide-react"
import { CandidatosInternosModal } from "./modals/candidatos-internos-modal"

// Datos de ejemplo
const vacantes = [
  {
    id: 1,
    titulo: "Chef Ejecutivo",
    empresa: "Hotel Playa Dorada",
    sucursal: "Punta Cana",
    departamento: "Cocina",
    vigencia: "01/12/2023 - 31/12/2023",
    candidatosInternos: 3,
    candidatosExternos: 12,
  },
  {
    id: 2,
    titulo: "Gerente de Recepción",
    empresa: "Hotel Playa Dorada",
    sucursal: "Santo Domingo",
    departamento: "Recepción",
    vigencia: "15/11/2023 - 15/12/2023",
    candidatosInternos: 2,
    candidatosExternos: 8,
  },
]

export default function ConsolidacionCandidatos() {
  const [searchTerm, setSearchTerm] = useState("")
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedVacante, setSelectedVacante] = useState<(typeof vacantes)[0] | null>(null)

  const filteredVacantes = vacantes.filter((vacante) => vacante.titulo.toLowerCase().includes(searchTerm.toLowerCase()))

  const handleOpenModal = (vacante: (typeof vacantes)[0]) => {
    setSelectedVacante(vacante)
    setModalOpen(true)
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Consolidación de Búsquedas de Candidatos</h2>
              <p className="text-muted-foreground">
                Información consolidada de ofertas de trabajo y candidatos internos y externos.
              </p>
            </div>
            <Button variant="outline" className="flex items-center gap-2">
              <FileText size={16} />
              Descargar
            </Button>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar vacante o candidato..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <Select defaultValue="todas">
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Empresas" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todas">Todas las empresas</SelectItem>
                <SelectItem value="hotel">Hotel Playa Dorada</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="todas">
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Sucursales" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todas">Todas las sucursales</SelectItem>
                <SelectItem value="punta-cana">Punta Cana</SelectItem>
                <SelectItem value="santo-domingo">Santo Domingo</SelectItem>
                <SelectItem value="la-romana">La Romana</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="todos">
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Departamentos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos los departamentos</SelectItem>
                <SelectItem value="cocina">Cocina</SelectItem>
                <SelectItem value="recepcion">Recepción</SelectItem>
                <SelectItem value="mantenimiento">Mantenimiento</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vacante</TableHead>
                  <TableHead>Empresa/Sucursal</TableHead>
                  <TableHead>Departamento</TableHead>
                  <TableHead>Vigencia</TableHead>
                  <TableHead>Candidatos Internos</TableHead>
                  <TableHead>Candidatos Externos</TableHead>
                  <TableHead>Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredVacantes.map((vacante) => (
                  <TableRow key={vacante.id}>
                    <TableCell className="font-medium">{vacante.titulo}</TableCell>
                    <TableCell>
                      {vacante.empresa} / {vacante.sucursal}
                    </TableCell>
                    <TableCell>{vacante.departamento}</TableCell>
                    <TableCell>{vacante.vigencia}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700">
                        {vacante.candidatosInternos}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-purple-50 text-purple-700">
                        {vacante.candidatosExternos}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex items-center gap-1">
                          Ver detalles <span className="ml-1">→</span>
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex items-center gap-1"
                          onClick={() => handleOpenModal(vacante)}
                        >
                          Buscar Candidatos Internos
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>

      {selectedVacante && (
        <CandidatosInternosModal open={modalOpen} onOpenChange={setModalOpen} vacante={selectedVacante} />
      )}
    </Card>
  )
}
