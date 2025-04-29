"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { CodeBlock } from "@/components/designsystem/code-block"
import { WhiteSection } from "@/components/designsystem/white-section"

export default function CardsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tarjetas</h1>
        <p className="text-muted-foreground">Componentes de tarjeta para mostrar contenido en secciones definidas.</p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Tarjeta Básica</h2>
          <WhiteSection>
            <div className="mb-6 max-w-md">
              <Card>
                <CardHeader>
                  <CardTitle>Título de la Tarjeta</CardTitle>
                  <CardDescription>Descripción o subtítulo de la tarjeta</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>
                    Este es el contenido principal de la tarjeta. Aquí puedes incluir texto, imágenes, listas u otros
                    elementos.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button>Acción Principal</Button>
                </CardFooter>
              </Card>
            </div>

            <CodeBlock
              title="Código de Tarjeta Básica"
              code={`import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

<Card>
  <CardHeader>
    <CardTitle>Título de la Tarjeta</CardTitle>
    <CardDescription>Descripción o subtítulo de la tarjeta</CardDescription>
  </CardHeader>
  <CardContent>
    <p>
      Este es el contenido principal de la tarjeta. Aquí puedes incluir texto, imágenes, listas u otros elementos.
    </p>
  </CardContent>
  <CardFooter>
    <Button>Acción Principal</Button>
  </CardFooter>
</Card>`}
            />
          </WhiteSection>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Tarjeta con Imagen</h2>
          <WhiteSection>
            <div className="mb-6 max-w-md">
              <Card>
                <div className="aspect-video w-full overflow-hidden rounded-t-lg">
                  <img
                    src="/placeholder.svg?height=250&width=500"
                    alt="Imagen de ejemplo"
                    className="h-full w-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle>Tarjeta con Imagen</CardTitle>
                  <CardDescription>Una tarjeta con una imagen destacada</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>
                    Las tarjetas con imágenes son excelentes para mostrar contenido visual junto con información
                    relacionada.
                  </p>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline">Cancelar</Button>
                  <Button>Continuar</Button>
                </CardFooter>
              </Card>
            </div>

            <CodeBlock
              title="Código de Tarjeta con Imagen"
              code={`import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

<Card>
  <div className="aspect-video w-full overflow-hidden rounded-t-lg">
    <img
      src="/ruta/a/imagen.jpg"
      alt="Imagen de ejemplo"
      className="h-full w-full object-cover"
    />
  </div>
  <CardHeader>
    <CardTitle>Tarjeta con Imagen</CardTitle>
    <CardDescription>Una tarjeta con una imagen destacada</CardDescription>
  </CardHeader>
  <CardContent>
    <p>
      Las tarjetas con imágenes son excelentes para mostrar contenido visual junto con información relacionada.
    </p>
  </CardContent>
  <CardFooter className="flex justify-between">
    <Button variant="outline">Cancelar</Button>
    <Button>Continuar</Button>
  </CardFooter>
</Card>`}
            />
          </WhiteSection>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Tarjeta Horizontal</h2>
          <WhiteSection>
            <div className="mb-6 max-w-3xl">
              <Card>
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-1/3">
                    <div className="h-full w-full overflow-hidden md:rounded-l-lg">
                      <img
                        src="/placeholder.svg?height=300&width=300"
                        alt="Imagen de ejemplo"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="md:w-2/3">
                    <CardHeader>
                      <CardTitle>Tarjeta Horizontal</CardTitle>
                      <CardDescription>Diseño horizontal para mostrar contenido relacionado</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p>
                        Las tarjetas horizontales son ideales para mostrar contenido en espacios más anchos que altos,
                        como listados de artículos o productos.
                      </p>
                    </CardContent>
                    <CardFooter>
                      <Button>Ver más</Button>
                    </CardFooter>
                  </div>
                </div>
              </Card>
            </div>

            <CodeBlock
              title="Código de Tarjeta Horizontal"
              code={`import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

<Card>
  <div className="flex flex-col md:flex-row">
    <div className="md:w-1/3">
      <div className="h-full w-full overflow-hidden md:rounded-l-lg">
        <img
          src="/ruta/a/imagen.jpg"
          alt="Imagen de ejemplo"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
    <div className="md:w-2/3">
      <CardHeader>
        <CardTitle>Tarjeta Horizontal</CardTitle>
        <CardDescription>Diseño horizontal para mostrar contenido relacionado</CardDescription>
      </CardHeader>
      <CardContent>
        <p>
          Las tarjetas horizontales son ideales para mostrar contenido en espacios más anchos que altos,
          como listados de artículos o productos.
        </p>
      </CardContent>
      <CardFooter>
        <Button>Ver más</Button>
      </CardFooter>
    </div>
  </div>
</Card>`}
            />
          </WhiteSection>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Tarjeta Interactiva</h2>
          <WhiteSection>
            <div className="mb-6 max-w-md">
              <Card className="transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <CardTitle>Tarjeta Interactiva</CardTitle>
                  <CardDescription>Una tarjeta con efectos interactivos</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>
                    Las tarjetas interactivas proporcionan feedback visual cuando el usuario interactúa con ellas,
                    mejorando la experiencia de usuario.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button className="w-full">Haz clic aquí</Button>
                </CardFooter>
              </Card>
            </div>

            <CodeBlock
              title="Código de Tarjeta Interactiva"
              code={`import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

<Card className="transition-all duration-300 hover:shadow-lg">
  <CardHeader>
    <CardTitle>Tarjeta Interactiva</CardTitle>
    <CardDescription>Una tarjeta con efectos interactivos</CardDescription>
  </CardHeader>
  <CardContent>
    <p>
      Las tarjetas interactivas proporcionan feedback visual cuando el usuario interactúa con ellas,
      mejorando la experiencia de usuario.
    </p>
  </CardContent>
  <CardFooter>
    <Button className="w-full">Haz clic aquí</Button>
  </CardFooter>
</Card>`}
            />
          </WhiteSection>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Tarjetas en Grid</h2>
          <WhiteSection>
            <div className="mb-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <Card key={i}>
                    <CardHeader>
                      <CardTitle>Tarjeta {i}</CardTitle>
                      <CardDescription>Parte de un grid de tarjetas</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p>Este es un ejemplo de cómo mostrar múltiples tarjetas en un layout de grid.</p>
                    </CardContent>
                    <CardFooter>
                      <Button variant="outline" size="sm">
                        Ver detalles
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>

            <CodeBlock
              title="Código de Tarjetas en Grid"
              code={`import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
  {[1, 2, 3].map((i) => (
    <Card key={i}>
      <CardHeader>
        <CardTitle>Tarjeta {i}</CardTitle>
        <CardDescription>Parte de un grid de tarjetas</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Este es un ejemplo de cómo mostrar múltiples tarjetas en un layout de grid.</p>
      </CardContent>
      <CardFooter>
        <Button variant="outline" size="sm">
          Ver detalles
        </Button>
      </CardFooter>
    </Card>
  ))}
</div>`}
            />
          </WhiteSection>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Mejores Prácticas</h2>
          <WhiteSection>
            <ul className="ml-6 list-disc space-y-2">
              <li>
                <strong>Jerarquía clara:</strong> Organiza el contenido de la tarjeta de manera que lo más importante
                sea fácilmente visible.
              </li>
              <li>
                <strong>Consistencia:</strong> Mantén un diseño coherente en todas las tarjetas de tu aplicación.
              </li>
              <li>
                <strong>Espaciado adecuado:</strong> Asegúrate de que haya suficiente espacio entre los elementos para
                mejorar la legibilidad.
              </li>
              <li>
                <strong>Acciones claras:</strong> Si la tarjeta tiene acciones, asegúrate de que sean fácilmente
                identificables.
              </li>
              <li>
                <strong>Responsive:</strong> Diseña las tarjetas para que se adapten a diferentes tamaños de pantalla.
              </li>
              <li>
                <strong>Feedback visual:</strong> Proporciona indicaciones visuales cuando el usuario interactúa con la
                tarjeta.
              </li>
            </ul>
          </WhiteSection>
        </section>
      </div>
    </div>
  )
}
