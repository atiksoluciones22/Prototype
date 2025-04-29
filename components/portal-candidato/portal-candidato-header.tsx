"use client"

import { Button } from "@/components/ui/button"
import { UserCircle, Bell, FileText } from "lucide-react"
import Link from "next/link"

export default function PortalCandidatoHeader() {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Portal del Candidato</h1>
          <p className="text-muted-foreground">
            Gestiona tus postulaciones y sigue el estado de tus procesos de selección
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/portal-candidato/perfil">
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <UserCircle className="h-4 w-4" />
              <span className="hidden sm:inline">Mi Perfil</span>
            </Button>
          </Link>
          <Link href="/portal-candidato/notificaciones">
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              <span className="hidden sm:inline">Notificaciones</span>
            </Button>
          </Link>
          <Link href="/portal-candidato/documentos">
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Mis Documentos</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
