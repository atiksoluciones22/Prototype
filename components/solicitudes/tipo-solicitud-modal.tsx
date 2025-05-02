"use client"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import Link from "next/link"
import { getSolicitudIcon } from "@/utils/solicitud-icons"
import { preventOutsideClose } from "@/utils/prevent-outside-close"

interface TipoSolicitudModalProps {
  open: boolean
  onClose: () => void
}

const tiposSolicitud = [
  {
    id: "vacaciones",
    title: "Vacaciones",
    description: "Solicitud de días libres remunerados",
    route: "/solicitudes/nueva/vacaciones",
  },
  {
    id: "permiso",
    title: "Permiso",
    description: "Solicitud para ausentarse por tiempo limitado",
    route: "/solicitudes/nueva/permiso",
  },
  {
    id: "licencia",
    title: "Licencia Médica",
    description: "Ausencia por motivos de salud",
    route: "/solicitudes/nueva/licencia",
  },
  {
    id: "suspension",
    title: "Suspensión",
    description: "Solicitud de suspensión temporal",
    route: "/solicitudes/nueva/suspension",
  },
  {
    id: "cambio-horario",
    title: "Cambio de Horario",
    description: "Modificación de horario laboral",
    route: "/solicitudes/nueva/cambio-horario",
  },
  {
    id: "cambio-posicion",
    title: "Cambio de Posición",
    description: "Solicitud de transferencia o cambio de puesto",
    route: "/solicitudes/nueva/cambio-posicion",
  },
  {
    id: "cambio-propina",
    title: "Cambio de Propina",
    description: "Ajuste en la distribución de propinas",
    route: "/solicitudes/nueva/cambio-propina",
  },
  {
    id: "prestamo",
    title: "Avances",
    description: "Solicitud de avances o adelanto de salario",
    route: "/solicitudes/nueva/prestamo",
  },
  {
    id: "cartas",
    title: "Cartas",
    description: "Solicitud de documentos oficiales",
    route: "/solicitudes/nueva/cartas",
  },
  {
    id: "uniforme",
    title: "Uniforme",
    description: "Solicitud de uniforme de trabajo",
    route: "/solicitudes/nueva/uniforme",
  },
  {
    id: "alojamiento",
    title: "Cambio de Alojamiento",
    description: "Solicitud de cambio de alojamiento",
    route: "/solicitudes/nueva/alojamiento",
  },
  {
    id: "actualizacion",
    title: "Otros",
    description: "Solicitudes varias y otros trámites",
    route: "/solicitudes/nueva/actualizacion",
  },
]

export default function TipoSolicitudModal({ open, onClose }: TipoSolicitudModalProps) {
  return (
    <Dialog {...preventOutsideClose(open, onClose)}>
      <DialogContent onInteractOutside={(e) => e.preventDefault()} className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Selecciona el tipo de solicitud</DialogTitle>
          <DialogDescription>Elige el tipo de solicitud que deseas crear</DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
          {tiposSolicitud.map((tipo) => {
            const IconComponent = getSolicitudIcon(tipo.id)

            return (
              <Link key={tipo.id} href={tipo.route} onClick={onClose} className="no-underline">
                <div className="border rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer h-full flex flex-col">
                  <div className="flex items-center mb-2">
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center mr-2">
                      <IconComponent className="h-4 w-4 text-blue-600" />
                    </div>
                    <h3 className="font-medium text-gray-900">{tipo.title}</h3>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{tipo.description}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </DialogContent>
    </Dialog>
  )
}
