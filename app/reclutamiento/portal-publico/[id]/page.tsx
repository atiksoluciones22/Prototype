"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { ChevronLeft, MapPin, Briefcase, Clock, DollarSign, Calendar, Share2, Bookmark, Send } from "lucide-react"
import { ChevronRight } from "lucide-react" // Importado para el carrusel

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import { Skeleton } from "@/components/ui/skeleton"
// import { PostulacionWizard } from "@/components/reclutamiento/postulacion-wizard"

// Datos de ejemplo - En una aplicación real, estos datos vendrían de una API
const ofertasData = [
  {
    id: "1",
    titulo: "Chef Ejecutivo",
    empresa: "Ho-Tech",
    ubicacion: "Punta Cana",
    departamento: "Cocina",
    modalidad: "Presencial",
    fechaPublicacion: "01/03/2023",
    fechaFinalizacion: "15/04/2023",
    descripcion:
      "Buscamos un Chef Ejecutivo con experiencia en cocina internacional y gestión de equipos para nuestro resort de lujo en Punta Cana.",
    requisitos: [
      "Experiencia mínima de 5 años como Chef Ejecutivo en hoteles de 5 estrellas",
      "Dominio de cocina internacional, especialmente mediterránea y caribeña",
      "Capacidad para liderar equipos de más de 20 personas",
      "Conocimientos de gestión de costos y presupuestos",
      "Dominio del inglés (nivel avanzado)",
    ],
    beneficios: [
      "Salario competitivo",
      "Alojamiento incluido",
      "Seguro médico internacional",
      "Bonificaciones por desempeño",
      "Oportunidades de desarrollo profesional",
    ],
    salario: "$80,000 - $100,000 USD anual",
    responsabilidades: [
      "Supervisar todas las operaciones de cocina del resort",
      "Gestionar un equipo de más de 20 cocineros y personal de cocina",
      "Crear y actualizar menús para los diferentes restaurantes del resort",
      "Asegurar el cumplimiento de los estándares de calidad y seguridad alimentaria",
      "Controlar costos e inventarios de alimentos",
      "Participar en la selección y capacitación del personal de cocina",
    ],
  },
  {
    id: "2",
    titulo: "Especialista en Marketing Turístico",
    empresa: "Ho-Tech",
    ubicacion: "Santo Domingo",
    departamento: "Marketing",
    modalidad: "Híbrido",
    fechaPublicacion: "05/03/2023",
    fechaFinalizacion: "20/04/2023",
    descripcion:
      "Buscamos un especialista en marketing con experiencia en el sector turístico para desarrollar estrategias de promoción de nuestros resorts.",
    requisitos: [
      "Licenciatura en Marketing, Comunicación o áreas afines",
      "Experiencia mínima de 3 años en marketing turístico",
      "Conocimiento avanzado de herramientas de marketing digital",
      "Habilidades de análisis de datos y métricas",
      "Dominio del inglés (nivel avanzado)",
    ],
    beneficios: [
      "Salario competitivo",
      "Horario flexible",
      "Seguro médico",
      "Bonificaciones por objetivos",
      "Descuentos en alojamiento en nuestros resorts",
    ],
    salario: "$45,000 - $60,000 USD anual",
    responsabilidades: [
      "Desarrollar e implementar estrategias de marketing para promocionar los resorts.",
      "Gestionar campañas de publicidad en línea y fuera de línea.",
      "Analizar el rendimiento de las campañas y realizar ajustes según sea necesario.",
      "Crear contenido atractivo para redes sociales y otros canales de marketing.",
      "Colaborar con otros departamentos para garantizar la coherencia de la marca.",
    ],
  },
  {
    id: "3",
    titulo: "Gerente de Operaciones",
    empresa: "Ho-Tech",
    ubicacion: "Punta Cana",
    departamento: "Operaciones",
    modalidad: "Presencial",
    fechaPublicacion: "10/03/2023",
    fechaFinalizacion: "25/04/2023",
    descripcion:
      "Buscamos un Gerente de Operaciones con experiencia en el sector hotelero para supervisar todas las operaciones de nuestro resort.",
    requisitos: [
      "Experiencia mínima de 7 años en gestión hotelera",
      "Maestría en Administración Hotelera o similar (preferible)",
      "Capacidad para gestionar equipos multidisciplinarios",
      "Excelentes habilidades de resolución de problemas",
      "Dominio del inglés y español (nivel nativo)",
    ],
    beneficios: [
      "Salario competitivo",
      "Alojamiento incluido",
      "Seguro médico internacional",
      "Plan de pensiones",
      "Bonificaciones anuales",
    ],
    salario: "$90,000 - $120,000 USD anual",
    responsabilidades: [
      "Supervisar y coordinar todas las operaciones del resort, incluyendo recepción, limpieza, mantenimiento y seguridad.",
      "Gestionar y capacitar al personal del resort.",
      "Asegurar el cumplimiento de los estándares de calidad y servicio al cliente.",
      "Resolver problemas y quejas de los huéspedes de manera oportuna y eficiente.",
      "Elaborar y gestionar el presupuesto operativo del resort.",
    ],
  },
  {
    id: "4",
    titulo: "Desarrollador Web Frontend",
    empresa: "Atik Soluciones",
    ubicacion: "Santo Domingo",
    departamento: "IT",
    modalidad: "Remoto",
    fechaPublicacion: "15/03/2023",
    fechaFinalizacion: "30/04/2023",
    descripcion:
      "Buscamos un desarrollador web frontend con experiencia en React y Next.js para trabajar en proyectos innovadores.",
    requisitos: [
      "Experiencia mínima de 3 años con React.js",
      "Conocimiento de Next.js y TypeScript",
      "Experiencia con sistemas de diseño y componentes",
      "Conocimientos de accesibilidad web",
      "Capacidad para trabajar en equipo remotamente",
    ],
    beneficios: [
      "Salario competitivo",
      "Trabajo 100% remoto",
      "Horario flexible",
      "Equipo de trabajo proporcionado",
      "Oportunidades de crecimiento profesional",
    ],
    salario: "$50,000 - $70,000 USD anual",
    responsabilidades: [
      "Desarrollar interfaces de usuario interactivas y responsivas utilizando React.js y Next.js.",
      "Colaborar con diseñadores y otros desarrolladores para implementar nuevas funcionalidades.",
      "Escribir código limpio, mantenible y bien documentado.",
      "Realizar pruebas unitarias y de integración para garantizar la calidad del código.",
      "Participar en la revisión de código de otros miembros del equipo.",
    ],
  },
  {
    id: "5",
    titulo: "Recepcionista",
    empresa: "Ho-Tech",
    ubicacion: "Punta Cana",
    departamento: "Recepción",
    modalidad: "Presencial",
    fechaPublicacion: "20/03/2023",
    fechaFinalizacion: "05/05/2023",
    descripcion:
      "Buscamos un recepcionista profesional para nuestro hotel de lujo en Punta Cana. El candidato ideal debe tener excelentes habilidades de comunicación, dominio del inglés y experiencia previa en hoteles.",
    requisitos: [
      "Experiencia mínima de 2 años en posiciones similares",
      "Dominio del inglés (nivel avanzado)",
      "Conocimientos de sistemas de gestión hotelera",
      "Excelentes habilidades de comunicación y servicio al cliente",
      "Disponibilidad para trabajar en turnos rotativos",
    ],
    beneficios: [
      "Salario competitivo",
      "Seguro médico",
      "Bonificaciones por desempeño",
      "Oportunidades de crecimiento profesional",
      "Descuentos en servicios del hotel",
    ],
    salario: "$25,000 - $35,000 USD anual",
    responsabilidades: [
      "Recibir a los huéspedes de manera amable y profesional.",
      "Realizar el check-in y check-out de los huéspedes.",
      "Gestionar las reservas y responder a las consultas de los huéspedes.",
      "Proporcionar información sobre los servicios del hotel y las atracciones locales.",
      "Resolver problemas y quejas de los huéspedes de manera eficiente.",
    ],
  },
  {
    id: "6",
    titulo: "Analista de Datos",
    empresa: "Atik Soluciones",
    ubicacion: "Santo Domingo",
    departamento: "IT",
    modalidad: "Híbrido",
    fechaPublicacion: "25/03/2023",
    fechaFinalizacion: "10/05/2023",
    descripcion:
      "Buscamos un analista de datos con experiencia en el sector turístico para analizar tendencias y comportamientos de clientes.",
    requisitos: [
      "Licenciatura en Estadística, Matemáticas o áreas afines",
      "Experiencia con herramientas de análisis de datos (Python, R, SQL)",
      "Conocimiento de visualización de datos (Tableau, Power BI)",
      "Capacidad para comunicar hallazgos de manera efectiva",
      "Experiencia en el sector turístico (preferible)",
    ],
    beneficios: [
      "Salario competitivo",
      "Horario flexible",
      "Seguro médico",
      "Bonificaciones por objetivos",
      "Oportunidades de desarrollo profesional",
    ],
    salario: "$40,000 - $55,000 USD anual",
    responsabilidades: [
      "Recopilar y analizar datos de diversas fuentes para identificar tendencias y patrones.",
      "Desarrollar modelos predictivos para anticipar el comportamiento de los clientes.",
      "Crear informes y visualizaciones de datos para comunicar hallazgos a las partes interesadas.",
      "Colaborar con otros departamentos para mejorar la toma de decisiones basada en datos.",
      "Realizar investigaciones de mercado para identificar nuevas oportunidades de negocio.",
    ],
  },
]

