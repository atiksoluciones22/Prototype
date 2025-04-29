"use client"

import { Card, CardContent } from "@/components/ui/card"

export function FormularioEvaluacion() {
  return (
    <Card>
      <CardContent className="pt-6">
        <h3 className="text-xl font-semibold mb-6">Formulario de Evaluación</h3>

        <div className="space-y-8">
          <div>
            <h4 className="text-lg font-medium">Liderazgo</h4>
            <p className="text-sm text-muted-foreground mb-4">Capacidad para guiar y motivar al equipo</p>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <p>Comunica claramente los objetivos del equipo</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <label key={value} className="flex items-center justify-center">
                        <input type="radio" name="comunicacion" value={value} className="sr-only peer" />
                        <span className="flex items-center justify-center w-8 h-8 text-sm border rounded-full cursor-pointer peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary">
                          {value}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <p>Motiva al equipo para alcanzar las metas</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <label key={value} className="flex items-center justify-center">
                        <input type="radio" name="motivacion" value={value} className="sr-only peer" />
                        <span className="flex items-center justify-center w-8 h-8 text-sm border rounded-full cursor-pointer peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary">
                          {value}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <p>Resuelve conflictos de manera efectiva</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <label key={value} className="flex items-center justify-center">
                        <input type="radio" name="resolucion" value={value} className="sr-only peer" />
                        <span className="flex items-center justify-center w-8 h-8 text-sm border rounded-full cursor-pointer peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary">
                          {value}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <p>Delega responsabilidades adecuadamente</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <label key={value} className="flex items-center justify-center">
                        <input type="radio" name="delegacion" value={value} className="sr-only peer" />
                        <span className="flex items-center justify-center w-8 h-8 text-sm border rounded-full cursor-pointer peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary">
                          {value}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <p>Proporciona retroalimentación constructiva</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <label key={value} className="flex items-center justify-center">
                        <input type="radio" name="retroalimentacion" value={value} className="sr-only peer" />
                        <span className="flex items-center justify-center w-8 h-8 text-sm border rounded-full cursor-pointer peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary">
                          {value}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-medium">Servicio al Cliente</h4>
            <p className="text-sm text-muted-foreground mb-4">Habilidades para atender y satisfacer a los huéspedes</p>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <p>Atiende con amabilidad y cortesía</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <label key={value} className="flex items-center justify-center">
                        <input type="radio" name="amabilidad" value={value} className="sr-only peer" />
                        <span className="flex items-center justify-center w-8 h-8 text-sm border rounded-full cursor-pointer peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary">
                          {value}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <p>Resuelve problemas de los clientes eficientemente</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <label key={value} className="flex items-center justify-center">
                        <input type="radio" name="resolucion_problemas" value={value} className="sr-only peer" />
                        <span className="flex items-center justify-center w-8 h-8 text-sm border rounded-full cursor-pointer peer-checked:bg-primary peer-checked:text-primary-foreground peer-checked:border-primary">
                          {value}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
