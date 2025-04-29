export default function UserFlowsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Flujos de Usuario</h1>
        <p className="text-muted-foreground">
          Diagramas que muestran la secuencia de pantallas y decisiones que toma un usuario.
        </p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">¿Qué son los Flujos de Usuario?</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <p className="mb-4">
                Los flujos de usuario son representaciones visuales que muestran el camino que sigue un usuario a través
                de un producto o servicio para completar una tarea específica. Estos diagramas ilustran las diferentes
                pantallas, páginas o estados que encuentra el usuario, así como las decisiones que toma y las acciones
                que realiza en cada paso.
              </p>
              <p>
                A diferencia de los mapas de viaje (que se centran en la experiencia emocional) o los análisis de tareas
                (que detallan acciones específicas), los flujos de usuario se enfocan en la navegación y la estructura
                de la interfaz desde una perspectiva de alto nivel.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Componentes de un Flujo de Usuario</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <strong>Puntos de entrada:</strong> Cómo el usuario llega al flujo (ej. desde la página de inicio,
                  notificación, enlace externo).
                </li>
                <li>
                  <strong>Pantallas/Estados:</strong> Las diferentes vistas o estados de la interfaz que encuentra el
                  usuario.
                </li>
                <li>
                  <strong>Acciones:</strong> Lo que el usuario hace en cada pantalla (ej. hacer clic, completar un
                  formulario).
                </li>
                <li>
                  <strong>Decisiones:</strong> Puntos donde el usuario debe elegir entre diferentes opciones.
                </li>
                <li>
                  <strong>Transiciones:</strong> Cómo se mueve el usuario de una pantalla a otra.
                </li>
                <li>
                  <strong>Puntos de salida:</strong> Dónde termina el flujo (éxito, abandono, error).
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Ejemplo: Candidato aplicando a una vacante</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-4">
              <p>Flujo simplificado para un candidato que busca y aplica a una vacante:</p>

              <div className="overflow-x-auto">
                <div className="min-w-[800px] p-4">
                  <div className="flex flex-col items-center">
                    <div className="flex space-x-8 items-center">
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Pantalla Inicio/Login</div>
                      <div className="text-muted-foreground">→</div>
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Pantalla Búsqueda</div>
                      <div className="text-muted-foreground">→</div>
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Pantalla Resultados</div>
                      <div className="text-muted-foreground">→</div>
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Pantalla Detalle Vacante</div>
                    </div>
                    <div className="h-8 border-l border-muted-foreground"></div>
                    <div className="flex space-x-8 items-center">
                      <div className="border rounded-md p-3 text-center w-40 bg-green-100 text-green-800">
                        Pantalla Éxito / Notificación
                      </div>
                      <div className="text-muted-foreground">←</div>
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Botón Enviar</div>
                      <div className="text-muted-foreground">←</div>
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">
                        Pantalla Confirmación Aplicación
                      </div>
                      <div className="text-muted-foreground">←</div>
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Botón Aplicar</div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Descripción del flujo</h3>
                <ol className="ml-6 list-decimal space-y-1">
                  <li>El usuario inicia sesión o se registra en la aplicación.</li>
                  <li>Navega a la pantalla de búsqueda e introduce criterios (puesto, ubicación).</li>
                  <li>Visualiza los resultados de búsqueda y selecciona una vacante de interés.</li>
                  <li>Revisa los detalles de la vacante (descripción, requisitos, beneficios).</li>
                  <li>Decide aplicar y pulsa el botón "Aplicar".</li>
                  <li>Completa la pantalla de confirmación (selecciona CV, escribe mensaje opcional).</li>
                  <li>Envía la aplicación.</li>
                  <li>Recibe confirmación de éxito.</li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Ejemplo: Empleado consultando boleta de pago</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-4">
              <p>Flujo simplificado para un empleado que consulta su boleta de pago:</p>

              <div className="overflow-x-auto">
                <div className="min-w-[600px] p-4">
                  <div className="flex flex-col items-center">
                    <div className="flex space-x-8 items-center">
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Pantalla Login</div>
                      <div className="text-muted-foreground">→</div>
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">
                        Pantalla Inicio/Dashboard
                      </div>
                      <div className="text-muted-foreground">→</div>
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Menú → Mis Pagos</div>
                    </div>
                    <div className="h-8 border-l border-muted-foreground"></div>
                    <div className="flex space-x-8 items-center">
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">
                        Opcional: Botón Descargar
                      </div>
                      <div className="text-muted-foreground">←</div>
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Pantalla Detalle Boleta</div>
                      <div className="text-muted-foreground">←</div>
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">
                        Pantalla Lista de Boletas
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Descripción del flujo</h3>
                <ol className="ml-6 list-decimal space-y-1">
                  <li>El empleado inicia sesión en la aplicación.</li>
                  <li>Accede al dashboard principal.</li>
                  <li>Navega al menú y selecciona "Mis Pagos".</li>
                  <li>Visualiza la lista de boletas disponibles por período.</li>
                  <li>Selecciona el período deseado.</li>
                  <li>Revisa los detalles de la boleta.</li>
                  <li>Opcionalmente, descarga la boleta en formato PDF.</li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Ejemplo: Supervisor generando reporte</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-4">
              <p>Flujo simplificado para un supervisor que genera un reporte de ausentismo:</p>

              <div className="overflow-x-auto">
                <div className="min-w-[800px] p-4">
                  <div className="flex flex-col items-center">
                    <div className="flex space-x-8 items-center">
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Pantalla Login Web</div>
                      <div className="text-muted-foreground">→</div>
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Dashboard RRHH</div>
                      <div className="text-muted-foreground">→</div>
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Menú → Reportes</div>
                    </div>
                    <div className="h-8 border-l border-muted-foreground"></div>
                    <div className="flex space-x-8 items-center">
                      <div className="border rounded-md p-3 text-center w-40 bg-green-100 text-green-800">
                        Descarga Archivo
                      </div>
                      <div className="text-muted-foreground">←</div>
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Selecciona Formato</div>
                      <div className="text-muted-foreground">←</div>
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Botón Exportar</div>
                      <div className="text-muted-foreground">←</div>
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">
                        Pantalla Visualización Reporte
                      </div>
                      <div className="text-muted-foreground">←</div>
                      <div className="border rounded-md p-3 text-center w-40 bg-muted/50">
                        Pantalla Configuración Reporte
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Descripción del flujo</h3>
                <ol className="ml-6 list-decimal space-y-1">
                  <li>El supervisor inicia sesión en el sistema web.</li>
                  <li>Accede al dashboard de RRHH.</li>
                  <li>Navega al menú y selecciona "Reportes".</li>
                  <li>Configura los parámetros del reporte (tipo, período, departamento).</li>
                  <li>Genera y visualiza el reporte en pantalla.</li>
                  <li>Decide exportar el reporte y pulsa el botón correspondiente.</li>
                  <li>Selecciona el formato deseado (Excel).</li>
                  <li>Descarga el archivo generado.</li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Tipos de Flujos de Usuario</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ul className="ml-6 list-disc space-y-4">
                <li>
                  <strong>Flujos de tarea:</strong> Muestran los pasos para completar una tarea específica, como
                  registrarse o realizar una compra.
                </li>
                <li>
                  <strong>Flujos de usuario:</strong> Representan el recorrido completo de un usuario a través del
                  producto, incluyendo múltiples tareas relacionadas.
                </li>
                <li>
                  <strong>Flujos de wireframe:</strong> Combinan el flujo con representaciones visuales simplificadas de
                  las pantallas.
                </li>
                <li>
                  <strong>Flujos de decisión:</strong> Se centran en los puntos de decisión y las diferentes rutas que
                  puede tomar el usuario.
                </li>
                <li>
                  <strong>Flujos de sistema:</strong> Incluyen procesos de backend y acciones del sistema además de las
                  interacciones del usuario.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Beneficios de los Flujos de Usuario</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <strong>Visualización clara:</strong> Permiten ver de un vistazo la estructura de navegación y los
                  posibles caminos del usuario.
                </li>
                <li>
                  <strong>Identificación de problemas:</strong> Ayudan a detectar rutas innecesariamente complejas,
                  callejones sin salida o pasos redundantes.
                </li>
                <li>
                  <strong>Comunicación:</strong> Facilitan la comunicación entre diseñadores, desarrolladores y otras
                  partes interesadas.
                </li>
                <li>
                  <strong>Planificación:</strong> Sirven como base para planificar el desarrollo y priorizar
                  características.
                </li>
                <li>
                  <strong>Optimización:</strong> Permiten identificar oportunidades para simplificar procesos y mejorar
                  la experiencia.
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
                  <strong>Mantener la simplicidad:</strong> Enfocarse en un objetivo o tarea específica por flujo para
                  evitar diagramas excesivamente complejos.
                </li>
                <li>
                  <strong>Usar convenciones claras:</strong> Establecer y mantener convenciones visuales consistentes
                  (formas, colores, flechas).
                </li>
                <li>
                  <strong>Incluir puntos de decisión:</strong> Representar claramente dónde el usuario debe tomar
                  decisiones y las diferentes rutas posibles.
                </li>
                <li>
                  <strong>Considerar casos alternativos:</strong> Incluir flujos para errores, cancelaciones y otros
                  escenarios no ideales.
                </li>
                <li>
                  <strong>Validar con usuarios:</strong> Contrastar los flujos con el comportamiento real de los
                  usuarios mediante pruebas.
                </li>
                <li>
                  <strong>Mantenerlos actualizados:</strong> Revisar y actualizar los flujos a medida que el producto
                  evoluciona.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
