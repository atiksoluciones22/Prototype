"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Search, MapPin, ChevronLeft, ChevronRight, Clock, Building, UserCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Image from "next/image"

// Datos de ejemplo - En una aplicación real, estos datos vendrían de una API
const ofertasData = [
  {
    id: "1",
    titulo: "Chef Ejecutivo",
    empresa: "Grand Resort & Spa",
    ubicacion: "Punta Cana",
    departamento: "Cocina",
    modalidad: "Presencial",
    fechaPublicacion: "01/03/2025",
    diasRestantes: 2,
    descripcion:
      "Buscamos un Chef Ejecutivo con experiencia en cocina internacional y gestión de equipos para nuestro resort de lujo en Punta Cana",
  },
  {
    id: "2",
    titulo: "Asistente Administrativo",
    empresa: "Ocean Blue Hotel",
    ubicacion: "Punta Cana",
    departamento: "Administración",
    modalidad: "Presencial",
    fechaPublicacion: "05/03/2025",
    diasRestantes: 2,
    descripcion:
      "Buscamos un Asiste Administrativo con experiencia en el sector hotelero para supervisar todas las operaciones de nuestro resort",
  },
  {
    id: "3",
    titulo: "Ayudante de Cocina",
    empresa: "Tropical Paradise Resort",
    ubicacion: "Punta Cana",
    departamento: "Cocina",
    modalidad: "Presencial",
    fechaPublicacion: "10/03/2025",
    diasRestantes: 2,
    descripcion:
      "Buscamos un Ayudante de cocina con experiencia en el sector hotelero para asistir a todas las preparaciones de nuestra cocina",
  },
  {
    id: "4",
    titulo: "Recepcionista",
    empresa: "Sanctuary Cap Cana",
    ubicacion: "Punta Cana",
    departamento: "Recepción",
    modalidad: "Presencial",
    fechaPublicacion: "20/03/2025",
    diasRestantes: 5,
    descripcion:
      "Buscamos un recepcionista profesional para nuestro hotel de lujo en Punta Cana. El candidato ideal debe tener excelentes habilidades de comunicación.",
  },
  {
    id: "5",
    titulo: "Camarero",
    empresa: "Sanctuary Cap Cana",
    ubicacion: "Santo Domingo",
    departamento: "Servicio",
    modalidad: "Presencial",
    fechaPublicacion: "25/02/2025",
    diasRestantes: 3,
    descripcion:
      "Buscamos camarero con experiencia en restaurantes de alta categoría para nuestro hotel en Santo Domingo.",
  },
  {
    id: "6",
    titulo: "Coordinador de Eventos",
    empresa: "Sanctuary Cap Cana",
    ubicacion: "Punta Cana",
    departamento: "Eventos",
    modalidad: "Presencial",
    fechaPublicacion: "01/03/2025",
    diasRestantes: 7,
    descripcion:
      "Buscamos coordinador de eventos con experiencia en organización de bodas y eventos corporativos para nuestro hotel en Punta Cana.",
  },
]

