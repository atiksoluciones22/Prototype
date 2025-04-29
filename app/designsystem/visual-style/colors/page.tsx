export default function ColorsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Colores</h1>
        <p className="text-muted-foreground">Paleta de colores primarios, secundarios, de acento y escala de grises.</p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Colores Primarios</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {primaryColors.map((color) => (
              <div key={color.name} className="space-y-2">
                <div className="h-24 rounded-lg" style={{ backgroundColor: color.value }}></div>
                <div>
                  <h3 className="font-medium">{color.name}</h3>
                  <p className="text-sm text-muted-foreground">{color.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Colores Secundarios</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {secondaryColors.map((color) => (
              <div key={color.name} className="space-y-2">
                <div className="h-24 rounded-lg" style={{ backgroundColor: color.value }}></div>
                <div>
                  <h3 className="font-medium">{color.name}</h3>
                  <p className="text-sm text-muted-foreground">{color.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Escala de Grises</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {grayScale.map((color) => (
              <div key={color.name} className="space-y-2">
                <div className="h-24 rounded-lg" style={{ backgroundColor: color.value }}></div>
                <div>
                  <h3 className="font-medium">{color.name}</h3>
                  <p className="text-sm text-muted-foreground">{color.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Colores Semánticos</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {semanticColors.map((color) => (
              <div key={color.name} className="space-y-2">
                <div className="h-24 rounded-lg" style={{ backgroundColor: color.value }}></div>
                <div>
                  <h3 className="font-medium">{color.name}</h3>
                  <p className="text-sm text-muted-foreground">{color.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Uso de Colores</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <p className="mb-4">
                Nuestros colores están diseñados para crear interfaces coherentes y accesibles. Sigue estas pautas al
                utilizarlos:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Usa los colores primarios para elementos principales de la interfaz y acciones primarias.</li>
                <li>Los colores secundarios son para elementos de apoyo y acciones secundarias.</li>
                <li>
                  Utiliza los colores semánticos de manera consistente para transmitir significado (éxito, error,
                  advertencia, información).
                </li>
                <li>
                  Asegúrate de que haya suficiente contraste entre el texto y el fondo (mínimo AA para texto normal, AAA
                  para texto pequeño).
                </li>
                <li>No uses el color como único medio para transmitir información importante.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

const primaryColors = [
  { name: "Primary", value: "#0070f3" },
  { name: "Primary Light", value: "#3291ff" },
  { name: "Primary Dark", value: "#0761d1" },
]

const secondaryColors = [
  { name: "Secondary", value: "#7928ca" },
  { name: "Secondary Light", value: "#8a3fd1" },
  { name: "Secondary Dark", value: "#6622aa" },
]

const grayScale = [
  { name: "Gray 100", value: "#f8f9fc" },
  { name: "Gray 200", value: "#edf1f7" },
  { name: "Gray 300", value: "#e4e9f2" },
  { name: "Gray 400", value: "#c5cee0" },
  { name: "Gray 500", value: "#8f9bb3" },
  { name: "Gray 600", value: "#6e7a91" },
  { name: "Gray 700", value: "#4c5772" },
  { name: "Gray 800", value: "#2e3a59" },
  { name: "Gray 900", value: "#222b45" },
]

const semanticColors = [
  { name: "Success", value: "#00e096" },
  { name: "Info", value: "#0095ff" },
  { name: "Warning", value: "#ffaa00" },
  { name: "Error", value: "#ff3d71" },
]
