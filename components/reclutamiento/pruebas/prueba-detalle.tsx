import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface PruebaDetalleProps {
  prueba: {
    id: string
    titulo: string
    tipo: string
    fechaCreacion: string
    ultimaModificacion: string
    responsable: string
    ofertasVinculadas: number
    evaluacionesPresentadas: number
    promedioCalificacion: number
    descripcion: string
    duracion: number
    instrucciones: string
    secciones: {
      id: string
      titulo: string
      preguntas: number
      peso: number
    }[]
    competencias: string[]
  }
}

export default function PruebaDetalle({ prueba }: PruebaDetalleProps) {
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Información general</CardTitle>
          <CardDescription>Detalles básicos de la prueba psicométrica</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <div className="space-y-1">
            <h3 className="text-sm font-medium text-muted-foreground">Fecha de creación</h3>
            <p>{prueba.fechaCreacion}</p>
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-medium text-muted-foreground">Última modificación</h3>
            <p>{prueba.ultimaModificacion}</p>
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-medium text-muted-foreground">Responsable</h3>
            <p>{prueba.responsable}</p>
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-medium text-muted-foreground">Duración</h3>
            <p>{prueba.duracion} minutos</p>
          </div>
          <div className="space-y-1 md:col-span-2">
            <h3 className="text-sm font-medium text-muted-foreground">Descripción</h3>
            <p className="text-sm">{prueba.descripcion}</p>
          </div>
          <div className="space-y-1 md:col-span-2">
            <h3 className="text-sm font-medium text-muted-foreground">Instrucciones</h3>
            <p className="text-sm">{prueba.instrucciones}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Estructura de la prueba</CardTitle>
          <CardDescription>Secciones que componen esta prueba psicométrica</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {prueba.secciones.map((seccion) => (
              <div key={seccion.id} className="flex items-center justify-between border-b pb-4">
                <div>
                  <h3 className="font-medium">{seccion.titulo}</h3>
                  <p className="text-sm text-muted-foreground">{seccion.preguntas} preguntas</p>
                </div>
                <Badge variant="outline">{seccion.peso}%</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {prueba.tipo === "competencias" && (
        <Card>
          <CardHeader>
            <CardTitle>Competencias evaluadas</CardTitle>
            <CardDescription>Habilidades y competencias que mide esta prueba</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {prueba.competencias.map((competencia, index) => (
                <Badge key={index} variant="secondary">
                  {competencia}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
