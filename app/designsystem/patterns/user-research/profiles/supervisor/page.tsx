import Link from "next/link"

export default function SupervisorProfilePage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Perfil de Usuario: Supervisor / RRHH</h1>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Escenario de Usuario</h2>
        <div className="bg-muted p-6 rounded-lg mb-6">
          <p className="mb-4">
            Elena, de 42 años, es la Gerente de RRHH de una cadena hotelera (Contexto). Está en su oficina usando su
            laptop (Tecnología). Necesita generar un reporte de ausentismo del departamento de Housekeeping del mes
            pasado para una reunión (Meta). Actualmente, le toma mucho tiempo consolidar esta información manualmente
            desde diferentes partes (Frustración). Quiere usar el nuevo sistema web para obtener este reporte de forma
            rápida, precisa y poder exportarlo a Excel (Necesidad).
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Análisis de Tareas (Generar Reporte de Ausentismo)</h2>
        <ol className="list-decimal pl-6 space-y-2 mb-6">
          <li>Abrir el sistema web de RRHH.</li>
          <li>Iniciar Sesión.</li>
          <li>Navegar a la sección "Reportes" o "Analíticas".</li>
          <li>Seleccionar el tipo de reporte: "Ausentismo" o "Asistencia".</li>
          <li>
            Definir parámetros:
            <ul className="list-disc pl-6 mt-2">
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
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Mapa de Viaje del Usuario</h2>
        <div className="overflow-x-auto mb-6">
          <table className="min-w-full border-collapse border border-border">
            <thead>
              <tr className="bg-muted">
                <th className="border border-border p-2">Fase</th>
                <th className="border border-border p-2">Acciones</th>
                <th className="border border-border p-2">Pensamientos</th>
                <th className="border border-border p-2">Emociones</th>
                <th className="border border-border p-2">Puntos de Dolor</th>
                <th className="border border-border p-2">Oportunidades</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-border p-2">Necesidad de Datos</td>
                <td className="border border-border p-2">Recuerda reunión {"->"} Abre sistema / Log in</td>
                <td className="border border-border p-2">"Necesito esos datos ya"</td>
                <td className="border border-border p-2">Presión</td>
                <td className="border border-border p-2">Sistema lento, credenciales olvidadas</td>
                <td className="border border-border p-2">Login biométrico, acceso rápido a reportes frecuentes</td>
              </tr>
              <tr>
                <td className="border border-border p-2">Configuración Reporte</td>
                <td className="border border-border p-2">Va a Reportes {"->"} Elige tipo / Filtra</td>
                <td className="border border-border p-2">"¿Dónde estaba esa opción?"</td>
                <td className="border border-border p-2">Concentración</td>
                <td className="border border-border p-2">Navegación confusa, muchos parámetros</td>
                <td className="border border-border p-2">Interfaz simplificada, filtros intuitivos</td>
              </tr>
              <tr>
                <td className="border border-border p-2">Generación/Visualización</td>
                <td className="border border-border p-2">Genera / Revisa</td>
                <td className="border border-border p-2">"Filtros correctos... a ver"</td>
                <td className="border border-border p-2">Impaciencia / Satisfacción</td>
                <td className="border border-border p-2">Tiempo de carga, datos incorrectos</td>
                <td className="border border-border p-2">Visualización clara, validación de datos</td>
              </tr>
              <tr>
                <td className="border border-border p-2">Exportación</td>
                <td className="border border-border p-2">Exporta / Guarda</td>
                <td className="border border-border p-2">"A descargar"</td>
                <td className="border border-border p-2">Alivio / Frustración</td>
                <td className="border border-border p-2">Error al exportar, formato inadecuado</td>
                <td className="border border-border p-2">Exportación rápida, múltiples formatos</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Flujo de Usuario (Generar Reporte)</h2>
        <div className="bg-muted p-4 rounded-lg mb-6">
          <p className="mb-4 font-mono text-sm">
            [Pantalla Login Web] {"->"} [Dashboard RRHH] {"->"} [Menú {"->"} Reportes] {"->"} [Pantalla Configuración
            Reporte] {"->"} [Botón Generar] {"->"} [Pantalla Visualización Reporte] {"->"} [Botón Exportar] {"->"}{" "}
            [Selecciona Formato] {"->"} [Descarga Archivo]
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Arquitectura de Información (Sección Supervisor/RRHH)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">Dashboard</h3>
            <ul className="list-disc pl-6">
              <li>Resumen general</li>
              <li>Tareas pendientes</li>
              <li>Alertas</li>
            </ul>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">Gestión de Empleados</h3>
            <ul className="list-disc pl-6">
              <li>Directorio</li>
              <li>Perfiles detallados</li>
              <li>Historial</li>
              <li>Documentos</li>
            </ul>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">Gestión de Tiempo</h3>
            <ul className="list-disc pl-6">
              <li>Aprobación de Solicitudes</li>
              <li>Control de Asistencia</li>
              <li>Horarios</li>
            </ul>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">Nómina</h3>
            <ul className="list-disc pl-6">
              <li>Supervisión</li>
              <li>Generación</li>
              <li>Interfaz con sistema de nómina</li>
            </ul>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">Reclutamiento</h3>
            <ul className="list-disc pl-6">
              <li>Gestión de Vacantes</li>
              <li>Base de Candidatos</li>
              <li>Proceso de Selección</li>
            </ul>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">Reportes y Analíticas</h3>
            <ul className="list-disc pl-6">
              <li>Generador de reportes</li>
              <li>Reportes predefinidos</li>
            </ul>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">Comunicación Interna</h3>
            <ul className="list-disc pl-6">
              <li>Crear comunicados</li>
              <li>Distribuir comunicados</li>
            </ul>
          </div>
          <div className="bg-muted p-4 rounded-lg">
            <h3 className="font-bold mb-2">Configuración del Sistema</h3>
            <ul className="list-disc pl-6">
              <li>Roles</li>
              <li>Permisos</li>
              <li>Parámetros</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Necesidades y Objetivos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <h3 className="font-bold mb-2">Necesidades Principales</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>Acceso rápido a información consolidada</li>
              <li>Generación eficiente de reportes</li>
              <li>Visibilidad de métricas clave de personal</li>
              <li>Herramientas para toma de decisiones</li>
              <li>Automatización de procesos administrativos</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2">Objetivos</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>Reducir tiempo en tareas administrativas</li>
              <li>Mejorar precisión de reportes</li>
              <li>Optimizar procesos de RRHH</li>
              <li>Cumplir con normativas laborales</li>
              <li>Mejorar satisfacción de empleados</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Consideraciones de Diseño</h2>
        <div className="bg-muted p-4 rounded-lg mb-6">
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Eficiencia:</strong> Priorizar flujos de trabajo eficientes con mínimos pasos para tareas
              frecuentes.
            </li>
            <li>
              <strong>Visualización de datos:</strong> Implementar gráficos y tablas claras para facilitar análisis
              rápidos.
            </li>
            <li>
              <strong>Flexibilidad:</strong> Permitir personalización de reportes y dashboards según necesidades
              específicas.
            </li>
            <li>
              <strong>Integración:</strong> Asegurar integración fluida con otros sistemas empresariales (ERP, nómina).
            </li>
            <li>
              <strong>Accesibilidad:</strong> Diseñar para uso en diferentes dispositivos, priorizando desktop.
            </li>
            <li>
              <strong>Seguridad:</strong> Implementar controles de acceso granulares para información sensible.
            </li>
          </ul>
        </div>
      </section>

      <div className="flex justify-between mt-12 pt-4 border-t border-border">
        <Link href="/designsystem/patterns/user-research/profiles" className="text-primary hover:underline">
          ← Volver a Perfiles de Usuario
        </Link>
      </div>
    </div>
  )
}
