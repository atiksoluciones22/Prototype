import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import { DisenarEvaluacionForm } from "@/components/evaluacion/disenar-evaluacion-form"

export default function DisenarEvaluacionPage({ params }: { params: { id: string } }) {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-6">
        <Button variant="outline" size="sm" asChild className="gap-2 px-3 bg-white">
          <Link href={`/evaluacion/${params.id}`}>
            <ChevronLeft className="h-4 w-4" />
            Volver
          </Link>
        </Button>
        <h1 className="text-2xl font-bold mt-2">Diseñar Evaluación</h1>
      </div>

      <DisenarEvaluacionForm id={params.id} />
    </div>
  )
}
