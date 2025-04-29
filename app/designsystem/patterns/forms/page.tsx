"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { CodeBlock } from "@/components/designsystem/code-block"

export default function FormsPatternPage() {
  // Estados para los formularios de ejemplo
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    subscription: false,
    plan: "free",
    country: "",
    terms: false,
    notifications: false,
  })

  // Manejador genérico para inputs de texto
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // Manejador para checkboxes
  const handleCheckboxChange = (name: string, checked: boolean) => {
    setFormData((prev) => ({ ...prev, [name]: checked }))
  }

  // Manejador para selects
  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // Código de ejemplo para el formulario básico
  const basicFormCode = `// Componentes necesarios
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

// Dentro de tu componente
const [formData, setFormData] = useState({
  name: "",
  email: ""
})

const handleInputChange = (e) => {
  const { name, value } = e.target
  setFormData(prev => ({ ...prev, [name]: value }))
}

// JSX del formulario
<form onSubmit={handleSubmit} className="space-y-4">
  <div className="space-y-2">
    <Label htmlFor="name">Nombre</Label>
    <Input 
      id="name" 
      name="name" 
      value={formData.name} 
      onChange={handleInputChange} 
      placeholder="Tu nombre" 
    />
  </div>
  
  <div className="space-y-2">
    <Label htmlFor="email">Correo electrónico</Label>
    <Input 
      id="email" 
      name="email" 
      type="email" 
      value={formData.email} 
      onChange={handleInputChange} 
      placeholder="tu@ejemplo.com" 
    />
  </div>
  
  <Button type="submit">Enviar</Button>
</form>`

  // Código de ejemplo para validación
  const validationFormCode = `// Componentes necesarios
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

// Dentro de tu componente
const [formData, setFormData] = useState({
  email: "",
  password: ""
})
const [errors, setErrors] = useState({
  email: "",
  password: ""
})

const validateEmail = (email) => {
  const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/
  return re.test(email)
}

const handleInputChange = (e) => {
  const { name, value } = e.target
  setFormData(prev => ({ ...prev, [name]: value }))
  
  // Limpiar error al escribir
  if (errors[name]) {
    setErrors(prev => ({ ...prev, [name]: "" }))
  }
}

const handleSubmit = (e) => {
  e.preventDefault()
  let valid = true
  const newErrors = { email: "", password: "" }
  
  // Validar email
  if (!formData.email) {
    newErrors.email = "El correo es obligatorio"
    valid = false
  } else if (!validateEmail(formData.email)) {
    newErrors.email = "Formato de correo inválido"
    valid = false
  }
  
  // Validar contraseña
  if (!formData.password) {
    newErrors.password = "La contraseña es obligatoria"
    valid = false
  } else if (formData.password.length < 8) {
    newErrors.password = "La contraseña debe tener al menos 8 caracteres"
    valid = false
  }
  
  setErrors(newErrors)
  
  if (valid) {
    // Procesar el formulario
    console.log("Formulario válido", formData)
  }
}`

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Patrones de Formularios</h1>
        <p className="text-muted-foreground">
          Guías y mejores prácticas para diseñar e implementar formularios efectivos.
        </p>
      </div>

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Principios de Diseño de Formularios</h2>
          <div className="rounded-lg border bg-white p-6 dark:bg-gray-950">
            <ul className="ml-6 list-disc space-y-3">
              <li>
                <strong>Simplicidad:</strong> Mantén los formularios lo más simples posible, solicitando solo la
                información necesaria.
              </li>
              <li>
                <strong>Estructura lógica:</strong> Organiza los campos en un orden lógico y agrupa campos relacionados.
              </li>
              <li>
                <strong>Retroalimentación clara:</strong> Proporciona mensajes de error específicos y validación en
                tiempo real cuando sea posible.
              </li>
              <li>
                <strong>Accesibilidad:</strong> Asegúrate de que los formularios sean accesibles para todos los
                usuarios, incluyendo aquellos que utilizan lectores de pantalla.
              </li>
              <li>
                <strong>Consistencia:</strong> Mantén un estilo y comportamiento consistente en todos los formularios de
                la aplicación.
              </li>
            </ul>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Formulario Básico</h2>
          <div className="rounded-lg border bg-white p-6 dark:bg-gray-950">
            <div className="mb-6">
              <p className="mb-4">
                Un formulario básico debe tener una estructura clara con etiquetas descriptivas y campos bien
                organizados.
              </p>

              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="basic-name">Nombre</Label>
                  <Input
                    id="basic-name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Tu nombre"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="basic-email">Correo electrónico</Label>
                  <Input
                    id="basic-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="tu@ejemplo.com"
                  />
                </div>

                <Button type="button">Enviar</Button>
              </form>
            </div>

            <CodeBlock code={basicFormCode} language="jsx" />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Validación de Formularios</h2>
          <div className="rounded-lg border bg-white p-6 dark:bg-gray-950">
            <div className="mb-6">
              <p className="mb-4">
                La validación de formularios es esencial para garantizar que los datos ingresados sean correctos y
                completos. Implementa validación tanto del lado del cliente como del servidor.
              </p>

              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="validation-email">Correo electrónico</Label>
                  <Input
                    id="validation-email"
                    name="email"
                    type="email"
                    placeholder="tu@ejemplo.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                  <p className="text-sm text-red-500">
                    {/* Mensaje de error de ejemplo */}
                    {/* El correo electrónico es obligatorio */}
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="validation-password">Contraseña</Label>
                  <Input
                    id="validation-password"
                    name="password"
                    type="password"
                    placeholder="Tu contraseña"
                    value={formData.password}
                    onChange={handleInputChange}
                  />
                  <p className="text-sm text-muted-foreground">La contraseña debe tener al menos 8 caracteres.</p>
                </div>

                <Button type="button">Iniciar sesión</Button>
              </form>
            </div>

            <CodeBlock code={validationFormCode} language="jsx" />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Formularios Multi-paso</h2>
          <div className="rounded-lg border bg-white p-6 dark:bg-gray-950">
            <p className="mb-4">
              Para formularios largos o complejos, considera dividirlos en múltiples pasos para mejorar la experiencia
              del usuario.
            </p>

            <div className="mb-6 rounded-lg border p-4">
              <div className="mb-4">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="font-medium">Progreso</h3>
                  <span className="text-sm text-muted-foreground">Paso 1 de 3</span>
                </div>
                <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-gray-700">
                  <div className="h-2 w-1/3 rounded-full bg-blue-600"></div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="multi-name">Nombre completo</Label>
                  <Input
                    id="multi-name"
                    placeholder="Tu nombre completo"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="multi-email">Correo electrónico</Label>
                  <Input
                    id="multi-email"
                    type="email"
                    placeholder="tu@ejemplo.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="flex justify-end">
                  <Button type="button">Siguiente</Button>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-medium">Mejores prácticas:</h3>
              <ul className="ml-6 list-disc space-y-1">
                <li>Muestra claramente el progreso actual y el número total de pasos.</li>
                <li>Permite a los usuarios navegar entre pasos para revisar o editar información.</li>
                <li>Guarda el progreso automáticamente para evitar pérdida de datos.</li>
                <li>Agrupa campos relacionados en el mismo paso.</li>
                <li>Proporciona botones claros para avanzar, retroceder o guardar.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Campos Condicionales</h2>
          <div className="rounded-lg border bg-white p-6 dark:bg-gray-950">
            <p className="mb-4">
              Los campos condicionales se muestran u ocultan según las respuestas del usuario, simplificando el
              formulario y mejorando la experiencia.
            </p>

            <div className="mb-6 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="show-additional"
                    checked={formData.subscription}
                    onCheckedChange={(checked) => handleCheckboxChange("subscription", checked === true)}
                  />
                  <Label htmlFor="show-additional">Quiero recibir información adicional</Label>
                </div>
              </div>

              {formData.subscription && (
                <div className="rounded-lg border p-4">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="preferred-contact">Método de contacto preferido</Label>
                      <Select value={formData.country} onValueChange={(value) => handleSelectChange("country", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona un método" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="email">Correo electrónico</SelectItem>
                          <SelectItem value="phone">Teléfono</SelectItem>
                          <SelectItem value="sms">SMS</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="topics">Temas de interés</Label>
                      <Textarea
                        id="topics"
                        placeholder="Escribe los temas que te interesan..."
                        value={formData.message}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                </div>
              )}

              <Button type="button">Guardar preferencias</Button>
            </div>

            <div className="space-y-2">
              <h3 className="font-medium">Cuándo usar campos condicionales:</h3>
              <ul className="ml-6 list-disc space-y-1">
                <li>Para solicitar información adicional solo cuando sea relevante.</li>
                <li>Para simplificar formularios complejos y reducir la sobrecarga cognitiva.</li>
                <li>Para personalizar la experiencia basada en las selecciones del usuario.</li>
                <li>Para implementar flujos de decisión en procesos de solicitud o registro.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Accesibilidad en Formularios</h2>
          <div className="rounded-lg border bg-white p-6 dark:bg-gray-950">
            <p className="mb-4">
              Diseñar formularios accesibles es esencial para garantizar que todos los usuarios puedan completarlos,
              independientemente de sus capacidades.
            </p>

            <div className="space-y-4">
              <h3 className="font-medium">Pautas de accesibilidad:</h3>
              <ul className="ml-6 list-disc space-y-2">
                <li>
                  <strong>Etiquetas explícitas:</strong> Usa siempre elementos <code>{"<Label>"}</code> asociados con
                  sus campos correspondientes.
                </li>
                <li>
                  <strong>Mensajes de error descriptivos:</strong> Los errores deben ser claros y específicos, indicando
                  cómo corregirlos.
                </li>
                <li>
                  <strong>Contraste adecuado:</strong> Asegura que el texto y los elementos del formulario tengan
                  suficiente contraste.
                </li>
                <li>
                  <strong>Navegación por teclado:</strong> Todos los campos deben ser accesibles y utilizables solo con
                  teclado.
                </li>
                <li>
                  <strong>ARIA attributes:</strong> Usa atributos ARIA cuando sea necesario para mejorar la
                  accesibilidad.
                </li>
                <li>
                  <strong>Tamaño de elementos táctiles:</strong> Los botones y controles deben ser lo suficientemente
                  grandes para usuarios con motricidad limitada.
                </li>
              </ul>

              <div className="mt-4 rounded-lg border p-4">
                <h4 className="mb-2 font-medium">Ejemplo de campo accesible:</h4>
                <div className="space-y-2">
                  <Label htmlFor="accessible-email">Correo electrónico</Label>
                  <Input
                    id="accessible-email"
                    type="email"
                    aria-required="true"
                    aria-describedby="email-hint email-error"
                    placeholder="tu@ejemplo.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                  <p id="email-hint" className="text-sm text-muted-foreground">
                    Usaremos tu correo para enviarte actualizaciones importantes.
                  </p>
                  <p id="email-error" className="text-sm text-red-500">
                    {/* Mensaje de error de ejemplo */}
                    {/* Por favor, introduce un correo electrónico válido. */}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
