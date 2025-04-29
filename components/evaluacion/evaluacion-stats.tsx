import { Card, CardContent } from "@/components/ui/card"
import { Calendar, CheckCircle, BarChart2 } from "lucide-react"

export function EvaluacionStats() {
  return (
    <>
      <Card>
        <CardContent className="pt-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Evaluaciones Pendientes</p>
              <h2 className="text-3xl font-bold mt-1">6</h2>
            </div>
            <Calendar className="h-5 w-5 text-blue-500" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Evaluaciones Completadas</p>
              <h2 className="text-3xl font-bold mt-1">6</h2>
            </div>
            <CheckCircle className="h-5 w-5 text-green-500" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Promedio de Resultados</p>
              <h2 className="text-3xl font-bold mt-1">83/100</h2>
            </div>
            <BarChart2 className="h-5 w-5 text-indigo-500" />
          </div>
        </CardContent>
      </Card>
    </>
  )
}
