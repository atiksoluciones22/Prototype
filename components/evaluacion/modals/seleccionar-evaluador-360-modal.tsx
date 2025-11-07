"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { CheckCircle2, User, Users, UserCheck } from "lucide-react"

interface Evaluador {
  id: string
  nombre: string
  rol: "Autoevaluación" | "Supervisor" | "Colaborador"
  tipusu?: string
  completado: boolean
}

interface SeleccionarEvaluador360ModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  evaluado: {
    id: string
    nombre: string
  }
  evaluadores: Evaluador[]
  onSeleccionar: (evaluador: Evaluador) => void
}

export function SeleccionarEvaluador360Modal({
  open,
  onOpenChange,
  evaluado,
  evaluadores,
  onSeleccionar,
}: SeleccionarEvaluador360ModalProps) {
  const [busqueda, setBusqueda] = useState("")

  const evaluadoresFiltrados = evaluadores.filter((evalu) =>
    evalu.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    evalu.rol.toLowerCase().includes(busqueda.toLowerCase())
  )

  const getRolIcon = (rol: string) => {
    switch (rol) {
      case "Autoevaluación":
        return <User className="h-4 w-4" />
      case "Supervisor":
        return <UserCheck className="h-4 w-4" />
      case "Colaborador":
        return <Users className="h-4 w-4" />
      default:
        return <User className="h-4 w-4" />
    }
  }

  const getRolColor = (rol: string) => {
    switch (rol) {
      case "Autoevaluación":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "Supervisor":
        return "bg-purple-50 text-purple-700 border-purple-200"
      case "Colaborador":
        return "bg-green-50 text-green-700 border-green-200"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"
    }
  }

  const handleSeleccionar = (evaluador: Evaluador) => {
    onSeleccionar(evaluador)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Seleccionar Evaluador - Evaluación 360°</DialogTitle>
          <DialogDescription>
            Selecciona quién aplicará la evaluación para {evaluado.nombre}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <Input
            placeholder="Buscar evaluador por nombre o rol..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <div className="space-y-2 max-h-[400px] overflow-y-auto">
            {evaluadoresFiltrados.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No se encontraron evaluadores
              </div>
            ) : (
              evaluadoresFiltrados.map((evaluador) => (
                <Card
                  key={evaluador.id}
                  className={`cursor-pointer transition-colors hover:bg-accent ${
                    evaluador.completado ? "opacity-60" : ""
                  }`}
                  onClick={() => !evaluador.completado && handleSeleccionar(evaluador)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <div className={`p-2 rounded-full ${getRolColor(evaluador.rol).split(" ")[0]}`}>
                          {getRolIcon(evaluador.rol)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-medium">{evaluador.nombre}</p>
                            {evaluador.completado && (
                              <CheckCircle2 className="h-4 w-4 text-green-600" />
                            )}
                          </div>
                          <Badge variant="outline" className={`mt-1 ${getRolColor(evaluador.rol)}`}>
                            {evaluador.rol}
                          </Badge>
                          {evaluador.tipusu && (
                            <p className="text-xs text-muted-foreground mt-1">
                              Tipo: {evaluador.tipusu}
                            </p>
                          )}
                        </div>
                      </div>
                      <div>
                        {evaluador.completado ? (
                          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                            Completada
                          </Badge>
                        ) : (
                          <Button size="sm" onClick={() => handleSeleccionar(evaluador)}>
                            Seleccionar
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          <div className="pt-4 border-t">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>
                Total evaluadores: {evaluadores.length}
              </span>
              <span>
                Completadas: {evaluadores.filter((e) => e.completado).length} / {evaluadores.length}
              </span>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
