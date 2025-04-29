import Link from "next/link"
import { Search, FileText, Layout, Layers, AlertCircle, BarChart, Users, Workflow, Lightbulb } from "lucide-react"

export default function PatternsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Patrones</h1>
        <p className="text-muted-foreground">Soluciones comunes a problemas recurrentes en el diseño de interfaces.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {patterns.map((pattern) => (
          <Link
            key={pattern.title}
            href={pattern.href}
            className="group relative overflow-hidden rounded-lg border bg-white shadow-sm hover:shadow-md transition-all duration-200 hover:border-foreground/20"
          >
            <div className="flex h-full flex-col justify-between p-6">
              <div className="space-y-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  {pattern.icon}
                </div>
                <h3 className="font-bold">{pattern.title}</h3>
                <p className="text-sm text-muted-foreground">{pattern.description}</p>
              </div>
              <div className="mt-4">
                <span className="inline-flex items-center text-sm font-medium text-foreground group-hover:underline">
                  Ver patrón
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="ml-1 h-4 w-4"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Principios de Diseño de Patrones</h2>
        <Card className="bg-white">
          <CardContent className="p-6">
            <p className="mb-4">
              Nuestros patrones de diseño siguen estos principios fundamentales para garantizar una experiencia de
              usuario coherente y de alta calidad:
            </p>
            <ul className="ml-6 list-disc space-y-2">
              <li>
                <strong>Consistencia:</strong> Los patrones deben ser coherentes en toda la plataforma para crear una
                experiencia predecible.
              </li>
              <li>
                <strong>Claridad:</strong> Los patrones deben ser claros y fáciles de entender, evitando ambigüedades.
              </li>
              <li>
                <strong>Eficiencia:</strong> Los patrones deben optimizar los flujos de trabajo y reducir la carga
                cognitiva.
              </li>
              <li>
                <strong>Accesibilidad:</strong> Los patrones deben ser accesibles para todos los usuarios,
                independientemente de sus capacidades.
              </li>
              <li>
                <strong>Retroalimentación:</strong> Los patrones deben proporcionar retroalimentación clara sobre las
                acciones del usuario.
              </li>
              <li>
                <strong>Adaptabilidad:</strong> Los patrones deben funcionar en diferentes contextos y dispositivos.
              </li>
            </ul>
          </CardContent>
        </Card>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Investigación de Usuarios</h2>
        <p className="mb-4">
          La investigación de usuarios es fundamental para crear experiencias centradas en el usuario. Estos recursos
          ayudan a entender mejor a nuestros usuarios y sus necesidades.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card className="bg-white hover:shadow-md transition-all">
            <CardHeader>
              <div className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 text-primary mr-2"
                >
                  <path d="M3 3v18h18" />
                  <path d="m19 9-5 5-4-4-3 3" />
                </svg>
                <CardTitle>Mapas de Viaje del Usuario</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p>Visualizaciones de la experiencia completa del usuario a través de diferentes puntos de contacto.</p>
            </CardContent>
            <CardFooter>
              <Link href="/designsystem/patterns/user-research/journey-maps" className="text-primary hover:underline">
                Ver más
              </Link>
            </CardFooter>
          </Card>
          <Card className="bg-white hover:shadow-md transition-all">
            <CardHeader>
              <div className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 text-primary mr-2"
                >
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <line x1="10" y1="9" x2="8" y2="9" />
                </svg>
                <CardTitle>Análisis de Tareas</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p>Desglose detallado de las acciones que los usuarios realizan para completar tareas específicas.</p>
            </CardContent>
            <CardFooter>
              <Link href="/designsystem/patterns/user-research/task-analysis" className="text-primary hover:underline">
                Ver más
              </Link>
            </CardFooter>
          </Card>
          <Card className="bg-white hover:shadow-md transition-all">
            <CardHeader>
              <div className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 text-primary mr-2"
                >
                  <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                  <path d="m15 5 4 4" />
                </svg>
                <CardTitle>Escenarios de Usuario</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p>Narrativas que describen situaciones específicas de uso del producto por diferentes usuarios.</p>
            </CardContent>
            <CardFooter>
              <Link href="/designsystem/patterns/user-research/user-scenarios" className="text-primary hover:underline">
                Ver más
              </Link>
            </CardFooter>
          </Card>
          <Card className="bg-white hover:shadow-md transition-all">
            <CardHeader>
              <div className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 text-primary mr-2"
                >
                  <path d="M8 3H5a2 2 0 0 0-2 2v3" />
                  <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
                  <path d="M3 16v3a2 2 0 0 0 2 2h3" />
                  <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
                  <path d="M21 12h-4" />
                  <path d="M7 12H3" />
                  <path d="M12 3v4" />
                  <path d="M12 21v-4" />
                  <path d="m14.83 9.17 2.34-2.34" />
                  <path d="m6.83 17.17 2.34-2.34" />
                  <path d="m14.83 14.83 2.34 2.34" />
                  <path d="m6.83 6.83 2.34 2.34" />
                </svg>
                <CardTitle>Flujos de Usuario</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p>Diagramas que muestran la secuencia de pasos que siguen los usuarios para completar tareas.</p>
            </CardContent>
            <CardFooter>
              <Link href="/designsystem/patterns/user-research/user-flows" className="text-primary hover:underline">
                Ver más
              </Link>
            </CardFooter>
          </Card>
          <Card className="bg-white hover:shadow-md transition-all">
            <CardHeader>
              <div className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 text-primary mr-2"
                >
                  <rect width="7" height="7" x="3" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="3" rx="1" />
                  <rect width="7" height="7" x="14" y="14" rx="1" />
                  <rect width="7" height="7" x="3" y="14" rx="1" />
                </svg>
                <CardTitle>Arquitectura de Información</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p>Estructura organizativa del contenido y funcionalidades para facilitar la navegación y comprensión.</p>
            </CardContent>
            <CardFooter>
              <Link
                href="/designsystem/patterns/user-research/information-architecture"
                className="text-primary hover:underline"
              >
                Ver más
              </Link>
            </CardFooter>
          </Card>
          <Card className="bg-white hover:shadow-md transition-all">
            <CardHeader>
              <div className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 text-primary mr-2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                  <path d="M12 17h.01" />
                </svg>
                <CardTitle>Perfiles de Usuario</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p>Descripciones detalladas de los diferentes tipos de usuarios de nuestro sistema.</p>
            </CardContent>
            <CardFooter>
              <div className="flex flex-col space-y-1">
                <Link
                  href="/designsystem/patterns/user-research/profiles/candidate"
                  className="text-primary hover:underline"
                >
                  Candidato
                </Link>
                <Link
                  href="/designsystem/patterns/user-research/profiles/employee"
                  className="text-primary hover:underline"
                >
                  Empleado
                </Link>
                <Link
                  href="/designsystem/patterns/user-research/profiles/supervisor"
                  className="text-primary hover:underline"
                >
                  Supervisor/RRHH
                </Link>
              </div>
            </CardFooter>
          </Card>
        </div>
      </section> */}
    </div>
  )
}