export default function PortalPublicoPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [slideDirection, setSlideDirection] = useState("next")
  const [showAutocomplete, setShowAutocomplete] = useState(false)
  const [filteredOfertas, setFilteredOfertas] = useState(ofertasData)
  const searchRef = useRef<HTMLDivElement>(null)
  const itemsPerPage = 3
  const totalPages = Math.ceil(ofertasData.length / itemsPerPage)

  // Simular carga de datos
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (isAnimating) {
      const timer = setTimeout(() => {
        setIsAnimating(false)
      }, 350)
      return () => clearTimeout(timer)
    }
  }, [isAnimating])

  // Cerrar autocomplete al hacer clic fuera
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowAutocomplete(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  // Filtrar ofertas basado en el término de búsqueda
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredOfertas(ofertasData)
      return
    }

    const lowercaseSearchTerm = searchTerm.toLowerCase()
    const filtered = ofertasData.filter(
      (oferta) =>
        oferta.titulo.toLowerCase().includes(lowercaseSearchTerm) ||
        oferta.empresa.toLowerCase().includes(lowercaseSearchTerm) ||
        oferta.ubicacion.toLowerCase().includes(lowercaseSearchTerm) ||
        oferta.departamento.toLowerCase().includes(lowercaseSearchTerm) ||
        oferta.descripcion.toLowerCase().includes(lowercaseSearchTerm),
    )
    setFilteredOfertas(filtered)
  }, [searchTerm])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setShowAutocomplete(false)

    // Simular redirección a página de resultados de búsqueda
    if (searchTerm.trim() !== "") {
      // En una aplicación real, esto redireccionaría a una página de resultados
      // router.push(`/reclutamiento/portal-publico/busqueda?q=${encodeURIComponent(searchTerm)}`)

      // Para esta demo, simplemente mostramos los resultados filtrados
      setCurrentPage(0)
    }
  }

  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchTerm(value)
    setShowAutocomplete(value.trim().length > 0)
  }

  const handleAutocompleteItemClick = (oferta: (typeof ofertasData)[0]) => {
    // Redirigir a la página de detalles de la oferta
    router.push(`/reclutamiento/portal-publico/${oferta.id}`)
    setShowAutocomplete(false)
  }

  const nextPage = () => {
    if (isAnimating) return
    setSlideDirection("next")
    setIsAnimating(true)
    setTimeout(() => {
      if (currentPage < totalPages - 1) {
        setCurrentPage(currentPage + 1)
      } else {
        setCurrentPage(0)
      }
    }, 50)
  }

  const prevPage = () => {
    if (isAnimating) return
    setSlideDirection("prev")
    setIsAnimating(true)
    setTimeout(() => {
      if (currentPage > 0) {
        setCurrentPage(currentPage - 1)
      } else {
        setCurrentPage(totalPages - 1)
      }
    }, 50)
  }

  // Obtener ofertas para la página actual
  const currentOfertas = filteredOfertas.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage)

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="relative w-full h-[400px]">
        {/* Overlay con gradiente */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/60 to-slate-900/40 z-10" />

        {/* Imagen de fondo */}
        <div className="absolute inset-0">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xzZHLQC42H076XQyhUitGlKwmrANOr.png"
            alt="Profesionales de hotelería"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Header */}
        <div className="absolute top-4 left-0 right-0 z-20 flex items-center justify-between px-6">
          <div className="backdrop-blur-sm bg-slate-800/30 rounded-xl p-3 shadow-lg border border-slate-700/20">
            <div className="flex items-center gap-2  p-3 py-1">
              <div className=" text-white p-2 rounded-lg">
                <Image
                  src="/images/marriot_logo.png"
                  alt="Logo"
                  aria-label="Logo"
                  width={0} 
                  height={0}
                  sizes="100vw"
                  style={{ width: "48px", height: "auto" }}
                  className="w-[24px] h-auto"
                />
              </div>
              <span className="text-xl font-bold text-white">Marriott</span>
            </div>
          </div>
          <Button
            variant="outline"
            className="bg-white/10 hover:bg-white/20 text-white border-white/20 rounded-lg"
            onClick={() => router.push("/reclutamiento/portal-publico/login")}
          >
            <UserCircle className="h-4 w-4 mr-2" />
            Iniciar Sesión
          </Button>
        </div>

        {/* Hero Content */}
        <div className="relative z-20 container mx-auto px-4 flex flex-col items-center justify-center h-full pt-16">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Portal de Empleos</h1>
            <p className="text-xl md:text-2xl mb-8 text-slate-200">
              Encuentra las mejores oportunidades laborales en Hotelería
            </p>

            {/* Search Bar */}
            <div ref={searchRef} className="relative">
              <form
                onSubmit={handleSearch}
                className="bg-white p-2 rounded-lg shadow-lg flex flex-col md:flex-row gap-2"
              >
                <div className="relative flex-grow">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
                  <Input
                    type="search"
                    placeholder="Buscar por puesto o palabra clave"
                    className="pl-10 w-full h-12 border-none focus-visible:ring-0 focus-visible:ring-offset-0"
                    value={searchTerm}
                    onChange={handleSearchInputChange}
                    onFocus={() => {
                      if (searchTerm.trim().length > 0) {
                        setShowAutocomplete(true)
                      }
                    }}
                  />
                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchTerm("")
                        setShowAutocomplete(false)
                      }}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <Button type="submit" className="h-12 px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium">
                  Buscar Empleo
                </Button>
              </form>

              {/* Autocomplete dropdown */}
              {showAutocomplete && filteredOfertas.length > 0 && (
                <div className="absolute z-50 mt-1 w-full bg-white rounded-lg shadow-lg border border-slate-200 max-h-[300px] overflow-y-auto">
                  <ul className="py-2">
                    {filteredOfertas.map((oferta) => (
                      <li key={oferta.id}>
                        <button
                          type="button"
                          className="w-full text-left px-4 py-2 hover:bg-slate-100 flex items-start"
                          onClick={() => handleAutocompleteItemClick(oferta)}
                        >
                          <div>
                            <p className="font-medium text-slate-800">{oferta.titulo}</p>
                            <div className="flex items-center text-sm text-slate-600">
                              <span className="mr-2">{oferta.empresa}</span>
                              <span>•</span>
                              <span className="ml-2">{oferta.ubicacion}</span>
                            </div>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-slate-100 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Estadísticas */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <p className="text-3xl font-bold text-blue-600">1,200+</p>
                <p className="text-slate-600">Empleos disponibles</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <p className="text-3xl font-bold text-blue-600">500+</p>
                <p className="text-slate-600">Ubicaciones</p>
              </div>
              <div className="hidden md:block bg-white rounded-lg p-6 shadow-md">
                <p className="text-3xl font-bold text-blue-600">10k+</p>
                <p className="text-slate-600">Profesionales</p>
              </div>
            </div>

            {/* View All Jobs Button */}
            <div className="flex justify-center">
              <Button
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 w-[300px]"
                onClick={() => {
                  setSearchTerm("")
                  setFilteredOfertas(ofertasData)
                  setCurrentPage(0)
                }}
              >
                Ver todas las ofertas de trabajo
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Jobs Section */}
      <div className="bg-white py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Ofertas destacadas en Hotelería</h2>

          <div className="relative overflow-hidden">
            {/* Previous Button */}
            <button
              onClick={prevPage}
              disabled={isAnimating}
              className="absolute left-5 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-md border border-slate-200 -ml-4 hover:bg-slate-50"
              aria-label="Página anterior"
            >
              <ChevronLeft className="h-6 w-6 text-blue-600" />
            </button>

            {/* Job Cards */}
            <div className="relative overflow-hidden px-8">
              <div
                className={`grid grid-cols-1 md:grid-cols-3 gap-6 p-6 transition-transform duration-300 ease-in-out ${
                  isAnimating
                    ? slideDirection === "next"
                      ? "translate-x-[-100%] opacity-0"
                      : "translate-x-[100%] opacity-0"
                    : "translate-x-0 opacity-100"
                }`}
              >
                {currentOfertas.length > 0 ? (
                  currentOfertas.map((oferta) => (
                    <Card
                      key={oferta.id}
                      className="overflow-hidden hover:shadow-lg transition-all duration-300 border border-slate-200 shadow-sm flex flex-col"
                    >
                      {/* Barra superior azul */}
                      <div className="bg-blue-600 h-1 w-full"></div>

                      <CardContent className="p-6 pt-4 flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-bold text-lg text-slate-800">{oferta.titulo}</h3>
                          <div className="flex items-center text-xs font-medium text-red-600">
                            <Clock className="h-3 w-3 mr-1" />
                            <span>Finaliza {oferta.diasRestantes} días</span>
                          </div>
                        </div>
                        <p className="text-blue-600 font-medium mb-4">{oferta.empresa}</p>

                        <div className="space-y-2 mb-4">
                          <div className="flex items-center text-sm text-slate-600">
                            <MapPin className="h-4 w-4 mr-2 text-slate-400 flex-shrink-0" />
                            <span>{oferta.ubicacion}</span>
                          </div>
                          <div className="flex items-center text-sm text-slate-600">
                            <Building className="h-4 w-4 mr-2 text-slate-400 flex-shrink-0" />
                            <span>{oferta.modalidad}</span>
                          </div>
                        </div>

                        <p className="text-sm text-slate-600 mb-4 line-clamp-3">{oferta.descripcion}</p>
                      </CardContent>
                      <CardFooter className="bg-white p-4 mt-auto">
                        <Button variant="outline" className="w-full text-slate-800 font-medium" asChild>
                          <Link href={`/reclutamiento/portal-publico/${oferta.id}`}>Ver detalles</Link>
                        </Button>
                      </CardFooter>
                    </Card>
                  ))
                ) : (
                  <div className="col-span-3 text-center py-8">
                    <p className="text-slate-600">No se encontraron ofertas que coincidan con tu búsqueda.</p>
                    <Button
                      variant="link"
                      className="mt-2 text-blue-600"
                      onClick={() => {
                        setSearchTerm("")
                        setFilteredOfertas(ofertasData)
                      }}
                    >
                      Ver todas las ofertas
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Next Button */}
            <button
              onClick={nextPage}
              disabled={isAnimating || filteredOfertas.length === 0}
              className="absolute right-5 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-md border border-slate-200 -mr-4 hover:bg-slate-50"
              aria-label="Página siguiente"
            >
              <ChevronRight className="h-6 w-6 text-blue-600" />
            </button>
          </div>

          {/* Pagination Dots */}
          {filteredOfertas.length > 0 && (
            <div className="flex justify-center mt-8 gap-2">
              {Array.from({ length: Math.ceil(filteredOfertas.length / itemsPerPage) }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (!isAnimating) {
                      setCurrentPage(index)
                    }
                  }}
                  className={`h-2 rounded-full transition-all ${
                    currentPage === index ? "w-6 bg-blue-600" : "w-2 bg-slate-300"
                  }`}
                  aria-label={`Ir a la página ${index + 1}`}
                  disabled={isAnimating}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
