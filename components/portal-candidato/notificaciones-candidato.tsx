"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bell, CheckCircle, Calendar, FileText, UserCheck, XCircle, ArrowRight } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

// Datos de ejemplo para las notificaciones
const notificacionesEjemplo = [
  {
    id: 1,
    tipo: "revision",
    titulo: "Postulación revisada",
    descripcion: "Tu postulación para Recepcionista de Hotel ha sido revisada por el equipo de RRHH.",
    fecha: "2025-11-15T10:30:00",
    leida: false,
    vacante: "Recepcionista de Hotel",
    icono: CheckCircle,
  },
  {
    id: 2,
    tipo: "entrevista",
    titulo: "Entrevista programada",
    descripcion: "Has sido seleccionado para una entrevista el día 20 de noviembre a las 14:00 hrs.",
    fecha: "2025-11-12T15:45:00",
    leida: false,
    vacante: "Chef Ejecutivo",
    icono: Calendar,
  },
  {
    id: 3,
    tipo: "prueba",
    titulo: "Prueba asignada",
    descripcion:
      "Se te ha asignado una prueba, tienes la posibilidad de demostrar tus conocimientos y tus habilidades, también conoceremos un poco acerca de tu personalidad. Por favor complétala antes del 25 de noviembre, también te enviamos un recordatorio a tu correo electrónico.",
    fecha: "2025-11-10T09:15:00",
    leida: true,
    vacante: "Camarero de Restaurante",
    icono: FileText,
    botones: [
      { texto: "Test Wonderlic completado", icono: CheckCircle, variante: "outline" },
      { texto: "Comenzar Test 16PF", icono: "arrow", variante: "primary" },
      { texto: "Comenzar Test Int. Emocional", icono: "arrow", variante: "primary" },
    ],
  },
  {
    id: 4,
    tipo: "seleccion",
    titulo: "Candidato seleccionado",
    descripcion:
      "¡Felicidades! Has sido seleccionado para el puesto de Supervisor de Housekeeping. Pronto te contactaremos para los siguientes pasos.",
    fecha: "2025-11-05T16:20:00",
    leida: true,
    vacante: "Supervisor de Housekeeping",
    icono: UserCheck,
  },
  {
    id: 5,
    tipo: "finalizacion",
    titulo: "Proceso finalizado",
    descripcion:
      "El proceso de selección para el puesto de Gerente de Alimentos y Bebidas ha finalizado. Agradecemos tu participación.",
    fecha: "2025-10-28T11:00:00",
    leida: true,
    vacante: "Gerente de Alimentos y Bebidas",
    icono: XCircle,
  },
]

