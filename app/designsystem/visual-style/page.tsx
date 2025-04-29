import Link from "next/link"

export default function VisualStylePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Estilo Visual</h1>
        <p className="text-muted-foreground">Colores, tipografía, espaciado, iconografía y tratamiento de imágenes.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visualStyleSections.map((section) => (
          <Link
            key={section.title}
            href={section.href}
            className="group relative overflow-hidden rounded-lg border bg-background p-6 hover:border-foreground/20 hover:bg-accent/50"
          >
            <div className="flex h-full flex-col justify-between">
              <div className="space-y-2">
                <h3 className="font-bold">{section.title}</h3>
                <p className="text-sm text-muted-foreground">{section.description}</p>
              </div>
              <div className="mt-4">
                <span className="inline-flex items-center text-sm font-medium text-foreground group-hover:underline">
                  Ver detalles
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

const visualStyleSections = [
  {
    title: "Colores",
    description: "Paleta de colores primarios, secundarios, de acento y escala de grises.",
    href: "/designsystem/visual-style/colors",
  },
  {
    title: "Tipografía",
    description: "Fuentes, tamaños, pesos y jerarquía tipográfica.",
    href: "/designsystem/visual-style/typography",
  },
  {
    title: "Espaciado",
    description: "Sistema de espaciado, márgenes y padding.",
    href: "/designsystem/visual-style/spacing",
  },
  {
    title: "Iconografía",
    description: "Biblioteca de iconos y guías de uso.",
    href: "/designsystem/visual-style/iconography",
  },
  {
    title: "Imágenes",
    description: "Tratamiento de imágenes, ilustraciones y fotografías.",
    href: "/designsystem/visual-style/images",
  },
]
