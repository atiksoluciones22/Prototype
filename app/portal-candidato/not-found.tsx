import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FileSearch } from "lucide-react"

export default function PortalCandidatoNotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <FileSearch className="h-16 w-16 text-blue-600 mb-4" />
      <h1 className="text-3xl font-bold mb-2">Página no encontrada</h1>
      <p className="text-muted-foreground mb-6 max-w-md">
        Lo sentimos, la página que estás buscando no existe o ha sido movida.
      </p>
      <Button asChild>
        <Link href="/portal-candidato">Volver al Portal del Candidato</Link>
      </Button>
    </div>
  )
}
