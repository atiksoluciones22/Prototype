export default function AccessibilityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Accesibilidad</h1>
        <p className="text-muted-foreground">
          Guías y checklist para asegurar que nuestros productos sean accesibles para todos.
        </p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Principios de Accesibilidad</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <p className="mb-4">
                Seguimos los principios WCAG 2.1 (Web Content Accessibility Guidelines) para asegurar que nuestros
                productos sean:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <strong>Perceptibles:</strong> La información y los componentes de la interfaz deben presentarse de
                  manera que los usuarios puedan percibirlos.
                </li>
                <li>
                  <strong>Operables:</strong> Los componentes de la interfaz y la navegación deben ser operables por
                  todos los usuarios.
                </li>
                <li>
                  <strong>Comprensibles:</strong> La información y el funcionamiento de la interfaz deben ser
                  comprensibles.
                </li>
                <li>
                  <strong>Robustos:</strong> El contenido debe ser lo suficientemente robusto como para ser interpretado
                  de forma fiable por una amplia variedad de agentes de usuario, incluidas las tecnologías de
                  asistencia.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Checklist de Accesibilidad</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-2">Estructura y Semántica</h3>
                  <ul className="ml-6 list-disc space-y-1">
                    <li>Utilizar elementos HTML semánticos (header, nav, main, section, etc.)</li>
                    <li>Proporcionar encabezados jerárquicos (h1-h6) para estructurar el contenido</li>
                    <li>Asegurar que el orden de lectura sea lógico</li>
                    <li>Utilizar listas (ul, ol) para grupos de elementos relacionados</li>
                    <li>Proporcionar textos alternativos para imágenes (alt)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Teclado y Navegación</h3>
                  <ul className="ml-6 list-disc space-y-1">
                    <li>Asegurar que todas las funcionalidades sean accesibles mediante teclado</li>
                    <li>Proporcionar indicadores visibles de enfoque</li>
                    <li>Mantener un orden de tabulación lógico</li>
                    <li>Evitar trampas de teclado</li>
                    <li>Proporcionar atajos de teclado para acciones frecuentes</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Color y Contraste</h3>
                  <ul className="ml-6 list-disc space-y-1">
                    <li>Asegurar un contraste suficiente entre texto y fondo (mínimo AA)</li>
                    <li>No utilizar el color como único medio para transmitir información</li>
                    <li>Proporcionar alternativas para daltonismo</li>
                    <li>Mantener consistencia en los indicadores visuales</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Formularios</h3>
                  <ul className="ml-6 list-disc space-y-1">
                    <li>Asociar etiquetas con campos de formulario (label for)</li>
                    <li>Proporcionar instrucciones claras</li>
                    <li>Identificar campos obligatorios</li>
                    <li>Proporcionar mensajes de error claros y específicos</li>
                    <li>Agrupar campos relacionados (fieldset, legend)</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Multimedia</h3>
                  <ul className="ml-6 list-disc space-y-1">
                    <li>Proporcionar subtítulos para videos</li>
                    <li>Proporcionar transcripciones para audio</li>
                    <li>Evitar contenido que parpadee o destelle</li>
                    <li>Permitir control de reproducción</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">ARIA</h3>
                  <ul className="ml-6 list-disc space-y-1">
                    <li>Utilizar roles ARIA cuando sea necesario</li>
                    <li>Proporcionar etiquetas accesibles (aria-label, aria-labelledby)</li>
                    <li>Comunicar estados y propiedades (aria-expanded, aria-checked, etc.)</li>
                    <li>Utilizar regiones en vivo para contenido dinámico (aria-live)</li>
                    <li>Seguir el principio de "No ARIA es mejor que mal ARIA"</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Herramientas de Evaluación</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <p className="mb-4">Recomendamos utilizar estas herramientas para evaluar la accesibilidad:</p>
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <strong>Lighthouse:</strong> Herramienta integrada en Chrome DevTools para auditar accesibilidad.
                </li>
                <li>
                  <strong>axe DevTools:</strong> Extensión para navegadores que identifica problemas de accesibilidad.
                </li>
                <li>
                  <strong>WAVE:</strong> Herramienta de evaluación web para accesibilidad.
                </li>
                <li>
                  <strong>Lectores de pantalla:</strong> NVDA (Windows), VoiceOver (Mac/iOS), TalkBack (Android).
                </li>
                <li>
                  <strong>Simuladores de daltonismo:</strong> Para verificar problemas relacionados con el color.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Recursos Adicionales</h2>
          <div className="rounded-lg border">
            <div className="p-6">
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <a href="https://www.w3.org/WAI/WCAG21/quickref/" className="text-primary hover:underline">
                    WCAG 2.1 Quick Reference
                  </a>
                </li>
                <li>
                  <a href="https://www.a11yproject.com/" className="text-primary hover:underline">
                    The A11Y Project
                  </a>
                </li>
                <li>
                  <a href="https://webaim.org/" className="text-primary hover:underline">
                    WebAIM
                  </a>
                </li>
                <li>
                  <a href="https://inclusive-components.design/" className="text-primary hover:underline">
                    Inclusive Components
                  </a>
                </li>
                <li>
                  <a href="https://www.digitala11y.com/" className="text-primary hover:underline">
                    Digital A11Y
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
