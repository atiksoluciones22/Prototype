"use client"

import { Card, CardContent } from "@/components/ui/card"

interface FormularioEvaluacionProps {
  tipo?: "Evaluación 360" | "Por Competencias" | "Por Objetivos"
}

export function FormularioEvaluacion({ tipo = "Evaluación 360" }: FormularioEvaluacionProps) {
  // Formulario para Evaluación 360
  const renderFormulario360 = () => (
    <div className="space-y-8">
      <div>
        <h4 className="text-lg font-medium">Liderazgo</h4>
        <p className="text-sm text-muted-foreground mb-4">Capacidad para guiar y motivar al equipo</p>

        <div className="space-y-4">
          <div>
            <p>Comunica claramente los objetivos del equipo</p>
          </div>

          <div>
            <p>Motiva al equipo para alcanzar las metas</p>
          </div>

          <div>
            <p>Resuelve conflictos de manera efectiva</p>
          </div>

          <div>
            <p>Delega responsabilidades adecuadamente</p>
          </div>

          <div>
            <p>Proporciona retroalimentación constructiva</p>
          </div>

          <div>
            <p>Toma decisiones informadas y oportunas</p>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-lg font-medium">Servicio al Cliente</h4>
        <p className="text-sm text-muted-foreground mb-4">Habilidades para atender y satisfacer a los huéspedes</p>

        <div className="space-y-4">
          <div>
            <p>Atiende con amabilidad y cortesía</p>
          </div>

          <div>
            <p>Resuelve problemas de los clientes eficientemente</p>
          </div>

          <div>
            <p>Anticipa las necesidades de los clientes</p>
          </div>

          <div>
            <p>Mantiene una actitud positiva en situaciones difíciles</p>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-lg font-medium">Trabajo en Equipo</h4>
        <p className="text-sm text-muted-foreground mb-4">Capacidad para colaborar eficientemente con otros</p>

        <div className="space-y-4">
          <div>
            <p>Colabora activamente con los miembros del equipo</p>
          </div>

          <div>
            <p>Comparte información y conocimientos con el equipo</p>
          </div>

          <div>
            <p>Respeta las opiniones y aportes de los demás</p>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-lg font-medium">Comunicación</h4>
        <p className="text-sm text-muted-foreground mb-4">Habilidad para transmitir información de manera clara</p>

        <div className="space-y-4">
          <div>
            <p>Se expresa de manera clara y concisa</p>
          </div>

          <div>
            <p>Escucha activamente y demuestra comprensión</p>
          </div>
        </div>
      </div>
    </div>
  )

  // Formulario para Evaluación por Competencias
  const renderFormularioCompetencias = () => (
    <div className="space-y-8">
      <div>
        <h4 className="text-lg font-medium">Liderazgo</h4>
        <p className="text-sm text-muted-foreground mb-4">Capacidad para dirigir, motivar y orientar a equipos hacia el logro de objetivos</p>

        <div className="space-y-4">
          <div>
            <p>Dirige equipos hacia el logro de objetivos comunes</p>
          </div>

          <div>
            <p>Inspira y motiva a otros a dar lo mejor de sí</p>
          </div>

          <div>
            <p>Gestiona conflictos y diferencias de manera constructiva</p>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-lg font-medium">Comunicación Efectiva</h4>
        <p className="text-sm text-muted-foreground mb-4">Habilidad para transmitir información de manera clara y asertiva</p>

        <div className="space-y-4">
          <div>
            <p>Transmite mensajes de forma clara y comprensible</p>
          </div>

          <div>
            <p>Adapta su estilo comunicativo según el contexto y audiencia</p>
          </div>

          <div>
            <p>Mantiene una comunicación abierta y bidireccional</p>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-lg font-medium">Orientación al Cliente</h4>
        <p className="text-sm text-muted-foreground mb-4">Enfoque en satisfacer las necesidades y expectativas de los clientes</p>

        <div className="space-y-4">
          <div>
            <p>Identifica y comprende las necesidades del cliente</p>
          </div>

          <div>
            <p>Proporciona soluciones que exceden las expectativas</p>
          </div>

          <div>
            <p>Gestiona quejas y reclamaciones de manera profesional</p>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-lg font-medium">Resolución de Problemas</h4>
        <p className="text-sm text-muted-foreground mb-4">Habilidad para identificar, analizar y resolver situaciones complejas</p>

        <div className="space-y-4">
          <div>
            <p>Identifica problemas de manera proactiva</p>
          </div>

          <div>
            <p>Analiza situaciones desde múltiples perspectivas</p>
          </div>

          <div>
            <p>Implementa soluciones efectivas y sostenibles</p>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-lg font-medium">Trabajo en Equipo</h4>
        <p className="text-sm text-muted-foreground mb-4">Capacidad para colaborar eficientemente con otros para alcanzar metas comunes</p>

        <div className="space-y-4">
          <div>
            <p>Contribuye activamente al logro de objetivos grupales</p>
          </div>

          <div>
            <p>Promueve un ambiente de trabajo colaborativo</p>
          </div>
        </div>
      </div>
    </div>
  )

  // Formulario para Evaluación por Objetivos
  const renderFormularioObjetivos = () => (
    <div className="space-y-8">
      <div>
        <h4 className="text-lg font-medium">Objetivo 1: Incrementar Ventas</h4>
        <p className="text-sm text-muted-foreground mb-4">Meta: Aumentar ventas en un 15% respecto al trimestre anterior</p>
      </div>

      <div>
        <h4 className="text-lg font-medium">Objetivo 2: Mejorar Satisfacción del Cliente</h4>
        <p className="text-sm text-muted-foreground mb-4">Meta: Alcanzar una calificación promedio de 4.5/5 en encuestas de satisfacción</p>
      </div>

      <div>
        <h4 className="text-lg font-medium">Objetivo 3: Reducir Tiempo de Respuesta</h4>
        <p className="text-sm text-muted-foreground mb-4">Meta: Reducir el tiempo promedio de respuesta a solicitudes en un 20%</p>
      </div>

      <div>
        <h4 className="text-lg font-medium">Objetivo 4: Incrementar Eficiencia Operativa</h4>
        <p className="text-sm text-muted-foreground mb-4">Meta: Mejorar la eficiencia operativa en un 10% mediante optimización de procesos</p>
      </div>

      <div>
        <h4 className="text-lg font-medium">Objetivo 5: Desarrollo de Habilidades del Equipo</h4>
        <p className="text-sm text-muted-foreground mb-4">Meta: Capacitar al 80% del equipo en nuevas competencias técnicas</p>
      </div>

      <div>
        <h4 className="text-lg font-medium">Objetivo 6: Mejorar Calidad de Productos/Servicios</h4>
        <p className="text-sm text-muted-foreground mb-4">Meta: Reducir defectos y errores en un 25% mediante mejoras en control de calidad</p>
      </div>
    </div>
  )

  return (
    <Card>
      <CardContent className="pt-6">
        <h3 className="text-xl font-semibold mb-6">Formulario de Evaluación - {tipo}</h3>

        {tipo === "Evaluación 360" && renderFormulario360()}
        {tipo === "Por Competencias" && renderFormularioCompetencias()}
        {tipo === "Por Objetivos" && renderFormularioObjetivos()}
      </CardContent>
    </Card>
  )
}
