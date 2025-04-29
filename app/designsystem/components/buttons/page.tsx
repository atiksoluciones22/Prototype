"use client"

import { Button } from "@/components/ui/button"
import { CodeBlock } from "@/components/designsystem/code-block"
import { WhiteSection } from "@/components/designsystem/white-section"

export default function ButtonsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Botones</h1>
        <p className="text-muted-foreground">Componentes de botón para diferentes acciones y contextos.</p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Variantes de Botones</h2>
          <WhiteSection>
            <div className="flex flex-wrap gap-4 mb-6">
              <Button variant="default">Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button variant="destructive">Destructive</Button>
            </div>

            <CodeBlock
              title="Código de Variantes de Botones"
              code={`import { Button } from "@/components/ui/button"

// Variante Default (Primaria)
<Button variant="default">Default</Button>

// Variante Secundaria
<Button variant="secondary">Secondary</Button>

// Variante Outline
<Button variant="outline">Outline</Button>

// Variante Ghost
<Button variant="ghost">Ghost</Button>

// Variante Link
<Button variant="link">Link</Button>

// Variante Destructive
<Button variant="destructive">Destructive</Button>`}
            />
          </WhiteSection>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Tamaños de Botones</h2>
          <WhiteSection>
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button size="icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
              </Button>
            </div>

            <CodeBlock
              title="Código de Tamaños de Botones"
              code={`import { Button } from "@/components/ui/button"

// Botón Pequeño
<Button size="sm">Small</Button>

// Botón Tamaño Default
<Button size="default">Default</Button>

// Botón Grande
<Button size="lg">Large</Button>

// Botón Icono
<Button size="icon">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
  >
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
</Button>`}
            />
          </WhiteSection>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Estados de Botones</h2>
          <WhiteSection>
            <div className="flex flex-wrap gap-4 mb-6">
              <Button>Normal</Button>
              <Button disabled>Disabled</Button>
              <Button className="opacity-50 cursor-not-allowed">Loading</Button>
              <Button variant="outline" className="border-green-500 text-green-500 hover:bg-green-50">
                Success
              </Button>
              <Button variant="outline" className="border-red-500 text-red-500 hover:bg-red-50">
                Error
              </Button>
            </div>

            <CodeBlock
              title="Código de Estados de Botones"
              code={`import { Button } from "@/components/ui/button"

// Botón Normal
<Button>Normal</Button>

// Botón Deshabilitado
<Button disabled>Disabled</Button>

// Botón Cargando
<Button className="opacity-50 cursor-not-allowed">Loading</Button>

// Botón Éxito
<Button variant="outline" className="border-green-500 text-green-500 hover:bg-green-50">
  Success
</Button>

// Botón Error
<Button variant="outline" className="border-red-500 text-red-500 hover:bg-red-50">
  Error
</Button>`}
            />
          </WhiteSection>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Botones con Iconos</h2>
          <WhiteSection>
            <div className="flex flex-wrap gap-4 mb-6">
              <Button>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mr-2 h-4 w-4"
                >
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
                Añadir
              </Button>
              <Button variant="outline">
                Descargar
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="ml-2 h-4 w-4"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </Button>
              <Button variant="secondary">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mr-2 h-4 w-4"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="m16 12-4 4-4-4" />
                  <path d="M12 8v8" />
                </svg>
                Más opciones
              </Button>
            </div>

            <CodeBlock
              title="Código de Botones con Iconos"
              code={`import { Button } from "@/components/ui/button"

// Botón con Icono a la Izquierda
<Button>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="mr-2 h-4 w-4"
  >
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
  Añadir
</Button>

// Botón con Icono a la Derecha
<Button variant="outline">
  Descargar
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="ml-2 h-4 w-4"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
</Button>

// Botón Secundario con Icono
<Button variant="secondary">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="mr-2 h-4 w-4"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="m16 12-4 4-4-4" />
    <path d="M12 8v8" />
  </svg>
  Más opciones
</Button>`}
            />
          </WhiteSection>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Grupos de Botones</h2>
          <WhiteSection>
            <div className="mb-6">
              <div className="inline-flex rounded-md shadow-sm" role="group">
                <button
                  type="button"
                  className="px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-l-lg hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700"
                >
                  Día
                </button>
                <button
                  type="button"
                  className="px-4 py-2 text-sm font-medium text-gray-900 bg-white border-t border-b border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700"
                >
                  Semana
                </button>
                <button
                  type="button"
                  className="px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-r-lg hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700"
                >
                  Mes
                </button>
              </div>
            </div>

            <CodeBlock
              title="Código de Grupos de Botones"
              code={`// Grupo de Botones
<div className="inline-flex rounded-md shadow-sm" role="group">
  <button
    type="button"
    className="px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-l-lg hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700"
  >
    Día
  </button>
  <button
    type="button"
    className="px-4 py-2 text-sm font-medium text-gray-900 bg-white border-t border-b border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700"
  >
    Semana
  </button>
  <button
    type="button"
    className="px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-r-lg hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700"
  >
    Mes
  </button>
</div>`}
            />
          </WhiteSection>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Mejores Prácticas</h2>
          <WhiteSection>
            <ul className="ml-6 list-disc space-y-2">
              <li>
                <strong>Etiquetas claras:</strong> Usa verbos de acción que describan claramente lo que hace el botón.
              </li>
              <li>
                <strong>Jerarquía visual:</strong> Usa diferentes variantes para indicar la importancia de las acciones.
              </li>
              <li>
                <strong>Consistencia:</strong> Mantén un estilo coherente en toda la aplicación.
              </li>
              <li>
                <strong>Tamaño adecuado:</strong> Asegúrate de que los botones sean lo suficientemente grandes para ser
                objetivos táctiles efectivos.
              </li>
              <li>
                <strong>Feedback:</strong> Proporciona retroalimentación visual cuando los botones están deshabilitados,
                en hover o activos.
              </li>
              <li>
                <strong>Accesibilidad:</strong> Asegúrate de que los botones sean accesibles mediante teclado y tengan
                suficiente contraste.
              </li>
            </ul>
          </WhiteSection>
        </section>
      </div>
    </div>
  )
}
