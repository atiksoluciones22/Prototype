export default function InformationArchitecturePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Arquitectura de Información</h1>
        <p className="text-muted-foreground">
          Estructura y organización de la información y funcionalidades dentro del producto.
        </p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">¿Qué es la Arquitectura de Información?</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <p className="mb-4">
                La Arquitectura de Información (IA) es la práctica de organizar, estructurar y etiquetar el contenido y
                las funcionalidades de un producto digital de manera que sea fácil de encontrar, entender y usar. Se
                ocupa de cómo se organiza la información, cómo se navega a través de ella y cómo se etiqueta y
                categoriza.
              </p>
              <p>
                Una buena arquitectura de información ayuda a los usuarios a entender dónde están, qué han encontrado,
                qué hay alrededor y qué pueden esperar. Es fundamental para crear experiencias intuitivas y eficientes.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Componentes de la Arquitectura de Información</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <strong>Sistemas de organización:</strong> Cómo se categoriza y estructura la información (jerárquica,
                  secuencial, matricial, etc.).
                </li>
                <li>
                  <strong>Sistemas de etiquetado:</strong> Cómo se nombran las categorías, funciones y enlaces.
                </li>
                <li>
                  <strong>Sistemas de navegación:</strong> Cómo los usuarios se mueven a través del contenido
                  (navegación global, local, contextual, etc.).
                </li>
                <li>
                  <strong>Sistemas de búsqueda:</strong> Cómo los usuarios pueden buscar y encontrar información
                  específica.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Ejemplo: Arquitectura para App de Candidatos</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Estructura principal</h3>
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

              <div>
                <h3 className="text-lg font-medium mb-2">Descripción</h3>
                <p className="mb-2">
                  Esta arquitectura para la aplicación móvil de candidatos se organiza en torno a tres secciones
                  principales:
                </p>
                <ul className="ml-6 list-disc space-y-1">
                  <li>
                    <strong>Buscar Empleos:</strong> El núcleo funcional donde los usuarios pueden buscar y filtrar
                    vacantes, ver listados y detalles, y aplicar a puestos.
                  </li>
                  <li>
                    <strong>Mis Aplicaciones:</strong> Donde los usuarios pueden hacer seguimiento de sus postulaciones
                    previas y ver su estado actual.
                  </li>
                  <li>
                    <strong>Mi Perfil:</strong> Donde los usuarios gestionan su información personal, CV y preferencias
                    de la aplicación.
                  </li>
                </ul>
                <p className="mt-2">
                  La navegación principal es accesible desde cualquier pantalla, y cada sección tiene su propia
                  navegación secundaria para acceder a funcionalidades específicas.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Ejemplo: Arquitectura para App de Empleados</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Estructura principal</h3>
                <div className="overflow-x-auto">
                  <div className="min-w-[600px] p-4">
                    <div className="flex flex-col items-center">
                      <div className="border rounded-md p-3 text-center w-40 bg-primary/10">Inicio (Dashboard)</div>
                      <div className="h-8 border-l border-muted-foreground"></div>
                      <div className="flex space-x-16">
                        <div className="flex flex-col items-center">
                          <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Mis Pagos</div>
                          <div className="h-8 border-l border-muted-foreground"></div>
                          <div className="flex space-x-8">
                            <div className="border rounded-md p-3 text-center w-32 bg-muted/30">Historial</div>
                            <div className="border rounded-md p-3 text-center w-32 bg-muted/30">Descarga</div>
                          </div>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Mis Solicitudes</div>
                          <div className="h-8 border-l border-muted-foreground"></div>
                          <div className="flex space-x-8">
                            <div className="border rounded-md p-3 text-center w-32 bg-muted/30">Crear</div>
                            <div className="border rounded-md p-3 text-center w-32 bg-muted/30">Ver Estado</div>
                          </div>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Comunicados</div>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Mi Perfil</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Descripción</h3>
                <p className="mb-2">
                  Esta arquitectura para la aplicación móvil de empleados se organiza en torno a cuatro secciones
                  principales:
                </p>
                <ul className="ml-6 list-disc space-y-1">
                  <li>
                    <strong>Mis Pagos:</strong> Donde los empleados pueden ver y descargar sus boletas de pago.
                  </li>
                  <li>
                    <strong>Mis Solicitudes:</strong> Donde pueden crear y dar seguimiento a solicitudes de vacaciones,
                    permisos, etc.
                  </li>
                  <li>
                    <strong>Comunicados:</strong> Donde reciben noticias y anuncios importantes de la empresa.
                  </li>
                  <li>
                    <strong>Mi Perfil:</strong> Donde gestionan su información personal y de contacto.
                  </li>
                </ul>
                <p className="mt-2">
                  El dashboard inicial muestra información relevante de todas las secciones, como la última boleta de
                  pago, solicitudes pendientes y comunicados recientes.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Ejemplo: Arquitectura para Sistema Web de RRHH</h2>
          <div className="rounded-lg border">
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Estructura principal</h3>
                <div className="overflow-x-auto">
                  <div className="min-w-[800px] p-4">
                    <div className="flex flex-col items-center">
                      <div className="border rounded-md p-3 text-center w-40 bg-primary/10">Dashboard</div>
                      <div className="h-8 border-l border-muted-foreground"></div>
                      <div className="flex flex-wrap justify-center gap-8">
                        <div className="flex flex-col items-center">
                          <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Gestión de Empleados</div>
                          <div className="h-8 border-l border-muted-foreground"></div>
                          <div className="flex flex-wrap justify-center gap-4">
                            <div className="border rounded-md p-2 text-center w-28 bg-muted/30">Directorio</div>
                            <div className="border rounded-md p-2 text-center w-28 bg-muted/30">Perfiles</div>
                            <div className="border rounded-md p-2 text-center w-28 bg-muted/30">Documentos</div>
                          </div>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Gestión de Tiempo</div>
                          <div className="h-8 border-l border-muted-foreground"></div>
                          <div className="flex flex-wrap justify-center gap-4">
                            <div className="border rounded-md p-2 text-center w-28 bg-muted/30">Solicitudes</div>
                            <div className="border rounded-md p-2 text-center w-28 bg-muted/30">Asistencia</div>
                            <div className="border rounded-md p-2 text-center w-28 bg-muted/30">Horarios</div>
                          </div>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Nómina</div>
                          <div className="h-8 border-l border-muted-foreground"></div>
                          <div className="flex flex-wrap justify-center gap-4">
                            <div className="border rounded-md p-2 text-center w-28 bg-muted/30">Supervisión</div>
                            <div className="border rounded-md p-2 text-center w-28 bg-muted/30">Generación</div>
                          </div>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Reclutamiento</div>
                          <div className="h-8 border-l border-muted-foreground"></div>
                          <div className="flex flex-wrap justify-center gap-4">
                            <div className="border rounded-md p-2 text-center w-28 bg-muted/30">Vacantes</div>
                            <div className="border rounded-md p-2 text-center w-28 bg-muted/30">Candidatos</div>
                            <div className="border rounded-md p-2 text-center w-28 bg-muted/30">Selección</div>
                          </div>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Reportes</div>
                          <div className="h-8 border-l border-muted-foreground"></div>
                          <div className="flex flex-wrap justify-center gap-4">
                            <div className="border rounded-md p-2 text-center w-28 bg-muted/30">Generador</div>
                            <div className="border rounded-md p-2 text-center w-28 bg-muted/30">Predefinidos</div>
                          </div>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Comunicación</div>
                        </div>
                        <div className="flex flex-col items-center">
                          <div className="border rounded-md p-3 text-center w-40 bg-muted/50">Configuración</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium mb-2">Descripción</h3>
                <p className="mb-2">
                  Esta arquitectura para el sistema web de RRHH es más compleja y se organiza en módulos funcionales:
                </p>
                <ul className="ml-6 list-disc space-y-1">
                  <li>
                    <strong>Gestión de Empleados:</strong> Administración de la información y documentación del
                    personal.
                  </li>
                  <li>
                    <strong>Gestión de Tiempo:</strong> Control de asistencia, solicitudes de tiempo y horarios.
                  </li>
                  <li>
                    <strong>Nómina:</strong> Supervisión y generación de pagos.
                  </li>
                  <li>
                    <strong>Reclutamiento:</strong> Gestión de vacantes, candidatos y procesos de selección.
                  </li>
                  <li>
                    <strong>Reportes:</strong> Generación de informes personalizados y predefinidos.
                  </li>
                  <li>
                    <strong>Comunicación:</strong> Creación y distribución de comunicados internos.
                  </li>
                  <li>
                    <strong>Configuración:</strong> Ajustes del sistema, roles y permisos.
                  </li>
                </ul>
                <p className="mt-2">
                  El dashboard inicial muestra indicadores clave de rendimiento y alertas relevantes para el usuario
                  según su rol y responsabilidades.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Métodos para Desarrollar la Arquitectura de Información</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ul className="ml-6 list-disc space-y-4">
                <li>
                  <strong>Card Sorting:</strong> Técnica donde los usuarios agrupan y categorizan contenido según su
                  modelo mental, ayudando a crear estructuras intuitivas.
                </li>
                <li>
                  <strong>Tree Testing:</strong> Evaluación de la estructura de navegación sin elementos visuales,
                  pidiendo a los usuarios que encuentren información específica.
                </li>
                <li>
                  <strong>Análisis de contenido:</strong> Inventario y auditoría del contenido existente para entender
                  qué hay que organizar.
                </li>
                <li>
                  <strong>Mapas de sitio:</strong> Representaciones visuales de la estructura completa del producto.
                </li>
                <li>
                  <strong>Wireframes:</strong> Esquemas básicos que muestran la ubicación de elementos y contenido en
                  las diferentes pantallas.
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
                  <strong>Centrarse en el usuario:</strong> Basar la arquitectura en los modelos mentales y necesidades
                  de los usuarios, no en la estructura organizativa interna.
                </li>
                <li>
                  <strong>Mantener la consistencia:</strong> Usar patrones de organización y etiquetado coherentes en
                  todo el producto.
                </li>
                <li>
                  <strong>Aplicar el principio de profundidad vs. amplitud:</strong> Equilibrar el número de opciones en
                  cada nivel con la profundidad de la jerarquía.
                </li>
                <li>
                  <strong>Proporcionar múltiples vías de acceso:</strong> Ofrecer diferentes formas de encontrar el
                  mismo contenido (navegación, búsqueda, enlaces contextuales).
                </li>
                <li>
                  <strong>Usar lenguaje claro y familiar:</strong> Etiquetar las secciones y funciones con términos que
                  los usuarios entiendan.
                </li>
                <li>
                  <strong>Probar y validar:</strong> Evaluar la arquitectura con usuarios reales antes de implementarla
                  completamente.
                </li>
                <li>
                  <strong>Planificar el crecimiento:</strong> Diseñar una estructura que pueda expandirse y evolucionar
                  con el tiempo.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
