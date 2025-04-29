import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import { ProgramarEvaluacionesForm } from "@/components/evaluacion/programar-evaluaciones-form"

export default function ProgramarEvaluacionesPage() {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-6">
        <Button variant="ghost" size="sm" asChild className="gap-1">
          <Link href="/evaluacion/calendario">
            <ChevronLeft className="h-4 w-4" />
            Volver al Calendario
          </Link>
        </Button>
        <h1 className="text-2xl font-bold mt-2">Programar Evaluaciones</h1>
        <p className="text-muted-foreground">Programa evaluaciones de forma masiva para todos los empleados</p>
      </div>

      <ProgramarEvaluacionesForm />
    </div>
  )
}
