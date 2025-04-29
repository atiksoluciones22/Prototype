import { Card, CardContent } from "@/components/ui/card"

export function ResultadosEvaluacion() {
  return (
    <Card>
      <CardContent className="pt-6">
        <h3 className="text-xl font-semibold mb-6">Resultados de la Evaluación</h3>

        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-medium mb-4">Resumen por Categorías</h4>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span>Liderazgo</span>
                  <span className="font-medium">18/25</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: "72%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span>Servicio al Cliente</span>
                  <span className="font-medium">8/10</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: "80%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span>Trabajo en Equipo</span>
                  <span className="font-medium">12/15</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: "80%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span>Conocimiento Técnico</span>
                  <span className="font-medium">16/20</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: "80%" }}></div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-4">Puntuación Total</h4>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <span className="text-lg">Calificación Final</span>
              <span className="text-2xl font-bold">54/70</span>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-medium mb-4">Comentarios del Evaluador</h4>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p>
                El empleado muestra un buen desempeño en general. Destaca en servicio al cliente y trabajo en equipo.
                Áreas de mejora: comunicación de objetivos y delegación de responsabilidades.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
