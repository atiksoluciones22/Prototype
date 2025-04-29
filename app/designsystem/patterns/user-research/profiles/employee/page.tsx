export default function EmployeeProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Perfil de Usuario: Empleado</h1>
        <p className="text-muted-foreground">
          Análisis detallado del perfil de empleados actuales del sector hotelero.
        </p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Persona</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className="h-32 w-32 rounded-full bg-primary/10 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-16 w-16 text-primary/60"
                    >
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">Carlos Rodríguez</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Edad: 30 años</p>
                      <p className="text-sm text-muted-foreground mb-1">Ubicación: Punta Cana</p>
                      <p className="text-sm text-muted-foreground mb-1">Ocupación: Camarero en resort</p>
                      <p className="text-sm text-muted-foreground mb-1">Antigüedad: 2 años</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Dispositivo: Smartphone Android</p>
                      <p className="text-sm text-muted-foreground mb-1">Conectividad: WiFi en casa, datos limitados</p>
                      <p className="text-sm text-muted-foreground mb-1">Habilidades técnicas: Nivel básico-medio</p>
                      <p className="text-sm text-muted-foreground mb-1">Redes sociales: Facebook, WhatsApp</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm">
                      Carlos trabaja como camarero en un resort de Punta Cana desde hace dos años. Tiene un horario
                      variable y a menudo trabaja en turnos largos. Necesita acceder a información laboral (horarios,
                      pagos, solicitudes) de forma rápida y sencilla, preferiblemente desde su teléfono.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Escenario de Usuario</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <div className="rounded-md bg-muted p-4 mb-4">
                <p className="italic">
                  Carlos, camarero de 30 años en un resort de Punta Cana (Contexto), necesita revisar cuánto le
                  depositaron en la última quincena porque cree que falta el pago de horas extras (Necesidad). Está en
                  su día libre en casa (Contexto) usando su smartphone (Tecnología). Quiere acceder rápidamente a su
                  boleta de pago digital a través de la app de empleados, ya que ir a RRHH es complicado y lento
                  (Frustración).
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Motivaciones</h3>
                  <ul className="ml-6 list-disc space-y-1">
                    <li>Verificar que su pago es correcto, especialmente las horas extras</li>
                    <li>Evitar desplazamientos innecesarios al departamento de RRHH</li>
                    <li>Aprovechar su día libre para resolver asuntos personales</li>
                    <li>Mantener un registro de sus ingresos para planificación financiera</li>
                    <li>Resolver posibles discrepancias de forma rápida</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Frustraciones</h3>
                  <ul className="ml-6 list-disc space-y-1">
                    <li>Dificultad para acceder a RRHH debido a horarios incompatibles</li>
                    <li>Procesos administrativos lentos y burocráticos</li>
                    <li>Falta de transparencia en el cálculo de pagos variables (horas extras, propinas)</li>
                    <li>Sistemas antiguos que requieren acceso desde ordenadores</li>
                    <li>Tiempo limitado en sus días libres</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Objetivos</h3>
                  <ul className="ml-6 list-disc space-y-1">
                    <li>Acceder rápidamente a su boleta de pago desde su smartphone</li>
                    <li>Verificar el detalle de conceptos, especialmente horas extras</li>
                    <li>Guardar o compartir la boleta para futuras referencias</li>
                    <li>Reportar discrepancias si es necesario</li>
                    <li>Completar la tarea en pocos minutos para continuar con su día libre</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Análisis de Tareas</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <h3 className="text-lg font-medium mb-4">Consultar Boleta de Pago</h3>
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
          <h2 className="text-2xl font-semibold">Mapa de Viaje del Usuario</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-6">
              <p>Mapa simplificado del viaje de Carlos al consultar su boleta de pago:</p>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr>
                      <th className="border p-2 bg-muted/50">Fases</th>
                      <th className="border p-2 bg-muted/50">Necesidad de Info</th>
                      <th className="border p-2 bg-muted/50">Acceso</th>
                      <th className="border p-2 bg-muted/50">Búsqueda</th>
                      <th className="border p-2 bg-muted/50">Visualización</th>
                      <th className="border p-2 bg-muted/50">Guardado</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border p-2 font-medium">Acciones</td>
                      <td className="border p-2">Recuerda verificar</td>
                      <td className="border p-2">Abre app / Log in</td>
                      <td className="border p-2">Va a sección Pagos</td>
                      <td className="border p-2">Elige período / Ve detalles</td>
                      <td className="border p-2">Descarga PDF</td>
                    </tr>
                    <tr>
                      <td className="border p-2 font-medium">Pensamientos</td>
                      <td className="border p-2">"¿Me pagaron bien?"</td>
                      <td className="border p-2">"¿Cuál era mi clave?"</td>
                      <td className="border p-2">"Fácil de encontrar"</td>
                      <td className="border p-2">"Aquí está el detalle"</td>
                      <td className="border p-2">"Lo guardo por si acaso"</td>
                    </tr>
                    <tr>
                      <td className="border p-2 font-medium">Emociones</td>
                      <td className="border p-2">Inquietud</td>
                      <td className="border p-2">Concentración</td>
                      <td className="border p-2">Alivio / Frustración</td>
                      <td className="border p-2">Satisfacción / Preocupación</td>
                      <td className="border p-2">Seguridad</td>
                    </tr>
                    <tr>
                      <td className="border p-2 font-medium">Puntos de dolor</td>
                      <td className="border p-2">-</td>
                      <td className="border p-2">Olvido de contraseña</td>
                      <td className="border p-2">Sección difícil de encontrar</td>
                      <td className="border p-2">Boleta confusa o sin detalle</td>
                      <td className="border p-2">Error al descargar</td>
                    </tr>
                    <tr>
                      <td className="border p-2 font-medium">Oportunidades</td>
                      <td className="border p-2">-</td>
                      <td className="border p-2">Login fácil (biométrico)</td>
                      <td className="border p-2">Acceso directo a última boleta</td>
                      <td className="border p-2">Diseño claro y detallado</td>
                      <td className="border p-2">Descarga fácil y rápida</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Recomendaciones de Diseño</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Accesibilidad</h3>
                  <ul className="ml-6 list-disc space-y-1">
                    <li>Diseñar para pantallas pequeñas (móvil primero)</li>
                    <li>Usar texto con alto contraste y tamaño legible</li>
                    <li>Implementar navegación intuitiva con iconos reconocibles</li>
                    <li>Optimizar para conexiones lentas o intermitentes</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Usabilidad</h3>
                  <ul className="ml-6 list-disc space-y-1">
                    <li>Proporcionar acceso rápido a funciones frecuentes desde la pantalla principal</li>
                    <li>Minimizar pasos para completar tareas comunes</li>
                    <li>Ofrecer opciones de autenticación biométrica</li>
                    <li>Diseñar para uso con una sola mano</li>
                    <li>Incluir modo offline para consultas básicas</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Contenido</h3>
                  <ul className="ml-6 list-disc space-y-1">
                    <li>Usar lenguaje claro y directo, evitando jerga técnica</li>
                    <li>Proporcionar explicaciones de conceptos complejos (ej. cálculos de impuestos)</li>
                    <li>Incluir tutoriales o guías contextuales para nuevos usuarios</li>
                    <li>Traducir contenido a idiomas relevantes (español, inglés, creole)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
