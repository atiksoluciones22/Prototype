import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PlusCircle } from "lucide-react"

export function EvaluacionDesempenoHeader() {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Evaluación de Desempeño</h1>
        <p className="text-muted-foreground">Gestiona las evaluaciones de desempeño de tus empleados</p>
      </div>
      <div className="flex items-center gap-2">
        <Button asChild>
          <Link href="/evaluacion-desempeno/nueva-evaluacion">
            <PlusCircle className="mr-2 h-4 w-4" /> Nueva Evaluación
          </Link>
        </Button>
      </div>
    </div>
  )
}
