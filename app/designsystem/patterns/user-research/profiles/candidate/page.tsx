export default function CandidateProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Perfil de Usuario: Candidato</h1>
        <p className="text-muted-foreground">
          Análisis detallado del perfil de candidatos que buscan empleo en el sector hotelero.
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
                  <h3 className="text-xl font-semibold mb-2">Ana Martínez</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Edad: 25 años</p>
                      <p className="text-sm text-muted-foreground mb-1">Ubicación: Santo Domingo</p>
                      <p className="text-sm text-muted-foreground mb-1">Ocupación: Ex-recepcionista</p>
                      <p className="text-sm text-muted-foreground mb-1">Educación: Técnico en Turismo</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Dispositivo: Smartphone Android (gama media)</p>
                      <p className="text-sm text-muted-foreground mb-1">Conectividad: Datos móviles, WiFi en casa</p>
                      <p className="text-sm text-muted-foreground mb-1">Habilidades técnicas: Nivel medio</p>
                      <p className="text-sm text-muted-foreground mb-1">Redes sociales: Instagram, WhatsApp</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm">
                      Ana perdió su empleo hace un mes y está buscando activamente un puesto estable como recepcionista
                      en un hotel de Santo Domingo. Tiene experiencia previa en el sector y busca un ambiente laboral
                      positivo con oportunidades de crecimiento.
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
                  Ana, de 25 años, vive en Santo Domingo y tiene experiencia previa como recepcionista. Perdió su empleo
                  hace un mes (Contexto). Quiere encontrar un puesto estable en un hotel de la capital que ofrezca buen
                  ambiente laboral (Meta). Usa su celular Android de gama media (Tecnología) y está frustrada con la
                  lentitud y poca fiabilidad de otras páginas de empleo (Frustración). Un amigo le recomendó esta nueva
                  app. Su objetivo hoy es buscar vacantes de recepcionista en Santo Domingo, filtrar las que parezcan
                  tener buenas referencias (si es posible) y aplicar a 2 o 3 de forma sencilla desde el bus
                  (Contexto/Necesidad).
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Motivaciones</h3>
                  <ul className="ml-6 list-disc space-y-1">
                    <li>Necesidad económica inmediata tras perder su empleo</li>
                    <li>Deseo de estabilidad laboral y seguridad</li>
                    <li>Búsqueda de un ambiente de trabajo positivo</li>
                    <li>Aprovechar su experiencia y formación en el sector</li>
                    <li>Mantenerse cerca de su hogar (Santo Domingo)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Frustraciones</h3>
                  <ul className="ml-6 list-disc space-y-1">
                    <li>Experiencias negativas con otras plataformas de empleo (lentas, poco fiables)</li>
                    <li>Procesos de aplicación complicados que requieren demasiados pasos</li>
                    <li>Falta de información clara sobre los empleadores y ambiente laboral</li>
                    <li>Conexión a internet limitada (datos móviles)</li>
                    <li>Tiempo limitado para buscar trabajo mientras se desplaza</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Objetivos</h3>
                  <ul className="ml-6 list-disc space-y-1">
                    <li>Encontrar rápidamente vacantes relevantes de recepcionista</li>
                    <li>Evaluar la calidad del empleador y ambiente laboral</li>
                    <li>Aplicar de forma sencilla y rápida desde su dispositivo móvil</li>
                    <li>Recibir confirmación de que su aplicación fue recibida</li>
                    <li>Poder hacer seguimiento del estado de sus aplicaciones</li>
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
              <h3 className="text-lg font-medium mb-4">Buscar y Aplicar a un Empleo</h3>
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
          <h2 className="text-2xl font-semibold">Mapa de Viaje del Usuario</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-6">
              <p>Mapa simplificado del viaje de Ana al buscar y aplicar a un empleo:</p>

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
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Flujo de Usuario</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-4">
              <p>Flujo simplificado para Ana al aplicar a una vacante:</p>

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
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Arquitectura de Información</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-4">
              <p>Estructura de la aplicación desde la perspectiva de Ana:</p>

              <div className="overflow-x-auto">
                <div className="min-w-[600px] p-4">
                  <div className="flex flex-col items-center">
                    <div className="border rounded-md p-3 text-center w-40 bg-primary/10">Inicio</div>
                    <div className="h-8 border-l border-muted-foreground"></div>
                    <div className="flex space-x-16">
                      <div className="flex flex-col items-center">
                        <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Buscar Empleos</div>
                        <div className="h-8 border-l border-muted-foreground"></div>
                        <div className="flex space-x-8">
                          <div className="border rounded-md p-3 text-center w-32 bg-muted/30">Filtros</div>
                          <div className="border rounded-md p-3 text-center w-32 bg-muted/30">Lista</div>
                          <div className="border rounded-md p-3 text-center w-32 bg-muted/30">Detalle</div>
                        </div>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Mis Aplicaciones</div>
                        <div className="h-8 border-l border-muted-foreground"></div>
                        <div className="flex space-x-8">
                          <div className="border rounded-md p-3 text-center w-32 bg-muted/30">Historial</div>
                          <div className="border rounded-md p-3 text-center w-32 bg-muted/30">Estado</div>
                        </div>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Mi Perfil</div>
                        <div className="h-8 border-l border-muted-foreground"></div>
                        <div className="flex space-x-8">
                          <div className="border rounded-md p-3 text-center w-32 bg-muted/30">Datos</div>
                          <div className="border rounded-md p-3 text-center w-32 bg-muted/30">CV</div>
                          <div className="border rounded-md p-3 text-center w-32 bg-muted/30">Config.</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Implicaciones para el Diseño</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <strong>Optimización móvil:</strong> La aplicación debe estar completamente optimizada para
                  dispositivos móviles, con tiempos de carga rápidos y uso eficiente de datos.
                </li>
                <li>
                  <strong>Búsqueda simplificada:</strong> Implementar filtros intuitivos y relevantes para el sector
                  hotelero, con opciones de ubicación destacadas.
                </li>
                <li>
                  <strong>Información enriquecida:</strong> Incluir detalles sobre ambiente laboral, valoraciones de
                  empleados o información sobre la cultura de la empresa cuando sea posible.
                </li>
                <li>
                  <strong>Aplicación rápida:</strong> Permitir aplicar a vacantes con pocos toques, utilizando
                  información previamente guardada en el perfil.
                </li>
                <li>
                  <strong>Confirmaciones claras:</strong> Proporcionar confirmaciones visuales y notificaciones sobre el
                  estado de las aplicaciones.
                </li>
                <li>
                  <strong>Modo offline:</strong> Permitir guardar vacantes para verlas más tarde cuando no hay conexión.
                </li>
                <li>
                  <strong>Registro simplificado:</strong> Ofrecer opciones de registro rápido, como inicio de sesión con
                  redes sociales.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
