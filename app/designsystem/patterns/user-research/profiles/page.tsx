import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function UserProfilesPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Perfiles de Usuario</h1>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Visión General</h2>
        <p className="mb-4">
          Los perfiles de usuario son representaciones detalladas de los diferentes tipos de usuarios de nuestro
          sistema. Estos perfiles nos ayudan a entender mejor a quiénes estamos diseñando, sus necesidades,
          comportamientos, motivaciones y contextos de uso.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Perfiles Principales</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Candidato</CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                Personas que buscan empleo en el sector hotelero y utilizan nuestra plataforma para encontrar y aplicar
                a vacantes.
              </p>
              <div className="mt-4">
                <h3 className="font-bold text-sm mb-1">Características clave:</h3>
                <ul className="list-disc pl-6 text-sm space-y-1">
                  <li>Uso principalmente móvil</li>
                  <li>Tiempo limitado</li>
                  <li>Busca proceso de aplicación sencillo</li>
                  <li>Valora transparencia en el proceso</li>
                </ul>
              </div>
            </CardContent>
            <CardFooter>
              <Link
                href="/designsystem/patterns/user-research/profiles/candidate"
                className="text-primary hover:underline"
              >
                Ver perfil completo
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
              <div className="mt-4">
                <h3 className="font-bold text-sm mb-1">Características clave:</h3>
                <ul className="list-disc pl-6 text-sm space-y-1">
                  <li>Acceso desde móvil y desktop</li>
                  <li>Uso ocasional del sistema</li>
                  <li>Busca acceso rápido a información personal</li>
                  <li>Valora procesos simples y claros</li>
                </ul>
              </div>
            </CardContent>
            <CardFooter>
              <Link
                href="/designsystem/patterns/user-research/profiles/employee"
                className="text-primary hover:underline"
              >
                Ver perfil completo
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
              <div className="mt-4">
                <h3 className="font-bold text-sm mb-1">Características clave:</h3>
                <ul className="list-disc pl-6 text-sm space-y-1">
                  <li>Uso principalmente desktop</li>
                  <li>Usuario frecuente del sistema</li>
                  <li>Necesita acceso a datos consolidados</li>
                  <li>Valora eficiencia y automatización</li>
                </ul>
              </div>
            </CardContent>
            <CardFooter>
              <Link
                href="/designsystem/patterns/user-research/profiles/supervisor"
                className="text-primary hover:underline"
              >
                Ver perfil completo
              </Link>
            </CardFooter>
          </Card>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Metodología</h2>
        <div className="bg-muted p-4 rounded-lg mb-6">
          <p className="mb-4">
            Estos perfiles de usuario se han desarrollado a partir de una combinación de métodos de investigación:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Entrevistas:</strong> Conversaciones en profundidad con usuarios reales de cada perfil.
            </li>
            <li>
              <strong>Encuestas:</strong> Recopilación de datos cuantitativos sobre comportamientos y preferencias.
            </li>
            <li>
              <strong>Análisis de datos:</strong> Estudio de patrones de uso en sistemas existentes.
            </li>
            <li>
              <strong>Observación contextual:</strong> Observación de usuarios en sus entornos reales de trabajo.
            </li>
            <li>
              <strong>Talleres con stakeholders:</strong> Sesiones colaborativas con expertos en el dominio.
            </li>
          </ul>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Uso de Perfiles</h2>
        <div className="bg-muted p-4 rounded-lg mb-6">
          <p className="mb-4">Estos perfiles de usuario deben utilizarse para:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Guiar decisiones de diseño y desarrollo</li>
            <li>Priorizar características y mejoras</li>
            <li>Evaluar soluciones desde la perspectiva del usuario</li>
            <li>Crear escenarios y casos de prueba realistas</li>
            <li>Comunicar necesidades de usuario a stakeholders</li>
            <li>Mantener el enfoque centrado en el usuario durante todo el proceso</li>
          </ul>
        </div>
      </section>

      <div className="flex justify-between mt-12 pt-4 border-t border-border">
        <Link href="/designsystem/patterns/user-research" className="text-primary hover:underline">
          ← Volver a Investigación de Usuarios
        </Link>
      </div>
    </div>
  )
}