const patterns = [
  {
    title: "Búsqueda y Filtrado",
    description: "Patrones para ayudar a los usuarios a encontrar contenido específico.",
    href: "/designsystem/patterns/search",
    icon: <Search className="h-5 w-5" />,
  },
  {
    title: "Formularios",
    description: "Patrones para la recopilación eficiente de datos del usuario.",
    href: "/designsystem/patterns/forms",
    icon: <FileText className="h-5 w-5" />,
  },
  {
    title: "Navegación",
    description: "Patrones para ayudar a los usuarios a moverse por la aplicación.",
    href: "/designsystem/patterns/navigation",
    icon: <Layout className="h-5 w-5" />,
  },
  {
    title: "Presentación de Datos",
    description: "Patrones para mostrar información de manera efectiva.",
    href: "/designsystem/patterns/data-display",
    icon: <BarChart className="h-5 w-5" />,
  },
  {
    title: "Interacción",
    description: "Patrones para interacciones efectivas con el usuario.",
    href: "/designsystem/patterns/interaction",
    icon: <Layers className="h-5 w-5" />,
  },
  {
    title: "Feedback",
    description: "Patrones para proporcionar retroalimentación al usuario.",
    href: "/designsystem/patterns/feedback",
    icon: <AlertCircle className="h-5 w-5" />,
  },
  {
    title: "Onboarding",
    description: "Patrones para introducir nuevos usuarios a la aplicación.",
    href: "/designsystem/patterns/onboarding",
    icon: <Users className="h-5 w-5" />,
  },
  {
    title: "Flujos de Trabajo",
    description: "Patrones para guiar a los usuarios a través de procesos complejos.",
    href: "/designsystem/patterns/workflows",
    icon: <Workflow className="h-5 w-5" />,
  },
  {
    title: "Mejores Prácticas",
    description: "Recomendaciones generales para una mejor experiencia de usuario.",
    href: "/designsystem/patterns/best-practices",
    icon: <Lightbulb className="h-5 w-5" />,
  },
]
