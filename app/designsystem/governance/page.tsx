export default function GovernancePage() {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Gobernanza y Mantenimiento</h1>
        <p className="text-lg text-muted-foreground">
          Procesos y responsabilidades para mantener y evolucionar nuestro sistema de diseño.
        </p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Proceso de Contribución</h2>
          <div className="rounded-lg border bg-card p-6 space-y-4">
            <p>
              Nuestro sistema de diseño es un proyecto vivo que evoluciona con las necesidades del producto y los
              usuarios. Para contribuir:
            </p>
            <ol className="list-decimal pl-6 space-y-2">
              <li>
                <strong>Identificación de necesidades:</strong> Detecta componentes, patrones o estilos que deberían ser
                parte del sistema.
              </li>
              <li>
                <strong>Propuesta:</strong> Documenta la propuesta incluyendo casos de uso, consideraciones de
                accesibilidad y variantes.
              </li>
              <li>
                <strong>Revisión:</strong> El equipo de diseño y desarrollo revisa la propuesta para asegurar coherencia
                y calidad.
              </li>
              <li>
                <strong>Prototipado:</strong> Crea un prototipo funcional del componente o patrón.
              </li>
              <li>
                <strong>Implementación:</strong> Desarrolla el componente siguiendo las guías técnicas establecidas.
              </li>
              <li>
                <strong>Documentación:</strong> Añade la documentación completa al sistema de diseño.
              </li>
              <li>
                <strong>Publicación:</strong> Integra el nuevo componente en la versión correspondiente del sistema.
              </li>
            </ol>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Sistema de Versionado</h2>
          <div className="rounded-lg border bg-card p-6 space-y-4">
            <p>Utilizamos versionado semántico (SemVer) para nuestro sistema de diseño:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Mayor (X.0.0):</strong> Cambios incompatibles con versiones anteriores que requieren
                actualizaciones significativas.
              </li>
              <li>
                <strong>Menor (0.X.0):</strong> Nuevas funcionalidades que mantienen compatibilidad con versiones
                anteriores.
              </li>
              <li>
                <strong>Parche (0.0.X):</strong> Correcciones de errores y mejoras menores que no afectan la API
                pública.
              </li>
            </ul>
            <div className="mt-4 rounded-lg bg-accent p-4">
              <h4 className="font-semibold">Ciclo de lanzamiento</h4>
              <p className="text-sm text-muted-foreground mt-1">
                Publicamos versiones menores cada trimestre y parches según sea necesario. Las versiones mayores se
                planifican con anticipación y se comunican ampliamente.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Roles y Responsabilidades</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg border bg-card p-6">
              <h3 className="font-bold">Diseñadores</h3>
              <ul className="mt-2 list-disc pl-6 space-y-1 text-sm">
                <li>Mantener la coherencia visual y experiencia de usuario</li>
                <li>Proponer mejoras y nuevos componentes</li>
                <li>Validar la usabilidad y accesibilidad</li>
                <li>Documentar principios y guías de uso</li>
                <li>Colaborar con desarrolladores en la implementación</li>
              </ul>
            </div>
            <div className="rounded-lg border bg-card p-6">
              <h3 className="font-bold">Desarrolladores</h3>
              <ul className="mt-2 list-disc pl-6 space-y-1 text-sm">
                <li>Implementación técnica de componentes</li>
                <li>Asegurar rendimiento y optimización</li>
                <li>Mantener la calidad del código</li>
                <li>Documentar APIs y propiedades</li>
                <li>Implementar pruebas automatizadas</li>
              </ul>
            </div>
            <div className="rounded-lg border bg-card p-6">
              <h3 className="font-bold">Product Owners / UX Leads</h3>
              <ul className="mt-2 list-disc pl-6 space-y-1 text-sm">
                <li>Alinear el sistema con objetivos del producto</li>
                <li>Priorizar componentes y mejoras</li>
                <li>Facilitar la adopción en equipos</li>
                <li>Recopilar feedback de usuarios internos</li>
                <li>Gestionar el roadmap del sistema</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Comunicación y Difusión</h2>
          <div className="rounded-lg border bg-card p-6 space-y-4">
            <p>
              Mantenemos canales de comunicación activos para asegurar que todos los equipos estén al tanto de cambios y
              mejoras:
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-accent p-4">
                <h4 className="font-semibold">Canales</h4>
                <ul className="mt-2 list-disc pl-6 space-y-1 text-sm">
                  <li>Canal de Slack #design-system</li>
                  <li>Newsletter mensual con actualizaciones</li>
                  <li>Changelog detallado en el Design System</li>
                  <li>Reuniones bimensuales de revisión</li>
                </ul>
              </div>
              <div className="rounded-lg bg-accent p-4">
                <h4 className="font-semibold">Formación</h4>
                <ul className="mt-2 list-disc pl-6 space-y-1 text-sm">
                  <li>Talleres trimestrales para nuevos componentes</li>
                  <li>Sesiones de onboarding para nuevos miembros</li>
                  <li>Documentación detallada y ejemplos prácticos</li>
                  <li>Horas de consulta semanales</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Retroalimentación y Mejora Continua</h2>
          <div className="rounded-lg border bg-card p-6 space-y-4">
            <p>Valoramos el feedback de todos los usuarios del sistema para mejorar continuamente:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Formulario de feedback accesible desde cada página del Design System</li>
              <li>Encuestas trimestrales de satisfacción</li>
              <li>Seguimiento de uso de componentes para identificar áreas de mejora</li>
              <li>Sesiones de observación con equipos de producto</li>
              <li>Revisiones periódicas de accesibilidad y rendimiento</li>
            </ul>
            <div className="mt-4 flex justify-center">
              <button className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50">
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
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                Enviar feedback
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
