"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "lucide-react"

export function Evaluacion360Calendar() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Calendario de Evaluaciones 360°</CardTitle>
      </CardHeader>
      <CardContent className="h-[500px] flex items-center justify-center">
        <div className="text-center">
          <Calendar className="h-16 w-16 mx-auto text-muted-foreground" />
          <p className="mt-2 text-sm text-muted-foreground">Vista de calendario de evaluaciones 360°</p>
        </div>
      </CardContent>
    </Card>
  )
}
