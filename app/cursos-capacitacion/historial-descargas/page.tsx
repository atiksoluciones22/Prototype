import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Download, Search, FileText, ArrowLeft } from "lucide-react"
import Link from "next/link"

// Datos de ejemplo para el historial de descargas
const historialDescargas = [
  {
    id: "INF-2023-001",
    usuario: "Juan Pérez",
    fecha: "2023-12-20 14:30",
    tipoInforme: "Informe Completo",
    formato: "PDF",
    empresa: "Ho-Tech",
    sucursal: "Sede Central",
  },
  {
    id: "INF-2023-002",
    usuario: "María Rodríguez",
    fecha: "2023-12-18 10:15",
    tipoInforme: "Cursos Activos",
    formato: "Excel",
    empresa: "Ho-Tech",
    sucursal: "Sede Norte",
  },
  {
    id: "INF-2023-003",
    usuario: "Carlos Gómez",
    fecha: "2023-12-15 16:45",
    tipoInforme: "Certificaciones",
    formato: "PDF",
    empresa: "Ho-Tech",
    sucursal: "Sede Sur",
  },
  {
    id: "INF-2023-004",
    usuario: "Ana Martínez",
    fecha: "2023-12-10 09:20",
    tipoInforme: "Cursos Completados",
    formato: "PDF",
    empresa: "Ho-Tech",
    sucursal: "Sede Este",
  },
  {
    id: "INF-2023-005",
    usuario: "Juan Pérez",
    fecha: "2023-12-05 11:30",
    tipoInforme: "Informe Completo",
    formato: "Excel",
    empresa: "Ho-Tech",
    sucursal: "Sede Central",
  },
]

export default function HistorialDescargasPage() {
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex items-center mb-6">
        <Link href="/cursos-capacitacion">
          <Button variant="outline" size="sm" className="gap-2 px-3 bg-white flex items-center gap-1">
            <ArrowLeft size={16} />
            <span>Volver</span>
          </Button>
        </Link>
        <h1 className="text-2xl font-bold ml-4">Historial de Descargas</h1>
      </div>

      <Card className="mb-6">
        <CardHeader className="pb-2">
          <CardTitle>Buscar Descargas</CardTitle>
          <CardDescription>Busca en el historial de descargas de informes de cursos</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input type="search" placeholder="Buscar por ID, usuario o tipo..." className="pl-8 w-full" />
            </div>
            <Button variant="outline" className="flex items-center gap-2">
              <FileText size={16} />
              <span>Exportar Historial</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Usuario</TableHead>
              <TableHead>Fecha y Hora</TableHead>
              <TableHead>Tipo de Informe</TableHead>
              <TableHead>Formato</TableHead>
              <TableHead>Empresa/Sucursal</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {historialDescargas.map((descarga) => (
              <TableRow key={descarga.id}>
                <TableCell className="font-medium">{descarga.id}</TableCell>
                <TableCell>{descarga.usuario}</TableCell>
                <TableCell>{descarga.fecha}</TableCell>
                <TableCell>{descarga.tipoInforme}</TableCell>
                <TableCell>{descarga.formato}</TableCell>
                <TableCell>{`${descarga.empresa} / ${descarga.sucursal}`}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" className="flex items-center gap-1">
                    <Download size={16} />
                    <span>Descargar</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
