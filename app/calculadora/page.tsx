import { CalculadoraHeader } from "@/components/calculadora/calculadora-header"
import { CalculadoraTabs } from "@/components/calculadora/calculadora-tabs"

// Agregar las importaciones necesarias
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

// Modificar el componente para agregar el botón de volver
export default function CalculadoraPage() {
  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex items-center gap-6 mb-2">
        <Button variant="outline" asChild className="gap-2 px-3">
          <Link href="/">
            <ChevronLeft className="h-5 w-5" />
            Volver
          </Link>
        </Button>
        <div>
          <CalculadoraHeader />
        </div>
      </div>
      <CalculadoraTabs />
    </div>
  )
}
