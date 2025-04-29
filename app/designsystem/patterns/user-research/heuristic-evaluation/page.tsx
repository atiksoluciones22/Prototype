import Link from "next/link"

export default function HeuristicEvaluationPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Evaluación Heurística</h1>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Visión General</h2>
        <p className="mb-4">
          La evaluación heurística es un método de inspección de usabilidad en el que expertos evalúan una interfaz
          contra un conjunto de principios de usabilidad (heurísticas). Este método permite identificar problemas de
          usabilidad de manera eficiente y económica.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Heurísticas de Nielsen</h2>
        <p className="mb-4">
          Las 10 heurísticas de Nielsen son los principios más utilizados para evaluar la usabilidad de interfaces:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">1. Visibilidad del estado del sistema</h3>
            <p>
              El sistema debe mantener a los usuarios informados sobre lo que está sucediendo, a través de
              retroalimentación apropiada en un tiempo razonable.
            </p>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">2. Coincidencia entre el sistema y el mundo real</h3>
            <p>
              El sistema debe hablar el lenguaje de los usuarios, con palabras, frases y conceptos familiares, siguiendo
              las convenciones del mundo real.
            </p>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">3. Control y libertad del usuario</h3>
            <p>
              Los usuarios deben poder deshacer y rehacer acciones, y tener "salidas de emergencia" claramente marcadas.
            </p>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">4. Consistencia y estándares</h3>
            <p>
              Los usuarios no deberían preguntarse si diferentes palabras, situaciones o acciones significan lo mismo.
            </p>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">5. Prevención de errores</h3>
            <p>Mejor que buenos mensajes de error es un diseño cuidadoso que evite que ocurran problemas.</p>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">6. Reconocer en lugar de recordar</h3>
            <p>Minimizar la carga de memoria del usuario haciendo visibles objetos, acciones y opciones.</p>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">7. Flexibilidad y eficiencia de uso</h3>
            <p>
              Aceleradores (invisibles para usuarios novatos) pueden hacer más rápida la interacción para usuarios
              expertos.
            </p>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">8. Diseño estético y minimalista</h3>
            <p>Los diálogos no deben contener información irrelevante o raramente necesaria.</p>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">9. Ayudar a reconocer, diagnosticar y recuperarse de errores</h3>
            <p>
              Los mensajes de error deben expresarse en lenguaje sencillo, indicar el problema y sugerir una solución.
            </p>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">10. Ayuda y documentación</h3>
            <p>
              Aunque es mejor si el sistema puede usarse sin documentación, puede ser necesario proporcionar ayuda y
              documentación.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Proceso de Evaluación Heurística</h2>
        <div className="bg-muted p-4 rounded-lg mb-6">
          <ol className="list-decimal pl-6 space-y-2">
            <li>
              <strong>Planificación:</strong> Definir el alcance, seleccionar evaluadores y preparar materiales.
            </li>
            <li>
              <strong>Evaluación individual:</strong> Cada evaluador inspecciona la interfaz de forma independiente.
            </li>
            <li>
              <strong>Documentación de problemas:</strong> Los evaluadores registran los problemas encontrados,
              indicando la heurística violada y la gravedad.
            </li>
            <li>
              <strong>Consolidación:</strong> Los problemas se agrupan y se eliminan duplicados.
            </li>
            <li>
              <strong>Priorización:</strong> Los problemas se clasifican por gravedad y frecuencia.
            </li>
            <li>
              <strong>Recomendaciones:</strong> Se desarrollan soluciones para los problemas identificados.
            </li>
          </ol>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Ejemplo: Evaluación Heurística del Portal de Candidatos</h2>
        <div className="overflow-x-auto mb-6">
          <table className="min-w-full border-collapse border border-border">
            <thead>
              <tr className="bg-muted">
                <th className="border border-border p-2">Problema</th>
                <th className="border border-border p-2">Heurística Violada</th>
                <th className="border border-border p-2">Gravedad (1-4)</th>
                <th className="border border-border p-2">Recomendación</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-border p-2">
                  No hay indicación de progreso durante la carga de la página de resultados de búsqueda
                </td>
                <td className="border border-border p-2">1. Visibilidad del estado del sistema</td>
                <td className="border border-border p-2">3</td>
                <td className="border border-border p-2">Implementar un indicador de carga visible</td>
              </tr>
              <tr>
                <td className="border border-border p-2">
                  Terminología técnica en los filtros de búsqueda (ej. "Taxonomía de posición")
                </td>
                <td className="border border-border p-2">2. Coincidencia con el mundo real</td>
                <td className="border border-border p-2">2</td>
                <td className="border border-border p-2">Usar términos más familiares como "Tipo de puesto"</td>
              </tr>
              <tr>
                <td className="border border-border p-2">No se puede cancelar una aplicación una vez iniciada</td>
                <td className="border border-border p-2">3. Control y libertad del usuario</td>
                <td className="border border-border p-2">3</td>
                <td className="border border-border p-2">Añadir botón "Cancelar" en cada paso del proceso</td>
              </tr>
              <tr>
                <td className="border border-border p-2">Mensajes de error genéricos al subir documentos</td>
                <td className="border border-border p-2">9. Ayudar a reconocer y recuperarse de errores</td>
                <td className="border border-border p-2">3</td>
                <td className="border border-border p-2">
                  Proporcionar mensajes específicos sobre el problema y cómo solucionarlo
                </td>
              </tr>
              <tr>
                <td className="border border-border p-2">
                  Demasiada información en la página de detalles de la vacante
                </td>
                <td className="border border-border p-2">8. Diseño estético y minimalista</td>
                <td className="border border-border p-2">2</td>
                <td className="border border-border p-2">Reorganizar la información en secciones colapsables</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Escala de Gravedad</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded-lg">
            <h3 className="font-bold mb-2">1 - Problema Cosmético</h3>
            <p>Solo necesita arreglarse si hay tiempo disponible.</p>
          </div>
          <div className="bg-yellow-100 dark:bg-yellow-900/30 p-4 rounded-lg">
            <h3 className="font-bold mb-2">2 - Problema Menor</h3>
            <p>Baja prioridad, causa algunos problemas de usabilidad.</p>
          </div>
          <div className="bg-orange-100 dark:bg-orange-900/30 p-4 rounded-lg">
            <h3 className="font-bold mb-2">3 - Problema Mayor</h3>
            <p>Alta prioridad, causa problemas significativos de usabilidad.</p>
          </div>
          <div className="bg-red-100 dark:bg-red-900/30 p-4 rounded-lg">
            <h3 className="font-bold mb-2">4 - Problema Crítico</h3>
            <p>Debe ser arreglado antes del lanzamiento, impide el uso del sistema.</p>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Beneficios y Limitaciones</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <h3 className="font-bold mb-2">Beneficios</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>Rápido y económico de implementar</li>
              <li>No requiere usuarios reales</li>
              <li>Puede identificar muchos problemas de usabilidad</li>
              <li>Puede realizarse en etapas tempranas del desarrollo</li>
              <li>Complementa bien otras metodologías de investigación</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2">Limitaciones</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>No involucra a usuarios reales</li>
              <li>Depende de la experiencia de los evaluadores</li>
              <li>Puede pasar por alto problemas específicos del contexto</li>
              <li>No evalúa la eficiencia o satisfacción real</li>
              <li>Diferentes evaluadores pueden encontrar diferentes problemas</li>
            </ul>
          </div>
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
