import Link from "next/link"
import { ChevronLeft, FileText, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import PermisoSeguimiento from "@/components/solicitudes/permiso-seguimiento"

export default function PermisoDetallePage() {
  return (
    <main className="p-6">
      <div className="mb-6">
        <div className="flex items-center gap-6">
          <Button variant="outline" asChild className="gap-2 px-3">
            <Link href="/solicitudes">
              <ChevronLeft className="h-5 w-5" />
              Volver
            </Link>
          </Button>
          <h1 className="text-2xl font-semibold">Detalle de Permiso</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Request Details */}
        <div className="lg:col-span-2">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              {/* Request Header */}
              <div className="flex items-start mb-6">
                <div className="bg-blue-50 p-3 rounded-lg mr-4">
                  <Calendar className="h-6 w-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-semibold">Solicitud de Permiso</h2>
                  <p className="text-sm text-gray-500">Código 004 • Julia Hernández • Spa</p>
                </div>
                <div className="flex flex-col items-end">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                    Pendiente
                  </span>
                  <span className="text-xs text-gray-500 mt-1">Nivel 2</span>
                </div>
              </div>

              {/* Request Details */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Fecha de Solicitud</h3>
                  <p className="text-sm">15/03/2025</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Período</h3>
                  <p className="text-sm">20/03/2025 - 22/03/2025</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Días Solicitados</h3>
                  <p className="text-sm">3 días</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Días Disponibles</h3>
                  <p className="text-sm">15 días</p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-500 mb-1">Motivo</h3>
                <p className="text-sm">Asuntos personales</p>
              </div>

              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-500 mb-1">Comentarios</h3>
                <p className="text-sm">Necesito ausentarme por asuntos personales urgentes.</p>
              </div>

              {/* Empresa y Sucursal */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Empresa</h3>
                  <p className="text-sm">AM Resorts</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Sucursal</h3>
                  <p className="text-sm">Secrets Cap Cana</p>
                </div>
              </div>

              {/* Attached Document */}
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Documentos Adjuntos</h3>
                <div className="flex items-center gap-2 mt-2">
                  <div className="bg-gray-100 p-2 rounded">
                    <FileText className="h-5 w-5 text-gray-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Justificante.pdf</p>
                    <p className="text-xs text-gray-500">Subido el 15/03/2025</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Tracking and Actions */}
        <div className="space-y-6">
          {/* Tracking Component */}
          <PermisoSeguimiento />

          {/* Actions */}
          <Card className="border-0 shadow-sm">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4">Acciones</h2>
              <div className="space-y-3">
                <Button className="w-full justify-start">Aprobar Solicitud</Button>
                <Button variant="outline" className="w-full justify-start">
                  Solicitar Corrección
                </Button>
                <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-600">
                  Rechazar Solicitud
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
