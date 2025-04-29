"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function ExamplesPage() {
  // Eliminamos el estado no utilizado
  // const [activeTab, setActiveTab] = useState("login")

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Ejemplos Prácticos</h1>
        <p className="text-lg text-muted-foreground">
          Implementaciones reales que muestran cómo utilizar nuestro sistema de diseño en diferentes contextos.
        </p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Formularios</h2>
          <p className="text-muted-foreground">
            Ejemplos de implementación de formularios comunes utilizando nuestros componentes.
          </p>

          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="register">Registro</TabsTrigger>
              <TabsTrigger value="contact">Contacto</TabsTrigger>
            </TabsList>
            <TabsContent value="login" className="rounded-lg border p-6 bg-card">
              <div className="mx-auto max-w-sm">
                <Card>
                  <CardHeader>
                    <CardTitle>Iniciar sesión</CardTitle>
                    <CardDescription>Ingresa tus credenciales para acceder a tu cuenta.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="email">Correo electrónico</Label>
                        <Input id="email" type="email" placeholder="nombre@ejemplo.com" />
                      </div>
                      <div className="grid gap-2">
                        <div className="flex items-center justify-between">
                          <Label htmlFor="password">Contraseña</Label>
                          <a href="#" className="text-sm text-primary underline-offset-4 hover:underline">
                            ¿Olvidaste tu contraseña?
                          </a>
                        </div>
                        <Input id="password" type="password" />
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full" type="button">
                      Iniciar sesión
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </TabsContent>
            <TabsContent value="register" className="rounded-lg border p-6 bg-card">
              <div className="mx-auto max-w-sm">
                <Card>
                  <CardHeader>
                    <CardTitle>Crear cuenta</CardTitle>
                    <CardDescription>Ingresa tus datos para registrarte en la plataforma.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="first-name">Nombre</Label>
                          <Input id="first-name" />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="last-name">Apellido</Label>
                          <Input id="last-name" />
                        </div>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="email">Correo electrónico</Label>
                        <Input id="email" type="email" placeholder="nombre@ejemplo.com" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="password">Contraseña</Label>
                        <Input id="password" type="password" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="confirm-password">Confirmar contraseña</Label>
                        <Input id="confirm-password" type="password" />
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full" type="button">
                      Crear cuenta
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </TabsContent>
            <TabsContent value="contact" className="rounded-lg border p-6 bg-card">
              <div className="mx-auto max-w-sm">
                <Card>
                  <CardHeader>
                    <CardTitle>Contacto</CardTitle>
                    <CardDescription>Envíanos un mensaje y te responderemos lo antes posible.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="name">Nombre completo</Label>
                        <Input id="name" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="email">Correo electrónico</Label>
                        <Input id="email" type="email" placeholder="nombre@ejemplo.com" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="subject">Asunto</Label>
                        <Input id="subject" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="message">Mensaje</Label>
                        <textarea
                          id="message"
                          className="min-h-[120px] rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          placeholder="Escribe tu mensaje aquí..."
                        />
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full" type="button">
                      Enviar mensaje
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Dashboards</h2>
          <p className="text-muted-foreground">
            Ejemplos de implementación de dashboards utilizando nuestros componentes.
          </p>

          <div className="rounded-lg border p-6 bg-card">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">Panel de control</h3>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" type="button">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mr-2 h-4 w-4"
                    >
                      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                      <line x1="3" y1="9" x2="21" y2="9" />
                      <line x1="9" y1="21" x2="9" y2="9" />
                    </svg>
                    Dashboard
                  </Button>
                  <Button variant="outline" size="sm" type="button">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mr-2 h-4 w-4"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Exportar
                  </Button>
                  <Button size="sm" type="button">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mr-2 h-4 w-4"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </svg>
                    Nuevo
                  </Button>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                  <Card key={stat.title}>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                      {stat.icon}
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <p className={`text-xs ${stat.change > 0 ? "text-green-500" : "text-red-500"}`}>
                        {stat.change > 0 ? "+" : ""}
                        {stat.change}% desde el mes pasado
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {cards.map((card) => (
                  <Card key={card.title}>
                    <CardHeader>
                      <CardTitle>{card.title}</CardTitle>
                      <CardDescription>{card.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[200px] rounded-md bg-muted"></div>
                    </CardContent>
                    <CardFooter>
                      <Button variant="outline" className="w-full" type="button">
                        Ver detalles
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Responsividad</h2>
          <p className="text-muted-foreground">
            Ejemplos de cómo nuestros componentes se adaptan a diferentes tamaños de pantalla.
          </p>

          <div className="rounded-lg border p-6 bg-card">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Prueba de responsividad</h3>
              <p>Redimensiona la ventana para ver cómo se adaptan los componentes.</p>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Card key={i}>
                    <CardHeader>
                      <CardTitle className="text-sm">Tarjeta {i + 1}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[100px] rounded-md bg-muted"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-8">
                <h4 className="text-sm font-semibold mb-2">Comportamiento responsivo:</h4>
                <ul className="list-disc pl-6 space-y-1 text-sm">
                  <li>Móvil: 1 columna (menos de 640px)</li>
                  <li>Tablet: 2 columnas (640px - 1024px)</li>
                  <li>Desktop: 4 columnas (más de 1024px)</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

const stats = [
  {
    title: "Ingresos totales",
    value: "$45,231.89",
    change: 20.1,
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 text-muted-foreground"
      >
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    title: "Suscripciones",
    value: "2,350",
    change: 5.4,
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 text-muted-foreground"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "Ventas",
    value: "12,234",
    change: -3.2,
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 text-muted-foreground"
      >
        <rect width="20" height="14" x="2" y="5" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
  },
  {
    title: "Clientes activos",
    value: "573",
    change: 10.5,
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 text-muted-foreground"
      >
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
]

const cards = [
  {
    title: "Análisis de ventas",
    description: "Visualiza el rendimiento de ventas en el tiempo.",
  },
  {
    title: "Actividad de usuarios",
    description: "Monitorea la actividad de los usuarios en la plataforma.",
  },
  {
    title: "Distribución geográfica",
    description: "Visualiza la distribución de usuarios por región.",
  },
]
