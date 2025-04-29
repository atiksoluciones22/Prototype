import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function UserResearchPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Investigación de Usuarios</h1>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Visión General</h2>
        <p className="mb-4">
          La investigación de usuarios es fundamental para crear experiencias centradas en el usuario. Estos recursos y
          metodologías nos ayudan a entender mejor a nuestros usuarios, sus necesidades, comportamientos y contextos de
          uso, permitiéndonos diseñar soluciones más efectivas y satisfactorias.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Métodos de Investigación</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Mapas de Viaje del Usuario</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Visualizaciones de la experiencia completa del usuario a través de diferentes puntos de contacto.</p>
            </CardContent>
            <CardFooter>
              <Link href="/designsystem/patterns/user-research/journey-maps" className="text-primary hover:underline">
                Ver más
              </Link>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Análisis de Tareas</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Desglose detallado de las acciones que los usuarios realizan para completar tareas específicas.</p>
            </CardContent>
            <CardFooter>
              <Link href="/designsystem/patterns/user-research/task-analysis" className="text-primary hover:underline">
                Ver más
              </Link>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Escenarios de Usuario</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Narrativas que describen situaciones específicas de uso del producto por diferentes usuarios.</p>
            </CardContent>
            <CardFooter>
              <Link href="/designsystem/patterns/user-research/user-scenarios" className="text-primary hover:underline">
                Ver más
              </Link>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Flujos de Usuario</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Diagramas que muestran la secuencia de pasos que siguen los usuarios para completar tareas.</p>
            </CardContent>
            <CardFooter>
              <Link href="/designsystem/patterns/user-research/user-flows" className="text-primary hover:underline">
                Ver más
              </Link>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Arquitectura de Información</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Estructura organizativa del contenido y funcionalidades para facilitar la navegación y comprensión.</p>
            </CardContent>
            <CardFooter>
              <Link
                href="/designsystem/patterns/user-research/information-architecture"
                className="text-primary hover:underline"
              >
                Ver más
              </Link>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Estrategia de Contenido</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Planificación, creación y gestión del contenido para satisfacer las necesidades de los usuarios.</p>
            </CardContent>
            <CardFooter>
              <Link
                href="/designsystem/patterns/user-research/content-strategy"
                className="text-primary hover:underline"
              >
                Ver más
              </Link>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Investigación Contextual</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Observación y entrevistas con usuarios en su entorno natural mientras realizan tareas relevantes.</p>
            </CardContent>
            <CardFooter>
              <Link
                href="/designsystem/patterns/user-research/contextual-inquiry"
                className="text-primary hover:underline"
              >
                Ver más
              </Link>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Análisis Competitivo</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Evaluación sistemática de las fortalezas y debilidades de los competidores actuales y potenciales.</p>
            </CardContent>
            <CardFooter>
              <Link
                href="/designsystem/patterns/user-research/competitive-analysis"
                className="text-primary hover:underline"
              >
                Ver más
              </Link>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Evaluación Heurística</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Evaluación de una interfaz contra un conjunto de principios de usabilidad establecidos.</p>
            </CardContent>
            <CardFooter>
              <Link
                href="/designsystem/patterns/user-research/heuristic-evaluation"
                className="text-primary hover:underline"
              >
                Ver más
              </Link>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Pruebas de Usabilidad</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Evaluación de un producto observando a usuarios reales mientras intentan completar tareas.</p>
            </CardContent>
            <CardFooter>
              <Link
                href="/designsystem/patterns/user-research/usability-testing"
                className="text-primary hover:underline"
              >
                Ver más
              </Link>
            </CardFooter>
          </Card>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Perfiles de Usuario</h2>
        <p className="mb-4">
          Hemos identificado tres perfiles principales de usuarios para nuestro sistema. Cada perfil incluye escenarios,
          análisis de tareas, mapas de viaje y arquitectura de información específica.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Candidato</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                Personas que buscan empleo en el sector hotelero y utilizan nuestra plataforma para encontrar y aplicar
                a vacantes.
              </p>
            </CardContent>
            <CardFooter>
              <Link
                href="/designsystem/patterns/user-research/profiles/candidate"
                className="text-primary hover:underline"
              >
                Ver perfil
              </Link>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Empleado</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                Personal que trabaja en hoteles y utiliza nuestra plataforma para gestionar información laboral y
                solicitudes.
              </p>
            </CardContent>
            <CardFooter>
              <Link
                href="/designsystem/patterns/user-research/profiles/employee"
                className="text-primary hover:underline"
              >
                Ver perfil
              </Link>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Supervisor/RRHH</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                Profesionales de recursos humanos y gerentes que utilizan el sistema para administrar personal y
                procesos.
              </p>
            </CardContent>
            <CardFooter>
              <Link
                href="/designsystem/patterns/user-research/profiles/supervisor"
                className="text-primary hover:underline"
              >
                Ver perfil
              </Link>
            </CardFooter>
          </Card>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Principios de Investigación</h2>
        <div className="bg-muted p-4 rounded-lg mb-6">
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Empatía:</strong> Entender genuinamente las necesidades, motivaciones y frustraciones de los
              usuarios.
            </li>
            <li>
              <strong>Objetividad:</strong> Recopilar y analizar datos sin sesgos o suposiciones preconcebidas.
            </li>
            <li>
              <strong>Iteración:</strong> Realizar investigación continua a lo largo del ciclo de desarrollo.
            </li>
            <li>
              <strong>Triangulación:</strong> Utilizar múltiples métodos para validar hallazgos y obtener una visión más
              completa.
            </li>
            <li>
              <strong>Inclusividad:</strong> Considerar la diversidad de usuarios y sus diferentes contextos y
              capacidades.
            </li>
            <li>
              <strong>Ética:</strong> Respetar la privacidad y el consentimiento de los participantes en la
              investigación.
            </li>
          </ul>
        </div>
      </section>

      <div className="flex justify-between mt-12 pt-4 border-t border-border">
        <Link href="/designsystem/patterns" className="text-primary hover:underline">
          ← Volver a Patrones
        </Link>
      </div>
    </div>
  )
}