export default function OfertaDetallePage({ params }: { params: { id: string } }) {
  const [oferta, setOferta] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  // const [showApplyDialog, setShowApplyDialog] = useState(false)
  const { toast } = useToast()

  const [currentSimilarPage, setCurrentSimilarPage] = useState(0)
  const [isCarouselAnimating, setIsCarouselAnimating] = useState(false)
  const [slideDirection, setSlideDirection] = useState("next")
  const similarItemsPerPage = 1 // En móvil

  // Simular carga de datos
  useEffect(() => {
    const timer = setTimeout(() => {
      const foundOferta = ofertasData.find((o) => o.id === params.id)
      setOferta(foundOferta || null)
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [params.id])

  const handleShare = () => {
    // En una aplicación real, aquí se implementaría la funcionalidad de compartir
    toast({
      title: "Enlace copiado",
      description: "El enlace de la oferta ha sido copiado al portapapeles.",
    })
  }

  const handleSave = () => {
    // En una aplicación real, aquí se implementaría la funcionalidad de guardar
    toast({
      title: "Oferta guardada",
      description: "La oferta ha sido guardada en tus favoritos.",
    })
  }

  if (isLoading) {
    return (
      <div className="p-6 space-y-6 animate-fadeIn bg-[#F8F9FC] dark:bg-gray-900 min-h-screen">
        <div className="mb-6">
          <Button variant="outline" asChild className="gap-2 px-3">
            <Link href="/reclutamiento/portal-publico">
              <ChevronLeft className="h-5 w-5" />
              Volver
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="pb-3">
                <Skeleton className="h-8 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-4">
                  <Skeleton className="h-6 w-32" />
                  <Skeleton className="h-6 w-32" />
                  <Skeleton className="h-6 w-32" />
                </div>
                <Skeleton className="h-32 w-full" />
              </CardContent>
            </Card>
          </div>
          <div>
            <Card>
              <CardContent className="p-6 space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  if (!oferta) {
    return (
      <div className="p-6 space-y-6 animate-fadeIn bg-[#F8F9FC] dark:bg-gray-900 min-h-screen">
        <div className="mb-6">
          <Button variant="outline" size="sm" className="gap-2 px-3 bg-white" asChild>
            <Link href="/reclutamiento/portal-publico">
              <ChevronLeft className="h-5 w-5" />
              Volver
            </Link>
          </Button>
        </div>

        <Card className="max-w-md mx-auto text-center p-8">
          <div className="mx-auto w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-red-600"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-2">Oferta no encontrada</h2>
          <p className="text-muted-foreground mb-6">
            Lo sentimos, la oferta que estás buscando no existe o ha sido eliminada.
          </p>
          <Button asChild>
            <Link href="/reclutamiento/portal-publico">Ver todas las ofertas</Link>
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6 animate-fadeIn bg-[#F8F9FC] dark:bg-gray-900 min-h-screen">
      <div className="mb-6">
        <Button variant="outline" size="sm" className="gap-2 px-3 bg-white" asChild>
          <Link href="/reclutamiento/portal-publico">
            <ChevronLeft className="h-5 w-5" />
            Volver
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="bg-blue-50 dark:bg-blue-900/20 border-b">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                  <Image src="/placeholder.svg?height=48&width=48" alt={oferta.empresa} width={48} height={48} />
                </div>
                <div>
                  <CardTitle className="text-2xl">{oferta.titulo}</CardTitle>
                  <p className="text-muted-foreground">{oferta.empresa}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="flex flex-wrap gap-4">
                <Badge variant="outline" className="px-3 py-1 flex items-center gap-1 text-sm">
                  <MapPin className="h-3.5 w-3.5 text-blue-600" />
                  {oferta.ubicacion}
                </Badge>
                <Badge variant="outline" className="px-3 py-1 flex items-center gap-1 text-sm">
                  <Briefcase className="h-3.5 w-3.5 text-blue-600" />
                  {oferta.departamento}
                </Badge>
                <Badge variant="outline" className="px-3 py-1 flex items-center gap-1 text-sm">
                  <Clock className="h-3.5 w-3.5 text-blue-600" />
                  {oferta.modalidad}
                </Badge>
                <Badge variant="outline" className="px-3 py-1 flex items-center gap-1 text-sm">
                  <DollarSign className="h-3.5 w-3.5 text-blue-600" />
                  {oferta.salario}
                </Badge>
                <Badge variant="outline" className="px-3 py-1 flex items-center gap-1 text-sm">
                  <Calendar className="h-3.5 w-3.5 text-blue-600" />
                  Publicado: {oferta.fechaPublicacion}
                </Badge>
                <Badge variant="outline" className="px-3 py-1 flex items-center gap-1 text-sm">
                  <Calendar className="h-3.5 w-3.5 text-blue-600" />
                  Finaliza: {oferta.fechaFinalizacion || "30/04/2023"}
                </Badge>
              </div>

              <div className="space-y-8 mt-6">
                <div>
                  <h2 className="text-xl font-bold mb-4">Acerca del Empleo</h2>
                  <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-md">
                    <p>{oferta.descripcion}</p>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-bold mb-4">Requisitos</h2>
                  <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-md">
                    <ul className="space-y-2">
                      {oferta.requisitos.map((requisito: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <span className="text-blue-600 mr-2 mt-1">•</span>
                          <span>{requisito}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-bold mb-4">Responsabilidades</h2>
                  <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-md">
                    <ul className="space-y-2">
                      {(
                        oferta.responsabilidades || [
                          "Supervisar todas las operaciones de cocina del resort",
                          "Gestionar un equipo de más de 20 cocineros y personal de cocina",
                          "Crear y actualizar menús para los diferentes restaurantes del resort",
                          "Asegurar el cumplimiento de los estándares de calidad y seguridad alimentaria",
                          "Controlar costos e inventarios de alimentos",
                          "Participar en la selección y capacitación del personal de cocina",
                        ]
                      ).map((responsabilidad: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <span className="text-blue-600 mr-2 mt-1">•</span>
                          <span>{responsabilidad}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-bold mb-4">Qué Ofrecemos</h2>
                  <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-md">
                    <ul className="space-y-2">
                      {oferta.beneficios.map((beneficio: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <span className="text-blue-600 mr-2 mt-1">•</span>
                          <span>{beneficio}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Ofertas similares</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                {/* Botones de navegación del carrusel */}
                {ofertasData.filter((o) => o.id !== oferta.id && o.departamento === oferta.departamento).length > 1 && (
                  <>
                    <button
                      onClick={() => {
                        if (isCarouselAnimating) return
                        setSlideDirection("prev")
                        setIsCarouselAnimating(true)
                        setTimeout(() => {
                          const similarOffers = ofertasData.filter(
                            (o) => o.id !== oferta.id && o.departamento === oferta.departamento,
                          )
                          const totalPages = Math.ceil(similarOffers.length / similarItemsPerPage)
                          if (currentSimilarPage > 0) {
                            setCurrentSimilarPage(currentSimilarPage - 1)
                          } else {
                            setCurrentSimilarPage(totalPages - 1)
                          }
                          setTimeout(() => setIsCarouselAnimating(false), 300)
                        }, 50)
                      }}
                      className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-1 shadow-md border border-slate-200 hover:bg-slate-50"
                      aria-label="Oferta anterior"
                    >
                      <ChevronLeft className="h-5 w-5 text-blue-600" />
                    </button>
                    <button
                      onClick={() => {
                        if (isCarouselAnimating) return
                        setSlideDirection("next")
                        setIsCarouselAnimating(true)
                        setTimeout(() => {
                          const similarOffers = ofertasData.filter(
                            (o) => o.id !== oferta.id && o.departamento === oferta.departamento,
                          )
                          const totalPages = Math.ceil(similarOffers.length / similarItemsPerPage)
                          if (currentSimilarPage < totalPages - 1) {
                            setCurrentSimilarPage(currentSimilarPage + 1)
                          } else {
                            setCurrentSimilarPage(0)
                          }
                          setTimeout(() => setIsCarouselAnimating(false), 300)
                        }, 50)
                      }}
                      className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-1 shadow-md border border-slate-200 hover:bg-slate-50"
                      aria-label="Siguiente oferta"
                    >
                      <ChevronRight className="h-5 w-5 text-blue-600" />
                    </button>
                  </>
                )}

                {/* Carrusel de ofertas similares */}
                <div className="overflow-hidden px-6">
                  <div
                    className={`transition-transform duration-300 ease-in-out ${
                      isCarouselAnimating
                        ? slideDirection === "next"
                          ? "translate-x-[-100%] opacity-0"
                          : "translate-x-[100%] opacity-0"
                        : "translate-x-0 opacity-100"
                    }`}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {ofertasData
                        .filter((o) => o.id !== oferta.id && o.departamento === oferta.departamento)
                        .slice(
                          currentSimilarPage * similarItemsPerPage,
                          (currentSimilarPage + 1) * similarItemsPerPage * 3,
                        )
                        .map((similarOferta) => (
                          <div
                            key={similarOferta.id}
                            className="bg-white rounded-lg p-4 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                          >
                            <h3 className="font-medium text-slate-800 mb-2">{similarOferta.titulo}</h3>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {similarOferta.ubicacion}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {similarOferta.modalidad}
                              </span>
                            </div>
                            <Button variant="outline" size="sm" className="w-full" asChild>
                              <Link href={`/reclutamiento/portal-publico/${similarOferta.id}`}>Ver detalles</Link>
                            </Button>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>

                {/* Indicadores de página */}
                {ofertasData.filter((o) => o.id !== oferta.id && o.departamento === oferta.departamento).length > 1 && (
                  <div className="flex justify-center mt-4 gap-2">
                    {Array.from({
                      length: Math.ceil(
                        ofertasData.filter((o) => o.id !== oferta.id && o.departamento === oferta.departamento).length /
                          similarItemsPerPage,
                      ),
                    }).map((_, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          if (!isCarouselAnimating) {
                            setCurrentSimilarPage(index)
                          }
                        }}
                        className={`h-2 rounded-full transition-all ${
                          currentSimilarPage === index ? "w-6 bg-blue-600" : "w-2 bg-slate-300"
                        }`}
                        aria-label={`Ir a la página ${index + 1}`}
                        disabled={isCarouselAnimating}
                      />
                    ))}
                  </div>
                )}

                {/* Mensaje cuando no hay ofertas similares */}
                {ofertasData.filter((o) => o.id !== oferta.id && o.departamento === oferta.departamento).length ===
                  0 && <p className="text-center text-muted-foreground py-4">No hay ofertas similares disponibles.</p>}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <Button className="w-full" asChild>
                <Link href={`/reclutamiento/portal-publico/${params.id}/apply`}>
                  <Send className="mr-2 h-4 w-4" />
                  Aplicar ahora
                </Link>
              </Button>
              <Separator />
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={handleShare}>
                  <Share2 className="mr-2 h-4 w-4" />
                  Compartir
                </Button>
                <Button variant="outline" className="flex-1" onClick={handleSave}>
                  <Bookmark className="mr-2 h-4 w-4" />
                  Guardar
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Información de la empresa</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                  <Image src="/placeholder.svg?height=48&width=48" alt={oferta.empresa} width={48} height={48} />
                </div>
                <div>
                  <h3 className="font-bold">{oferta.empresa}</h3>
                  <p className="text-sm text-muted-foreground">Sector Turístico y Tecnológico</p>
                </div>
              </div>
              <p className="text-sm">
                {oferta.empresa === "Ho-Tech"
                  ? "Ho-Tech es una cadena líder de hoteles y resorts de lujo en el Caribe, con más de 20 años de experiencia ofreciendo experiencias inolvidables a nuestros huéspedes."
                  : "Atik Soluciones es una empresa de tecnología especializada en soluciones digitales para el sector turístico y hotelero, con un enfoque en innovación y experiencia de usuario."}
              </p>
              <Button variant="outline" size="sm" className="w-full">
                Ver perfil de la empresa
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Wizard de postulación */}
      {/* <PostulacionWizard
        open={showApplyDialog}
        onOpenChange={setShowApplyDialog}
        puesto={oferta.titulo}
        empresa={oferta.empresa}
      /> */}
    </div>
  )
}
