import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PlusCircle, Calendar, Download, Settings } from "lucide-react"

export function Evaluacion360Header() {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Evaluaciones 360°</h1>
        <p className="text-muted-foreground">Gestiona las evaluaciones 360° de tus empleados</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm">
          <Calendar className="mr-2 h-4 w-4" /> Calendario
        </Button>
        <Button variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" /> Descargar
        </Button>
        <Button variant="outline" size="sm">
          <Settings className="mr-2 h-4 w-4" /> Configurar
        </Button>
        <Button asChild>
          <Link href="/evaluacion-desempeno/360/disenar">
            <PlusCircle className="mr-2 h-4 w-4" /> Diseñar Prueba
          </Link>
        </Button>
      </div>
    </div>
  )
}