export default function NotificacionesCandidato() {
  const [notificaciones, setNotificaciones] = useState(notificacionesEjemplo)

  // Función para formatear la fecha
  const formatearFecha = (fechaStr: string) => {
    const fecha = new Date(fechaStr)
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(fecha)
  }

  // Función para marcar como leída
  const marcarComoLeida = (id: number) => {
    setNotificaciones(notificaciones.map((notif) => (notif.id === id ? { ...notif, leida: true } : notif)))
  }

  const notificacionesNoLeidas = notificaciones.filter((n) => !n.leida)
  const notificacionesLeidas = notificaciones.filter((n) => n.leida)

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Notificaciones
        </h1>
        <p className="text-muted-foreground mt-1">
          Mantente informado sobre el estado de tus postulaciones y procesos de selección
        </p>
      </div>

      <Tabs defaultValue="todas" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="todas">
            Todas
            <Badge variant="secondary" className="ml-2">
              {notificaciones.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="no-leidas">
            No leídas
            <Badge variant="secondary" className="ml-2">
              {notificacionesNoLeidas.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="leidas">
            Leídas
            <Badge variant="secondary" className="ml-2">
              {notificacionesLeidas.length}
            </Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="todas" className="space-y-4 mt-4">
          {notificaciones.map((notificacion) => (
            <NotificacionCard
              key={notificacion.id}
              notificacion={notificacion}
              onRead={() => marcarComoLeida(notificacion.id)}
            />
          ))}
        </TabsContent>

        <TabsContent value="no-leidas" className="space-y-4 mt-4">
          {notificacionesNoLeidas.length > 0 ? (
            notificacionesNoLeidas.map((notificacion) => (
              <NotificacionCard
                key={notificacion.id}
                notificacion={notificacion}
                onRead={() => marcarComoLeida(notificacion.id)}
              />
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground">No tienes notificaciones sin leer</div>
          )}
        </TabsContent>

        <TabsContent value="leidas" className="space-y-4 mt-4">
          {notificacionesLeidas.length > 0 ? (
            notificacionesLeidas.map((notificacion) => (
              <NotificacionCard key={notificacion.id} notificacion={notificacion} onRead={() => {}} />
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground">No tienes notificaciones leídas</div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Componente para la tarjeta de notificación
function NotificacionCard({
  notificacion,
  onRead,
}: {
  notificacion: any
  onRead: () => void
}) {
  const router = useRouter()
  const IconComponent = notificacion.icono

  // Determinar el color del borde según el tipo de notificación
  const getBorderColor = () => {
    switch (notificacion.tipo) {
      case "revision":
        return "border-blue-200"
      case "entrevista":
        return "border-green-200"
      case "prueba":
        return "border-yellow-200"
      case "seleccion":
        return "border-purple-200"
      case "finalizacion":
        return "border-gray-200"
      default:
        return "border-gray-200"
    }
  }

  return (
    <Card className={`transition-all ${!notificacion.leida ? "border-l-4 " + getBorderColor() : ""}`}>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2">
            <IconComponent className={`h-5 w-5 ${!notificacion.leida ? "text-primary" : "text-muted-foreground"}`} />
            <CardTitle className="text-lg">{notificacion.titulo}</CardTitle>
          </div>
          <div className="flex gap-2">
            {!notificacion.leida && (
              <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                Nueva
              </Badge>
            )}
            {!notificacion.leida && (
              <Button
                variant="outline"
                size="sm"
                className="bg-orange-100 text-orange-800 border-orange-200 hover:bg-orange-200"
                onClick={(e) => {
                  e.stopPropagation()
                  onRead()
                }}
              >
                Marcar como leída
              </Button>
            )}
          </div>
        </div>
        <CardDescription>
          Vacante: {notificacion.vacante} • {formatearFecha(notificacion.fecha)}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>{notificacion.descripcion}</p>

        {notificacion.botones && notificacion.botones.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {notificacion.botones.map((boton: any, index: number) => (
              <Button
                key={index}
                variant={boton.variante}
                className={
                  boton.variante === "outline"
                    ? "bg-white"
                    : boton.icono === "arrow"
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : ""
                }
                onClick={() => {
                  // Si es un botón de completado, no hacemos nada
                  if (boton.texto.includes("completado")) return

                  // Redirigir según el tipo de test
                  if (boton.texto.includes("16PF")) {
                    router.push("/portal-candidato/tests/16pf")
                  } else if (boton.texto.includes("Int. Emocional")) {
                    router.push("/portal-candidato/tests/inteligencia-emocional")
                  } else if (boton.texto.includes("Wonderlic")) {
                    router.push("/portal-candidato/tests/wonderlic")
                  }
                }}
              >
                {boton.icono === "arrow" ? (
                  <>
                    {boton.texto}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                ) : boton.icono === CheckCircle ? (
                  <>
                    <CheckCircle className="mr-2 h-4 w-4" />
                    {boton.texto}
                  </>
                ) : (
                  boton.texto
                )}
              </Button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Función auxiliar para formatear la fecha
function formatearFecha(fechaStr: string) {
  const fecha = new Date(fechaStr)
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(fecha)
}
