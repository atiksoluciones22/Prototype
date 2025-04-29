import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import { CalendarioEvaluaciones } from "@/components/evaluacion/calendario-evaluaciones"

export default function CalendarioPage() {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-6">
        <Button variant="ghost" size="sm" asChild className="gap-1">
          <Link href="/evaluacion">
            <ChevronLeft className="h-4 w-4" />
            Volver
          </Link>
        </Button>
        <h1 className="text-2xl font-bold mt-2">Calendario de Evaluaciones</h1>
        <p className="text-muted-foreground">Visualiza y programa las evaluaciones pendientes</p>
      </div>

      <CalendarioEvaluaciones />
    </div>
  )
}
