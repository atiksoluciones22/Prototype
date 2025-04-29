export default function TaskAnalysisPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Análisis de Tareas</h1>
        <p className="text-muted-foreground">
          Desglose detallado de las acciones necesarias para completar una tarea específica.
        </p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">¿Qué es el Análisis de Tareas?</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <p className="mb-4">
                El análisis de tareas es un método sistemático para estudiar cómo los usuarios realizan tareas
                específicas. Consiste en descomponer una actividad en pasos detallados, identificando las acciones,
                decisiones y conocimientos necesarios para completarla con éxito.
              </p>
              <p>
                Este análisis ayuda a comprender el comportamiento actual de los usuarios, identificar ineficiencias o
                complejidades innecesarias, y diseñar interfaces que se alineen mejor con los modelos mentales y flujos
                de trabajo naturales de las personas.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Tipos de Análisis de Tareas</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ul className="ml-6 list-disc space-y-4">
                <li>
                  <strong>Análisis Jerárquico de Tareas (HTA):</strong> Descompone las tareas en una jerarquía de
                  objetivos, subobjetivos y operaciones, mostrando la estructura y secuencia de las actividades.
                </li>
                <li>
                  <strong>Análisis Cognitivo de Tareas (CTA):</strong> Se centra en los procesos mentales, conocimientos
                  y toma de decisiones necesarios para realizar una tarea.
                </li>
                <li>
                  <strong>Análisis de Secuencia de Tareas:</strong> Documenta el orden exacto de los pasos que sigue un
                  usuario para completar una tarea, a menudo en forma de diagrama de flujo.
                </li>
                <li>
                  <strong>Análisis de Errores:</strong> Identifica dónde y por qué los usuarios pueden cometer errores
                  durante la realización de una tarea.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Ejemplo: Candidato buscando y aplicando a un empleo</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ol className="ml-6 list-decimal space-y-2">
                <li>Abrir la aplicación móvil.</li>
                <li>Registrarse (si es la primera vez) o Iniciar Sesión.</li>
                <li>Navegar a la sección "Buscar Empleos".</li>
                <li>Introducir "Recepcionista" en el campo de búsqueda.</li>
                <li>Seleccionar "Santo Domingo" como ubicación.</li>
                <li>Aplicar filtros adicionales (si existen: tipo de hotel, jornada, etc.).</li>
                <li>Revisar la lista de resultados.</li>
                <li>
                  Seleccionar una vacante para ver detalles (descripción, requisitos, hotel, salario si está
                  disponible).
                </li>
                <li>Decidir aplicar.</li>
                <li>Pulsar el botón "Aplicar".</li>
                <li>Confirmar/Seleccionar el CV a enviar (previamente cargado en su perfil).</li>
                <li>(Opcional) Escribir un breve mensaje de presentación.</li>
                <li>Enviar la aplicación.</li>
                <li>Recibir una confirmación visual en la app y/o notificación.</li>
              </ol>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Ejemplo: Empleado consultando boleta de pago</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ol className="ml-6 list-decimal space-y-2">
                <li>Abrir la aplicación móvil de empleados.</li>
                <li>Iniciar Sesión (con usuario y contraseña o biométrico).</li>
                <li>Navegar a la sección "Mis Pagos" o "Boletas".</li>
                <li>Seleccionar el período de pago deseado (ej. "Abril - 1ra Quincena 2025").</li>
                <li>Visualizar el resumen de la boleta en pantalla.</li>
                <li>(Opcional) Descargar la boleta en formato PDF.</li>
                <li>Cerrar la sección o la app.</li>
              </ol>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Ejemplo: Supervisor generando reporte de ausentismo</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ol className="ml-6 list-decimal space-y-2">
                <li>Abrir el sistema web de RRHH.</li>
                <li>Iniciar Sesión.</li>
                <li>Navegar a la sección "Reportes" o "Analíticas".</li>
                <li>Seleccionar el tipo de reporte: "Ausentismo" o "Asistencia".</li>
                <li>
                  Definir parámetros:
                  <ul className="ml-6 list-disc">
                    <li>Período de tiempo (mes pasado).</li>
                    <li>Departamento ("Housekeeping").</li>
                    <li>(Opcional) Tipo de ausencia (justificada, no justificada).</li>
                  </ul>
                </li>
                <li>Generar el reporte.</li>
                <li>Visualizar el reporte en pantalla (tabla, gráficos).</li>
                <li>Verificar la información.</li>
                <li>Pulsar el botón "Exportar".</li>
                <li>Seleccionar formato "Excel".</li>
                <li>Guardar el archivo descargado.</li>
              </ol>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Beneficios del Análisis de Tareas</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <strong>Identificación de ineficiencias:</strong> Revela pasos redundantes o innecesariamente
                  complejos en los procesos actuales.
                </li>
                <li>
                  <strong>Mejora de la usabilidad:</strong> Ayuda a diseñar interfaces que se alinean con el flujo
                  natural de trabajo de los usuarios.
                </li>
                <li>
                  <strong>Optimización de procesos:</strong> Permite simplificar tareas complejas y reducir la carga
                  cognitiva.
                </li>
                <li>
                  <strong>Mejor documentación y capacitación:</strong> Proporciona una base clara para crear materiales
                  de formación y ayuda.
                </li>
                <li>
                  <strong>Diseño centrado en el usuario:</strong> Asegura que las soluciones se basen en comportamientos
                  reales, no en suposiciones.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Mejores Prácticas</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <strong>Observar a usuarios reales:</strong> Siempre que sea posible, basar el análisis en
                  observaciones directas, no solo en descripciones o suposiciones.
                </li>
                <li>
                  <strong>Incluir contexto:</strong> Documentar no solo los pasos, sino también el entorno, las
                  herramientas y las condiciones en las que se realiza la tarea.
                </li>
                <li>
                  <strong>Considerar diferentes niveles de experiencia:</strong> Analizar cómo realizan la misma tarea
                  usuarios novatos y expertos.
                </li>
                <li>
                  <strong>Identificar puntos de decisión:</strong> Destacar dónde los usuarios deben tomar decisiones y
                  qué información necesitan para hacerlo.
                </li>
                <li>
                  <strong>Validar con los usuarios:</strong> Confirmar que el análisis refleja con precisión cómo
                  realizan realmente la tarea.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
