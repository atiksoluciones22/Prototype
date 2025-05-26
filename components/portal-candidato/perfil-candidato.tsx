"use client"

import { useState } from "react"
import { Languages, Edit, Save, X, Plus, Trash2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { toast } from "@/components/ui/use-toast"

export default function PerfilCandidato() {
  const [editMode, setEditMode] = useState(false)
  const [activeTab, setActiveTab] = useState("personal")
  const [formChanged, setFormChanged] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Actualizar el estado de experiencias para reflejar el sector hotelero
  const [experiencias, setExperiencias] = useState([
    {
      id: 1,
      empresa: "Hotel Playa Dorada Resort & Spa",
      puesto: "Supervisor de Recepción",
      fechaInicio: "2022-01-15",
      fechaFin: "2023-12-31",
      salario: "65000",
      responsabilidades:
        "Supervisión del personal de recepción. Gestión de reservas y check-in/check-out de huéspedes. Resolución de incidencias y atención personalizada a clientes VIP.",
      pais: "República Dominicana",
      ciudad: "Puerto Plata",
      direccionWeb: "https://playadoradaresort.com",
      razonSalida: "Búsqueda de nuevos desafíos profesionales",
    },
    {
      id: 2,
      empresa: "Caribbean Luxury Hotels",
      puesto: "Recepcionista",
      fechaInicio: "2019-03-10",
      fechaFin: "2021-12-15",
      salario: "45000",
      responsabilidades:
        "Atención al cliente y gestión de reservas. Manejo de sistema de gestión hotelera. Coordinación con departamentos de limpieza y restauración para garantizar la satisfacción del huésped.",
      pais: "República Dominicana",
      ciudad: "Punta Cana",
      direccionWeb: "https://caribbeanluxuryhotels.com",
      razonSalida: "Crecimiento profesional",
    },
  ])

  // Actualizar el estado de educación para reflejar formación en hotelería
  const [educacion, setEducacion] = useState([
    {
      id: 1,
      titulo: "Licenciatura en Gestión Hotelera",
      institucion: "Universidad Autónoma de Santo Domingo",
      fechaInicio: "2014-09-01",
      fechaFin: "2018-06-30",
      pais: "República Dominicana",
      ciudad: "Santo Domingo",
    },
    {
      id: 2,
      titulo: "Diplomado en Administración de Empresas Turísticas",
      institucion: "Instituto de Turismo y Hotelería",
      fechaInicio: "2019-01-15",
      fechaFin: "2020-12-20",
      pais: "República Dominicana",
      ciudad: "Santo Domingo",
    },
  ])

  // Actualizar el estado de habilidades para reflejar habilidades del sector hotelero
  const [habilidades, setHabilidades] = useState([
    // Soft skills existentes
    "Atención al cliente",
    "Gestión de reservas",
    "Sistemas de gestión hotelera",
    "Resolución de conflictos",
    "Organización de eventos",
    "Protocolo y etiqueta",
    "Facturación",
    "Ventas",
    "Gestión de equipos",
    "Conocimiento de estándares de calidad hotelera",
    "Comunicación Efectiva",
    "Liderazgo",
    "Trabajo en Equipo",
    // Hard skills (tecnológicas)
    "G-Suite",
    "Excel avanzado",
    "MsProject",
    "Google Sheet",
    "Google calendar",
  ])

  // Estado para manejar idiomas
  const [idiomas, setIdiomas] = useState([
    { id: 1, idioma: "Español", nivel: "Nativo" },
    { id: 2, idioma: "Inglés", nivel: "Avanzado" },
    { id: 3, idioma: "Francés", nivel: "Básico" },
  ])
  const [nuevoIdioma, setNuevoIdioma] = useState({ idioma: "", nivel: "" })

  // Actualizar el estado de referencias para reflejar contactos del sector hotelero
  const [referencias, setReferencias] = useState([
    {
      id: 1,
      nombre: "María Rodríguez",
      telefono: "+1 809-555-6789",
      email: "maria.rodriguez@hotelplaya.com",
      tipoReferencia: "Profesional",
      profesion: "Gerente de Operaciones Hoteleras",
    },
    {
      id: 2,
      nombre: "Carlos Méndez",
      telefono: "+1 809-555-4321",
      email: "carlos.mendez@caribbeanhotels.com",
      tipoReferencia: "Profesional",
      profesion: "Director de Alimentos y Bebidas",
    },
  ])

  // Actualizar datos personales para reflejar profesión hotelera
  const [datosPersonales, setDatosPersonales] = useState({
    nombre: "Juan",
    apellidos: "Pérez González",
    fechaNacimiento: "1990-05-15",
    sexo: "Masculino",
    estadoCivil: "Soltero",
    nacionalidad: "Dominicana",
    tipoDocumento: "Cédula",
    numeroDocumento: "00112233445",
    cantidadHijos: "0",
    telefono: "",
    celular: "+1 809-555-1234",
    email: "juan.perez@example.com",
    profesion: "Profesional de Hotelería y Turismo",
  })

  // Estado para dirección
  const [direccion, setDireccion] = useState({
    provincia: "Santo Domingo",
    municipio: "Distrito Nacional",
    distrito: "Zona Colonial",
    seccion: "Centro de la ciudad",
    sector: "Ciudad Colonial",
    domicilio: "Calle Las Mercedes #25, Apto 3B",
  })

  const [nuevaHabilidad, setNuevaHabilidad] = useState("")

  // Función para añadir nueva experiencia
  const agregarExperiencia = () => {
    const nuevaExperiencia = {
      id: Date.now(),
      empresa: "",
      puesto: "",
      fechaInicio: "",
      fechaFin: "",
      salario: "",
      responsabilidades: "",
      pais: "República Dominicana",
      ciudad: "",
      direccionWeb: "",
      razonSalida: "",
    }
    setExperiencias([...experiencias, nuevaExperiencia])
    setFormChanged(true)
  }

  // Función para eliminar experiencia
  const eliminarExperiencia = (id) => {
    setExperiencias(experiencias.filter((exp) => exp.id !== id))
    setFormChanged(true)
  }

  // Función para actualizar experiencia
  const actualizarExperiencia = (id, campo, valor) => {
    setExperiencias(experiencias.map((exp) => (exp.id === id ? { ...exp, [campo]: valor } : exp)))
    setFormChanged(true)
  }

  // Función para añadir nueva educación
  const agregarEducacion = () => {
    const nuevaEducacion = {
      id: Date.now(),
      titulo: "",
      institucion: "",
      fechaInicio: "",
      fechaFin: "",
      pais: "República Dominicana",
      ciudad: "",
    }
    setEducacion([...educacion, nuevaEducacion])
    setFormChanged(true)
  }

  // Función para eliminar educación
  const eliminarEducacion = (id) => {
    setEducacion(educacion.filter((edu) => edu.id !== id))
    setFormChanged(true)
  }

  // Función para actualizar educación
  const actualizarEducacion = (id, campo, valor) => {
    setEducacion(educacion.map((edu) => (edu.id === id ? { ...edu, [campo]: valor } : edu)))
    setFormChanged(true)
  }

  // Función para añadir nueva habilidad
  const agregarHabilidad = () => {
    if (nuevaHabilidad.trim() && !habilidades.includes(nuevaHabilidad.trim())) {
      setHabilidades([...habilidades, nuevaHabilidad.trim()])
      setNuevaHabilidad("")
      setFormChanged(true)
    }
  }

  // Función para eliminar habilidad
  const eliminarHabilidad = (habilidad) => {
    setHabilidades(habilidades.filter((h) => h !== habilidad))
    setFormChanged(true)
  }

  // Función para añadir nuevo idioma
  const agregarIdioma = () => {
    if (nuevoIdioma.idioma && nuevoIdioma.nivel) {
      setIdiomas([...idiomas, { id: Date.now(), ...nuevoIdioma }])
      setNuevoIdioma({ idioma: "", nivel: "" })
      setFormChanged(true)
    }
  }

  // Función para eliminar idioma
  const eliminarIdioma = (id) => {
    setIdiomas(idiomas.filter((i) => i.id !== id))
    setFormChanged(true)
  }

  // Función para añadir nueva referencia
  const agregarReferencia = () => {
    const nuevaReferencia = {
      id: Date.now(),
      nombre: "",
      telefono: "",
      email: "",
      tipoReferencia: "Profesional",
      profesion: "",
    }
    setReferencias([...referencias, nuevaReferencia])
    setFormChanged(true)
  }

  // Función para eliminar referencia
  const eliminarReferencia = (id) => {
    setReferencias(referencias.filter((ref) => ref.id !== id))
    setFormChanged(true)
  }

  // Función para actualizar referencia
  const actualizarReferencia = (id, campo, valor) => {
    setReferencias(referencias.map((ref) => (ref.id === id ? { ...ref, [campo]: valor } : ref)))
    setFormChanged(true)
  }

  // Función para actualizar datos personales
  const actualizarDatosPersonales = (campo, valor) => {
    setDatosPersonales({ ...datosPersonales, [campo]: valor })
    setFormChanged(true)
  }

  // Función para actualizar dirección
  const actualizarDireccion = (campo, valor) => {
    setDireccion({ ...direccion, [campo]: valor })
    setFormChanged(true)
  }

  // Función para guardar cambios
  const guardarCambios = () => {
    setIsSubmitting(true)

    // Simulación de guardado
    setTimeout(() => {
      setIsSubmitting(false)
      setEditMode(false)
      setFormChanged(false)
      toast({
        title: "Cambios guardados",
        description: "Tu perfil ha sido actualizado correctamente.",
        duration: 3000,
      })
    }, 1000)
  }

  // Función para cancelar cambios
  const cancelarCambios = () => {
    if (formChanged) {
      if (confirm("¿Estás seguro de cancelar? Se perderán todos los cambios no guardados.")) {
        setEditMode(false)
        setFormChanged(false)
      }
    } else {
      setEditMode(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h1 className="text-2xl font-bold">Mi Perfil</h1>
          <div className="flex gap-2">
            {editMode ? (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={cancelarCambios}
                  className="flex items-center gap-2"
                  disabled={isSubmitting}
                >
                  <X className="h-4 w-4" />
                  <span>Cancelar</span>
                </Button>
                <Button size="sm" onClick={guardarCambios} className="flex items-center gap-2" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin mr-2">⏳</span>
                      <span>Guardando...</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      <span>Guardar cambios</span>
                    </>
                  )}
                </Button>
              </>
            ) : (
              <Button size="sm" onClick={() => setEditMode(true)} className="flex items-center gap-2">
                <Edit className="h-4 w-4" />
                <span>Editar perfil</span>
              </Button>
            )}
          </div>
        </div>

        {formChanged && editMode && (
          <Alert className="mb-6 bg-amber-50 border-amber-200">
            <AlertCircle className="h-4 w-4 text-amber-600" />
            <AlertDescription className="text-amber-600">
              Tienes cambios sin guardar. Asegúrate de guardar antes de salir de esta página.
            </AlertDescription>
          </Alert>
        )}

        <div>
          <Tabs defaultValue="personal" className="w-full" onValueChange={setActiveTab} value={activeTab}>
            <TabsList className="grid grid-cols-6 mb-6">
              <TabsTrigger value="personal">Información Personal</TabsTrigger>
              <TabsTrigger value="direccion">Dirección</TabsTrigger>
              <TabsTrigger value="experiencia">Experiencia</TabsTrigger>
              <TabsTrigger value="habilidades">Habilidades</TabsTrigger>
              <TabsTrigger value="educacion">Educación</TabsTrigger>
              <TabsTrigger value="referencias">Referencias</TabsTrigger>
            </TabsList>

            {/* Pestaña de Información Personal */}
            <TabsContent value="personal" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Información Personal</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nombre" className="items-center gap-1">
                        Nombre <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="nombre"
                        value={datosPersonales.nombre}
                        onChange={(e) => actualizarDatosPersonales("nombre", e.target.value)}
                        disabled={!editMode}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="apellidos" className="items-center gap-1">
                        Apellidos <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="apellidos"
                        value={datosPersonales.apellidos}
                        onChange={(e) => actualizarDatosPersonales("apellidos", e.target.value)}
                        disabled={!editMode}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fechaNacimiento" className="items-center gap-1">
                        Fecha de Nacimiento <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="fechaNacimiento"
                        type="date"
                        value={datosPersonales.fechaNacimiento}
                        onChange={(e) => actualizarDatosPersonales("fechaNacimiento", e.target.value)}
                        disabled={!editMode}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="sexo">Sexo</Label>
                      <Select
                        value={datosPersonales.sexo}
                        onValueChange={(value) => actualizarDatosPersonales("sexo", value)}
                        disabled={!editMode}
                      >
                        <SelectTrigger id="sexo">
                          <SelectValue placeholder="Seleccionar sexo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Masculino">Masculino</SelectItem>
                          <SelectItem value="Femenino">Femenino</SelectItem>
                          <SelectItem value="Otro">Otro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="estadoCivil">Estado Civil</Label>
                      <Select
                        value={datosPersonales.estadoCivil}
                        onValueChange={(value) => actualizarDatosPersonales("estadoCivil", value)}
                        disabled={!editMode}
                      >
                        <SelectTrigger id="estadoCivil">
                          <SelectValue placeholder="Seleccionar estado civil" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Soltero">Soltero</SelectItem>
                          <SelectItem value="Casado">Casado</SelectItem>
                          <SelectItem value="Divorciado">Divorciado</SelectItem>
                          <SelectItem value="Viudo">Viudo</SelectItem>
                          <SelectItem value="Unión libre">Unión libre</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="nacionalidad">Nacionalidad</Label>
                      <Select
                        value={datosPersonales.nacionalidad}
                        onValueChange={(value) => actualizarDatosPersonales("nacionalidad", value)}
                        disabled={!editMode}
                      >
                        <SelectTrigger id="nacionalidad">
                          <SelectValue placeholder="Seleccionar nacionalidad" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Dominicana">Dominicana</SelectItem>
                          <SelectItem value="Estadounidense">Estadounidense</SelectItem>
                          <SelectItem value="Española">Española</SelectItem>
                          <SelectItem value="Otra">Otra</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="tipoDocumento">Tipo de Documento</Label>
                      <Select
                        value={datosPersonales.tipoDocumento}
                        onValueChange={(value) => actualizarDatosPersonales("tipoDocumento", value)}
                        disabled={!editMode}
                      >
                        <SelectTrigger id="tipoDocumento">
                          <SelectValue placeholder="Seleccionar tipo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Cédula">Cédula</SelectItem>
                          <SelectItem value="Pasaporte">Pasaporte</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="numeroDocumento" className="items-center gap-1">
                        Número de Documento <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="numeroDocumento"
                        value={datosPersonales.numeroDocumento}
                        onChange={(e) => actualizarDatosPersonales("numeroDocumento", e.target.value)}
                        disabled={!editMode}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cantidadHijos">Cantidad de Hijos</Label>
                      <Input
                        id="cantidadHijos"
                        type="number"
                        min="0"
                        value={datosPersonales.cantidadHijos}
                        onChange={(e) => actualizarDatosPersonales("cantidadHijos", e.target.value)}
                        disabled={!editMode}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="telefono">Teléfono</Label>
                      <Input
                        id="telefono"
                        value={datosPersonales.telefono}
                        onChange={(e) => actualizarDatosPersonales("telefono", e.target.value)}
                        disabled={!editMode}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="celular" className="items-center gap-1">
                        Celular <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="celular"
                        value={datosPersonales.celular}
                        onChange={(e) => actualizarDatosPersonales("celular", e.target.value)}
                        disabled={!editMode}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="items-center gap-1">
                        Correo Electrónico <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={datosPersonales.email}
                        onChange={(e) => actualizarDatosPersonales("email", e.target.value)}
                        disabled={!editMode}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="profesion">Profesión</Label>
                      <Input
                        id="profesion"
                        value={datosPersonales.profesion}
                        onChange={(e) => actualizarDatosPersonales("profesion", e.target.value)}
                        disabled={!editMode}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Habilidades e Idiomas</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label className="mb-2 block">Habilidades técnicas</Label>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {habilidades.map((habilidad, index) => (
                          <Badge key={index} variant="secondary" className="px-3 py-1">
                            {habilidad}
                            {editMode && (
                              <button
                                className="ml-2 text-gray-500 hover:text-gray-700"
                                onClick={() => eliminarHabilidad(habilidad)}
                                type="button"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            )}
                          </Badge>
                        ))}
                      </div>
                      {editMode && (
                        <div className="flex gap-2 mt-2">
                          <Input
                            placeholder="Nueva habilidad"
                            value={nuevaHabilidad}
                            onChange={(e) => setNuevaHabilidad(e.target.value)}
                          />
                          <Button type="button" onClick={agregarHabilidad} disabled={!nuevaHabilidad.trim()}>
                            <Plus className="h-4 w-4 mr-1" />
                            Añadir
                          </Button>
                        </div>
                      )}
                    </div>

                    <div>
                      <Label className="mb-2 block">Idiomas</Label>
                      <div className="space-y-3">
                        {idiomas.map((idioma) => (
                          <div key={idioma.id} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Languages className="h-5 w-5 text-blue-600" />
                              <span>{idioma.idioma}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              {editMode ? (
                                <Select
                                  value={idioma.nivel}
                                  onValueChange={(value) => {
                                    setIdiomas(idiomas.map((i) => (i.id === idioma.id ? { ...i, nivel: value } : i)))
                                    setFormChanged(true)
                                  }}
                                >
                                  <SelectTrigger className="w-32">
                                    <SelectValue placeholder="Nivel" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Básico">Básico</SelectItem>
                                    <SelectItem value="Intermedio">Intermedio</SelectItem>
                                    <SelectItem value="Avanzado">Avanzado</SelectItem>
                                    <SelectItem value="Nativo">Nativo</SelectItem>
                                  </SelectContent>
                                </Select>
                              ) : (
                                <Badge variant="outline">{idioma.nivel}</Badge>
                              )}
                              {editMode && (
                                <Button variant="ghost" size="sm" onClick={() => eliminarIdioma(idioma.id)}>
                                  <Trash2 className="h-4 w-4 text-red-500" />
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                      {editMode && (
                        <div className="mt-4 grid grid-cols-3 gap-2">
                          <div className="col-span-2">
                            <Input
                              placeholder="Nuevo idioma"
                              value={nuevoIdioma.idioma}
                              onChange={(e) => setNuevoIdioma({ ...nuevoIdioma, idioma: e.target.value })}
                            />
                          </div>
                          <Select
                            value={nuevoIdioma.nivel}
                            onValueChange={(value) => setNuevoIdioma({ ...nuevoIdioma, nivel: value })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Nivel" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Básico">Básico</SelectItem>
                              <SelectItem value="Intermedio">Intermedio</SelectItem>
                              <SelectItem value="Avanzado">Avanzado</SelectItem>
                              <SelectItem value="Nativo">Nativo</SelectItem>
                            </SelectContent>
                          </Select>
                          <Button
                            className="mt-2 col-span-3"
                            onClick={agregarIdioma}
                            disabled={!nuevoIdioma.idioma || !nuevoIdioma.nivel}
                          >
                            <Plus className="h-4 w-4 mr-1" />
                            Añadir idioma
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Pestaña de Dirección */}
            <TabsContent value="direccion" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Dirección de Residencia</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="provincia">Provincia</Label>
                      <Select
                        value={direccion.provincia}
                        onValueChange={(value) => actualizarDireccion("provincia", value)}
                        disabled={!editMode}
                      >
                        <SelectTrigger id="provincia">
                          <SelectValue placeholder="Seleccione una provincia" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Santo Domingo">Santo Domingo</SelectItem>
                          <SelectItem value="Santiago">Santiago</SelectItem>
                          <SelectItem value="La Vega">La Vega</SelectItem>
                          <SelectItem value="Puerto Plata">Puerto Plata</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="municipio">Municipio</Label>
                      <Select
                        value={direccion.municipio}
                        onValueChange={(value) => actualizarDireccion("municipio", value)}
                        disabled={!editMode}
                      >
                        <SelectTrigger id="municipio">
                          <SelectValue placeholder="Seleccione un municipio" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Distrito Nacional">Distrito Nacional</SelectItem>
                          <SelectItem value="Santo Domingo Este">Santo Domingo Este</SelectItem>
                          <SelectItem value="Santo Domingo Norte">Santo Domingo Norte</SelectItem>
                          <SelectItem value="Santo Domingo Oeste">Santo Domingo Oeste</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="distrito">Distrito</Label>
                      <Select
                        value={direccion.distrito}
                        onValueChange={(value) => actualizarDireccion("distrito", value)}
                        disabled={!editMode}
                      >
                        <SelectTrigger id="distrito">
                          <SelectValue placeholder="Seleccione un distrito" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Zona Colonial">Zona Colonial</SelectItem>
                          <SelectItem value="Gazcue">Gazcue</SelectItem>
                          <SelectItem value="Piantini">Piantini</SelectItem>
                          <SelectItem value="Naco">Naco</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="seccion">Sección</Label>
                      <Select
                        value={direccion.seccion}
                        onValueChange={(value) => actualizarDireccion("seccion", value)}
                        disabled={!editMode}
                      >
                        <SelectTrigger id="seccion">
                          <SelectValue placeholder="Seleccione una sección" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Centro de la ciudad">Centro de la ciudad</SelectItem>
                          <SelectItem value="Norte">Norte</SelectItem>
                          <SelectItem value="Sur">Sur</SelectItem>
                          <SelectItem value="Este">Este</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="sector">Sector</Label>
                      <Select
                        value={direccion.sector}
                        onValueChange={(value) => actualizarDireccion("sector", value)}
                        disabled={!editMode}
                      >
                        <SelectTrigger id="sector">
                          <SelectValue placeholder="Seleccione un sector" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Ciudad Colonial">Ciudad Colonial</SelectItem>
                          <SelectItem value="Bella Vista">Bella Vista</SelectItem>
                          <SelectItem value="Evaristo Morales">Evaristo Morales</SelectItem>
                          <SelectItem value="Mirador Norte">Mirador Norte</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2 md:col-span-3">
                      <Label htmlFor="domicilio">Domicilio</Label>
                      <Input
                        id="domicilio"
                        value={direccion.domicilio}
                        onChange={(e) => actualizarDireccion("domicilio", e.target.value)}
                        disabled={!editMode}
                        placeholder="Calle, número, apartamento, etc."
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Pestaña de Experiencia */}
            <TabsContent value="experiencia" className="space-y-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">Experiencia Laboral</CardTitle>
                  {editMode && (
                    <Button size="sm" onClick={agregarExperiencia}>
                      <Plus className="h-4 w-4 mr-1" />
                      Añadir experiencia
                    </Button>
                  )}
                </CardHeader>
                <CardContent className="space-y-6">
                  {experiencias.map((exp) => (
                    <div key={exp.id} className="border rounded-md p-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor={`empresa-${exp.id}`}>Empresa</Label>
                          <Input
                            id={`empresa-${exp.id}`}
                            value={exp.empresa}
                            onChange={(e) => actualizarExperiencia(exp.id, "empresa", e.target.value)}
                            disabled={!editMode}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`fechaInicio-${exp.id}`}>Fecha de inicio</Label>
                          <Input
                            id={`fechaInicio-${exp.id}`}
                            type="date"
                            value={exp.fechaInicio}
                            onChange={(e) => actualizarExperiencia(exp.id, "fechaInicio", e.target.value)}
                            disabled={!editMode}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`fechaFin-${exp.id}`}>Fecha de salida</Label>
                          <Input
                            id={`fechaFin-${exp.id}`}
                            type="date"
                            value={exp.fechaFin}
                            onChange={(e) => actualizarExperiencia(exp.id, "fechaFin", e.target.value)}
                            disabled={!editMode}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`puesto-${exp.id}`}>Puesto</Label>
                          <Input
                            id={`puesto-${exp.id}`}
                            value={exp.puesto}
                            onChange={(e) => actualizarExperiencia(exp.id, "puesto", e.target.value)}
                            disabled={!editMode}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`salario-${exp.id}`}>Salario</Label>
                          <Input
                            id={`salario-${exp.id}`}
                            type="number"
                            value={exp.salario}
                            onChange={(e) => actualizarExperiencia(exp.id, "salario", e.target.value)}
                            disabled={!editMode}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`pais-${exp.id}`}>País</Label>
                          <Select
                            value={exp.pais}
                            onChange={(value) => actualizarExperiencia(exp.id, "pais", value)}
                            disabled={!editMode}
                          >
                            <SelectTrigger id={`pais-${exp.id}`}>
                              <SelectValue placeholder="Seleccionar país" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="República Dominicana">República Dominicana</SelectItem>
                              <SelectItem value="Estados Unidos">Estados Unidos</SelectItem>
                              <SelectItem value="España">España</SelectItem>
                              <SelectItem value="Otro">Otro</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`ciudad-${exp.id}`}>Ciudad</Label>
                          <Input
                            id={`ciudad-${exp.id}`}
                            value={exp.ciudad}
                            onChange={(e) => actualizarExperiencia(exp.id, "ciudad", e.target.value)}
                            disabled={!editMode}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`direccionWeb-${exp.id}`}>Dirección web</Label>
                          <Input
                            id={`direccionWeb-${exp.id}`}
                            value={exp.direccionWeb}
                            onChange={(e) => actualizarExperiencia(exp.id, "direccionWeb", e.target.value)}
                            disabled={!editMode}
                          />
                        </div>

                        <div className="space-y-2 md:col-span-3">
                          <Label htmlFor={`responsabilidades-${exp.id}`}>Responsabilidades</Label>
                          <Textarea
                            id={`responsabilidades-${exp.id}`}
                            value={exp.responsabilidades}
                            onChange={(e) => actualizarExperiencia(exp.id, "responsabilidades", e.target.value)}
                            disabled={!editMode}
                            rows={3}
                          />
                        </div>

                        <div className="space-y-2 md:col-span-3">
                          <Label htmlFor={`razonSalida-${exp.id}`}>Razón de salida</Label>
                          <Textarea
                            id={`razonSalida-${exp.id}`}
                            value={exp.razonSalida}
                            onChange={(e) => actualizarExperiencia(exp.id, "razonSalida", e.target.value)}
                            disabled={!editMode}
                            rows={2}
                          />
                        </div>
                      </div>

                      {editMode && (
                        <div className="flex justify-end mt-4">
                          <Button variant="destructive" size="sm" onClick={() => eliminarExperiencia(exp.id)}>
                            <Trash2 className="h-4 w-4 mr-1" />
                            Eliminar experiencia
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Pestaña de Habilidades */}
            <TabsContent value="habilidades" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Habilidades</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-base font-medium mb-3">Idiomas</h3>
                      <div className="flex flex-wrap gap-2">
                        <Badge className="bg-blue-100 hover:bg-blue-200 text-blue-700 border-0 py-1.5 px-3">
                          Inglés Avanzado
                          {editMode && (
                            <button
                              className="ml-1.5 text-blue-700 hover:text-blue-900"
                              onClick={() => {
                                // Eliminar idioma lógica
                                const updatedIdiomas = idiomas.filter(
                                  (idioma) => idioma.idioma !== "Inglés" || idioma.nivel !== "Avanzado",
                                )
                                setIdiomas(updatedIdiomas)
                                setFormChanged(true)
                              }}
                            >
                              <X className="h-3 w-3" />
                            </button>
                          )}
                        </Badge>
                        <Badge className="bg-blue-100 hover:bg-blue-200 text-blue-700 border-0 py-1.5 px-3">
                          Español Avanzado
                          {editMode && (
                            <button
                              className="ml-1.5 text-blue-700 hover:text-blue-900"
                              onClick={() => {
                                const updatedIdiomas = idiomas.filter(
                                  (idioma) => idioma.idioma !== "Español" || idioma.nivel !== "Avanzado",
                                )
                                setIdiomas(updatedIdiomas)
                                setFormChanged(true)
                              }}
                            >
                              <X className="h-3 w-3" />
                            </button>
                          )}
                        </Badge>
                        <Badge className="bg-blue-100 hover:bg-blue-200 text-blue-700 border-0 py-1.5 px-3">
                          Alemán intermedio
                          {editMode && (
                            <button
                              className="ml-1.5 text-blue-700 hover:text-blue-900"
                              onClick={() => {
                                const updatedIdiomas = idiomas.filter(
                                  (idioma) => idioma.idioma !== "Alemán" || idioma.nivel !== "Intermedio",
                                )
                                setIdiomas(updatedIdiomas)
                                setFormChanged(true)
                              }}
                            >
                              <X className="h-3 w-3" />
                            </button>
                          )}
                        </Badge>
                      </div>
                      {editMode && (
                        <div className="flex gap-2 mt-4">
                          <Input
                            placeholder="Nuevo idioma"
                            value={nuevoIdioma.idioma}
                            onChange={(e) => setNuevoIdioma({ ...nuevoIdioma, idioma: e.target.value })}
                          />
                          <Select
                            value={nuevoIdioma.nivel}
                            onValueChange={(value) => setNuevoIdioma({ ...nuevoIdioma, nivel: value })}
                          >
                            <SelectTrigger className="w-[180px]">
                              <SelectValue placeholder="Nivel" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Básico">Básico</SelectItem>
                              <SelectItem value="Intermedio">Intermedio</SelectItem>
                              <SelectItem value="Avanzado">Avanzado</SelectItem>
                              <SelectItem value="Nativo">Nativo</SelectItem>
                            </SelectContent>
                          </Select>
                          <Button
                            type="button"
                            onClick={agregarIdioma}
                            disabled={!nuevoIdioma.idioma || !nuevoIdioma.nivel}
                          >
                            <Plus className="h-4 w-4 mr-1" /> Añadir
                          </Button>
                        </div>
                      )}
                    </div>

                    <div>
                      <h3 className="text-base font-medium mb-3">Habilidades (Soft-Skills)</h3>
                      <div className="flex flex-wrap gap-2">
                        {habilidades
                          .filter(
                            (h) =>
                              !h.includes("Excel") &&
                              !h.includes("Google") &&
                              !h.includes("MS") &&
                              !h.includes("G-Suite"),
                          )
                          .map((habilidad, index) => (
                            <Badge
                              key={index}
                              className="bg-blue-100 hover:bg-blue-200 text-blue-700 border-0 py-1.5 px-3"
                            >
                              {habilidad}
                              {editMode && (
                                <button
                                  className="ml-1.5 text-blue-700 hover:text-blue-900"
                                  onClick={() => eliminarHabilidad(habilidad)}
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              )}
                            </Badge>
                          ))}
                      </div>
                      {editMode && (
                        <div className="flex gap-2 mt-4">
                          <Input
                            placeholder="Nueva habilidad"
                            value={nuevaHabilidad}
                            onChange={(e) => setNuevaHabilidad(e.target.value)}
                          />
                          <Button type="button" onClick={agregarHabilidad} disabled={!nuevaHabilidad.trim()}>
                            <Plus className="h-4 w-4 mr-1" /> Añadir
                          </Button>
                        </div>
                      )}
                    </div>

                    <div>
                      <h3 className="text-base font-medium mb-3">Habilidades Tecnológicas (Hard-Skills)</h3>
                      <div className="flex flex-wrap gap-2">
                        <Badge className="bg-blue-100 hover:bg-blue-200 text-blue-700 border-0 py-1.5 px-3">
                          G-Suite
                          {editMode && (
                            <button
                              className="ml-1.5 text-blue-700 hover:text-blue-900"
                              onClick={() => eliminarHabilidad("G-Suite")}
                            >
                              <X className="h-3 w-3" />
                            </button>
                          )}
                        </Badge>
                        <Badge className="bg-blue-100 hover:bg-blue-200 text-blue-700 border-0 py-1.5 px-3">
                          Excel avanzado
                          {editMode && (
                            <button
                              className="ml-1.5 text-blue-700 hover:text-blue-900"
                              onClick={() => eliminarHabilidad("Excel avanzado")}
                            >
                              <X className="h-3 w-3" />
                            </button>
                          )}
                        </Badge>
                        <Badge className="bg-blue-100 hover:bg-blue-200 text-blue-700 border-0 py-1.5 px-3">
                          MsProject
                          {editMode && (
                            <button
                              className="ml-1.5 text-blue-700 hover:text-blue-900"
                              onClick={() => eliminarHabilidad("MsProject")}
                            >
                              <X className="h-3 w-3" />
                            </button>
                          )}
                        </Badge>
                        <Badge className="bg-blue-100 hover:bg-blue-200 text-blue-700 border-0 py-1.5 px-3">
                          Google Sheet
                          {editMode && (
                            <button
                              className="ml-1.5 text-blue-700 hover:text-blue-900"
                              onClick={() => eliminarHabilidad("Google Sheet")}
                            >
                              <X className="h-3 w-3" />
                            </button>
                          )}
                        </Badge>
                        <Badge className="bg-blue-100 hover:bg-blue-200 text-blue-700 border-0 py-1.5 px-3">
                          Google calendar
                          {editMode && (
                            <button
                              className="ml-1.5 text-blue-700 hover:text-blue-900"
                              onClick={() => eliminarHabilidad("Google calendar")}
                            >
                              <X className="h-3 w-3" />
                            </button>
                          )}
                        </Badge>
                      </div>
                      {editMode && (
                        <div className="flex gap-2 mt-4">
                          <Input
                            placeholder="Nueva habilidad tecnológica"
                            value={nuevaHabilidad}
                            onChange={(e) => setNuevaHabilidad(e.target.value)}
                          />
                          <Button type="button" onClick={agregarHabilidad} disabled={!nuevaHabilidad.trim()}>
                            <Plus className="h-4 w-4 mr-1" /> Añadir
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Pestaña de Educación */}
            <TabsContent value="educacion" className="space-y-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">Educación</CardTitle>
                  {editMode && (
                    <Button size="sm" onClick={agregarEducacion}>
                      <Plus className="h-4 w-4 mr-1" />
                      Añadir educación
                    </Button>
                  )}
                </CardHeader>
                <CardContent className="space-y-6">
                  {educacion.map((edu) => (
                    <div key={edu.id} className="border rounded-md p-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor={`titulo-${edu.id}`}>Título</Label>
                          <Input
                            id={`titulo-${edu.id}`}
                            value={edu.titulo}
                            onChange={(e) => actualizarEducacion(edu.id, "titulo", e.target.value)}
                            disabled={!editMode}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`institucion-${edu.id}`}>Institución</Label>
                          <Input
                            id={`institucion-${edu.id}`}
                            value={edu.institucion}
                            onChange={(e) => actualizarEducacion(edu.id, "institucion", e.target.value)}
                            disabled={!editMode}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`fechaInicio-${edu.id}`}>Fecha de inicio</Label>
                          <Input
                            id={`fechaInicio-${edu.id}`}
                            type="date"
                            value={edu.fechaInicio}
                            onChange={(e) => actualizarEducacion(edu.id, "fechaInicio", e.target.value)}
                            disabled={!editMode}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`fechaFin-${edu.id}`}>Fecha de finalización</Label>
                          <Input
                            id={`fechaFin-${edu.id}`}
                            type="date"
                            value={edu.fechaFin}
                            onChange={(e) => actualizarEducacion(edu.id, "fechaFin", e.target.value)}
                            disabled={!editMode}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`pais-${edu.id}`}>País</Label>
                          <Select
                            value={edu.pais}
                            onValueChange={(value) => actualizarEducacion(edu.id, "pais", value)}
                            disabled={!editMode}
                          >
                            <SelectTrigger id={`pais-${edu.id}`}>
                              <SelectValue placeholder="Seleccionar país" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="República Dominicana">República Dominicana</SelectItem>
                              <SelectItem value="Estados Unidos">Estados Unidos</SelectItem>
                              <SelectItem value="España">España</SelectItem>
                              <SelectItem value="Otro">Otro</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`ciudad-${edu.id}`}>Ciudad</Label>
                          <Input
                            id={`ciudad-${edu.id}`}
                            value={edu.ciudad}
                            onChange={(e) => actualizarEducacion(edu.id, "ciudad", e.target.value)}
                            disabled={!editMode}
                          />
                        </div>
                      </div>

                      {editMode && (
                        <div className="flex justify-end mt-4">
                          <Button variant="destructive" size="sm" onClick={() => eliminarEducacion(edu.id)}>
                            <Trash2 className="h-4 w-4 mr-1" />
                            Eliminar educación
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Pestaña de Referencias */}
            <TabsContent value="referencias" className="space-y-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">Referencias</CardTitle>
                  {editMode && (
                    <Button size="sm" onClick={agregarReferencia}>
                      <Plus className="h-4 w-4 mr-1" />
                      Añadir referencia
                    </Button>
                  )}
                </CardHeader>
                <CardContent className="space-y-6">
                  {referencias.map((ref) => (
                    <div key={ref.id} className="border rounded-md p-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor={`nombre-${ref.id}`}>Nombre</Label>
                          <Input
                            id={`nombre-${ref.id}`}
                            value={ref.nombre}
                            onChange={(e) => actualizarReferencia(ref.id, "nombre", e.target.value)}
                            disabled={!editMode}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`telefono-${ref.id}`}>Teléfono</Label>
                          <Input
                            id={`telefono-${ref.id}`}
                            value={ref.telefono}
                            onChange={(e) => actualizarReferencia(ref.id, "telefono", e.target.value)}
                            disabled={!editMode}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`email-${ref.id}`}>Correo electrónico</Label>
                          <Input
                            id={`email-${ref.id}`}
                            type="email"
                            value={ref.email}
                            onChange={(e) => actualizarReferencia(ref.id, "email", e.target.value)}
                            disabled={!editMode}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`tipoReferencia-${ref.id}`}>Tipo de referencia</Label>
                          <Select
                            value={ref.tipoReferencia}
                            onValueChange={(value) => actualizarReferencia(ref.id, "tipoReferencia", value)}
                            disabled={!editMode}
                          >
                            <SelectTrigger id={`tipoReferencia-${ref.id}`}>
                              <SelectValue placeholder="Seleccionar tipo" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Profesional">Profesional</SelectItem>
                              <SelectItem value="Personal">Personal</SelectItem>
                              <SelectItem value="Académica">Académica</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor={`profesion-${ref.id}`}>Profesión</Label>
                          <Input
                            id={`profesion-${ref.id}`}
                            value={ref.profesion}
                            onChange={(e) => actualizarReferencia(ref.id, "profesion", e.target.value)}
                            disabled={!editMode}
                          />
                        </div>
                      </div>

                      {editMode && (
                        <div className="flex justify-end mt-4">
                          <Button variant="destructive" size="sm" onClick={() => eliminarReferencia(ref.id)}>
                            <Trash2 className="h-4 w-4 mr-1" />
                            Eliminar referencia
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
