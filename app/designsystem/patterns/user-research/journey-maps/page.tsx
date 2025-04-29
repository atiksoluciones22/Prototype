export default function JourneyMapsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Mapas de Viaje del Usuario</h1>
        <p className="text-muted-foreground">
          Visualizaciones del recorrido completo de un usuario a través de un servicio o producto.
        </p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">¿Qué son los Mapas de Viaje del Usuario?</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <p className="mb-4">
                Los mapas de viaje del usuario (User Journey Maps) son representaciones visuales de la experiencia
                completa que tiene un usuario al interactuar con un producto o servicio. Estos mapas muestran las
                diferentes etapas, acciones, pensamientos y emociones que experimenta el usuario a lo largo del tiempo.
              </p>
              <p>
                Son herramientas poderosas para identificar puntos de dolor, oportunidades de mejora y momentos clave en
                la experiencia del usuario, permitiendo a los equipos desarrollar soluciones más centradas en las
                necesidades reales.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Componentes de un Mapa de Viaje</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <strong>Fases o etapas:</strong> Las principales secciones del viaje (ej. descubrimiento, evaluación,
                  uso, soporte).
                </li>
                <li>
                  <strong>Acciones:</strong> Lo que el usuario hace en cada etapa.
                </li>
                <li>
                  <strong>Pensamientos:</strong> Lo que el usuario piensa durante su experiencia.
                </li>
                <li>
                  <strong>Emociones:</strong> Cómo se siente el usuario en cada punto del viaje (a menudo representado
                  como una línea de satisfacción).
                </li>
                <li>
                  <strong>Puntos de contacto:</strong> Dónde y cómo el usuario interactúa con el producto o servicio.
                </li>
                <li>
                  <strong>Puntos de dolor:</strong> Áreas de frustración o dificultad.
                </li>
                <li>
                  <strong>Oportunidades:</strong> Posibles mejoras o soluciones.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Ejemplo: Candidato buscando empleo</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Perfil de Usuario</h3>
                <p>
                  <strong>Ana, 25 años</strong>, vive en Santo Domingo y tiene experiencia previa como recepcionista.
                  Perdió su empleo hace un mes y busca un puesto estable en un hotel de la capital.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr>
                      <th className="border p-2 bg-muted/50">Fases</th>
                      <th className="border p-2 bg-muted/50">Descubrimiento</th>
                      <th className="border p-2 bg-muted/50">Búsqueda</th>
                      <th className="border p-2 bg-muted/50">Evaluación</th>
                      <th className="border p-2 bg-muted/50">Aplicación</th>
                      <th className="border p-2 bg-muted/50">Espera/Seguimiento</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border p-2 font-medium">Acciones</td>
                      <td className="border p-2">Oye hablar / Descarga app</td>
                      <td className="border p-2">Abre / Busca / Filtra</td>
                      <td className="border p-2">Lee descripción / Revisa requisitos</td>
                      <td className="border p-2">Prepara / Envía aplicación</td>
                      <td className="border p-2">Recibe confirmación / Revisa estado</td>
                    </tr>
                    <tr>
                      <td className="border p-2 font-medium">Pensamientos</td>
                      <td className="border p-2">"¿Será esta app diferente?"</td>
                      <td className="border p-2">"Fácil de buscar..."</td>
                      <td className="border p-2">"¿Cumplo los requisitos?"</td>
                      <td className="border p-2">"Ojalá no pidan mil cosas"</td>
                      <td className="border p-2">"¡Enviado! ¿Me llamarán?"</td>
                    </tr>
                    <tr>
                      <td className="border p-2 font-medium">Emociones</td>
                      <td className="border p-2">Esperanza</td>
                      <td className="border p-2">Concentración</td>
                      <td className="border p-2">Interés/Duda</td>
                      <td className="border p-2">Ansiedad leve</td>
                      <td className="border p-2">Alivio/Expectativa</td>
                    </tr>
                    <tr>
                      <td className="border p-2 font-medium">Puntos de dolor</td>
                      <td className="border p-2">Registro largo</td>
                      <td className="border p-2">Filtros confusos</td>
                      <td className="border p-2">Poca información en la descripción</td>
                      <td className="border p-2">Proceso de aplicación complicado</td>
                      <td className="border p-2">No saber si se recibió la aplicación</td>
                    </tr>
                    <tr>
                      <td className="border p-2 font-medium">Oportunidades</td>
                      <td className="border p-2">Registro rápido (social login)</td>
                      <td className="border p-2">Filtros claros</td>
                      <td className="border p-2">Perfil pre-llenado</td>
                      <td className="border p-2">"Aplicación Rápida"</td>
                      <td className="border p-2">Confirmación clara, sección "Mis Aplicaciones"</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Visualización de Emociones</h3>
                <div className="h-40 w-full rounded-lg bg-muted p-4 flex items-center justify-center">
                  <p className="text-muted-foreground">
                    [Gráfico de línea que muestra las fluctuaciones emocionales a lo largo del viaje]
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Ejemplo: Empleado consultando boleta de pago</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Perfil de Usuario</h3>
                <p>
                  <strong>Carlos, 30 años</strong>, camarero en un resort de Punta Cana, necesita revisar cuánto le
                  depositaron en la última quincena porque cree que falta el pago de horas extras.
                </p>
              </div>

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
          <h2 className="text-2xl font-semibold">Mejores Prácticas</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <strong>Basarse en investigación real:</strong> Los mapas deben reflejar comportamientos y emociones
                  reales de los usuarios, no suposiciones.
                </li>
                <li>
                  <strong>Enfocarse en un persona específica:</strong> Cada mapa debe representar el viaje de un tipo de
                  usuario concreto, no un usuario genérico.
                </li>
                <li>
                  <strong>Incluir tanto lo positivo como lo negativo:</strong> Documentar tanto los puntos de dolor como
                  los momentos de satisfacción.
                </li>
                <li>
                  <strong>Mantenerlo visual:</strong> Usar colores, iconos y gráficos para hacer el mapa más intuitivo y
                  fácil de entender.
                </li>
                <li>
                  <strong>Compartirlo ampliamente:</strong> Asegurarse de que todo el equipo tenga acceso al mapa para
                  fomentar la empatía con el usuario.
                </li>
                <li>
                  <strong>Actualizarlo regularmente:</strong> Revisar y actualizar el mapa a medida que se obtiene nueva
                  información o se realizan cambios en el producto.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
