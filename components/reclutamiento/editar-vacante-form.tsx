"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Save, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import { DatePicker } from "@/components/ui/date-picker"

const formSchema = z.object({
  titulo: z.string().min(3, { message: "El título debe tener al menos 3 caracteres" }),
  departamento: z.string().min(2, { message: "El departamento es requerido" }),
  ubicacion: z.string().min(2, { message: "La ubicación es requerida" }),
  fechaPublicacion: z.date(),
  fechaCierre: z.date(),
  salario: z.string().min(2, { message: "El salario es requerido" }),
  tipoContrato: z.string().min(2, { message: "El tipo de contrato es requerido" }),
  estado: z.string(),
  descripcion: z.string().min(10, { message: "La descripción debe tener al menos 10 caracteres" }),
  requisitos: z.string().min(10, { message: "Los requisitos deben tener al menos 10 caracteres" }),
  responsabilidades: z.string().min(10, { message: "Las responsabilidades deben tener al menos 10 caracteres" }),
  beneficios: z.string().min(10, { message: "Los beneficios deben tener al menos 10 caracteres" }),
  habilidades: z.string().min(2, { message: "Las habilidades son requeridas" }),
})

type FormValues = z.infer<typeof formSchema>

interface EditarVacanteFormProps {
  id: string
}

export default function EditarVacanteForm({ id }: EditarVacanteFormProps) {
  const [activeTab, setActiveTab] = useState("informacion")
  const router = useRouter()
  const { toast } = useToast()

  // En una aplicación real, estos datos vendrían de una API
  const defaultValues: FormValues = {
    titulo: "Recepcionista",
    departamento: "Recepción",
    ubicacion: "Punta Cana",
    fechaPublicacion: new Date("2025-03-15"),
    fechaCierre: new Date("2025-04-15"),
    salario: "RD$ 20,000 - 25,000",
    tipoContrato: "Tiempo completo",
    estado: "Activa",
    descripcion:
      "Buscamos un recepcionista profesional para nuestro hotel de lujo en Punta Cana. El candidato ideal debe tener excelentes habilidades de comunicación, dominio del inglés y experiencia previa en hoteles.",
    requisitos:
      "Experiencia mínima de 2 años en posiciones similares\nDominio del inglés (nivel avanzado)\nConocimientos de sistemas de gestión hotelera\nExcelentes habilidades de comunicación y servicio al cliente\nDisponibilidad para trabajar en turnos rotativos",
    responsabilidades:
      "Supervisar todas las operaciones de cocina del resort\nGestionar un equipo de más de 20 cocineros y personal de cocina\nCrear y actualizar menús para los diferentes restaurantes del resort\nAsegurar el cumplimiento de los estándares de calidad y seguridad alimentaria\nControlar costos e inventarios de alimentos\nParticipar en la selección y capacitación del personal de cocina",
    beneficios:
      "Salario competitivo\nSeguro médico\nBonificaciones por desempeño\nOportunidades de crecimiento profesional\nDescuentos en servicios del hotel",
    habilidades: "Inglés Avanzado, Atención al Cliente, Microsoft Office",
  }

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  })

  function onSubmit(data: FormValues) {
    toast({
      title: "Vacante actualizada",
      description: "Los cambios han sido guardados correctamente.",
    })

    // En una aplicación real, aquí se enviarían los datos a una API
    console.log(data)

    // Redirigir a la página de detalle de la vacante
    setTimeout(() => {
      router.push(`/reclutamiento/vacantes/${id}`)
    }, 1000)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-4 mb-6">
            <TabsTrigger value="informacion">Información General</TabsTrigger>
            <TabsTrigger value="descripcion">Descripción</TabsTrigger>
            <TabsTrigger value="requisitos">Requisitos</TabsTrigger>
            <TabsTrigger value="beneficios">Beneficios</TabsTrigger>
          </TabsList>

          <TabsContent value="informacion" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Información General</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="titulo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Título de la Vacante</FormLabel>
                        <FormControl>
                          <Input placeholder="Ej. Recepcionista" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="departamento"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Departamento</FormLabel>
                        <FormControl>
                          <Input placeholder="Ej. Recepción" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="ubicacion"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Ubicación</FormLabel>
                        <FormControl>
                          <Input placeholder="Ej. Punta Cana" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="salario"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Salario</FormLabel>
                        <FormControl>
                          <Input placeholder="Ej. RD$ 20,000 - 25,000" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="fechaPublicacion"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Fecha de Publicación</FormLabel>
                        <DatePicker date={field.value} setDate={field.onChange} />
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="fechaCierre"
                    render={({ field }) => (
                      <FormItem className="flex flex-col">
                        <FormLabel>Fecha de Cierre</FormLabel>
                        <DatePicker date={field.value} setDate={field.onChange} />
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="tipoContrato"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tipo de Contrato</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Seleccione el tipo de contrato" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Tiempo completo">Tiempo completo</SelectItem>
                            <SelectItem value="Medio tiempo">Medio tiempo</SelectItem>
                            <SelectItem value="Temporal">Temporal</SelectItem>
                            <SelectItem value="Por proyecto">Por proyecto</SelectItem>
                            <SelectItem value="Prácticas">Prácticas</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="estado"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Estado</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Seleccione el estado" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Activa">Activa</SelectItem>
                            <SelectItem value="Finalizada">Finalizada</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="habilidades"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Habilidades Requeridas</FormLabel>
                      <FormControl>
                        <Input placeholder="Ej. Inglés Avanzado, Atención al Cliente, Microsoft Office" {...field} />
                      </FormControl>
                      <FormDescription>Separe las habilidades con comas</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="descripcion" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Descripción del Puesto</CardTitle>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="descripcion"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Descripción</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Describa el puesto de trabajo..." className="min-h-[200px]" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="requisitos" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Requisitos y Responsabilidades</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="requisitos"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Requisitos</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Requisitos para el puesto..." className="min-h-[150px]" {...field} />
                      </FormControl>
                      <FormDescription>Ingrese cada requisito en una línea nueva</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="responsabilidades"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Responsabilidades</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Responsabilidades del puesto..." className="min-h-[150px]" {...field} />
                      </FormControl>
                      <FormDescription>Ingrese cada responsabilidad en una línea nueva</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="beneficios" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Beneficios</CardTitle>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="beneficios"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Beneficios</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Beneficios que ofrece el puesto..."
                          className="min-h-[200px]"
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>Ingrese cada beneficio en una línea nueva</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-4">
          <Button type="button" variant="outline" onClick={() => router.push(`/reclutamiento/vacantes/${id}`)}>
            <X className="mr-2 h-4 w-4" />
            Cancelar
          </Button>
          <Button type="submit">
            <Save className="mr-2 h-4 w-4" />
            Guardar Cambios
          </Button>
        </div>
      </form>
    </Form>
  )
}
