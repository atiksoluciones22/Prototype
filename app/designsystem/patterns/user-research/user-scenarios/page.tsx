export default function UserScenariosPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Escenarios de Usuario</h1>
        <p className="text-muted-foreground">
          Narrativas que describen situaciones específicas de uso del producto por parte de los usuarios.
        </p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">¿Qué son los Escenarios de Usuario?</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <p className="mb-4">
                Los escenarios de usuario son narrativas detalladas que describen cómo un usuario específico interactúa
                con un producto o servicio en un contexto particular. A diferencia de las personas (que describen quién
                es el usuario), los escenarios se centran en situaciones concretas, motivaciones y objetivos.
              </p>
              <p>
                Estos escenarios ayudan a los equipos a visualizar el uso real del producto, identificar necesidades
                específicas y desarrollar soluciones que funcionen en contextos del mundo real.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Componentes de un Escenario de Usuario</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <strong>Persona:</strong> Quién es el usuario (nombre, edad, ocupación, etc.).
                </li>
                <li>
                  <strong>Contexto:</strong> La situación o entorno en el que se encuentra el usuario.
                </li>
                <li>
                  <strong>Motivación:</strong> Por qué el usuario quiere o necesita usar el producto.
                </li>
                <li>
                  <strong>Meta:</strong> Qué intenta lograr el usuario.
                </li>
                <li>
                  <strong>Acciones:</strong> Qué hace el usuario para alcanzar su meta.
                </li>
                <li>
                  <strong>Obstáculos:</strong> Qué dificultades o frustraciones encuentra.
                </li>
                <li>
                  <strong>Resultado:</strong> Si el usuario logra su objetivo y cómo se siente al respecto.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Ejemplo: Candidato buscando empleo</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <div className="space-y-4">
                <div className="rounded-md bg-muted p-4">
                  <p className="italic">
                    Ana, de 25 años, vive en Santo Domingo y tiene experiencia previa como recepcionista. Perdió su
                    empleo hace un mes (Contexto). Quiere encontrar un puesto estable en un hotel de la capital que
                    ofrezca buen ambiente laboral (Meta). Usa su celular Android de gama media (Tecnología) y está
                    frustrada con la lentitud y poca fiabilidad de otras páginas de empleo (Frustración). Un amigo le
                    recomendó esta nueva app. Su objetivo hoy es buscar vacantes de recepcionista en Santo Domingo,
                    filtrar las que parezcan tener buenas referencias (si es posible) y aplicar a 2 o 3 de forma
                    sencilla desde el bus (Contexto/Necesidad).
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Análisis del escenario</h3>
                  <ul className="ml-6 list-disc space-y-2">
                    <li>
                      <strong>Persona:</strong> Ana, 25 años, ex-recepcionista.
                    </li>
                    <li>
                      <strong>Contexto:</strong> Desempleada hace un mes, usando su celular en el transporte público.
                    </li>
                    <li>
                      <strong>Motivación:</strong> Necesidad económica y deseo de estabilidad laboral.
                    </li>
                    <li>
                      <strong>Meta:</strong> Encontrar y aplicar a 2-3 vacantes de recepcionista en hoteles de Santo
                      Domingo.
                    </li>
                    <li>
                      <strong>Limitaciones:</strong> Conexión móvil, tiempo limitado (durante el viaje en bus), posible
                      distracción.
                    </li>
                    <li>
                      <strong>Frustraciones previas:</strong> Experiencias negativas con otras plataformas de empleo
                      (lentitud, poca fiabilidad).
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Implicaciones para el diseño</h3>
                  <ul className="ml-6 list-disc space-y-2">
                    <li>La aplicación debe ser rápida y funcionar bien en conexiones móviles variables.</li>
                    <li>
                      Los filtros de búsqueda deben ser intuitivos y permitir especificar ubicación y puesto fácilmente.
                    </li>
                    <li>
                      El proceso de aplicación debe ser simple y rápido, idealmente permitiendo aplicar con pocos
                      toques.
                    </li>
                    <li>
                      Debería ser posible guardar búsquedas o vacantes para continuar más tarde si se interrumpe el
                      viaje.
                    </li>
                    <li>
                      Sería valioso mostrar información sobre el ambiente laboral o valoraciones de empleados si están
                      disponibles.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Ejemplo: Empleado consultando boleta de pago</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <div className="space-y-4">
                <div className="rounded-md bg-muted p-4">
                  <p className="italic">
                    Carlos, camarero de 30 años en un resort de Punta Cana (Contexto), necesita revisar cuánto le
                    depositaron en la última quincena porque cree que falta el pago de horas extras (Necesidad). Está en
                    su día libre en casa (Contexto) usando su smartphone (Tecnología). Quiere acceder rápidamente a su
                    boleta de pago digital a través de la app de empleados, ya que ir a RRHH es complicado y lento
                    (Frustración).
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Análisis del escenario</h3>
                  <ul className="ml-6 list-disc space-y-2">
                    <li>
                      <strong>Persona:</strong> Carlos, 30 años, camarero en un resort.
                    </li>
                    <li>
                      <strong>Contexto:</strong> Día libre, en casa, usando su smartphone.
                    </li>
                    <li>
                      <strong>Motivación:</strong> Verificar si le pagaron correctamente las horas extras.
                    </li>
                    <li>
                      <strong>Meta:</strong> Acceder a su boleta de pago digital y revisar el detalle.
                    </li>
                    <li>
                      <strong>Frustraciones:</strong> Dificultad para acceder a RRHH en persona, proceso lento
                      tradicional.
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Implicaciones para el diseño</h3>
                  <ul className="ml-6 list-disc space-y-2">
                    <li>
                      La aplicación debe ofrecer acceso rápido a la información de pago, idealmente desde la pantalla
                      principal.
                    </li>
                    <li>
                      La boleta debe mostrar claramente el desglose de conceptos, especialmente horas extras y otros
                      pagos variables.
                    </li>
                    <li>
                      Debe ser posible descargar o compartir la boleta fácilmente para guardarla o consultarla
                      posteriormente.
                    </li>
                    <li>
                      Sería útil incluir una función para reportar discrepancias directamente desde la aplicación.
                    </li>
                    <li>
                      El historial de pagos debería ser fácilmente accesible para comparar con períodos anteriores.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Ejemplo: Supervisor generando reporte</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <div className="space-y-4">
                <div className="rounded-md bg-muted p-4">
                  <p className="italic">
                    Elena, de 42 años, es la Gerente de RRHH de una cadena hotelera (Contexto). Está en su oficina
                    usando su laptop (Tecnología). Necesita generar un reporte de ausentismo del departamento de
                    Housekeeping del mes pasado para una reunión (Meta). Actualmente, le toma mucho tiempo consolidar
                    esta información manualmente desde diferentes partes (Frustración). Quiere usar el nuevo sistema web
                    para obtener este reporte de forma rápida, precisa y poder exportarlo a Excel (Necesidad).
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Análisis del escenario</h3>
                  <ul className="ml-6 list-disc space-y-2">
                    <li>
                      <strong>Persona:</strong> Elena, 42 años, Gerente de RRHH.
                    </li>
                    <li>
                      <strong>Contexto:</strong> En su oficina, usando laptop, preparándose para una reunión.
                    </li>
                    <li>
                      <strong>Motivación:</strong> Necesita datos precisos para tomar decisiones en la reunión.
                    </li>
                    <li>
                      <strong>Meta:</strong> Generar rápidamente un reporte de ausentismo específico y exportarlo.
                    </li>
                    <li>
                      <strong>Frustraciones:</strong> Proceso manual actual lento y propenso a errores.
                    </li>
                    <li>
                      <strong>Presión:</strong> Tiempo limitado antes de la reunión.
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Implicaciones para el diseño</h3>
                  <ul className="ml-6 list-disc space-y-2">
                    <li>
                      El sistema debe permitir generar reportes con filtros precisos (departamento, período, tipo de
                      ausencia).
                    </li>
                    <li>
                      La interfaz de generación de reportes debe ser intuitiva y rápida, minimizando los pasos
                      necesarios.
                    </li>
                    <li>
                      Los reportes deben visualizarse claramente en pantalla antes de exportarlos, con gráficos
                      relevantes.
                    </li>
                    <li>La exportación a Excel debe mantener el formato y ser compatible con análisis posteriores.</li>
                    <li>Sería útil poder guardar configuraciones de reportes frecuentes para uso futuro.</li>
                    <li>El sistema debería ofrecer insights automáticos sobre tendencias o anomalías en los datos.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Beneficios de los Escenarios de Usuario</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <strong>Empatía:</strong> Ayudan al equipo a ponerse en el lugar del usuario y entender sus
                  necesidades reales.
                </li>
                <li>
                  <strong>Contexto:</strong> Proporcionan información sobre el entorno y las circunstancias en las que
                  se usa el producto.
                </li>
                <li>
                  <strong>Validación:</strong> Permiten evaluar si las soluciones propuestas funcionarían en situaciones
                  reales.
                </li>
                <li>
                  <strong>Comunicación:</strong> Facilitan la comunicación de necesidades de usuario de forma concreta y
                  memorable.
                </li>
                <li>
                  <strong>Priorización:</strong> Ayudan a identificar qué características son más importantes para los
                  casos de uso críticos.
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
                  <strong>Basarse en investigación real:</strong> Los escenarios deben reflejar situaciones y
                  comportamientos reales, no idealizados.
                </li>
                <li>
                  <strong>Ser específicos:</strong> Incluir detalles concretos sobre el contexto, las motivaciones y las
                  acciones.
                </li>
                <li>
                  <strong>Incluir obstáculos:</strong> Representar las dificultades y frustraciones que el usuario
                  podría encontrar.
                </li>
                <li>
                  <strong>Mantenerlos actualizados:</strong> Revisar y actualizar los escenarios a medida que se obtiene
                  nueva información sobre los usuarios.
                </li>
                <li>
                  <strong>Usar un lenguaje claro:</strong> Escribir de forma sencilla y directa, evitando jerga técnica.
                </li>
                <li>
                  <strong>Considerar diferentes contextos:</strong> Crear escenarios para diversos entornos,
                  dispositivos y situaciones.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
