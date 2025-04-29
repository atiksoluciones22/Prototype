export default function ModalsComponentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Modales</h1>
        <p className="text-muted-foreground">
          Los modales presentan contenido que requiere atención o acción del usuario, superponiéndose al contenido
          principal.
        </p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Modal estándar</h2>
          <p>
            El modal estándar se utiliza para mostrar información importante, solicitar confirmación o recopilar datos
            sin cambiar de página. Interrumpe el flujo normal de la aplicación y requiere una acción del usuario.
          </p>

          <div className="rounded-lg border p-6">
            <div className="relative mx-auto w-full max-w-md rounded-lg border bg-background p-4 shadow-lg">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Confirmar acción</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    ¿Estás seguro de que deseas continuar con esta acción? Esta operación no se puede deshacer.
                  </p>
                </div>
                <button className="rounded-full p-1 hover:bg-muted">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>
              <div className="mt-4 flex justify-end space-x-2">
                <button className="rounded-md border px-3 py-2 text-sm font-medium hover:bg-muted">Cancelar</button>
                <button className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                  Confirmar
                </button>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-md bg-muted p-4">
            <h3 className="font-medium">Buenas prácticas</h3>
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-muted-foreground">
              <li>Usar títulos claros y concisos que describan el propósito del modal</li>
              <li>Proporcionar siempre una forma de cerrar el modal (botón de cierre, cancelar, o clic fuera)</li>
              <li>Limitar el contenido a lo esencial para la tarea actual</li>
              <li>Asegurar que el modal sea accesible mediante teclado</li>
              <li>Bloquear la interacción con el contenido subyacente mientras el modal está abierto</li>
            </ul>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Modal de formulario</h2>
          <p>
            Los modales de formulario se utilizan para recopilar información del usuario sin cambiar de página. Son
            ideales para acciones rápidas que requieren entrada de datos.
          </p>

          <div className="rounded-lg border p-6">
            <div className="relative mx-auto w-full max-w-md rounded-lg border bg-background p-4 shadow-lg">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Nueva solicitud</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Complete los detalles para crear una nueva solicitud.
                  </p>
                </div>
                <button className="rounded-full p-1 hover:bg-muted">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>
              <div className="mt-4 space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium" htmlFor="title">
                    Título
                  </label>
                  <input
                    id="title"
                    className="w-full rounded-md border px-3 py-2 text-sm"
                    placeholder="Ingrese un título"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium" htmlFor="type">
                    Tipo
                  </label>
                  <select id="type" className="w-full rounded-md border px-3 py-2 text-sm">
                    <option>Seleccione un tipo</option>
                    <option>Permiso</option>
                    <option>Vacaciones</option>
                    <option>Reembolso</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium" htmlFor="description">
                    Descripción
                  </label>
                  <textarea
                    id="description"
                    className="w-full rounded-md border px-3 py-2 text-sm"
                    rows={3}
                    placeholder="Describa su solicitud"
                  ></textarea>
                </div>
              </div>
              <div className="mt-4 flex justify-end space-x-2">
                <button className="rounded-md border px-3 py-2 text-sm font-medium hover:bg-muted">Cancelar</button>
                <button className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                  Crear solicitud
                </button>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-md bg-muted p-4">
            <h3 className="font-medium">Cuándo usar</h3>
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-muted-foreground">
              <li>Para formularios cortos que no requieren una página dedicada</li>
              <li>Cuando la acción es secundaria al flujo principal de la aplicación</li>
              <li>Para acciones rápidas que requieren pocos campos de entrada</li>
            </ul>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Modal de alerta</h2>
          <p>
            Los modales de alerta se utilizan para notificar al usuario sobre eventos importantes que requieren atención
            inmediata o confirmación.
          </p>

          <div className="rounded-lg border p-6">
            <div className="relative mx-auto w-full max-w-md rounded-lg border bg-background p-4 shadow-lg">
              <div className="flex items-start space-x-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-red-600">Eliminar cuenta</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Esta acción eliminará permanentemente su cuenta y todos los datos asociados. Esta acción no se puede
                    deshacer.
                  </p>
                  <div className="mt-4 flex justify-end space-x-2">
                    <button className="rounded-md border px-3 py-2 text-sm font-medium hover:bg-muted">Cancelar</button>
                    <button className="rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700">
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-md bg-muted p-4">
            <h3 className="font-medium">Accesibilidad</h3>
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-muted-foreground">
              <li>
                Usar el atributo <code>role="alertdialog"</code> para modales de alerta
              </li>
              <li>Asegurar que el foco se mueva al modal cuando se abre</li>
              <li>Proporcionar una descripción clara del problema o situación</li>
              <li>Usar colores e iconos apropiados para comunicar la severidad</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}
