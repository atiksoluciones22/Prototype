export default function FundamentalsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Fundamentos</h1>
        <p className="text-muted-foreground">Principios, objetivos y filosofía que guían nuestro sistema de diseño.</p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Principios de Diseño</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((principle) => (
              <div key={principle.title} className="rounded-lg border bg-card p-6">
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-primary/10 p-3">{principle.icon}</div>
                  <h3 className="font-semibold">{principle.title}</h3>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{principle.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Objetivos</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <p className="mb-4">
                Nuestro sistema de diseño tiene como objetivo principal crear una experiencia de usuario coherente y de
                alta calidad en todas nuestras aplicaciones y productos. Buscamos:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Mejorar la eficiencia del equipo de desarrollo</li>
                <li>Garantizar la consistencia visual y funcional</li>
                <li>Facilitar la escalabilidad de nuestros productos</li>
                <li>Reducir la deuda técnica y de diseño</li>
                <li>Mejorar la accesibilidad de nuestras interfaces</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Filosofía</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <p className="mb-4">Nuestra filosofía se basa en crear interfaces que sean:</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg bg-muted p-4">
                  <h4 className="font-medium">Centradas en el usuario</h4>
                  <p className="text-sm text-muted-foreground">
                    Diseñamos pensando primero en las necesidades y objetivos de nuestros usuarios.
                  </p>
                </div>
                <div className="rounded-lg bg-muted p-4">
                  <h4 className="font-medium">Accesibles</h4>
                  <p className="text-sm text-muted-foreground">
                    Creamos interfaces que pueden ser utilizadas por personas con diferentes capacidades.
                  </p>
                </div>
                <div className="rounded-lg bg-muted p-4">
                  <h4 className="font-medium">Consistentes</h4>
                  <p className="text-sm text-muted-foreground">
                    Mantenemos patrones coherentes para crear experiencias predecibles.
                  </p>
                </div>
                <div className="rounded-lg bg-muted p-4">
                  <h4 className="font-medium">Eficientes</h4>
                  <p className="text-sm text-muted-foreground">
                    Optimizamos los flujos de trabajo para que los usuarios logren sus objetivos con el mínimo esfuerzo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

const principles = [
  {
    title: "Claridad",
    description: "Eliminamos la ambigüedad. Hacemos que las interfaces sean intuitivas y fáciles de entender.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 text-primary"
      >
        <path d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
        <path d="M12 8v-2" />
        <path d="M12 18v-2" />
        <path d="M8 12H6" />
        <path d="M18 12h-2" />
      </svg>
    ),
  },
  {
    title: "Eficiencia",
    description: "Optimizamos los flujos de trabajo para que los usuarios logren sus objetivos con el mínimo esfuerzo.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 text-primary"
      >
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
  {
    title: "Consistencia",
    description: "Mantenemos patrones coherentes para crear experiencias predecibles y familiares.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 text-primary"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M6 8h.01" />
        <path d="M10 8h.01" />
        <path d="M14 8h.01" />
        <path d="M18 8h.01" />
        <path d="M6 12h.01" />
        <path d="M10 12h.01" />
        <path d="M14 12h.01" />
        <path d="M18 12h.01" />
        <path d="M6 16h.01" />
        <path d="M10 16h.01" />
        <path d="M14 16h.01" />
        <path d="M18 16h.01" />
      </svg>
    ),
  },
  {
    title: "Accesibilidad",
    description:
      "Diseñamos para todos, asegurando que nuestras interfaces sean utilizables por personas con diferentes capacidades.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 text-primary"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" />
      </svg>
    ),
  },
  {
    title: "Feedback",
    description: "Proporcionamos retroalimentación clara y oportuna para las acciones del usuario.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 text-primary"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <path d="M8 9h.01" />
        <path d="M12 9h.01" />
        <path d="M16 9h.01" />
      </svg>
    ),
  },
  {
    title: "Flexibilidad",
    description: "Creamos componentes adaptables que funcionan en diferentes contextos y dispositivos.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 text-primary"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
]
