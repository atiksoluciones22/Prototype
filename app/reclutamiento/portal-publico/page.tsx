"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Search, MapPin, ChevronLeft, ChevronRight, Clock, Building, UserCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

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
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <svg aria-label="Logo" className="w-[24px]" viewBox="0 0 171 224" xmlns="http://www.w3.org/2000/svg">
                  <g>
                    <path
                      fill="currentColor"
                      d="M79.9,203.82c-0.05,0-0.11,0-0.16,0c-34.33,0-49.97-26.89-49.97-51.88c0-3.95,0.35-8.25,1.06-13.15l0.06-0.39c-6.71-0.82-12.95-2.2-18.45-3.99l-0.02,2.9c-0.2,39.39,16.39,66.14,46.7,75.32c6.67,2.03,13.77,3.05,21.1,3.05c3.58,0,7.14-0.25,10.66-0.72C86.73,211.82,83.03,208.11,79.9,203.82z"
                    ></path>
                    <path
                      fill="currentColor"
                      d="M143.75,131.95c-8.37-19.54-26.77-28.92-45.41-36.14c-3.64-1.41-7.32-2.75-10.97-4.08c-7.65-2.79-14.88-5.42-21.42-8.56C53.18,77.06,44.69,70.24,44.69,56.8c0-0.29,0.01-0.57,0.04-1.06c0.02-0.49,0.05-0.97,0.05-1.48c0-11.88,5.66-22.42,15.54-28.91c2.24-1.48,4.71-2.71,7.32-3.69c-2.58-4.36-5.86-7.63-9.85-9.91c-3.81,1.54-7.42,3.42-10.71,5.67c-12.85,8.74-20.84,24.25-20.84,40.49c0,4.17,0.44,7.86,1.34,11.27c2.32,8.74,7.99,16.73,15.97,22.49c10.02,7.22,22.77,11.59,35.11,15.82c23.73,8.13,46.15,15.81,50.66,42.15c2.09,12.21-0.74,24.98-7.58,34.14c-4.7,6.29-10.99,11.31-18.22,14.75c2.14,4.38,4.67,8.09,7.54,11.01c3.75-1.57,7.34-3.39,10.69-5.52c16.84-10.74,26.9-28.79,26.9-48.26C148.64,147.55,147,139.54,143.75,131.95z"
                    ></path>
                    <g>
                      <path
                        fill="currentColor"
                        d="M10.54,35.56c2.24-5.28,4.84-11.26,6.37-14.43c9-16.54,18.39-16.62,29.35-15.36c21.73,2.49,31.3,20.14,31.3,55.25c0,8.43-0.82,16.41-2.37,23.64c4.15,1.66,8.47,3.26,12.97,4.9c2.53,0.92,5.06,1.87,7.6,2.83c3.63-8.69,5.51-18.55,5.51-28.97C101.27,29.04,81.42,0,42.64,0C27.57,0,13.05,2.21,0,6.07c0.92,9.62,2.8,19.42,4.47,28.8C5.03,37.99,9.3,38.48,10.54,35.56z"
                      ></path>
                      <path
                        fill="currentColor"
                        d="M77.91,109.67c-3.59-1.23-7.2-2.48-10.79-3.8c-5.88,9.64-14.03,15.5-24,15.5c-10.29,0-17.57-4.12-27.5-19c-1.71-2.7-4.68-8.32-7.27-13.34C7.02,86.44,3.11,87.4,3.1,90.3c-0.02,9.95,0.64,18.95,1.86,27.88c10.11,4.59,24.26,7.72,39.7,7.72c16.06,0,28.92-5.46,38.31-14.48C81.29,110.83,79.6,110.25,77.91,109.67z"
                      ></path>
                    </g>
                    <g>
                      <path
                        fill="currentColor"
                        d="M121.62,104.39c1.02-0.2,2.04-0.39,3.12-0.51c10.96-1.26,20.35-1.18,29.35,15.36c1.53,3.16,4.13,9.15,6.37,14.43c1.24,2.92,5.51,2.43,6.07-0.69c1.67-9.38,3.55-19.18,4.47-28.8c-13.05-3.86-27.57-6.07-42.64-6.07c-5.4,0-10.4,0.62-15.07,1.68C116.15,101.2,118.93,102.73,121.62,104.39z"
                      ></path>
                      <path
                        fill="currentColor"
                        d="M162.65,187.13c-2.59,5.02-5.56,10.64-7.27,13.34c-9.93,14.89-17.2,19-27.5,19c-21.32,0-34.44-26.54-34.44-60.35c0-17.9,2.51-31.24,7.83-40.37c-4.17-2.04-8.63-3.84-13.26-5.53c-12.12,11.74-18.28,29.18-18.28,48.29c0,34.18,20.03,62.49,56.6,62.49c15.44,0,29.59-3.13,39.7-7.72c1.22-8.93,1.88-17.93,1.86-27.88C167.89,185.5,163.98,184.55,162.65,187.13z"
                      ></path>
                    </g>
                    <path
                      fill="currentColor"
                      d="M117.46,52.56l-0.48,4.74c3.59-0.61,7.37-0.95,11.38-0.95c2.67,0,5.31,0.09,7.94,0.23l-0.47-3.9c-2.04-17.26-10.29-30.13-24.52-38.23C103,9.71,92.55,7.1,81.88,7.1c-1.7,0-3.38,0.08-5.06,0.2c5.16,3.44,9.54,7.67,13.17,12.47c14.52,2.61,27.74,12.55,27.74,28.94C117.73,49.91,117.6,51.13,117.46,52.56z"
                    ></path>
                  </g>
                </svg>
              </div>
              <span className="text-xl font-bold text-white">Sanctuary Cap Cana</span>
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
