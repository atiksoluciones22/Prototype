import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function HistoricoEvaluacion() {
  const historico = [
    {
      periodo: "Q4 2022",
      fecha: "15/12/2022",
      tipo: "Evaluación 360",
      evaluador: "María López",
      resultado: "82/100",
    },
    {
      periodo: "Q3 2022",
      fecha: "20/09/2022",
      tipo: "Evaluación 360",
      evaluador: "Carlos Méndez",
      resultado: "78/100",
    },
    {
      periodo: "Q2 2022",
      fecha: "15/06/2022",
      tipo: "Evaluación 360",
      evaluador: "María López",
      resultado: "75/100",
    },
  ]

  return (
    <Card>
      <CardContent className="pt-6">
        <h3 className="text-xl font-semibold mb-6">Histórico de Evaluaciones</h3>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Periodo</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead>Tipo</TableHead>
              <TableHead>Evaluador</TableHead>
              <TableHead>Resultado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {historico.map((item, index) => (
              <TableRow key={index}>
                <TableCell>{item.periodo}</TableCell>
                <TableCell>{item.fecha}</TableCell>
                <TableCell>{item.tipo}</TableCell>
                <TableCell>{item.evaluador}</TableCell>
                <TableCell className="font-medium">{item.resultado}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
