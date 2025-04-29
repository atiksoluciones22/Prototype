import Link from "next/link"

export default function ContextualInquiryPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Investigación Contextual / Estudios de Campo</h1>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Visión General</h2>
        <p className="mb-4">
          La investigación contextual es un método de investigación cualitativa que implica observar y entrevistar a los
          usuarios en su entorno natural mientras realizan tareas relevantes. Este enfoque proporciona información
          valiosa sobre el contexto real de uso.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Beneficios</h2>
        <ul className="list-disc pl-6 space-y-2 mb-6">
          <li>Comprensión profunda del comportamiento real de los usuarios</li>
          <li>Identificación de necesidades no expresadas</li>
          <li>Descubrimiento de soluciones alternativas y adaptaciones</li>
          <li>Comprensión del contexto físico, social y cultural</li>
          <li>Validación o refutación de suposiciones de diseño</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Metodología</h2>
        <div className="bg-muted p-4 rounded-lg mb-6">
          <h3 className="font-bold mb-2">Proceso de Investigación Contextual</h3>
          <ol className="list-decimal pl-6 space-y-2">
            <li>
              <strong>Planificación:</strong> Definir objetivos, seleccionar participantes y preparar materiales
            </li>
            <li>
              <strong>Introducción:</strong> Explicar el propósito y obtener consentimiento
            </li>
            <li>
              <strong>Observación:</strong> Observar al usuario realizando tareas reales
            </li>
            <li>
              <strong>Entrevista contextual:</strong> Hacer preguntas durante o después de la observación
            </li>
            <li>
              <strong>Documentación:</strong> Tomar notas, fotos o videos (con permiso)
            </li>
            <li>
              <strong>Análisis:</strong> Identificar patrones, necesidades y oportunidades
            </li>
            <li>
              <strong>Síntesis:</strong> Crear artefactos como mapas de empatía o flujos de trabajo
            </li>
          </ol>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Ejemplo de Estudio de Campo: Recepcionistas de Hotel</h2>
        <div className="mb-6">
          <h3 className="font-bold mb-2">Contexto</h3>
          <p className="mb-4">
            Se realizó un estudio de campo con 5 recepcionistas en 3 hoteles diferentes para entender cómo utilizan los
            sistemas de gestión hotelera durante el check-in y check-out de huéspedes.
          </p>

          <h3 className="font-bold mb-2">Hallazgos Clave</h3>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>Los recepcionistas frecuentemente necesitan alternar entre múltiples sistemas</li>
            <li>Las interrupciones (llamadas telefónicas, consultas) son constantes durante los procesos</li>
            <li>Desarrollaron atajos y notas adhesivas para recordar pasos complejos</li>
            <li>La velocidad del sistema es crítica durante las horas pico de check-in</li>
            <li>Prefieren interfaces que requieran menos clics para tareas frecuentes</li>
          </ul>

          <h3 className="font-bold mb-2">Implicaciones para el Diseño</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>Diseñar para interrupciones (guardar estado, retomar fácilmente)</li>
            <li>Integrar sistemas para reducir cambios de contexto</li>
            <li>Crear atajos para tareas frecuentes</li>
            <li>Optimizar rendimiento para horas pico</li>
            <li>Reducir la carga cognitiva con ayudas visuales y recordatorios</li>
          </ul>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Ejemplo de Estudio de Campo: Candidatos Móviles</h2>
        <div className="mb-6">
          <h3 className="font-bold mb-2">Contexto</h3>
          <p className="mb-4">
            Se observó a 8 candidatos utilizando sus dispositivos móviles para buscar y aplicar a empleos en diferentes
            contextos (transporte público, cafeterías, hogar).
          </p>

          <h3 className="font-bold mb-2">Hallazgos Clave</h3>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>La mayoría busca empleos en momentos de "tiempo muerto" (viajes en transporte, esperas)</li>
            <li>La conexión a internet es frecuentemente inestable</li>
            <li>Muchos alternan entre la app y WhatsApp para consultar detalles con amigos</li>
            <li>Prefieren guardar ofertas para revisarlas con más calma después</li>
            <li>Raramente tienen su CV actualizado en el dispositivo</li>
          </ul>

          <h3 className="font-bold mb-2">Implicaciones para el Diseño</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>Diseñar para uso con una sola mano</li>
            <li>Implementar funcionalidad offline</li>
            <li>Facilitar compartir ofertas vía mensajería</li>
            <li>Crear sistema robusto de guardado/favoritos</li>
            <li>Simplificar la carga y actualización de CV desde el móvil</li>
          </ul>
        </div>
      </section>

      <div className="flex justify-between mt-12 pt-4 border-t border-border">
        <Link href="/designsystem/patterns/user-research" className="text-primary hover:underline">
          ← Volver a Investigación de Usuarios
        </Link>
      </div>
    </div>
  )
}
