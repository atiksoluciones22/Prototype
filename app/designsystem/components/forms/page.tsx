"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"

export default function FormsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    subscription: false,
    plan: "free",
    country: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleCheckboxChange = (checked: boolean) => {
    setFormData((prev) => ({ ...prev, subscription: checked }))
  }

  const handleRadioChange = (value: string) => {
    setFormData((prev) => ({ ...prev, plan: value }))
  }

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, country: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Formulario enviado con éxito!")
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Formularios</h1>
        <p className="text-muted-foreground">Campos de texto, selectores, checkboxes, radios y más.</p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Campos de Texto</h2>
          <div className="rounded-lg border bg-white shadow-sm">
            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="default-input">Input Estándar</Label>
                <Input id="default-input" placeholder="Escribe aquí..." />
              </div>

              <div className="space-y-2">
                <Label htmlFor="disabled-input">Input Deshabilitado</Label>
                <Input id="disabled-input" placeholder="No puedes editar esto" disabled />
              </div>

              <div className="space-y-2">
                <Label htmlFor="with-icon">Input con Icono</Label>
                <div className="relative">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                  <Input id="with-icon" className="pl-10" placeholder="Buscar..." />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="textarea">Textarea</Label>
                <Textarea id="textarea" placeholder="Escribe un mensaje..." />
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Selectores</h2>
          <div className="rounded-lg border bg-white shadow-sm">
            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="select">Select</Label>
                <Select onValueChange={handleSelectChange} value={formData.country}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un país" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="es">España</SelectItem>
                    <SelectItem value="mx">México</SelectItem>
                    <SelectItem value="ar">Argentina</SelectItem>
                    <SelectItem value="co">Colombia</SelectItem>
                    <SelectItem value="cl">Chile</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Switch id="airplane-mode" />
                  <Label htmlFor="airplane-mode">Modo avión</Label>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Checkboxes y Radios</h2>
          <div className="rounded-lg border bg-white shadow-sm">
            <div className="p-6 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="terms" checked={formData.subscription} onCheckedChange={handleCheckboxChange} />
                  <Label htmlFor="terms">Acepto los términos y condiciones</Label>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Plan de suscripción</Label>
                <RadioGroup value={formData.plan} onValueChange={handleRadioChange}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="free" id="free" />
                    <Label htmlFor="free">Gratuito</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="pro" id="pro" />
                    <Label htmlFor="pro">Profesional</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="enterprise" id="enterprise" />
                    <Label htmlFor="enterprise">Empresarial</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Formulario Completo</h2>
          <div className="rounded-lg border bg-white shadow-sm">
            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Tu nombre"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Correo electrónico</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="tu@ejemplo.com"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country">País</Label>
                  <Select onValueChange={handleSelectChange} value={formData.country}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona un país" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="es">España</SelectItem>
                      <SelectItem value="mx">México</SelectItem>
                      <SelectItem value="ar">Argentina</SelectItem>
                      <SelectItem value="co">Colombia</SelectItem>
                      <SelectItem value="cl">Chile</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Mensaje</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Escribe tu mensaje aquí..."
                    required
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="subscription"
                      checked={formData.subscription}
                      onCheckedChange={handleCheckboxChange}
                    />
                    <Label htmlFor="subscription">Suscribirme al boletín</Label>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Plan de suscripción</Label>
                  <RadioGroup value={formData.plan} onValueChange={handleRadioChange}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="free" id="plan-free" />
                      <Label htmlFor="plan-free">Gratuito</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="pro" id="plan-pro" />
                      <Label htmlFor="plan-pro">Profesional</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="enterprise" id="plan-enterprise" />
                      <Label htmlFor="plan-enterprise">Empresarial</Label>
                    </div>
                  </RadioGroup>
                </div>

                <Button type="submit">Enviar</Button>
              </form>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Mejores Prácticas</h2>
          <div className="rounded-lg border bg-white shadow-sm">
            <div className="p-6">
              <ul className="ml-6 list-disc space-y-2">
                <li>Utiliza etiquetas claras y descriptivas para cada campo.</li>
                <li>Proporciona mensajes de error específicos y útiles.</li>
                <li>Agrupa campos relacionados para mejorar la comprensión.</li>
                <li>Utiliza placeholders para proporcionar ejemplos, no como reemplazo de etiquetas.</li>
                <li>Marca claramente los campos obligatorios.</li>
                <li>Mantén los formularios lo más cortos posible, solicitando solo la información necesaria.</li>
                <li>Proporciona retroalimentación inmediata cuando sea posible.</li>
                <li>Asegúrate de que los formularios sean accesibles mediante teclado y lectores de pantalla.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
