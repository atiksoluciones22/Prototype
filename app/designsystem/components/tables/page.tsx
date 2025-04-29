"use client"

import { Button } from "@/components/ui/button"
import { CodeBlock } from "@/components/designsystem/code-block"
import { WhiteSection } from "@/components/designsystem/white-section"

export default function TablesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tablas</h1>
        <p className="text-muted-foreground">Componentes de tabla para mostrar datos estructurados.</p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Tabla Básica</h2>
          <WhiteSection>
            <div className="mb-6 overflow-x-auto">
              <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3">
                      Nombre
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Cargo
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Departamento
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Email
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white border-b hover:bg-gray-50">
                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                      Juan Pérez
                    </th>
                    <td className="px-6 py-4">Desarrollador</td>
                    <td className="px-6 py-4">Tecnología</td>
                    <td className="px-6 py-4">juan@ejemplo.com</td>
                  </tr>
                  <tr className="bg-white border-b hover:bg-gray-50">
                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                      María García
                    </th>
                    <td className="px-6 py-4">Diseñadora</td>
                    <td className="px-6 py-4">Diseño</td>
                    <td className="px-6 py-4">maria@ejemplo.com</td>
                  </tr>
                  <tr className="bg-white hover:bg-gray-50">
                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                      Carlos López
                    </th>
                    <td className="px-6 py-4">Gerente</td>
                    <td className="px-6 py-4">Administración</td>
                    <td className="px-6 py-4">carlos@ejemplo.com</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <CodeBlock
              title="Código de Tabla Básica"
              code={`<table className="w-full text-sm text-left text-gray-500">
  <thead className="text-xs text-gray-700 uppercase bg-gray-50">
    <tr>
      <th scope="col" className="px-6 py-3">
        Nombre
      </th>
      <th scope="col" className="px-6 py-3">
        Cargo
      </th>
      <th scope="col" className="px-6 py-3">
        Departamento
      </th>
      <th scope="col" className="px-6 py-3">
        Email
      </th>
    </tr>
  </thead>
  <tbody>
    <tr className="bg-white border-b hover:bg-gray-50">
      <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
        Juan Pérez
      </th>
      <td className="px-6 py-4">Desarrollador</td>
      <td className="px-6 py-4">Tecnología</td>
      <td className="px-6 py-4">juan@ejemplo.com</td>
    </tr>
    <tr className="bg-white border-b hover:bg-gray-50">
      <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
        María García
      </th>
      <td className="px-6 py-4">Diseñadora</td>
      <td className="px-6 py-4">Diseño</td>
      <td className="px-6 py-4">maria@ejemplo.com</td>
    </tr>
    <tr className="bg-white hover:bg-gray-50">
      <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
        Carlos López
      </th>
      <td className="px-6 py-4">Gerente</td>
      <td className="px-6 py-4">Administración</td>
      <td className="px-6 py-4">carlos@ejemplo.com</td>
    </tr>
  </tbody>
</table>`}
            />
          </WhiteSection>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Tabla con Acciones</h2>
          <WhiteSection>
            <div className="mb-6 overflow-x-auto">
              <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3">
                      Producto
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Categoría
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Precio
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Stock
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white border-b hover:bg-gray-50">
                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                      Laptop Pro
                    </th>
                    <td className="px-6 py-4">Electrónica</td>
                    <td className="px-6 py-4">$1299.00</td>
                    <td className="px-6 py-4">12</td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          Editar
                        </Button>
                        <Button size="sm" variant="destructive">
                          Eliminar
                        </Button>
                      </div>
                    </td>
                  </tr>
                  <tr className="bg-white border-b hover:bg-gray-50">
                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                      Monitor 4K
                    </th>
                    <td className="px-6 py-4">Electrónica</td>
                    <td className="px-6 py-4">$399.00</td>
                    <td className="px-6 py-4">8</td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          Editar
                        </Button>
                        <Button size="sm" variant="destructive">
                          Eliminar
                        </Button>
                      </div>
                    </td>
                  </tr>
                  <tr className="bg-white hover:bg-gray-50">
                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                      Teclado Mecánico
                    </th>
                    <td className="px-6 py-4">Accesorios</td>
                    <td className="px-6 py-4">$129.00</td>
                    <td className="px-6 py-4">24</td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          Editar
                        </Button>
                        <Button size="sm" variant="destructive">
                          Eliminar
                        </Button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <CodeBlock
              title="Código de Tabla con Acciones"
              code={`import { Button } from "@/components/ui/button"

<table className="w-full text-sm text-left text-gray-500">
  <thead className="text-xs text-gray-700 uppercase bg-gray-50">
    <tr>
      <th scope="col" className="px-6 py-3">
        Producto
      </th>
      <th scope="col" className="px-6 py-3">
        Categoría
      </th>
      <th scope="col" className="px-6 py-3">
        Precio
      </th>
      <th scope="col" className="px-6 py-3">
        Stock
      </th>
      <th scope="col" className="px-6 py-3">
        Acciones
      </th>
    </tr>
  </thead>
  <tbody>
    <tr className="bg-white border-b hover:bg-gray-50">
      <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
        Laptop Pro
      </th>
      <td className="px-6 py-4">Electrónica</td>
      <td className="px-6 py-4">$1299.00</td>
      <td className="px-6 py-4">12</td>
      <td className="px-6 py-4">
        <div className="flex space-x-2">
          <Button size="sm" variant="outline">
            Editar
          </Button>
          <Button size="sm" variant="destructive">
            Eliminar
          </Button>
        </div>
      </td>
    </tr>
    {/* Más filas aquí */}
  </tbody>
</table>`}
            />
          </WhiteSection>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Tabla con Ordenamiento y Paginación</h2>
          <WhiteSection>
            <div className="mb-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3">
                        <div className="flex items-center">
                          ID
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-4 h-4 ml-1"
                          >
                            <path d="m7 15 5 5 5-5" />
                            <path d="m7 9 5-5 5 5" />
                          </svg>
                        </div>
                      </th>
                      <th scope="col" className="px-6 py-3">
                        <div className="flex items-center">
                          Nombre
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-4 h-4 ml-1"
                          >
                            <path d="m7 15 5 5 5-5" />
                            <path d="m7 9 5-5 5 5" />
                          </svg>
                        </div>
                      </th>
                      <th scope="col" className="px-6 py-3">
                        <div className="flex items-center">
                          Fecha
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-4 h-4 ml-1"
                          >
                            <path d="m7 15 5 5 5-5" />
                            <path d="m7 9 5-5 5 5" />
                          </svg>
                        </div>
                      </th>
                      <th scope="col" className="px-6 py-3">
                        <div className="flex items-center">
                          Estado
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-4 h-4 ml-1"
                          >
                            <path d="m7 15 5 5 5-5" />
                            <path d="m7 9 5-5 5 5" />
                          </svg>
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white border-b hover:bg-gray-50">
                      <td className="px-6 py-4">001</td>
                      <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                        Proyecto Alpha
                      </th>
                      <td className="px-6 py-4">12/01/2023</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">Activo</span>
                      </td>
                    </tr>
                    <tr className="bg-white border-b hover:bg-gray-50">
                      <td className="px-6 py-4">002</td>
                      <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                        Proyecto Beta
                      </th>
                      <td className="px-6 py-4">15/02/2023</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">
                          En revisión
                        </span>
                      </td>
                    </tr>
                    <tr className="bg-white hover:bg-gray-50">
                      <td className="px-6 py-4">003</td>
                      <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                        Proyecto Gamma
                      </th>
                      <td className="px-6 py-4">03/03/2023</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs">Pausado</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-gray-700">
                  Mostrando <span className="font-medium">1</span> a <span className="font-medium">3</span> de{" "}
                  <span className="font-medium">10</span> resultados
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" disabled>
                    Anterior
                  </Button>
                  <Button size="sm" variant="outline">
                    Siguiente
                  </Button>
                </div>
              </div>
            </div>

            <CodeBlock
              title="Código de Tabla con Ordenamiento y Paginación"
              code={`import { Button } from "@/components/ui/button"

// Tabla con ordenamiento
<table className="w-full text-sm text-left text-gray-500">
  <thead className="text-xs text-gray-700 uppercase bg-gray-50">
    <tr>
      <th scope="col" className="px-6 py-3">
        <div className="flex items-center">
          ID
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4 ml-1"
          >
            <path d="m7 15 5 5 5-5" />
            <path d="m7 9 5-5 5 5" />
          </svg>
        </div>
      </th>
      {/* Más encabezados aquí */}
    </tr>
  </thead>
  <tbody>
    {/* Filas de la tabla aquí */}
  </tbody>
</table>

// Paginación
<div className="flex items-center justify-between mt-4">
  <div className="text-sm text-gray-700">
    Mostrando <span className="font-medium">1</span> a <span className="font-medium">3</span> de{" "}
    <span className="font-medium">10</span> resultados
  </div>
  <div className="flex space-x-2">
    <Button size="sm" variant="outline" disabled>
      Anterior
    </Button>
    <Button size="sm" variant="outline">
      Siguiente
    </Button>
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
                <strong>Encabezados claros:</strong> Usa encabezados descriptivos para cada columna.
              </li>
              <li>
                <strong>Alineación adecuada:</strong> Alinea el texto según el tipo de datos (texto a la izquierda,
                números a la derecha).
              </li>
              <li>
                <strong>Filas alternadas:</strong> Considera usar colores alternados para mejorar la legibilidad en
                tablas grandes.
              </li>
              <li>
                <strong>Paginación:</strong> Implementa paginación para tablas con muchos registros.
              </li>
              <li>
                <strong>Ordenamiento:</strong> Permite a los usuarios ordenar por diferentes columnas.
              </li>
              <li>
                <strong>Responsive:</strong> Asegúrate de que las tablas sean utilizables en dispositivos móviles.
              </li>
              <li>
                <strong>Acciones contextuales:</strong> Coloca acciones relevantes cerca de los datos a los que se
                aplican.
              </li>
              <li>
                <strong>Estados visuales:</strong> Usa indicadores visuales para diferentes estados (como etiquetas de
                colores).
              </li>
            </ul>
          </WhiteSection>
        </section>
      </div>
    </div>
  )
}
