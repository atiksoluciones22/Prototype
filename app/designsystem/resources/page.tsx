export default function ResourcesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Recursos</h1>
        <p className="text-muted-foreground">
          Herramientas, bibliotecas y recursos para implementar el sistema de diseño.
        </p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Bibliotecas y Frameworks</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {libraries.map((resource) => (
              <div key={resource.title} className="rounded-lg border p-6 space-y-4">
                <h3 className="font-semibold">{resource.title}</h3>
                <p className="text-sm text-muted-foreground">{resource.description}</p>
                <a
                  href={resource.link}
                  className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                >
                  Visitar sitio
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Herramientas de Diseño</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {designTools.map((tool) => (
              <div key={tool.title} className="rounded-lg border p-6 space-y-4">
                <h3 className="font-semibold">{tool.title}</h3>
                <p className="text-sm text-muted-foreground">{tool.description}</p>
                <a
                  href={tool.link}
                  className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                >
                  Visitar sitio
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Recursos de Iconos</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {iconResources.map((resource) => (
              <div key={resource.title} className="rounded-lg border p-6 space-y-4">
                <h3 className="font-semibold">{resource.title}</h3>
                <p className="text-sm text-muted-foreground">{resource.description}</p>
                <a
                  href={resource.link}
                  className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                >
                  Visitar sitio
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Plantillas y Kits de Inicio</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {templates.map((template) => (
              <div key={template.title} className="rounded-lg border p-6 space-y-4">
                <h3 className="font-semibold">{template.title}</h3>
                <p className="text-sm text-muted-foreground">{template.description}</p>
                <a
                  href={template.link}
                  className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                >
                  Descargar
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Documentación y Guías</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <a href="#" className="text-primary hover:underline">
                    Guía de Implementación para Desarrolladores
                  </a>
                </li>
                <li>
                  <a href="#" className="text-primary hover:underline">
                    Manual de Estilo para Diseñadores
                  </a>
                </li>
                <li>
                  <a href="#" className="text-primary hover:underline">
                    Guía de Accesibilidad
                  </a>
                </li>
                <li>
                  <a href="#" className="text-primary hover:underline">
                    Mejores Prácticas de Rendimiento
                  </a>
                </li>
                <li>
                  <a href="#" className="text-primary hover:underline">
                    Guía de Contribución al Sistema de Diseño
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

const libraries = [
  {
    title: "React",
    description: "Biblioteca JavaScript para construir interfaces de usuario.",
    link: "https://reactjs.org/",
  },
  {
    title: "Next.js",
    description: "Framework de React para aplicaciones web con renderizado del lado del servidor.",
    link: "https://nextjs.org/",
  },
  {
    title: "Tailwind CSS",
    description: "Framework CSS utilitario para construir diseños personalizados rápidamente.",
    link: "https://tailwindcss.com/",
  },
  {
    title: "shadcn/ui",
    description: "Componentes de interfaz de usuario reutilizables construidos con Radix UI y Tailwind CSS.",
    link: "https://ui.shadcn.com/",
  },
]

const designTools = [
  {
    title: "Figma",
    description: "Herramienta de diseño de interfaz de usuario basada en la web para colaboración en tiempo real.",
    link: "https://www.figma.com/",
  },
  {
    title: "Adobe XD",
    description: "Herramienta de diseño de experiencia de usuario para aplicaciones web y móviles.",
    link: "https://www.adobe.com/products/xd.html",
  },
  {
    title: "Sketch",
    description:
      "Herramienta de diseño de interfaz de usuario para macOS con enfoque en diseño de productos digitales.",
    link: "https://www.sketch.com/",
  },
  {
    title: "Zeplin",
    description:
      "Plataforma de colaboración para diseñadores y desarrolladores para entregar diseños con especificaciones y recursos.",
    link: "https://zeplin.io/",
  },
]

const iconResources = [
  {
    title: "Lucide Icons",
    description: "Biblioteca de iconos de código abierto con más de 500 iconos.",
    link: "https://lucide.dev/",
  },
  {
    title: "Heroicons",
    description: "Iconos SVG hechos a mano por los creadores de Tailwind CSS.",
    link: "https://heroicons.com/",
  },
  {
    title: "Font Awesome",
    description: "Biblioteca de iconos y kit de herramientas con miles de iconos vectoriales y sociales.",
    link: "https://fontawesome.com/",
  },
  {
    title: "Material Icons",
    description: "Iconos de Material Design de Google, disponibles en varios estilos y formatos.",
    link: "https://fonts.google.com/icons",
  },
]

const templates = [
  {
    title: "Kit de Inicio de Componentes",
    description: "Plantilla con todos los componentes básicos implementados según nuestro sistema de diseño.",
    link: "#",
  },
  {
    title: "Plantilla de Dashboard",
    description: "Plantilla completa de dashboard con navegación, tablas, gráficos y formularios.",
    link: "#",
  },
  {
    title: "Plantilla de Página de Aterrizaje",
    description: "Diseño de página de aterrizaje con secciones comunes como hero, características y testimonios.",
    link: "#",
  },
  {
    title: "Kit de Formularios",
    description: "Colección de formularios comunes como inicio de sesión, registro, contacto y más.",
    link: "#",
  },
]
