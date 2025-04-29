export default function TypographyPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tipografía</h1>
        <p className="text-muted-foreground">Fuentes, tamaños, pesos y jerarquía tipográfica.</p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Fuentes</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Inter</h3>
                <p className="text-muted-foreground mb-4">
                  Nuestra fuente principal para todo el contenido de la interfaz. Es una fuente sans-serif moderna y
                  legible que funciona bien en diferentes tamaños.
                </p>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="font-sans">
                    ABCDEFGHIJKLMNOPQRSTUVWXYZ <br />
                    abcdefghijklmnopqrstuvwxyz <br />
                    0123456789 !@#$%^&*()
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Monospace</h3>
                <p className="text-muted-foreground mb-4">
                  Utilizada para código, datos técnicos y contenido que requiere alineación precisa.
                </p>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="font-mono">
                    ABCDEFGHIJKLMNOPQRSTUVWXYZ <br />
                    abcdefghijklmnopqrstuvwxyz <br />
                    0123456789 !@#$%^&*()
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Jerarquía de Encabezados</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-6">
              <div>
                <h1 className="text-4xl font-bold tracking-tight">Encabezado 1</h1>
                <p className="text-sm text-muted-foreground mt-1">text-4xl font-bold tracking-tight</p>
              </div>
              <div>
                <h2 className="text-3xl font-bold tracking-tight">Encabezado 2</h2>
                <p className="text-sm text-muted-foreground mt-1">text-3xl font-bold tracking-tight</p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold">Encabezado 3</h3>
                <p className="text-sm text-muted-foreground mt-1">text-2xl font-semibold</p>
              </div>
              <div>
                <h4 className="text-xl font-semibold">Encabezado 4</h4>
                <p className="text-sm text-muted-foreground mt-1">text-xl font-semibold</p>
              </div>
              <div>
                <h5 className="text-lg font-medium">Encabezado 5</h5>
                <p className="text-sm text-muted-foreground mt-1">text-lg font-medium</p>
              </div>
              <div>
                <h6 className="text-base font-medium">Encabezado 6</h6>
                <p className="text-sm text-muted-foreground mt-1">text-base font-medium</p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Texto de Cuerpo</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-6">
              <div>
                <p className="text-lg">Texto grande</p>
                <p className="text-sm text-muted-foreground mt-1">text-lg</p>
              </div>
              <div>
                <p className="text-base">Texto base</p>
                <p className="text-sm text-muted-foreground mt-1">text-base</p>
              </div>
              <div>
                <p className="text-sm">Texto pequeño</p>
                <p className="text-sm text-muted-foreground mt-1">text-sm</p>
              </div>
              <div>
                <p className="text-xs">Texto extra pequeño</p>
                <p className="text-sm text-muted-foreground mt-1">text-xs</p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Pesos de Fuente</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-6">
              <div>
                <p className="font-light">Texto ligero (300)</p>
                <p className="text-sm text-muted-foreground mt-1">font-light</p>
              </div>
              <div>
                <p className="font-normal">Texto normal (400)</p>
                <p className="text-sm text-muted-foreground mt-1">font-normal</p>
              </div>
              <div>
                <p className="font-medium">Texto medio (500)</p>
                <p className="text-sm text-muted-foreground mt-1">font-medium</p>
              </div>
              <div>
                <p className="font-semibold">Texto semi-negrita (600)</p>
                <p className="text-sm text-muted-foreground mt-1">font-semibold</p>
              </div>
              <div>
                <p className="font-bold">Texto negrita (700)</p>
                <p className="text-sm text-muted-foreground mt-1">font-bold</p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Uso y Mejores Prácticas</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ul className="ml-6 list-disc space-y-2">
                <li>Mantén una jerarquía clara utilizando los tamaños y pesos adecuados.</li>
                <li>Limita el uso de diferentes tamaños de texto en una misma página para mantener la coherencia.</li>
                <li>Utiliza el espaciado adecuado entre líneas para mejorar la legibilidad.</li>
                <li>Asegúrate de que el contraste entre el texto y el fondo sea suficiente (mínimo AA).</li>
                <li>No uses texto demasiado pequeño (menos de 12px) para información importante.</li>
                <li>Utiliza alineación a la izquierda para la mayoría del texto para mejorar la legibilidad.</li>
                <li>Evita el uso excesivo de texto en mayúsculas, ya que puede dificultar la lectura.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
