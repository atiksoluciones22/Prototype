export default function ImplementationPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Implementación</h1>
        <p className="text-muted-foreground">Guía para implementar el sistema de diseño en proyectos.</p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Primeros Pasos</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <p className="mb-4">
                Para comenzar a utilizar nuestro sistema de diseño en tu proyecto, sigue estos pasos:
              </p>
              <ol className="ml-6 list-decimal space-y-2">
                <li>
                  <strong>Instala las dependencias necesarias:</strong> Nuestro sistema de diseño se basa en Next.js,
                  Tailwind CSS y shadcn/ui.
                </li>
                <li>
                  <strong>Configura Tailwind CSS:</strong> Asegúrate de que tu configuración de Tailwind incluya
                  nuestros tokens de diseño personalizados.
                </li>
                <li>
                  <strong>Importa los componentes:</strong> Utiliza los componentes de nuestro sistema de diseño en tu
                  proyecto.
                </li>
                <li>
                  <strong>Aplica los estilos:</strong> Sigue nuestras guías de estilo para mantener la consistencia
                  visual.
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Instalación</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <p className="mb-4">Instala las dependencias necesarias para tu proyecto:</p>
              <div className="bg-muted p-4 rounded-md overflow-x-auto mb-4">
                <pre className="text-sm">
                  <code>npm install next react react-dom tailwindcss postcss autoprefixer</code>
                </pre>
              </div>
              <p className="mb-4">Configura Tailwind CSS:</p>
              <div className="bg-muted p-4 rounded-md overflow-x-auto">
                <pre className="text-sm">
                  <code>npx tailwindcss init -p</code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Configuración de Tailwind</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <p className="mb-4">
                Actualiza tu archivo <code>tailwind.config.js</code> para incluir nuestros tokens de diseño:
              </p>
              <div className="bg-muted p-4 rounded-md overflow-x-auto">
                <pre className="text-sm">
                  <code>
                    {`/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}`}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Configuración de CSS Global</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <p className="mb-4">
                Añade las variables CSS a tu archivo <code>globals.css</code>:
              </p>
              <div className="bg-muted p-4 rounded-md overflow-x-auto">
                <pre className="text-sm">
                  <code>
                    {`@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;

    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;

    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;

    --primary: 222.2 47.4% 11.2%;
    --primary-foreground: 210 40% 98%;

    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;

    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;

    --accent: 210 40% 96.1%;
    --accent-foreground: 222.2 47.4% 11.2%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;

    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 222.2 84% 4.9%;

    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;

    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;

    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;

    --primary: 210 40% 98%;
    --primary-foreground: 222.2 47.4% 11.2%;

    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;

    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;

    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;

    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;

    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 212.7 26.8% 83.9%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}`}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Uso de Componentes</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <p className="mb-4">Importa y utiliza los componentes de nuestro sistema de diseño en tus archivos:</p>
              <div className="bg-muted p-4 rounded-md overflow-x-auto">
                <pre className="text-sm">
                  <code>
                    {`import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Título de la Tarjeta</CardTitle>
        <CardDescription>Descripción de la tarjeta</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Contenido de la tarjeta...</p>
      </CardContent>
      <CardFooter>
        <Button>Acción</Button>
      </CardFooter>
    </Card>
  )
}`}
                  </code>
                </pre>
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
                  <strong>Utiliza los componentes existentes:</strong> Evita recrear componentes que ya existen en el
                  sistema de diseño.
                </li>
                <li>
                  <strong>Mantén la consistencia:</strong> Sigue las guías de estilo y patrones establecidos.
                </li>
                <li>
                  <strong>Utiliza los tokens de diseño:</strong> Usa las variables CSS y clases de Tailwind en lugar de
                  valores codificados directamente.
                </li>
                <li>
                  <strong>Prioriza la accesibilidad:</strong> Asegúrate de que tus implementaciones sean accesibles para
                  todos los usuarios.
                </li>
                <li>
                  <strong>Documenta las extensiones:</strong> Si creas nuevos componentes o variantes, documéntalos
                  siguiendo el mismo formato.
                </li>
                <li>
                  <strong>Prueba en diferentes dispositivos:</strong> Asegúrate de que tu implementación sea responsiva
                  y funcione en diferentes tamaños de pantalla.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Contribución</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <p className="mb-4">Si deseas contribuir al sistema de diseño, sigue estos pasos:</p>
              <ol className="ml-6 list-decimal space-y-2">
                <li>
                  <strong>Identifica una necesidad:</strong> Asegúrate de que el componente o patrón que deseas añadir
                  no existe ya y es necesario.
                </li>
                <li>
                  <strong>Diseña siguiendo las guías:</strong> Utiliza nuestros tokens de diseño y principios para crear
                  tu propuesta.
                </li>
                <li>
                  <strong>Implementa el código:</strong> Desarrolla el componente siguiendo nuestras mejores prácticas.
                </li>
                <li>
                  <strong>Documenta tu contribución:</strong> Añade la documentación necesaria siguiendo el formato
                  establecido.
                </li>
                <li>
                  <strong>Envía una solicitud de revisión:</strong> Comparte tu contribución con el equipo de diseño
                  para su revisión y aprobación.
                </li>
              </ol>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
