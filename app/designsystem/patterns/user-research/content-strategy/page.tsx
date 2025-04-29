export default function ContentStrategyPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Estrategia de Contenido</h1>
        <p className="text-muted-foreground">Planificación, desarrollo y gestión del contenido escrito y visual.</p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Descripción</h2>
          <div className="rounded-lg border p-6">
            <p className="mb-4">
              La estrategia de contenido es el proceso de planificación, creación, entrega y gestión del contenido.
              Abarca los aspectos textuales, visuales y de interacción que conforman la experiencia del usuario.
            </p>
            <p>
              Una buena estrategia de contenido asegura que el contenido sea útil, utilizable, bien estructurado, fácil
              de encontrar y alineado con los objetivos del negocio y las necesidades de los usuarios.
            </p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Componentes Clave</h2>
          <div className="rounded-lg border p-6 space-y-6">
            <div>
              <h3 className="text-xl font-medium mb-2">Auditoría de Contenido</h3>
              <p>
                Evaluación del contenido existente para identificar fortalezas, debilidades, brechas y oportunidades de
                mejora.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-medium mb-2">Modelado de Contenido</h3>
              <p>
                Definición de los tipos de contenido, sus atributos, relaciones y cómo se estructuran para diferentes
                canales y contextos.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-medium mb-2">Voz y Tono</h3>
              <p>
                Establecimiento de la personalidad de la marca a través del lenguaje y cómo se adapta a diferentes
                situaciones y audiencias.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-medium mb-2">Gobernanza de Contenido</h3>
              <p>
                Definición de roles, responsabilidades, procesos y políticas para la creación, revisión, aprobación y
                mantenimiento del contenido.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-medium mb-2">SEO y Metadatos</h3>
              <p>
                Optimización del contenido para motores de búsqueda y definición de metadatos para mejorar la
                descubribilidad.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-medium mb-2">Localización y Globalización</h3>
              <p>
                Adaptación del contenido para diferentes idiomas, culturas y regiones manteniendo la coherencia de la
                marca.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Proceso de Desarrollo</h2>
          <div className="rounded-lg border p-6 space-y-6">
            <div>
              <h3 className="text-xl font-medium mb-2">1. Investigación y Análisis</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Investigación de usuarios y sus necesidades de contenido</li>
                <li>Análisis de competidores y benchmarking</li>
                <li>Auditoría de contenido existente</li>
                <li>Definición de objetivos de negocio y KPIs</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-medium mb-2">2. Planificación Estratégica</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Definición de la visión y misión del contenido</li>
                <li>Identificación de audiencias y personas</li>
                <li>Mapeo del journey del usuario y puntos de contacto</li>
                <li>Desarrollo de la voz y tono de la marca</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-medium mb-2">3. Diseño y Estructura</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Modelado de contenido y taxonomías</li>
                <li>Arquitectura de información</li>
                <li>Wireframes y prototipos centrados en el contenido</li>
                <li>Definición de metadatos y etiquetas</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-medium mb-2">4. Creación y Producción</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Desarrollo de guías de estilo y estándares</li>
                <li>Creación de contenido para diferentes canales</li>
                <li>Revisión editorial y control de calidad</li>
                <li>Optimización para SEO y accesibilidad</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-medium mb-2">5. Publicación y Gestión</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Implementación de sistemas de gestión de contenido (CMS)</li>
                <li>Flujos de trabajo y procesos de aprobación</li>
                <li>Calendario editorial y programación</li>
                <li>Localización y adaptación para diferentes mercados</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-medium mb-2">6. Medición y Optimización</h3>
              <ul className="list-disc pl-6 space-y-1">
                <li>Análisis de rendimiento del contenido</li>
                <li>Pruebas A/B y optimización continua</li>
                <li>Retroalimentación de usuarios y ajustes</li>
                <li>Actualización y archivo de contenido obsoleto</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Herramientas y Recursos</h2>
          <div className="rounded-lg border p-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-xl font-medium mb-2">Herramientas de Auditoría</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Screaming Frog</li>
                  <li>Content Square</li>
                  <li>Google Analytics</li>
                  <li>Plantillas de auditoría de contenido</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-medium mb-2">Sistemas de Gestión</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>WordPress</li>
                  <li>Contentful</li>
                  <li>Sanity</li>
                  <li>Strapi</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-medium mb-2">Herramientas de Colaboración</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Google Docs</li>
                  <li>Notion</li>
                  <li>Airtable</li>
                  <li>Trello/Asana para flujos de trabajo</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-medium mb-2">Recursos de Aprendizaje</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Content Strategy for the Web (Kristina Halvorson)</li>
                  <li>A List Apart (artículos sobre estrategia de contenido)</li>
                  <li>Content Design London (Sarah Richards)</li>
                  <li>Nielsen Norman Group (investigación sobre UX y contenido)</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Mejores Prácticas</h2>
          <div className="rounded-lg border p-6">
            <ul className="list-disc pl-6 space-y-2">
              <li>Priorizar las necesidades del usuario al crear y estructurar el contenido</li>
              <li>Mantener la coherencia en la voz, tono y terminología en todos los canales</li>
              <li>Diseñar el contenido para ser accesible y inclusivo</li>
              <li>Estructurar el contenido para facilitar el escaneo y la comprensión rápida</li>
              <li>Utilizar lenguaje claro y evitar jerga innecesaria</li>
              <li>Implementar un sistema de gobernanza de contenido sostenible</li>
              <li>Revisar y actualizar regularmente el contenido para mantenerlo relevante</li>
              <li>Medir el rendimiento del contenido y optimizar basado en datos</li>
            </ul>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Ejemplos de Entregables</h2>
          <div className="rounded-lg border p-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-xl font-medium mb-2">Documentos Estratégicos</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Plan de estrategia de contenido</li>
                  <li>Guía de voz y tono</li>
                  <li>Matriz de audiencia y necesidades de contenido</li>
                  <li>Mapa de journey de contenido</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-medium mb-2">Herramientas Operativas</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Inventario y auditoría de contenido</li>
                  <li>Modelos de contenido y taxonomías</li>
                  <li>Calendario editorial</li>
                  <li>Flujos de trabajo y matrices RACI</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-medium mb-2">Guías y Estándares</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Guía de estilo de contenido</li>
                  <li>Patrones de contenido reutilizables</li>
                  <li>Directrices de SEO para creadores de contenido</li>
                  <li>Checklist de accesibilidad de contenido</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-medium mb-2">Informes y Análisis</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Informes de rendimiento de contenido</li>
                  <li>Análisis de brechas de contenido</li>
                  <li>Resultados de pruebas de usuario</li>
                  <li>Recomendaciones de optimización</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
