"use client"

import { Button } from "@/components/ui/button"
import { CodeBlock } from "@/components/designsystem/code-block"
import { WhiteSection } from "@/components/designsystem/white-section"

export default function NavigationPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Navegación</h1>
        <p className="text-muted-foreground">
          Componentes de navegación para ayudar a los usuarios a moverse por la aplicación.
        </p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Barra de Navegación</h2>
          <WhiteSection>
            <div className="mb-6">
              <div className="flex flex-col space-y-4">
                <div className="rounded-lg border">
                  <div className="flex h-16 items-center justify-between px-6">
                    <div className="flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-6 w-6 mr-2"
                      >
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                      </svg>
                      <span className="text-lg font-bold">Mi Aplicación</span>
                    </div>
                    <div className="hidden md:flex space-x-4">
                      <a href="#" className="text-primary font-medium">
                        Inicio
                      </a>
                      <a href="#" className="text-gray-600 hover:text-primary">
                        Productos
                      </a>
                      <a href="#" className="text-gray-600 hover:text-primary">
                        Servicios
                      </a>
                      <a href="#" className="text-gray-600 hover:text-primary">
                        Contacto
                      </a>
                    </div>
                    <div className="md:hidden">
                      <button className="p-2">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-6 w-6"
                        >
                          <line x1="3" y1="12" x2="21" y2="12" />
                          <line x1="3" y1="6" x2="21" y2="6" />
                          <line x1="3" y1="18" x2="21" y2="18" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <CodeBlock
              title="Código de Barra de Navegación"
              code={`<div className="flex h-16 items-center justify-between px-6 border rounded-lg">
  <div className="flex items-center">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6 mr-2"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
    <span className="text-lg font-bold">Mi Aplicación</span>
  </div>
  <div className="hidden md:flex space-x-4">
    <a href="#" className="text-primary font-medium">
      Inicio
    </a>
    <a href="#" className="text-gray-600 hover:text-primary">
      Productos
    </a>
    <a href="#" className="text-gray-600 hover:text-primary">
      Servicios
    </a>
    <a href="#" className="text-gray-600 hover:text-primary">
      Contacto
    </a>
  </div>
  <div className="md:hidden">
    <button className="p-2">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </svg>
    </button>
  </div>
</div>`}
            />
          </WhiteSection>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Tabs</h2>
          <WhiteSection>
            <div className="mb-6">
              <div className="border-b">
                <div className="flex -mb-px">
                  <button className="px-4 py-2 border-b-2 border-primary text-primary font-medium">General</button>
                  <button className="px-4 py-2 text-gray-600 hover:text-primary">Configuración</button>
                  <button className="px-4 py-2 text-gray-600 hover:text-primary">Notificaciones</button>
                  <button className="px-4 py-2 text-gray-600 hover:text-primary">Seguridad</button>
                </div>
              </div>
              <div className="p-4">
                <p>Contenido de la pestaña seleccionada.</p>
              </div>
            </div>

            <CodeBlock
              title="Código de Tabs"
              code={`<div className="border-b">
  <div className="flex -mb-px">
    <button className="px-4 py-2 border-b-2 border-primary text-primary font-medium">
      General
    </button>
    <button className="px-4 py-2 text-gray-600 hover:text-primary">
      Configuración
    </button>
    <button className="px-4 py-2 text-gray-600 hover:text-primary">
      Notificaciones
    </button>
    <button className="px-4 py-2 text-gray-600 hover:text-primary">
      Seguridad
    </button>
  </div>
</div>
<div className="p-4">
  <p>Contenido de la pestaña seleccionada.</p>
</div>`}
            />
          </WhiteSection>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Breadcrumbs</h2>
          <WhiteSection>
            <div className="mb-6">
              <nav className="flex" aria-label="Breadcrumb">
                <ol className="inline-flex items-center space-x-1 md:space-x-3">
                  <li className="inline-flex items-center">
                    <a
                      href="#"
                      className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-primary"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-4 h-4 mr-2"
                      >
                        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                        <polyline points="9 22 9 12 15 12 15 22" />
                      </svg>
                      Inicio
                    </a>
                  </li>
                  <li>
                    <div className="flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-4 h-4 text-gray-400"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                      <a href="#" className="ml-1 text-sm font-medium text-gray-700 hover:text-primary md:ml-2">
                        Categoría
                      </a>
                    </div>
                  </li>
                  <li aria-current="page">
                    <div className="flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-4 h-4 text-gray-400"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                      <span className="ml-1 text-sm font-medium text-primary md:ml-2">Producto</span>
                    </div>
                  </li>
                </ol>
              </nav>
            </div>

            <CodeBlock
              title="Código de Breadcrumbs"
              code={`<nav className="flex" aria-label="Breadcrumb">
  <ol className="inline-flex items-center space-x-1 md:space-x-3">
    <li className="inline-flex items-center">
      <a href="#" className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-primary">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-4 h-4 mr-2"
        >
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
        Inicio
      </a>
    </li>
    <li>
      <div className="flex items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-4 h-4 text-gray-400"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
        <a href="#" className="ml-1 text-sm font-medium text-gray-700 hover:text-primary md:ml-2">
          Categoría
        </a>
      </div>
    </li>
    <li aria-current="page">
      <div className="flex items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-4 h-4 text-gray-400"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
        <span className="ml-1 text-sm font-medium text-primary md:ml-2">Producto</span>
      </div>
    </li>
  </ol>
</nav>`}
            />
          </WhiteSection>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Menú Desplegable</h2>
          <WhiteSection>
            <div className="mb-6">
              <div className="relative inline-block text-left">
                <div>
                  <Button
                    variant="outline"
                    className="inline-flex w-full justify-center gap-x-1.5 rounded-md px-3 py-2"
                    id="menu-button"
                    aria-expanded="true"
                    aria-haspopup="true"
                  >
                    Opciones
                    <svg
                      className="-mr-1 h-5 w-5 text-gray-400"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </Button>
                </div>

                <div className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <div className="py-1" role="none">
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Editar
                    </a>
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Duplicar
                    </a>
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Archivar
                    </a>
                    <a href="#" className="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100">
                      Eliminar
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <CodeBlock
              title="Código de Menú Desplegable"
              code={`import { Button } from "@/components/ui/button"

<div className="relative inline-block text-left">
  <div>
    <Button
      variant="outline"
      className="inline-flex w-full justify-center gap-x-1.5 rounded-md px-3 py-2"
      id="menu-button"
      aria-expanded="true"
      aria-haspopup="true"
    >
      Opciones
      <svg
        className="-mr-1 h-5 w-5 text-gray-400"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
          clipRule="evenodd"
        />
      </svg>
    </Button>
  </div>

  <div className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
    <div className="py-1" role="none">
      <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
        Editar
      </a>
      <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
        Duplicar
      </a>
      <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
        Archivar
      </a>
      <a href="#" className="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100">
        Eliminar
      </a>
    </div>
  </div>
</div>`}
            />
          </WhiteSection>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Mejores Prácticas</h2>
          <WhiteSection>
            <ul className="ml-6 list-disc space-y-2">
              <li>
                <strong>Consistencia:</strong> Mantén un estilo coherente en todos los elementos de navegación.
              </li>
              <li>
                <strong>Claridad:</strong> Asegúrate de que los usuarios siempre sepan dónde están y cómo llegar a donde
                quieren ir.
              </li>
              <li>
                <strong>Feedback visual:</strong> Proporciona indicaciones claras sobre la ubicación actual del usuario.
              </li>
              <li>
                <strong>Accesibilidad:</strong> Asegúrate de que la navegación sea accesible mediante teclado y lectores
                de pantalla.
              </li>
              <li>
                <strong>Responsive:</strong> Adapta la navegación a diferentes tamaños de pantalla.
              </li>
              <li>
                <strong>Simplicidad:</strong> Evita sobrecargar la navegación con demasiadas opciones.
              </li>
            </ul>
          </WhiteSection>
        </section>
      </div>
    </div>
  )
}
