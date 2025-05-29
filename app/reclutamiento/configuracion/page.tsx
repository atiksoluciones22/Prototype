"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ConfiguracionPage() {
  const [primaryColor, setPrimaryColor] = useState("#2563eb")
  const [accentColor, setAccentColor] = useState("#f97316")
  const [logo, setLogo] = useState("/placeholder.svg?height=64&width=64")

  // Estados para los contadores de caracteres
  const [solicitudAsuntoLength, setSolicitudAsuntoLength] = useState(0)
  const [solicitudCuerpoLength, setSolicitudCuerpoLength] = useState(0)
  const [entrevistaAsuntoLength, setEntrevistaAsuntoLength] = useState(0)
  const [entrevistaCuerpoLength, setEntrevistaCuerpoLength] = useState(0)
  const [pruebaAsuntoLength, setPruebaAsuntoLength] = useState(0)
  const [pruebaCuerpoLength, setPruebaCuerpoLength] = useState(0)
  const [rechazadoAsuntoLength, setRechazadoAsuntoLength] = useState(0)
  const [rechazadoCuerpoLength, setRechazadoCuerpoLength] = useState(0)
  const [contratadoAsuntoLength, setContratadoAsuntoLength] = useState(0)
  const [contratadoCuerpoLength, setContratadoCuerpoLength] = useState(0)

  return (
    <div className="space-y-6 p-6 bg-[#F8F9FC] dark:bg-gray-900 min-h-screen">
      <div className="flex items-center justify-between w-full mb-6">
        <div className="flex items-center gap-6">
          <Button variant="outline" asChild className="gap-2 px-3">
            <Link href="/reclutamiento">
              <ChevronLeft className="h-5 w-5" />
              Volver
            </Link>
          </Button>
          <div className="flex-1">
            <h1 className="text-xl font-semibold">Configuración del Portal</h1>
            <p className="text-subtitle text-muted-foreground mt-1">
              Personaliza la apariencia y funcionamiento del portal de reclutamiento
            </p>
          </div>
        </div>
      </div>

      <Tabs defaultValue="apariencia">
        <TabsList className="flex w-full overflow-x-auto overflow-y-hidden whitespace-nowrap
  sm:grid sm:grid-cols-5 sm:overflow-visible sm:whitespace-normal
  scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent" style={{ gridTemplateColumns: "1fr 1.2fr 1.5fr" }}>
          <TabsTrigger value="apariencia">Apariencia</TabsTrigger>
          <TabsTrigger value="correos">Plantillas de Correo</TabsTrigger>
          <TabsTrigger value="evaluacion" className="px-4">
            Criterios de Evaluación
          </TabsTrigger>
        </TabsList>
        <TabsContent value="apariencia" className="space-y-6 pt-6">
          <Card>
            <CardHeader>
              <CardTitle>Personalización Visual</CardTitle>
              <CardDescription>
                Personaliza los colores y elementos visuales del portal público de empleos
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="portalTitle">Título del Portal</Label>
                <Input id="portalTitle" defaultValue="Portal de Empleos Ho-Tech" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Color Primario</Label>
                    <div className="flex items-center gap-4">
                      <div
                        className="w-10 h-10 rounded-full border cursor-pointer"
                        style={{ backgroundColor: primaryColor }}
                        onClick={() => document.getElementById("primaryColorPicker")?.click()}
                      />
                      <Input
                        id="primaryColorInput"
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                      />
                      <input
                        id="primaryColorPicker"
                        type="color"
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        className="sr-only"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Color de Acento</Label>
                    <div className="flex items-center gap-4">
                      <div
                        className="w-10 h-10 rounded-full border cursor-pointer"
                        style={{ backgroundColor: accentColor }}
                        onClick={() => document.getElementById("accentColorPicker")?.click()}
                      />
                      <Input
                        id="accentColorInput"
                        value={accentColor}
                        onChange={(e) => setAccentColor(e.target.value)}
                      />
                      <input
                        id="accentColorPicker"
                        type="color"
                        value={accentColor}
                        onChange={(e) => setAccentColor(e.target.value)}
                        className="sr-only"
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Logo de la Empresa</Label>
                    <div className="mt-1 p-3 bg-blue-50 dark:bg-blue-900 rounded-md text-sm text-blue-800 dark:text-blue-200 mb-3">
                      Te recomendamos incluir un Logo en formato .png (sin fondo) y con medidas que no superen los
                      70×70px para garantizar un aspecto profesional de tu marca
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-slate-100 dark:bg-gray-800 rounded-md flex items-center justify-center">
                        <img src={logo || "/placeholder.svg"} alt="Logo" className="max-w-full max-h-full" />
                      </div>
                      <Button variant="outline">Cambiar Logo</Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="portalDescription">Sobre nosotros</Label>
                <Textarea
                  id="portalDescription"
                  rows={3}
                  defaultValue="Encuentra las mejores oportunidades laborales en Ho-Tech"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactInfo">Datos de contacto</Label>
                <Textarea
                  id="contactInfo"
                  rows={3}
                  defaultValue="Email: reclutamiento@ho-tech.com
Teléfono: +1 (809) 555-1234
Dirección: Av. Principal #123, Punta Cana, República Dominicana"
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button>Guardar Cambios</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="correos" className="space-y-6 pt-6">
          <Card>
            <CardHeader>
              <CardTitle>Plantillas de Correo</CardTitle>
              <CardDescription>
                Personaliza los correos que se envían a los candidatos durante el proceso
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Tabs defaultValue="solicitud">
                <TabsList className="flex w-full overflow-x-auto overflow-y-hidden whitespace-nowrap
  sm:grid sm:grid-cols-5 sm:overflow-visible sm:whitespace-normal
  scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
                  <TabsTrigger value="solicitud">Postulación Recibida</TabsTrigger>
                  <TabsTrigger value="entrevista">Entrevista</TabsTrigger>
                  <TabsTrigger value="prueba">Prueba</TabsTrigger>
                  <TabsTrigger value="rechazado">Rechazado</TabsTrigger>
                  <TabsTrigger value="contratado">Contratado</TabsTrigger>
                </TabsList>
                <TabsContent value="solicitud" className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="solicitudAsunto">Asunto del correo</Label>
                    <Input
                      id="solicitudAsunto"
                      defaultValue="Hemos recibido tu postulación para {puesto} - {empresa}"
                      maxLength={150}
                      onChange={(e) => setSolicitudAsuntoLength(e.target.value.length)}
                    />
                    <div className="flex justify-end text-xs text-muted-foreground">{solicitudAsuntoLength}/150</div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="solicitudCuerpo">Cuerpo del correo</Label>
                    <Textarea
                      id="solicitudCuerpo"
                      rows={10}
                      maxLength={2000}
                      isRichText={true}
                      onChange={(e) => setSolicitudCuerpoLength(e.target.value.length)}
                      defaultValue={`Estimado/a {nombre},

Gracias por postularte al puesto de {puesto} en {empresa}. Hemos recibido tu solicitud y estamos revisando tu perfil.

Te contactaremos pronto para informarte sobre el estado de tu postulación.

Saludos cordiales,
Equipo de Reclutamiento
{empresa}`}
                    />
                  </div>
                </TabsContent>
                <TabsContent value="entrevista" className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="entrevistaAsunto">Asunto del correo</Label>
                    <Input
                      id="entrevistaAsunto"
                      defaultValue="Invitación a entrevista para {puesto} - {empresa}"
                      maxLength={150}
                      onChange={(e) => setEntrevistaAsuntoLength(e.target.value.length)}
                    />
                    <div className="flex justify-end text-xs text-muted-foreground">{entrevistaAsuntoLength}/150</div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="entrevistaCuerpo">Cuerpo del correo</Label>
                    <Textarea
                      id="entrevistaCuerpo"
                      rows={10}
                      maxLength={2000}
                      isRichText={true}
                      onChange={(e) => setEntrevistaCuerpoLength(e.target.value.length)}
                      defaultValue={`Estimado/a {nombre},

Nos complace informarte que has sido seleccionado/a para una entrevista para el puesto de {puesto} en {empresa}.

Detalles de la entrevista:
- Fecha: {fecha}
- Hora: {hora}
- Lugar: {lugar}
- Entrevistador: {entrevistador}

Por favor, confirma tu asistencia respondiendo a este correo.

Saludos cordiales,
Equipo de Reclutamiento
{empresa}`}
                    />
                  </div>
                </TabsContent>
                <TabsContent value="prueba" className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="pruebaAsunto">Asunto del correo</Label>
                    <Input
                      id="pruebaAsunto"
                      defaultValue="Invitación a realizar prueba para {puesto} - {empresa}"
                      maxLength={150}
                      onChange={(e) => setPruebaAsuntoLength(e.target.value.length)}
                    />
                    <div className="flex justify-end text-xs text-muted-foreground">{pruebaAsuntoLength}/150</div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pruebaCuerpo">Cuerpo del correo</Label>
                    <Textarea
                      id="pruebaCuerpo"
                      rows={10}
                      maxLength={2000}
                      isRichText={true}
                      onChange={(e) => setPruebaCuerpoLength(e.target.value.length)}
                      defaultValue={`Estimado/a {nombre},

Como parte del proceso de selección para el puesto de {puesto} en {empresa}, te invitamos a realizar una prueba técnica/psicométrica.

Detalles de la prueba:
- Tipo de prueba: {tipoPrueba}
- Fecha límite: {fechaLimite}
- Duración estimada: {duracion}
- Enlace de acceso: {enlace}

Instrucciones adicionales:
{instrucciones}

Si tienes alguna duda o inconveniente, no dudes en contactarnos.

Saludos cordiales,
Equipo de Reclutamiento
{empresa}`}
                    />
                  </div>
                </TabsContent>
                <TabsContent value="rechazado" className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="rechazadoAsunto">Asunto del correo</Label>
                    <Input
                      id="rechazadoAsunto"
                      defaultValue="Actualización sobre tu postulación para {puesto} - {empresa}"
                      maxLength={150}
                      onChange={(e) => setRechazadoAsuntoLength(e.target.value.length)}
                    />
                    <div className="flex justify-end text-xs text-muted-foreground">{rechazadoAsuntoLength}/150</div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="rechazadoCuerpo">Cuerpo del correo</Label>
                    <Textarea
                      id="rechazadoCuerpo"
                      rows={10}
                      maxLength={2000}
                      isRichText={true}
                      onChange={(e) => setRechazadoCuerpoLength(e.target.value.length)}
                      defaultValue={`Estimado/a {nombre},

Gracias por tu interés en el puesto de {puesto} en {empresa}.

Después de revisar cuidadosamente todas las aplicaciones, hemos decidido avanzar con otros candidatos cuyas cualificaciones se alinean más estrechamente con nuestras necesidades actuales.

Te agradecemos el tiempo que has dedicado a tu postulación y te animamos a aplicar a futuras oportunidades que puedan surgir en nuestra empresa.

Te deseamos mucho éxito en tu búsqueda laboral.

Saludos cordiales,
Equipo de Reclutamiento
{empresa}`}
                    />
                  </div>
                </TabsContent>
                <TabsContent value="contratado" className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="contratadoAsunto">Asunto del correo</Label>
                    <Input
                      id="contratadoAsunto"
                      defaultValue="¡Bienvenido/a a {empresa}!"
                      maxLength={150}
                      onChange={(e) => setContratadoAsuntoLength(e.target.value.length)}
                    />
                    <div className="flex justify-end text-xs text-muted-foreground">{contratadoAsuntoLength}/150</div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contratadoCuerpo">Cuerpo del correo</Label>
                    <Textarea
                      id="contratadoCuerpo"
                      rows={10}
                      maxLength={2000}
                      isRichText={true}
                      onChange={(e) => setContratadoCuerpoLength(e.target.value.length)}
                      defaultValue={`Estimado/a {nombre},

¡Nos complace darte la bienvenida a {empresa}! Estamos encantados de que te unas a nuestro equipo como {puesto}.

A continuación, encontrarás información importante para tu incorporación:
- Fecha de inicio: {fechaInicio}
- Hora: {horaInicio}
- Lugar: {lugarInicio}
- Documentos necesarios: {documentos}

Por favor, confirma la recepción de este correo.

¡Esperamos con entusiasmo tu incorporación a nuestro equipo!

Saludos cordiales,
Equipo de Recursos Humanos
{empresa}`}
                    />
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
            <CardFooter>
              <Button>Guardar Cambios</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="evaluacion" className="space-y-6 pt-6">
          <Card>
            <CardHeader>
              <CardTitle>Criterios de Evaluación</CardTitle>
              <CardDescription>Configura los criterios que se utilizarán para evaluar a los candidatos</CardDescription>
              <div className="mt-3 p-4 bg-blue-50 dark:bg-blue-950 rounded-md text-sm text-blue-800 dark:text-blue-200">
                <p className="mb-2">
                  Los criterios de evaluación son fundamentales para encontrar la coincidencia óptima entre las vacantes
                  y los candidatos. El sistema utiliza estos criterios para filtrar y clasificar automáticamente a los
                  postulantes según su adecuación al perfil requerido.
                </p>
                <p>
                  Estos parámetros funcionan como estándar general para todas las vacantes, pero pueden ser
                  personalizados en cada oferta de trabajo de manera independiente según las necesidades específicas del
                  puesto.
                </p>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Criterios Generales</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="pesoEntrevista">Peso de la entrevista (%)</Label>
                    <Input id="pesoEntrevista" type="number" defaultValue="40" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pesoPrueba">Peso de la prueba psicométrica (%)</Label>
                    <Input id="pesoPrueba" type="number" defaultValue="30" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pesoExperiencia">Peso de la experiencia (%)</Label>
                    <Input id="pesoExperiencia" type="number" defaultValue="30" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pesoEdad">Peso de la edad (%)</Label>
                    <Input id="pesoEdad" type="number" defaultValue="10" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pesoProfesion">Peso de la profesión (%)</Label>
                    <Input id="pesoProfesion" type="number" defaultValue="25" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pesoGradoAcademico">Peso del grado académico (%)</Label>
                    <Input id="pesoGradoAcademico" type="number" defaultValue="20" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pesoIdiomas">Peso de los idiomas (%)</Label>
                    <Input id="pesoIdiomas" type="number" defaultValue="15" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pesoCertificaciones">Peso de las certificaciones (%)</Label>
                    <Input id="pesoCertificaciones" type="number" defaultValue="15" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pesoHabilidades">Peso de las habilidades (%)</Label>
                    <Input id="pesoHabilidades" type="number" defaultValue="20" />
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button>Guardar Cambios</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
