"use client"

import { Clock, CheckCircle, AlertCircle, XCircle } from "lucide-react"

export default function PermisoSeguimiento() {
  // Datos de ejemplo para el seguimiento de la solicitud de permiso
  const seguimiento = {
    porcentaje: 33,
    estados: [
      {
        estado: "Solicitud Creada",
        fecha: "15/03/2025 10:30",
        usuario: "María Rodríguez",
        iniciales: "MR",
        nivel: null,
        completado: true,
        icono: "check", // check, alert, warning, pending
      },
      {
        estado: "Firmado",
        fecha: "16/03/2025 02:40",
        usuario: "José Romero",
        iniciales: "JR",
        departamento: "Recursos Humanos",
        nivel: "1",
        completado: true,
        icono: "check",
      },
      {
        estado: "Pendiente Corrección",
        fecha: "17/03/2025 09:15",
        usuario: "Carlos Méndez",
        iniciales: "CM",
        departamento: "Recursos Humanos",
        nivel: "2",
        completado: false,
        icono: "warning",
      },
      {
        estado: "Observado",
        fecha: "17/03/2025 11:30",
        usuario: "Alfredo Ramos",
        iniciales: "AR",
        departamento: "Dirección",
        nivel: "3",
        completado: false,
        icono: "alert",
      },
      {
        estado: "Pendiente de Firma",
        nivel: "4",
        completado: false,
        icono: "pending",
      },
      {
        estado: "Aprobado",
        completado: false,
        icono: "pending",
      },
    ],
  }

  // Función para renderizar el icono según el estado
  const renderIcon = (icono: string) => {
    switch (icono) {
      case "check":
        return (
          <div className="relative z-10 w-8 h-8 rounded-full flex items-center justify-center bg-green-100 text-green-600">
            <CheckCircle className="h-5 w-5" />
          </div>
        )
      case "warning":
        return (
          <div className="relative z-10 w-8 h-8 rounded-full flex items-center justify-center bg-amber-100 text-amber-600">
            <AlertCircle className="h-5 w-5" />
          </div>
        )
      case "alert":
        return (
          <div className="relative z-10 w-8 h-8 rounded-full flex items-center justify-center bg-red-100 text-red-600">
            <XCircle className="h-5 w-5" />
          </div>
        )
      case "pending":
      default:
        return (
          <div className="relative z-10 w-8 h-8 rounded-full flex items-center justify-center bg-gray-100 text-gray-400">
            <Clock className="h-5 w-5" />
          </div>
        )
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-timer h-5 w-5 text-blue-600"
          >
            <line x1="10" x2="14" y1="2" y2="2"></line>
            <line x1="12" x2="15" y1="14" y2="11"></line>
            <circle cx="12" cy="14" r="8"></circle>
          </svg>
          <h2 className="text-lg font-semibold">Seguimiento de la Solicitud</h2>
        </div>
        <span className="text-2xl font-semibold text-blue-600">{seguimiento.porcentaje}%</span>
      </div>

      <div
        aria-valuemax="100"
        aria-valuemin="0"
        role="progressbar"
        data-state="indeterminate"
        data-max="100"
        className="relative w-full overflow-hidden rounded-full bg-secondary h-2 mb-8"
      >
        <div
          data-state="indeterminate"
          data-max="100"
          className="h-full w-full flex-1 bg-primary transition-all"
          style={{ transform: `translateX(-${100 - seguimiento.porcentaje}%)` }}
        ></div>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-4">
        {seguimiento.estados.map((estado, index) => (
          <div key={index} className="flex gap-3">
            {renderIcon(estado.icono)}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-medium">{estado.estado}</h3>
                {estado.nivel && (
                  <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 text-foreground text-xs">
                    Nivel {estado.nivel}
                  </div>
                )}
              </div>
              {estado.fecha && (
                <div className="mt-1">
                  <span className="text-gray-500 flex items-center text-xs">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-clock h-3 w-3 mr-1"
                    >
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    {estado.fecha}
                  </span>
                  {estado.usuario && (
                    <div className="flex items-center gap-2 mt-1">
                      <span className="relative flex shrink-0 overflow-hidden rounded-full h-[20px] w-[20px]">
                        <span
                          className="flex h-full w-full items-center justify-center rounded-full bg-muted"
                          style={{ fontSize: "10px" }}
                        >
                          {estado.iniciales}
                        </span>
                      </span>
                      <span className="text-sm">
                        {estado.usuario}
                        {estado.departamento && <span className="text-gray-500"> • {estado.departamento}</span>}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
