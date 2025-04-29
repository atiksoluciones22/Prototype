import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] p-4">
      <div className="text-center space-y-4 max-w-md">
        <h1 className="text-4xl font-bold">404</h1>
        <h2 className="text-2xl font-semibold">Página no encontrada</h2>
        <p className="text-muted-foreground">La página que estás buscando no existe o ha sido movida.</p>
        <Button asChild className="mt-4">
          <Link href="/reclutamiento/vacantes">
            <ChevronLeft className="mr-2 h-4 w-4" />
            Volver a Vacantes
          </Link>
        </Button>
      </div>
    </div>
  )
}
