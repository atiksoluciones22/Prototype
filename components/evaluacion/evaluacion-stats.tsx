import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Users, FileText, Clock } from "lucide-react"
import { Indicators } from "../ui/indicators"

export function EvaluacionStats() {
  return (
    <>
      <Indicators title="Plantillas Creadas" value={8} icon={<FileText className="h-5 w-5 text-blue-500" />} />
      <Indicators title="Evaluaciones Pendientes" value={6} icon={<Clock className="h-5 w-5 text-green-500" />} />
      <Indicators title="Evaluaciones Aplicadas" value={24} icon={<CheckCircle className="h-5 w-5 text-indigo-500" />} />
      <Indicators title="Empleados Evaluados" value={6} icon={<Users className="h-5 w-5 text-indigo-500" />} />
    </>
  )
}