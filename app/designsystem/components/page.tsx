import Link from "next/link"

export default function ComponentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Componentes</h1>
        <p className="text-muted-foreground">Biblioteca de componentes reutilizables con ejemplos y código.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {componentSections.map((section) => (
          <Link
            key={section.title}
            href={section.href}
            className="group relative overflow-hidden rounded-lg border bg-white shadow-sm hover:shadow-md transition-all duration-200 hover:border-foreground/20"
          >
            <div className="flex h-full flex-col justify-between p-6">
              <div className="space-y-2">
                <h3 className="font-bold">{section.title}</h3>
                <p className="text-sm text-muted-foreground">{section.description}</p>
              </div>
              <div className="mt-4">
                <span className="inline-flex items-center text-sm font-medium text-foreground group-hover:underline">
                  Ver componentes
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
    </div>
  )
}

const componentSections = [
  {
    title: "Botones",
    description: "Botones primarios, secundarios, terciarios y variantes.",
    href: "/designsystem/components/buttons",
  },
  {
    title: "Formularios",
    description: "Campos de texto, selectores, checkboxes, radios y más.",
    href: "/designsystem/components/forms",
  },
  {
    title: "Navegación",
    description: "Barras de navegación, menús, tabs y breadcrumbs.",
    href: "/designsystem/components/navigation",
  },
  {
    title: "Tarjetas",
    description: "Diferentes estilos de tarjetas para mostrar contenido.",
    href: "/designsystem/components/cards",
  },
  {
    title: "Modales",
    description: "Diálogos, popovers y tooltips.",
    href: "/designsystem/components/modals",
  },
  {
    title: "Tablas",
    description: "Tablas para mostrar datos estructurados.",
    href: "/designsystem/components/tables",
  },
  {
    title: "Notificaciones",
    description: "Alertas, toasts y badges.",
    href: "/designsystem/components/notifications",
  },
  {
    title: "Loaders",
    description: "Indicadores de carga y progreso.",
    href: "/designsystem/components/loaders",
  },
  {
    title: "Visualización de datos",
    description: "Gráficos, estadísticas y visualizaciones.",
    href: "/designsystem/components/data-visualization",
  },
]
