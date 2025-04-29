export default function CompetitiveAnalysisPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Análisis Competitivo</h1>
        <p className="text-muted-foreground">
          Metodología para evaluar y comparar productos o servicios similares en el mercado.
        </p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Descripción</h2>
          <div className="rounded-lg border p-6">
            <p className="mb-4">
              El análisis competitivo es un proceso sistemático para identificar y evaluar las fortalezas y debilidades
              de los competidores actuales y potenciales. Este análisis ayuda a comprender el panorama competitivo y a
              identificar oportunidades para diferenciarse.
            </p>
            <p>
              En el contexto de UX, el análisis competitivo se centra en evaluar las interfaces, flujos de usuario,
              características y propuestas de valor de productos similares para informar decisiones de diseño.
            </p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Cuándo Utilizarlo</h2>
          <div className="rounded-lg border p-6">
            <ul className="list-disc pl-6 space-y-2">
              <li>Al inicio de un proyecto para comprender el panorama competitivo</li>
              <li>Antes de rediseñar un producto existente</li>
              <li>Al planificar nuevas características o mejoras</li>
              <li>Para identificar oportunidades de diferenciación</li>
              <li>Para establecer puntos de referencia (benchmarks) de la industria</li>
            </ul>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Metodología</h2>
          <div className="rounded-lg border p-6 space-y-6">
            <div>
              <h3 className="text-xl font-medium mb-2">1. Identificar Competidores</h3>
              <p>
                Determinar qué productos o servicios son competidores directos (ofrecen soluciones similares) e
                indirectos (resuelven el mismo problema de manera diferente).
              </p>
            </div>
            <div>
              <h3 className="text-xl font-medium mb-2">2. Definir Criterios de Evaluación</h3>
              <p>
                Establecer criterios claros para evaluar a los competidores, como usabilidad, características, diseño
                visual, accesibilidad, etc.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-medium mb-2">3. Recopilar Datos</h3>
              <p>
                Recopilar información sobre cada competidor utilizando sus productos, revisando documentación,
                analizando reseñas de usuarios, etc.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-medium mb-2">4. Analizar y Comparar</h3>
              <p>Evaluar cada competidor según los criterios establecidos y comparar sus fortalezas y debilidades.</p>
            </div>
            <div>
              <h3 className="text-xl font-medium mb-2">5. Identificar Oportunidades</h3>
              <p>
                Identificar áreas donde los competidores no están satisfaciendo las necesidades de los usuarios o donde
                hay oportunidades para diferenciarse.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-medium mb-2">6. Documentar Hallazgos</h3>
              <p>
                Crear un informe o presentación que resuma los hallazgos y recomendaciones para el equipo de diseño y
                desarrollo.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Herramientas y Plantillas</h2>
          <div className="rounded-lg border p-6">
            <ul className="list-disc pl-6 space-y-2">
              <li>Matriz de análisis competitivo</li>
              <li>Mapa de posicionamiento</li>
              <li>Tabla comparativa de características</li>
              <li>SWOT analysis (Fortalezas, Debilidades, Oportunidades, Amenazas)</li>
              <li>Perfiles de competidores</li>
            </ul>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Ejemplo de Matriz de Análisis Competitivo</h2>
          <div className="rounded-lg border overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Criterio
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Nuestro Producto
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Competidor A
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Competidor B
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Competidor C
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Usabilidad</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Alta</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Media</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Alta</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Baja</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Diseño Visual</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Excelente</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Bueno</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Excelente</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Regular</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Funcionalidades</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Completas</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Básicas</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Completas</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Extensas</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Accesibilidad</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Alta</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Baja</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Media</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Baja</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Rendimiento</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Rápido</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Lento</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Medio</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Rápido</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Mejores Prácticas</h2>
          <div className="rounded-lg border p-6">
            <ul className="list-disc pl-6 space-y-2">
              <li>Mantener la objetividad al evaluar a los competidores</li>
              <li>Incluir tanto competidores directos como indirectos</li>
              <li>Actualizar el análisis regularmente para reflejar cambios en el mercado</li>
              <li>Involucrar a diferentes departamentos para obtener perspectivas diversas</li>
              <li>Centrarse en la experiencia del usuario, no solo en las características</li>
              <li>Utilizar el análisis para informar decisiones, no para copiar a los competidores</li>
            </ul>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Recursos Adicionales</h2>
          <div className="rounded-lg border p-6">
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <a href="#" className="text-blue-600 hover:underline">
                  Guía Completa de Análisis Competitivo
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-600 hover:underline">
                  Plantilla de Matriz de Análisis Competitivo
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-600 hover:underline">
                  Ejemplo de Informe de Análisis Competitivo
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-600 hover:underline">
                  Herramientas para Análisis Competitivo
                </a>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}
