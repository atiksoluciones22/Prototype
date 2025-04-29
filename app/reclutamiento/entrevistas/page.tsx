"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronLeft, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import EntrevistasCalendario from "@/components/reclutamiento/entrevistas-calendario"
import EntrevistasTable from "@/components/reclutamiento/entrevistas-table"
import NuevaEntrevistaModal from "@/components/reclutamiento/modals/nueva-entrevista-modal"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function EntrevistasPage() {
  const [showEntrevistaModal, setShowEntrevistaModal] = useState(false)

  return (
    <main className="p-6">
      <div className="flex justify-between items-center mb-6">
        <Button variant="outline" asChild className="gap-2 px-3">
          <Link href="/reclutamiento">
            <ChevronLeft className="h-5 w-5" />
            Volver
          </Link>
        </Button>
        <div className="flex-1 mx-6">
          <h1 className="text-xl font-semibold">Gestión de Entrevistas</h1>
          <p className="text-subtitle text-muted-foreground mt-1">
            Programa y administra las entrevistas con candidatos
          </p>
        </div>
        <Button onClick={() => setShowEntrevistaModal(true)}>
          <Calendar className="mr-2 h-4 w-4" />
          Programar Entrevista
        </Button>
      </div>

      <Tabs defaultValue="lista" className="mt-6">
        <TabsList className="mb-4">
          <TabsTrigger value="lista">Vista de Lista</TabsTrigger>
          <TabsTrigger value="calendario">Vista de Calendario</TabsTrigger>
        </TabsList>
        <TabsContent value="lista">
          <EntrevistasTable />
        </TabsContent>
        <TabsContent value="calendario">
          <EntrevistasCalendario />
        </TabsContent>
      </Tabs>

      {showEntrevistaModal && (
        <NuevaEntrevistaModal open={showEntrevistaModal} onClose={() => setShowEntrevistaModal(false)} />
      )}
    </main>
  )
}
