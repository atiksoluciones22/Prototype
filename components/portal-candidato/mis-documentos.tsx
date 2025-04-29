"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { FileText, Trash2, Plus, X, Upload, AlertCircle } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/components/ui/use-toast"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

// Mock data for documents
const initialDocuments = [
  {
    id: "1",
    title: "Cédula de Identidad",
    date: "12/04/2023",
  },
  {
    id: "2",
    title: "Certificado de Estudios",
    date: "05/03/2023",
  },
  {
    id: "3",
    title: "Carta de Recomendación",
    date: "22/02/2023",
  },
]

export default function MisDocumentos() {
  const [documents, setDocuments] = useState(initialDocuments)
  const [isUploadOpen, setIsUploadOpen] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [documentTitle, setDocumentTitle] = useState("")
  const { toast } = useToast()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setSelectedFile(file)
      // Set default title from filename without extension
      setDocumentTitle(file.name.split(".").slice(0, -1).join("."))
    }
  }

  const handleUpload = () => {
    if (selectedFile && documentTitle) {
      // In a real app, you would upload the file to a server here
      const newDocument = {
        id: Date.now().toString(),
        title: documentTitle,
        date: new Date().toLocaleDateString(),
      }

      setDocuments([...documents, newDocument])
      setIsUploadOpen(false)
      setSelectedFile(null)
      setDocumentTitle("")

      toast({
        title: "Documento subido con éxito",
        description: `${documentTitle} ha sido adjuntado correctamente.`,
      })
    }
  }

  const handleDelete = (id: string) => {
    setDocuments(documents.filter((doc) => doc.id !== id))
    toast({
      title: "Documento eliminado",
      description: "El documento ha sido eliminado correctamente.",
    })
  }

  const resetUploadForm = () => {
    setSelectedFile(null)
    setDocumentTitle("")
  }

  return (
    <div className="space-y-6 p-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Mis Documentos</h1>
        <h2 className="text-lg text-muted-foreground">Gestiona tus documentos personales</h2>
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Información importante</AlertTitle>
          <AlertDescription>
            Mantén tus documentos actualizados para agilizar los procesos de selección. Los documentos adjuntos serán
            utilizados durante el proceso de reclutamiento y podrán ser consultados por los reclutadores.
          </AlertDescription>
        </Alert>
      </div>

      <div className="space-y-4">
        {documents.map((doc) => (
          <Card key={doc.id} className="w-full">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="h-8 w-8 text-primary" />
                <div>
                  <h3 className="font-medium">{doc.title}</h3>
                  <p className="text-sm text-muted-foreground">Subido el {doc.date}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => handleDelete(doc.id)} aria-label="Eliminar documento">
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button className="mt-4 w-full" onClick={() => setIsUploadOpen(true)}>
        <Plus className="h-4 w-4 mr-2" /> Adjuntar otro documento
      </Button>

      <Dialog
        open={isUploadOpen}
        onOpenChange={(open) => {
          setIsUploadOpen(open)
          if (!open) resetUploadForm()
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Adjuntar documento</DialogTitle>
            <DialogDescription>Selecciona un archivo desde tu dispositivo (.pdf, .jpg, .png, .jpeg)</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="file">Archivo</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="file"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                  className="flex-1"
                />
                {selectedFile && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={resetUploadForm}
                    aria-label="Borrar archivo seleccionado"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>

            {selectedFile && (
              <div className="space-y-2">
                <Label htmlFor="title">Título del documento</Label>
                <Input
                  id="title"
                  value={documentTitle}
                  onChange={(e) => setDocumentTitle(e.target.value)}
                  placeholder="Ingresa un título para el documento"
                />
              </div>
            )}
          </div>

          <DialogFooter className="sm:justify-end">
            <Button variant="outline" onClick={() => setIsUploadOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" onClick={handleUpload} disabled={!selectedFile || !documentTitle}>
              <Upload className="h-4 w-4 mr-2" /> Adjuntar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
