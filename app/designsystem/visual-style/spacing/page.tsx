export default function SpacingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Espaciado</h1>
        <p className="text-muted-foreground">Sistema de espaciado, márgenes y padding.</p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Sistema de Espaciado</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <p className="mb-4">
                Nuestro sistema de espaciado se basa en una escala de 4px (0.25rem). Esto proporciona consistencia en
                toda la interfaz y facilita el diseño responsivo.
              </p>
              <div className="space-y-6">
                {spacingScale.map((spacing) => (
                  <div key={spacing.name} className="flex items-center">
                    <div className="w-24 text-sm">{spacing.name}</div>
                    <div className="flex-1">
                      <div
                        className="bg-primary h-4"
                        style={{ width: spacing.value.replace("rem", "") * 16 + "px" }}
                      ></div>
                    </div>
                    <div className="w-24 text-sm text-right">{spacing.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Espaciado en Componentes</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Padding</h3>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {paddingExamples.map((example) => (
                    <div key={example.name} className="space-y-2">
                      <div className={`border-2 border-dashed border-primary ${example.class} bg-muted`}>
                        <div className="bg-primary/20 h-16 w-full"></div>
                      </div>
                      <p className="text-sm text-center">{example.name}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Margin</h3>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {marginExamples.map((example) => (
                    <div key={example.name} className="space-y-2">
                      <div className="border-2 border-dashed border-muted-foreground bg-muted p-6">
                        <div className={`bg-primary/20 h-16 w-full ${example.class}`}></div>
                      </div>
                      <p className="text-sm text-center">{example.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Espaciado entre Elementos</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Espacio Vertical (space-y)</h3>
                <div className="space-y-2">
                  {spaceYExamples.map((example) => (
                    <div key={example.name} className="space-y-2">
                      <div className={`${example.class} bg-muted p-4 rounded-lg`}>
                        {[1, 2, 3].map((item) => (
                          <div key={item} className="bg-primary/20 h-8 w-full rounded"></div>
                        ))}
                      </div>
                      <p className="text-sm text-center">{example.name}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Espacio Horizontal (space-x)</h3>
                <div className="space-y-6">
                  {spaceXExamples.map((example) => (
                    <div key={example.name} className="space-y-2">
                      <div className={`${example.class} bg-muted p-4 rounded-lg flex`}>
                        {[1, 2, 3].map((item) => (
                          <div key={item} className="bg-primary/20 h-8 w-full rounded"></div>
                        ))}
                      </div>
                      <p className="text-sm text-center">{example.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Mejores Prácticas</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ul className="ml-6 list-disc space-y-2">
                <li>Utiliza espaciado consistente para crear ritmo visual y mejorar la legibilidad.</li>
                <li>
                  Aumenta el espaciado entre secciones distintas y reduce el espaciado entre elementos relacionados.
                </li>
                <li>Utiliza espaciado adecuado para crear jerarquía visual y guiar la atención del usuario.</li>
                <li>
                  Mantén un espaciado proporcional en diferentes tamaños de pantalla para asegurar una experiencia
                  coherente.
                </li>
                <li>
                  Evita espaciados demasiado pequeños que puedan dificultar la interacción en dispositivos táctiles.
                </li>
                <li>
                  Utiliza las clases de espaciado de Tailwind (p-*, m-*, space-*) para mantener la consistencia en todo
                  el proyecto.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

const spacingScale = [
  { name: "0", value: "0rem" },
  { name: "px", value: "0.0625rem" },
  { name: "0.5", value: "0.125rem" },
  { name: "1", value: "0.25rem" },
  { name: "2", value: "0.5rem" },
  { name: "3", value: "0.75rem" },
  { name: "4", value: "1rem" },
  { name: "5", value: "1.25rem" },
  { name: "6", value: "1.5rem" },
  { name: "8", value: "2rem" },
  { name: "10", value: "2.5rem" },
  { name: "12", value: "3rem" },
  { name: "16", value: "4rem" },
  { name: "20", value: "5rem" },
  { name: "24", value: "6rem" },
]

const paddingExamples = [
  { name: "p-2", class: "p-2" },
  { name: "p-4", class: "p-4" },
  { name: "p-6", class: "p-6" },
  { name: "p-8", class: "p-8" },
]

const marginExamples = [
  { name: "m-2", class: "m-2" },
  { name: "m-4", class: "m-4" },
  { name: "m-6", class: "m-6" },
  { name: "m-8", class: "m-8" },
]

const spaceYExamples = [
  { name: "space-y-2", class: "space-y-2" },
  { name: "space-y-4", class: "space-y-4" },
  { name: "space-y-6", class: "space-y-6" },
  { name: "space-y-8", class: "space-y-8" },
]

const spaceXExamples = [
  { name: "space-x-2", class: "space-x-2" },
  { name: "space-x-4", class: "space-x-4" },
  { name: "space-x-6", class: "space-x-6" },
  { name: "space-x-8", class: "space-x-8" },
]
