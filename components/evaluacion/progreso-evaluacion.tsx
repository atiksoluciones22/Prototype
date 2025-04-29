export function ProgresoEvaluacion() {
  const categorias = [
    { nombre: "Liderazgo", completado: 0, total: 25 },
    { nombre: "Servicio al Cliente", completado: 0, total: 25 },
    { nombre: "Trabajo en Equipo", completado: 0, total: 25 },
    { nombre: "Conocimiento Técnico", completado: 0, total: 25 },
  ]

  const total = {
    completado: categorias.reduce((acc, cat) => acc + cat.completado, 0),
    total: categorias.reduce((acc, cat) => acc + cat.total, 0),
  }

  return (
    <div className="space-y-4">
      {categorias.map((categoria, index) => (
        <div key={index}>
          <div className="flex justify-between mb-1 text-sm">
            <span>{categoria.nombre}</span>
            <span>
              {categoria.completado}/{categoria.total}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full"
              style={{ width: `${(categoria.completado / categoria.total) * 100}%` }}
            ></div>
          </div>
        </div>
      ))}

      <div className="mt-6 pt-4 border-t">
        <div className="flex justify-between mb-1">
          <span className="font-medium">Total</span>
          <span className="font-medium">
            {total.completado}/{total.total}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-blue-600 h-2.5 rounded-full"
            style={{ width: `${(total.completado / total.total) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  )
}
