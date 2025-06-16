export default function ImagesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Imágenes</h1>
        <p className="text-muted-foreground">Guías para el uso de imágenes, estilos y formatos.</p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Tipos de Imágenes</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Fotografías</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <div className="aspect-video rounded-md overflow-hidden bg-muted">
                      <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">
                        Fotografía de ejemplo
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Utiliza fotografías de alta calidad que representen adecuadamente el contenido y transmitan la
                      emoción deseada.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <ul className="ml-6 list-disc space-y-1 text-sm">
                      <li>Resolución mínima de 1920x1080 para imágenes de banner.</li>
                      <li>Formato preferido: JPG para fotograf��as, PNG para imágenes con transparencia.</li>
                      <li>Optimiza las imágenes para web sin comprometer la calidad.</li>
                      <li>Utiliza fotografías con buena iluminación y composición.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Ilustraciones</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <div className="aspect-video rounded-md overflow-hidden bg-muted">
                      <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">
                        Ilustración de ejemplo
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Las ilustraciones pueden ayudar a explicar conceptos complejos o añadir personalidad a la
                      interfaz.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <ul className="ml-6 list-disc space-y-1 text-sm">
                      <li>Mantén un estilo coherente en todas las ilustraciones.</li>
                      <li>Utiliza la paleta de colores del sistema de diseño.</li>
                      <li>Formato preferido: SVG para ilustraciones vectoriales.</li>
                      <li>Asegúrate de que las ilustraciones sean accesibles y comprensibles.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Iconos y Gráficos</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <div className="aspect-video rounded-md overflow-hidden bg-muted">
                      <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">
                        Iconos y gráficos de ejemplo
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Los iconos y gráficos pueden mejorar la navegación y ayudar a los usuarios a identificar
                      rápidamente las funciones.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <ul className="ml-6 list-disc space-y-1 text-sm">
                      <li>Utiliza iconos de la biblioteca de iconos establecida.</li>
                      <li>Mantén la consistencia en el estilo y tamaño de los iconos.</li>
                      <li>Formato preferido: SVG para iconos y gráficos.</li>
                      <li>Asegúrate de que los iconos sean reconocibles y significativos.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Estilos y Tratamientos</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Bordes y Esquinas</h3>
                <div className="grid gap-4 sm:grid-cols-3">
                  {borderStyles.map((style) => (
                    <div key={style.name} className="space-y-2">
                      <div className={`aspect-square w-full bg-muted ${style.class}`} style={{ overflow: "hidden" }}>
                        <div className="w-full h-full bg-primary/20 flex items-center justify-center">
                          <span className="text-xs text-center">{style.name}</span>
                        </div>
                      </div>
                      <p className="text-xs text-center text-muted-foreground">{style.class}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Sombras y Elevación</h3>
                <div className="grid gap-4 sm:grid-cols-3">
                  {shadowStyles.map((style) => (
                    <div key={style.name} className="space-y-2">
                      <div className={`aspect-square w-full bg-background ${style.class} rounded-md`}>
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-xs text-center">{style.name}</span>
                        </div>
                      </div>
                      <p className="text-xs text-center text-muted-foreground">{style.class}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Filtros y Efectos</h3>
                <div className="grid gap-4 sm:grid-cols-3">
                  {filterStyles.map((style) => (
                    <div key={style.name} className="space-y-2">
                      <div className="aspect-square w-full bg-muted rounded-md overflow-hidden">
                        <div
                          className="w-full h-full bg-primary/20 flex items-center justify-center"
                          style={{ filter: style.filter }}
                        >
                          <span className="text-xs text-center">{style.name}</span>
                        </div>
                      </div>
                      <p className="text-xs text-center text-muted-foreground">{style.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Uso de Imágenes en Componentes</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Tarjetas con Imágenes</h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="rounded-lg border overflow-hidden">
                    <div className="aspect-video w-full bg-muted"></div>
                    <div className="p-4">
                      <h4 className="font-semibold mb-2">Título de la Tarjeta</h4>
                      <p className="text-sm text-muted-foreground">
                        Descripción breve de la tarjeta con información relevante.
                      </p>
                    </div>
                  </div>
                  <div className="rounded-lg border overflow-hidden">
                    <div className="p-4">
                      <h4 className="font-semibold mb-2">Título de la Tarjeta</h4>
                      <p className="text-sm text-muted-foreground">
                        Descripción breve de la tarjeta con información relevante.
                      </p>
                    </div>
                    <div className="aspect-video w-full bg-muted"></div>
                  </div>
                  <div className="rounded-lg border overflow-hidden flex">
                    <div className="w-1/3 bg-muted"></div>
                    <div className="w-2/3 p-4">
                      <h4 className="font-semibold mb-2">Título de la Tarjeta</h4>
                      <p className="text-sm text-muted-foreground">
                        Descripción breve de la tarjeta con información relevante.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Avatares y Perfiles</h3>
                <div className="flex flex-wrap gap-6">
                  {avatarSizes.map((size) => (
                    <div key={size.name} className="flex flex-col items-center space-y-2">
                      <div className={`${size.class} rounded-full bg-muted`}></div>
                      <span className="text-xs text-muted-foreground">{size.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Banners y Héroes</h3>
                <div className="space-y-4">
                  <div className="relative rounded-lg overflow-hidden">
                    <div className="aspect-[21/9] w-full bg-muted"></div>
                    <div className="absolute inset-0 flex items-center justify-center p-6 bg-black/40">
                      <div className="text-center text-white">
                        <h4 className="text-2xl font-bold mb-2">Título del Banner</h4>
                        <p className="max-w-md mx-auto">
                          Texto descriptivo que acompaña al banner y proporciona contexto adicional.
                        </p>
                      </div>
                    </div>
                  </div>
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
                <li>
                  <strong>Optimización:</strong> Optimiza las imágenes para web para mejorar el rendimiento sin
                  comprometer la calidad.
                </li>
                <li>
                  <strong>Responsividad:</strong> Utiliza imágenes responsivas que se adapten a diferentes tamaños de
                  pantalla.
                </li>
                <li>
                  <strong>Accesibilidad:</strong> Proporciona texto alternativo (alt) descriptivo para todas las
                  imágenes.
                </li>
                <li>
                  <strong>Consistencia:</strong> Mantén un estilo coherente en todas las imágenes utilizadas en la
                  aplicación.
                </li>
                <li>
                  <strong>Relevancia:</strong> Utiliza imágenes que sean relevantes para el contenido y aporten valor.
                </li>
                <li>
                  <strong>Calidad:</strong> Utiliza imágenes de alta calidad que representen adecuadamente la marca.
                </li>
                <li>
                  <strong>Carga diferida:</strong> Implementa carga diferida (lazy loading) para mejorar el rendimiento.
                </li>
                <li>
                  <strong>Formatos modernos:</strong> Considera el uso de formatos modernos como WebP para mejor
                  compresión.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

const borderStyles = [
  { name: "Sin bordes", class: "rounded-none" },
  { name: "Bordes redondeados (sm)", class: "rounded-sm" },
  { name: "Bordes redondeados (md)", class: "rounded-md" },
  { name: "Bordes redondeados (lg)", class: "rounded-lg" },
  { name: "Bordes redondeados (xl)", class: "rounded-xl" },
  { name: "Bordes circulares", class: "rounded-full" },
]

const shadowStyles = [
  { name: "Sin sombra", class: "" },
  { name: "Sombra (sm)", class: "shadow-sm" },
  { name: "Sombra (md)", class: "shadow" },
  { name: "Sombra (lg)", class: "shadow-lg" },
  { name: "Sombra (xl)", class: "shadow-xl" },
  { name: "Sombra (2xl)", class: "shadow-2xl" },
]

const filterStyles = [
  { name: "Normal", filter: "none", description: "Sin filtro" },
  { name: "Escala de grises", filter: "grayscale(100%)", description: "grayscale(100%)" },
  { name: "Sepia", filter: "sepia(100%)", description: "sepia(100%)" },
  { name: "Blur", filter: "blur(4px)", description: "blur(4px)" },
  { name: "Brillo", filter: "brightness(150%)", description: "brightness(150%)" },
  { name: "Contraste", filter: "contrast(200%)", description: "contrast(200%)" },
]

const avatarSizes = [
  { name: "xs", class: "h-6 w-6" },
  { name: "sm", class: "h-8 w-8" },
  { name: "md", class: "h-10 w-10" },
  { name: "lg", class: "h-12 w-12" },
  { name: "xl", class: "h-16 w-16" },
  { name: "2xl", class: "h-24 w-24" },
]
