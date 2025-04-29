"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Briefcase,
  Clock,
  FileText,
  CheckCircle2,
  XCircle,
  User,
  MessageSquare,
  Building2,
  CheckSquare,
  ClipboardList,
  Gift,
  Share2,
  ExternalLink,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface Etapa {
  id: number
  nombre: string
  fecha: string
  estado: string
  descripcion: string
}

interface Postulacion {
  id: string
  vacante: string
  codigoVacante: string
  empresa: string
  sucursal: string
  ubicacion: string
  departamento: string
  modalidad: string
  fechaPostulacion: string
  fechaCierre: string
  descripcion: string
  status: string
  resultado?: string
  fechaResultado?: string
  comentarios?: string
  etapas?: Etapa[]
  puesto?: string
  tipoContrato?: string
  salario?: string
  experiencia?: string
  educacion?: string
  habilidades?: string[]
  logoEmpresa?: string
  descripcionEmpresa?: string
  ultimaActualizacion?: string
  fechaEntrevista?: string
  estado?: string
}

interface DetallesPostulacionProps {
  postulacion: Postulacion
}

export default function DetallesPostulacion({ postulacion }: DetallesPostulacionProps) {
  const [activeTab, setActiveTab] = useState("detalles")
  // Se ha eliminado el estado expandedDescriptions y la función toggleDescription
  // ya que ya no son necesarios al ocultar las descripciones

  const isFinalized = postulacion.status === "Finalizada" || postulacion.status === "Rechazada"

  const getBadgeStyles = (status: string) => {
    switch (status) {
      case "Activa":
        return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800"
      case "En revisión":
        return "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-300 dark:border-amber-800"
      case "Entrevista":
        return "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-300 dark:border-purple-800"
      case "Prueba técnica":
        return "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-900/20 dark:text-indigo-300 dark:border-indigo-800"
      case "Finalizada":
        return "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-300 dark:border-green-800"
      case "Rechazada":
        return "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700"
    }
  }

  const getResultadoClass = () => {
    if (!postulacion.resultado) return ""
    return postulacion.resultado === "Seleccionado"
      ? "bg-green-50 border-green-200 dark:bg-green-900/10 dark:border-green-800"
      : "bg-gray-50 border-gray-200 dark:bg-gray-800 dark:border-gray-700"
  }

  const getResultadoIcon = () => {
    if (!postulacion.resultado) return null
    return postulacion.resultado === "Seleccionado" ? (
      <CheckCircle2 className="h-10 w-10 text-green-500" />
    ) : (
      <XCircle className="h-10 w-10 text-gray-400" />
    )
  }

  const getIcono = (nombre: string) => {
    switch (nombre) {
      case "Aplicación recibida":
        return <FileText className="h-5 w-5 text-green-500" />
      case "Revisión de CV":
        return <User className="h-5 w-5 text-green-500" />
      case "Prueba técnica":
        return <FileText className="h-5 w-5 text-green-500" />
      case "Entrevista":
        return <MessageSquare className="h-5 w-5 text-green-500" />
      case "Decisión final":
        return postulacion.resultado === "Seleccionado" ? (
          <CheckCircle2 className="h-5 w-5 text-green-500" />
        ) : (
          <XCircle className="h-5 w-5 text-gray-500" />
        )
      default:
        return <FileText className="h-5 w-5 text-green-500" />
    }
  }

  // Renderizado para postulaciones finalizadas o rechazadas
  if (isFinalized) {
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

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-bold">{postulacion.vacante}</h1>
                <Badge variant="outline" className={getBadgeStyles(postulacion.status)}>
                  {postulacion.status}
                </Badge>
              </div>
              <p className="text-muted-foreground">
                Código: {postulacion.codigoVacante} | Postulación: {postulacion.fechaPostulacion}
              </p>
            </div>
          </div>

          {/* Resultado de la postulación */}
          {postulacion.resultado && (
            <div className={`p-6 border rounded-lg mb-6 ${getResultadoClass()}`}>
              <div className="flex flex-col md:flex-row items-center gap-4">
                {getResultadoIcon()}
                <div>
                  <h2 className="text-xl font-bold mb-2">
                    {postulacion.resultado === "Seleccionado"
                      ? "¡Felicidades! Has sido seleccionado"
                      : "Agradecemos tu participación"}
                  </h2>
                  <p className="text-gray-600">
                    {postulacion.resultado === "Seleccionado"
                      ? "Tu perfil y experiencia nos impresionaron y estamos seguros de que serás un gran aporte."
                      : "Valoramos sinceramente tu interés y tiempo dedicados a nuestro proceso de selección. Aunque en esta ocasión seleccionamos otro perfil, te animamos a considerar futuras oportunidades en nuestra organización, pues reconocemos tus cualidades profesionales."}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Timeline horizontal */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Seguimiento de tu postulación</h2>
            <div className="relative overflow-x-auto pb-6 flex justify-center">
              <div className="flex space-x-12 md:space-x-16 lg:space-x-24 max-w-full">
                {postulacion.etapas &&
                  postulacion.etapas.map((etapa, index) => (
                    <div key={etapa.id} className="relative flex flex-col items-center w-32 md:w-48 lg:w-56">
                      {/* Línea horizontal conectora */}
                      {index < postulacion.etapas.length - 1 && (
                        <div className="absolute top-5 left-[70%] w-[calc(100%)] h-0.5 bg-green-500"></div>
                      )}

                      {/* Círculo con icono */}
                      <div className="z-10 flex items-center justify-center w-10 h-10 rounded-full bg-green-100 text-green-500 border-4 border-white dark:border-gray-900 mb-3">
                        {getIcono(etapa.nombre)}
                      </div>

                      {/* Contenido de la etapa */}
                      <div className="text-center">
                        <h3 className="text-base font-semibold">{etapa.nombre}</h3>
                        <span className="text-sm text-gray-500 block mb-2">Fecha: {etapa.fecha}</span>

                        {/* Se han eliminado las descripciones y botones "Ver más" */}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Detalles de la oferta */}
          <div className="border-t pt-6">
            {/* Título con fondo y botón compartir en layout flexible */}
            <div className="flex flex-col md:flex-row justify-between gap-6 mb-6">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg flex-grow">
                <h2 className="text-2xl font-bold">{postulacion.vacante}</h2>
                <div className="flex flex-wrap gap-2 mt-2">
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    {postulacion.modalidad}
                  </Badge>
                  <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                    {postulacion.departamento}
                  </Badge>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    RD$ 20,000 - 25,000
                  </Badge>
                </div>
              </div>

              {/* Contenedor para el botón compartir (oculto) */}
              <div className="md:w-64 flex-shrink-0 hidden">
                <Button variant="outline" className="w-full flex justify-center items-center gap-2">
                  <Share2 className="h-4 w-4" />
                  Compartir
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {/* Columna izquierda: Detalles de la empresa */}
              <div className="md:col-span-2 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center">
                    <Building2 className="h-5 w-5 mr-2 text-gray-500" />
                    Detalles de la empresa
                  </h3>
                  <div className="space-y-2 ml-7">
                    <p className="text-gray-700">
                      <span className="font-medium">Empresa:</span> {postulacion.empresa}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-medium">Ubicación:</span> {postulacion.ubicacion}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-medium">Departamento:</span> {postulacion.departamento}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3 flex items-center">
                    <Calendar className="h-5 w-5 mr-2 text-gray-500" />
                    Fechas importantes
                  </h3>
                  <div className="space-y-2 ml-7">
                    <p className="text-gray-700">
                      <span className="font-medium">Publicación:</span> {postulacion.fechaPostulacion}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-medium">Cierre:</span> {postulacion.fechaCierre}
                    </p>
                    <p className="text-gray-700">
                      <span className="font-medium">Fecha Postulación:</span> {postulacion.fechaPostulacion}
                    </p>
                  </div>
                </div>
              </div>

              {/* Columna derecha: Información de la empresa */}
              <div className="md:col-span-1">
                <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-lg h-full">
                  <h3 className="text-lg font-bold mb-2">Información de la empresa</h3>
                  <div className="flex flex-col items-center mb-4">
                    <div className="bg-gray-200 dark:bg-gray-700 h-16 w-16 flex-shrink-0 rounded mb-2"></div>
                    <h4 className="font-bold">{postulacion.empresa}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Sector Turístico y Tecnológico</p>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
                    {postulacion.empresa} es una cadena líder de hoteles y resorts de lujo en el Caribe, con más de 20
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

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <FileText className="h-5 w-5 mr-2 text-gray-500" />
                  Descripción del puesto
                </h3>
                <p className="text-gray-700 ml-7">{postulacion.descripcion}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <CheckSquare className="h-5 w-5 mr-2 text-gray-500" />
                  Requisitos
                </h3>
                <ul className="list-disc pl-12 space-y-1 text-gray-700">
                  <li>Experiencia mínima de 2 años en posiciones similares</li>
                  <li>Dominio del inglés (nivel avanzado)</li>
                  <li>Conocimientos de sistemas de gestión hotelera</li>
                  <li>Excelentes habilidades de comunicación y servicio al cliente</li>
                  <li>Disponibilidad para trabajar en turnos rotativos</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <ClipboardList className="h-5 w-5 mr-2 text-gray-500" />
                  Responsabilidades
                </h3>
                <ul className="list-disc pl-12 space-y-1 text-gray-700">
                  <li>Gestionar el proceso de check-in y check-out de los huéspedes</li>
                  <li>Proporcionar información sobre los servicios del hotel</li>
                  <li>Resolver consultas y solicitudes de los huéspedes</li>
                  <li>Manejar reservaciones y modificaciones</li>
                  <li>Coordinar con otros departamentos para asegurar la satisfacción del cliente</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <Gift className="h-5 w-5 mr-2 text-gray-500" />
                  Beneficios
                </h3>
                <ul className="list-disc pl-12 space-y-1 text-gray-700">
                  <li>Salario competitivo</li>
                  <li>Seguro médico</li>
                  <li>Bonificaciones por desempeño</li>
                  <li>Oportunidades de crecimiento profesional</li>
                  <li>Descuentos en servicios del hotel</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Renderizado normal para postulaciones no finalizadas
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

      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl font-bold">{postulacion.vacante}</h1>
              <Badge variant="outline" className={getBadgeStyles(postulacion.status)}>
                {postulacion.status}
              </Badge>
            </div>
            <p className="text-muted-foreground">
              Código: {postulacion.codigoVacante} | Postulación: {postulacion.fechaPostulacion}
            </p>
          </div>
        </div>

        <Tabs defaultValue="detalles" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="flex w-[30%] mb-6">
            <TabsTrigger value="detalles" className="flex-1">
              Detalles de la vacante
            </TabsTrigger>
            <TabsTrigger value="seguimiento" className="flex-1">
              Seguimiento
            </TabsTrigger>
          </TabsList>

          <TabsContent value="detalles" className="space-y-6">
            {postulacion.resultado && (
              <div className={`p-6 border rounded-lg mb-6 ${getResultadoClass()}`}>
                <div className="flex flex-col md:flex-row items-center gap-4">
                  {getResultadoIcon()}
                  <div>
                    <h2 className="text-xl font-bold mb-2">
                      {postulacion.resultado === "Seleccionado"
                        ? "¡Felicidades! Has sido seleccionado"
                        : "Agradecemos tu participación"}
                    </h2>
                    <p className="text-gray-600">
                      {postulacion.resultado === "Seleccionado"
                        ? "Tu perfil y experiencia nos impresionaron y estamos seguros de que serás un gran aporte."
                        : "Valoramos sinceramente tu interés y tiempo dedicados a nuestro proceso de selección. Aunque en esta ocasión seleccionamos otro perfil, te animamos a considerar futuras oportunidades en nuestra organización, pues reconocemos tus cualidades profesionales."}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium mb-4">Detalles de la vacante</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-gray-500 mt-0.5" />
                    <span>
                      {postulacion.empresa} - {postulacion.ubicacion}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Calendar className="h-5 w-5 text-gray-500 mt-0.5" />
                    <span>Publicada: {postulacion.fechaPostulacion}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Calendar className="h-5 w-5 text-gray-500 mt-0.5" />
                    <span>Finaliza: {postulacion.fechaCierre}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-4">Condiciones</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <Briefcase className="h-5 w-5 text-gray-500 mt-0.5" />
                    <span>Salario: RD$ 20,000 - 25,000</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="h-5 w-5 text-gray-500 mt-0.5" />
                    <span>Modalidad: {postulacion.modalidad}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <User className="h-5 w-5 text-gray-500 mt-0.5" />
                    <span>Candidatos: 12 de 50</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-4">Acerca del Empleo</h3>
              <p className="text-gray-700">{postulacion.descripcion}</p>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-4">Requisitos</h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>Experiencia mínima de 2 años en posiciones similares</li>
                <li>Dominio del inglés (nivel avanzado)</li>
                <li>Conocimientos de sistemas de gestión hotelera</li>
                <li>Excelentes habilidades de comunicación y servicio al cliente</li>
                <li>Disponibilidad para trabajar en turnos rotativos</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-4">Responsabilidades</h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>Gestionar el proceso de check-in y check-out de los huéspedes</li>
                <li>Proporcionar información sobre los servicios del hotel</li>
                <li>Resolver consultas y solicitudes de los huéspedes</li>
                <li>Manejar reservaciones y modificaciones</li>
                <li>Coordinar con otros departamentos para asegurar la satisfacción del cliente</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-4">Qué Ofrecemos</h3>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li>Salario competitivo</li>
                <li>Seguro médico</li>
                <li>Bonificaciones por desempeño</li>
                <li>Oportunidades de crecimiento profesional</li>
                <li>Descuentos en servicios del hotel</li>
              </ul>
            </div>
          </TabsContent>

          <TabsContent value="seguimiento" className="space-y-6">
            {postulacion.etapas && postulacion.etapas.length > 0 ? (
              <div className="relative overflow-x-auto pb-6 flex justify-center">
                <div className="flex space-x-12 md:space-x-16 lg:space-x-24 max-w-full">
                  {postulacion.etapas.map((etapa, index) => (
                    <div key={etapa.id} className="relative flex flex-col items-center w-32 md:w-48 lg:w-56">
                      {/* Línea horizontal conectora */}
                      {index < postulacion.etapas!.length - 1 && (
                        <div className="absolute top-5 left-[70%] w-[calc(100%)] h-0.5 bg-green-500"></div>
                      )}

                      {/* Círculo con icono */}
                      <div className="z-10 flex items-center justify-center w-10 h-10 rounded-full bg-green-100 text-green-500 border-4 border-white dark:border-gray-900 mb-3">
                        {getIcono(etapa.nombre)}
                      </div>

                      {/* Contenido de la etapa */}
                      <div className="text-center">
                        <h3 className="text-base font-semibold">{etapa.nombre}</h3>
                        <span className="text-sm text-gray-500 block mb-2">Fecha: {etapa.fecha}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p>No hay información de seguimiento disponible.</p>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
