import Link from "next/link"

export default function UsabilityTestingPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Resultados de Pruebas de Usabilidad</h1>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Visión General</h2>
        <p className="mb-4">
          Las pruebas de usabilidad son una técnica utilizada para evaluar un producto observando a usuarios reales
          mientras intentan completar tareas en el sistema. Este método proporciona información directa sobre cómo los
          usuarios interactúan con el producto y qué problemas encuentran.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Metodología</h2>
        <div className="bg-muted p-4 rounded-lg mb-6">
          <h3 className="font-bold mb-2">Proceso de Pruebas de Usabilidad</h3>
          <ol className="list-decimal pl-6 space-y-2">
            <li>
              <strong>Planificación:</strong> Definir objetivos, seleccionar participantes y preparar escenarios de
              prueba.
            </li>
            <li>
              <strong>Reclutamiento:</strong> Encontrar participantes que representen a los usuarios objetivo.
            </li>
            <li>
              <strong>Preparación:</strong> Configurar el entorno de prueba y los materiales.
            </li>
            <li>
              <strong>Conducción:</strong> Realizar las sesiones de prueba, observando y registrando.
            </li>
            <li>
              <strong>Análisis:</strong> Revisar los datos recopilados e identificar patrones.
            </li>
            <li>
              <strong>Reporte:</strong> Documentar hallazgos y recomendaciones.
            </li>
            <li>
              <strong>Implementación:</strong> Aplicar mejoras basadas en los resultados.
            </li>
          </ol>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Métricas de Usabilidad</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">Efectividad</h3>
            <p>¿Los usuarios pueden completar tareas y lograr sus objetivos?</p>
            <ul className="list-disc pl-6 mt-2">
              <li>Tasa de éxito de tareas</li>
              <li>Número de errores</li>
              <li>Tasa de abandono</li>
            </ul>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">Eficiencia</h3>
            <p>¿Cuánto esfuerzo requieren los usuarios para completar tareas?</p>
            <ul className="list-disc pl-6 mt-2">
              <li>Tiempo en tarea</li>
              <li>Número de clics/pasos</li>
              <li>Carga cognitiva</li>
            </ul>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">Satisfacción</h3>
            <p>¿Cómo se sienten los usuarios sobre la experiencia?</p>
            <ul className="list-disc pl-6 mt-2">
              <li>Puntuaciones SUS (System Usability Scale)</li>
              <li>NPS (Net Promoter Score)</li>
              <li>Comentarios cualitativos</li>
            </ul>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">Aprendizaje</h3>
            <p>¿Qué tan fácil es aprender a usar el sistema?</p>
            <ul className="list-disc pl-6 mt-2">
              <li>Tiempo hasta el primer éxito</li>
              <li>Curva de aprendizaje</li>
              <li>Uso de ayuda/documentación</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Ejemplo: Resultados de Pruebas - Portal de Candidatos</h2>
        <div className="mb-6">
          <h3 className="font-bold mb-2">Contexto</h3>
          <p className="mb-4">
            Se realizaron pruebas de usabilidad con 12 participantes representando el perfil de candidatos potenciales.
            Se les pidió completar 5 tareas clave en el portal de búsqueda de empleo.
          </p>

          <h3 className="font-bold mb-2">Tareas Evaluadas</h3>
          <ol className="list-decimal pl-6 space-y-1 mb-4">
            <li>Registrarse en la plataforma</li>
            <li>Buscar vacantes de recepcionista en Santo Domingo</li>
            <li>Guardar una vacante para revisión posterior</li>
            <li>Aplicar a una vacante</li>
            <li>Verificar el estado de una aplicación</li>
          </ol>

          <h3 className="font-bold mb-2">Resultados Cuantitativos</h3>
          <div className="overflow-x-auto mb-4">
            <table className="min-w-full border-collapse border border-border">
              <thead>
                <tr className="bg-muted">
                  <th className="border border-border p-2">Tarea</th>
                  <th className="border border-border p-2">Tasa de Éxito</th>
                  <th className="border border-border p-2">Tiempo Promedio</th>
                  <th className="border border-border p-2">Errores Promedio</th>
                  <th className="border border-border p-2">Satisfacción (1-5)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-border p-2">Registro</td>
                  <td className="border border-border p-2">92%</td>
                  <td className="border border-border p-2">2:45 min</td>
                  <td className="border border-border p-2">1.2</td>
                  <td className="border border-border p-2">3.8</td>
                </tr>
                <tr>
                  <td className="border border-border p-2">Búsqueda</td>
                  <td className="border border-border p-2">100%</td>
                  <td className="border border-border p-2">1:20 min</td>
                  <td className="border border-border p-2">0.3</td>
                  <td className="border border-border p-2">4.5</td>
                </tr>
                <tr>
                  <td className="border border-border p-2">Guardar vacante</td>
                  <td className="border border-border p-2">75%</td>
                  <td className="border border-border p-2">0:45 min</td>
                  <td className="border border-border p-2">1.8</td>
                  <td className="border border-border p-2">2.9</td>
                </tr>
                <tr>
                  <td className="border border-border p-2">Aplicar</td>
                  <td className="border border-border p-2">83%</td>
                  <td className="border border-border p-2">4:10 min</td>
                  <td className="border border-border p-2">2.1</td>
                  <td className="border border-border p-2">3.2</td>
                </tr>
                <tr>
                  <td className="border border-border p-2">Verificar estado</td>
                  <td className="border border-border p-2">67%</td>
                  <td className="border border-border p-2">1:35 min</td>
                  <td className="border border-border p-2">2.4</td>
                  <td className="border border-border p-2">2.7</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="font-bold mb-2">Hallazgos Principales</h3>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>
              <strong>Problemas con "Guardar vacante":</strong> El icono de guardar no fue reconocido por muchos
              usuarios. Varios intentaron usar el botón "Aplicar" pensando que era la única forma de guardar.
            </li>
            <li>
              <strong>Dificultad para verificar estado:</strong> La sección "Mis Aplicaciones" no fue fácil de
              encontrar. Varios usuarios buscaron en el menú principal o en su perfil.
            </li>
            <li>
              <strong>Proceso de aplicación largo:</strong> Aunque la mayoría completó la tarea, muchos expresaron
              frustración por la cantidad de pasos y la información solicitada.
            </li>
            <li>
              <strong>Búsqueda eficiente:</strong> La funcionalidad de búsqueda fue bien recibida, con usuarios
              destacando la facilidad para filtrar resultados.
            </li>
          </ul>

          <h3 className="font-bold mb-2">Recomendaciones</h3>
          <ol className="list-decimal pl-6 space-y-2">
            <li>Rediseñar el botón de guardar vacante para hacerlo más visible y comprensible.</li>
            <li>Añadir un acceso directo a "Mis Aplicaciones" en el dashboard principal.</li>
            <li>Simplificar el proceso de aplicación, reduciendo el número de pasos y campos obligatorios.</li>
            <li>Mantener la funcionalidad actual de búsqueda y filtrado.</li>
            <li>Implementar un indicador de progreso claro durante el proceso de aplicación.</li>
          </ol>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Ejemplo: Mapa de Calor de Clics</h2>
        <div className="bg-muted p-4 rounded-lg mb-6 text-center">
          <p className="italic mb-4">
            Imagen representativa de un mapa de calor de clics en la página de resultados de búsqueda
          </p>
          <div className="bg-gray-200 dark:bg-gray-800 h-64 flex items-center justify-center rounded-md">
            <p>Mapa de calor mostrando concentración de clics</p>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Los mapas de calor revelan que muchos usuarios intentaron hacer clic en elementos no interactivos, como los
            títulos de las secciones, esperando que fueran enlaces.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Tipos de Pruebas de Usabilidad</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">Pruebas Moderadas</h3>
            <p>
              Un facilitador guía al participante a través de las tareas, haciendo preguntas y proporcionando ayuda si
              es necesario.
            </p>
            <p className="mt-2 text-sm">
              <strong>Mejor para:</strong> Obtener insights profundos, entender el "por qué" detrás de los
              comportamientos.
            </p>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">Pruebas No Moderadas</h3>
            <p>Los participantes completan tareas sin un facilitador presente, a menudo de forma remota.</p>
            <p className="mt-2 text-sm">
              <strong>Mejor para:</strong> Recopilar datos de muchos usuarios rápidamente, pruebas en diferentes zonas
              horarias.
            </p>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">Pruebas Exploratorias</h3>
            <p>Evalúan conceptos tempranos o prototipos para validar direcciones de diseño.</p>
            <p className="mt-2 text-sm">
              <strong>Mejor para:</strong> Fases iniciales del desarrollo, validar conceptos.
            </p>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">Pruebas de Evaluación</h3>
            <p>Evalúan la usabilidad de productos existentes o prototipos avanzados.</p>
            <p className="mt-2 text-sm">
              <strong>Mejor para:</strong> Medir el rendimiento contra métricas específicas, identificar problemas antes
              del lanzamiento.
            </p>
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
