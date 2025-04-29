"use client"
import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Clock,
  FileText,
  User,
  MessageSquare,
  CheckCircle2,
  XCircle,
  Building2,
  Calendar,
  CheckSquare,
  ClipboardList,
  Gift,
  ExternalLink,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

interface Etapa {
  id: number
  nombre: string
  fecha: string
  descripcion: string
  estado: "completado" | "pendiente" | "actual"
  icono: "documento" | "usuario" | "prueba" | "entrevista" | "decision"
  estimacion?: string
}

interface SeguimientoPostulacionProps {
  postulacionId: string
  etapas: Etapa[]
  resultado?: "seleccionado" | "rechazado" | null
  detallesOferta?: {
    vacante: string
    empresa: string
    ubicacion: string
    departamento: string
    modalidad: string
    fechaPublicacion: string
    fechaCierre: string
    fechaPostulacion?: string
    descripcion: string
    salario?: string
    requisitos?: string[]
    responsabilidades?: string[]
    beneficios?: string[]
  }
}

export default function SeguimientoPostulacion({
  postulacionId,
  etapas,
  resultado = null,
  detallesOferta,
}: SeguimientoPostulacionProps) {
  // Estado para controlar qué descripciones están expandidas
  const [expandedDescriptions, setExpandedDescriptions] = useState<Record<number, boolean>>({})

  // Función para alternar la visibilidad de una descripción
  const toggleDescription = (etapaId: number) => {
    setExpandedDescriptions((prev) => ({
      ...prev,
      [etapaId]: !prev[etapaId],
    }))
  }

  const getIcono = (tipo: string) => {
    switch (tipo) {
      case "documento":
        return <FileText className="h-5 w-5" />
      case "usuario":
        return <User className="h-5 w-5" />
      case "prueba":
        return <FileText className="h-5 w-5" />
      case "entrevista":
        return <MessageSquare className="h-5 w-5" />
      case "decision":
        return resultado === "seleccionado" ? (
          <CheckCircle2 className="h-5 w-5" />
        ) : (
          <XCircle className="h-5 w-5 text-gray-400" />
        )
      default:
        return <FileText className="h-5 w-5" />
    }
  }

  const getIconColor = (estado: string) => {
    switch (estado) {
      case "completado":
        return "text-green-500"
      case "actual":
        return "text-blue-500"
      default:
        return "text-gray-400"
    }
  }

  const getCircleClass = (estado: string) => {
    switch (estado) {
      case "completado":
        return "bg-green-100 text-green-600 border-green-50"
      case "actual":
        return "bg-blue-100 text-blue-600 border-blue-50"
      default:
        return "bg-gray-100 text-gray-400 border-gray-50"
    }
  }

  const getLineClass = (estado: string) => {
    return estado === "completado" ? "bg-green-500" : "bg-gray-200"
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="outline" size="sm" asChild>
          <Link href="/portal-candidato" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Volver a mis postulaciones
          </Link>
        </Button>
      </div>

      {/* Nueva sección de Vacante */}
      {detallesOferta && (
        <Card className="p-6">
          <h1 className="text-2xl font-bold">Vacante: {detallesOferta.vacante}</h1>
        </Card>
      )}

      <Card className="p-6">
        <h1 className="text-2xl font-bold mb-6">Seguimiento de tu postulación</h1>

        <div className="relative overflow-x-auto pb-6 flex justify-center">
          <div className="flex space-x-12 md:space-x-16 lg:space-x-24 max-w-full">
            {etapas.map((etapa, index) => (
              <div key={etapa.id} className="relative flex flex-col items-center w-32 md:w-48 lg:w-56">
                {/* Línea horizontal conectora */}
                {index < etapas.length - 1 && (
                  <div className={`absolute top-5 left-[70%] w-[calc(100%)] h-0.5 ${getLineClass(etapa.estado)}`}></div>
                )}

                {/* Círculo con icono */}
                <div
                  className={`z-10 flex items-center justify-center w-10 h-10 rounded-full border-4 mb-3 ${getCircleClass(etapa.estado)}`}
                >
                  <span className={getIconColor(etapa.estado)}>{getIcono(etapa.icono)}</span>
                </div>

                {/* Contenido de la etapa - Solo nombre y fecha, sin descripción */}
                <div className="text-center">
                  <h3 className="text-base font-semibold">{etapa.nombre}</h3>
                  <span className="text-sm text-gray-500 block">Fecha: {etapa.fecha}</span>

                  {/* Estimación si existe */}
                  {etapa.estimacion && (
                    <div className="flex items-center justify-center text-xs text-gray-500 mt-2">
                      <Clock className="h-3 w-3 mr-1" />
                      {etapa.estimacion}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {resultado && (
          <div
            className={`mt-8 p-6 border rounded-lg ${
              resultado === "seleccionado" ? "bg-green-50 border-green-200" : "bg-gray-50 border-gray-200"
            }`}
          >
            <div className="flex items-center gap-4">
              {resultado === "seleccionado" ? (
                <CheckCircle2 className="h-10 w-10 text-green-500" />
              ) : (
                <XCircle className="h-10 w-10 text-gray-400" />
              )}
              <div>
                <h2 className="text-xl font-bold mb-2">
                  {resultado === "seleccionado"
                    ? "¡Felicidades! Has sido seleccionado"
                    : "No has sido seleccionado para esta posición"}
                </h2>
                <p className="text-gray-600">
                  {resultado === "seleccionado"
                    ? "Pronto nos pondremos en contacto contigo para los siguientes pasos."
                    : "Agradecemos tu interés en nuestra empresa. Te animamos a aplicar a otras posiciones disponibles."}
                </p>
              </div>
            </div>
          </div>
        )}
      </Card>

      {detallesOferta && (
        <Card className="p-6">
          {/* Título con fondo */}
          <div className="mb-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg w-full">
              <h2 className="text-2xl font-bold">{detallesOferta.vacante}</h2>
              <div className="flex flex-wrap gap-2 mt-2">
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  {detallesOferta.modalidad}
                </Badge>
                <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                  {detallesOferta.departamento}
                </Badge>
                {detallesOferta.salario && (
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    {detallesOferta.salario}
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Columna izquierda: Detalles de la empresa y Descripción del puesto */}
            <div className="md:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2 flex items-center">
                    <Building2 className="h-5 w-5 mr-2 text-gray-500" />
                    Detalles de la empresa
                  </h3>
                  <div className="space-y-1 ml-7">
                    <p className="text-gray-700">
                      <span className="font-medium">Empresa:</span> {detallesOferta.empresa}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-medium">Ubicación:</span> {detallesOferta.ubicacion}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-medium">Departamento:</span> {detallesOferta.departamento}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2 flex items-center">
                    <Calendar className="h-5 w-5 mr-2 text-gray-500" />
                    Fechas importantes
                  </h3>
                  <div className="space-y-1 ml-7">
                    <p className="text-gray-700">
                      <span className="font-medium">Publicación:</span> {detallesOferta.fechaPublicacion}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-medium">Cierre:</span> {detallesOferta.fechaCierre}
                    </p>
                    {detallesOferta.fechaPostulacion && (
                      <p className="text-gray-700">
                        <span className="font-medium">Fecha Postulación:</span> {detallesOferta.fechaPostulacion}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Descripción del puesto - Movida arriba */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2 flex items-center">
                    <FileText className="h-5 w-5 mr-2 text-gray-500" />
                    Descripción del puesto
                  </h3>
                  <p className="text-gray-700 ml-7">{detallesOferta.descripcion}</p>
                </div>

                {detallesOferta.requisitos && (
                  <div>
                    <h3 className="text-lg font-semibold mb-2 flex items-center">
                      <CheckSquare className="h-5 w-5 mr-2 text-gray-500" />
                      Requisitos
                    </h3>
                    <ul className="list-disc pl-12 space-y-1 text-gray-700">
                      {detallesOferta.requisitos.map((requisito, index) => (
                        <li key={index}>{requisito}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {detallesOferta.responsabilidades && (
                  <div>
                    <h3 className="text-lg font-semibold mb-2 flex items-center">
                      <ClipboardList className="h-5 w-5 mr-2 text-gray-500" />
                      Responsabilidades
                    </h3>
                    <ul className="list-disc pl-12 space-y-1 text-gray-700">
                      {detallesOferta.responsabilidades.map((responsabilidad, index) => (
                        <li key={index}>{responsabilidad}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {detallesOferta.beneficios && (
                  <div>
                    <h3 className="text-lg font-semibold mb-2 flex items-center">
                      <Gift className="h-5 w-5 mr-2 text-gray-500" />
                      Beneficios
                    </h3>
                    <ul className="list-disc pl-12 space-y-1 text-gray-700">
                      {detallesOferta.beneficios.map((beneficio, index) => (
                        <li key={index}>{beneficio}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Columna derecha: Información de la empresa */}
            <div className="md:col-span-1">
              <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg h-full sticky top-4">
                <h3 className="text-lg font-bold mb-2">Información de la empresa</h3>
                <div className="flex flex-col items-center mb-4">
                  <div className="bg-gray-200 dark:bg-gray-700 h-16 w-16 flex-shrink-0 rounded mb-2"></div>
                  <h4 className="font-bold">{detallesOferta.empresa}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Sector Turístico y Tecnológico</p>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
                  {detallesOferta.empresa} es una cadena líder de hoteles y resorts de lujo en el Caribe, con más de 20
                  años de experiencia ofreciendo experiencias inolvidables a nuestros huéspedes.
                </p>
                <div className="text-center">
                  <Button variant="link" className="p-0 h-auto flex items-center gap-1 mx-auto">
                    Ver perfil de la empresa
                    <ExternalLink className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
