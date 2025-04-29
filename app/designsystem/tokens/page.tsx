export default function TokensPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tokens</h1>
        <p className="text-muted-foreground">Tokens de diseño y sistema de nomenclatura.</p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">¿Qué son los Tokens de Diseño?</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <p>
                Los tokens de diseño son valores almacenados que definen aspectos visuales de nuestro sistema de diseño,
                como colores, espaciado, tipografía, sombras, etc. Actúan como una única fuente de verdad y ayudan a
                mantener la consistencia en todos nuestros productos.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Tokens de Color</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Colores Primarios</h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {colorTokens.primary.map((token) => (
                    <div key={token.name} className="space-y-2">
                      <div className="h-12 rounded-md" style={{ backgroundColor: `var(${token.value})` }}></div>
                      <div>
                        <p className="font-mono text-xs">{token.name}</p>
                        <p className="font-mono text-xs text-muted-foreground">{token.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Colores Semánticos</h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {colorTokens.semantic.map((token) => (
                    <div key={token.name} className="space-y-2">
                      <div className="h-12 rounded-md" style={{ backgroundColor: `var(${token.value})` }}></div>
                      <div>
                        <p className="font-mono text-xs">{token.name}</p>
                        <p className="font-mono text-xs text-muted-foreground">{token.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Tokens de Espaciado</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <div className="space-y-4">
                {spacingTokens.map((token) => (
                  <div key={token.name} className="flex items-center">
                    <div className="w-32 font-mono text-xs">{token.name}</div>
                    <div className="flex-1">
                      <div className="bg-primary h-4" style={{ width: token.value }}></div>
                    </div>
                    <div className="w-24 text-right font-mono text-xs">{token.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Tokens de Tipografía</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Tamaños de Fuente</h3>
                <div className="space-y-4">
                  {fontSizeTokens.map((token) => (
                    <div key={token.name} className="flex items-center">
                      <div className="w-32 font-mono text-xs">{token.name}</div>
                      <div className="flex-1">
                        <p style={{ fontSize: token.value }}>{token.example}</p>
                      </div>
                      <div className="w-24 text-right font-mono text-xs">{token.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Pesos de Fuente</h3>
                <div className="space-y-4">
                  {fontWeightTokens.map((token) => (
                    <div key={token.name} className="flex items-center">
                      <div className="w-32 font-mono text-xs">{token.name}</div>
                      <div className="flex-1">
                        <p style={{ fontWeight: token.value }}>{token.example}</p>
                      </div>
                      <div className="w-24 text-right font-mono text-xs">{token.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Tokens de Bordes y Sombras</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Radios de Borde</h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {borderRadiusTokens.map((token) => (
                    <div key={token.name} className="space-y-2">
                      <div className="h-16 w-16 bg-primary/20" style={{ borderRadius: token.value }}></div>
                      <div>
                        <p className="font-mono text-xs">{token.name}</p>
                        <p className="font-mono text-xs text-muted-foreground">{token.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Sombras</h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {shadowTokens.map((token) => (
                    <div key={token.name} className="space-y-2">
                      <div className="h-24 w-full bg-background rounded-md" style={{ boxShadow: token.value }}></div>
                      <div>
                        <p className="font-mono text-xs">{token.name}</p>
                        <p className="font-mono text-xs text-muted-foreground truncate">{token.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Uso de Tokens</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <p className="mb-4">
                Los tokens de diseño deben utilizarse en lugar de valores codificados directamente. Esto garantiza la
                consistencia y facilita los cambios globales.
              </p>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">En CSS/Tailwind</h3>
                  <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                    <code className="text-xs">
                      {`.button-primary {
  background-color: var(--primary);
  color: var(--primary-foreground);
  padding: var(--space-4);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
}

/* Con Tailwind */
<button className="bg-primary text-primary-foreground p-4 rounded-md text-sm font-medium">
  Botón Primario
</button>`}
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

const colorTokens = {
  primary: [
    { name: "primary", value: "--primary" },
    { name: "primary-foreground", value: "--primary-foreground" },
    { name: "secondary", value: "--secondary" },
    { name: "secondary-foreground", value: "--secondary-foreground" },
    { name: "accent", value: "--accent" },
    { name: "accent-foreground", value: "--accent-foreground" },
    { name: "muted", value: "--muted" },
    { name: "muted-foreground", value: "--muted-foreground" },
  ],
  semantic: [
    { name: "destructive", value: "--destructive" },
    { name: "destructive-foreground", value: "--destructive-foreground" },
    { name: "success", value: "--success" },
    { name: "success-foreground", value: "--success-foreground" },
    { name: "warning", value: "--warning" },
    { name: "warning-foreground", value: "--warning-foreground" },
    { name: "info", value: "--info" },
    { name: "info-foreground", value: "--info-foreground" },
  ],
}

const spacingTokens = [
  { name: "--space-1", value: "0.25rem" },
  { name: "--space-2", value: "0.5rem" },
  { name: "--space-3", value: "0.75rem" },
  { name: "--space-4", value: "1rem" },
  { name: "--space-6", value: "1.5rem" },
  { name: "--space-8", value: "2rem" },
  { name: "--space-12", value: "3rem" },
  { name: "--space-16", value: "4rem" },
]

const fontSizeTokens = [
  { name: "--font-size-xs", value: "0.75rem", example: "Texto extra pequeño" },
  { name: "--font-size-sm", value: "0.875rem", example: "Texto pequeño" },
  { name: "--font-size-base", value: "1rem", example: "Texto base" },
  { name: "--font-size-lg", value: "1.125rem", example: "Texto grande" },
  { name: "--font-size-xl", value: "1.25rem", example: "Texto extra grande" },
  { name: "--font-size-2xl", value: "1.5rem", example: "Título pequeño" },
  { name: "--font-size-3xl", value: "1.875rem", example: "Título mediano" },
  { name: "--font-size-4xl", value: "2.25rem", example: "Título grande" },
]

const fontWeightTokens = [
  { name: "--font-light", value: "300", example: "Texto ligero (300)" },
  { name: "--font-normal", value: "400", example: "Texto normal (400)" },
  { name: "--font-medium", value: "500", example: "Texto medio (500)" },
  { name: "--font-semibold", value: "600", example: "Texto semi-negrita (600)" },
  { name: "--font-bold", value: "700", example: "Texto negrita (700)" },
]

const borderRadiusTokens = [
  { name: "--radius-sm", value: "0.125rem" },
  { name: "--radius", value: "0.25rem" },
  { name: "--radius-md", value: "0.375rem" },
  { name: "--radius-lg", value: "0.5rem" },
  { name: "--radius-xl", value: "0.75rem" },
  { name: "--radius-2xl", value: "1rem" },
  { name: "--radius-full", value: "9999px" },
]

const shadowTokens = [
  { name: "--shadow-sm", value: "0 1px 2px 0 rgba(0, 0, 0, 0.05)" },
  { name: "--shadow", value: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)" },
  { name: "--shadow-md", value: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)" },
  { name: "--shadow-lg", value: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" },
  { name: "--shadow-xl", value: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" },
  { name: "--shadow-2xl", value: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" },
]
