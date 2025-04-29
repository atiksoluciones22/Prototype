"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Eye, EyeOff, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!email || !password) {
      setError("Por favor, complete todos los campos")
      return
    }

    setIsLoading(true)

    try {
      // Simulación de autenticación
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // En una aplicación real, aquí iría la llamada a la API de autenticación
      // const response = await fetch('/api/auth/login', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email, password }),
      // })

      // Simulamos una autenticación exitosa
      if (email === "usuario@ejemplo.com" && password === "password") {
        // Redirigir al portal del candidato
        router.push("/portal-candidato")
      } else {
        setError("Credenciales incorrectas")
      }
    } catch (err) {
      setError("Error al iniciar sesión. Inténtelo de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="sm"
              className="mr-4"
              onClick={() => router.push("/reclutamiento/portal-publico")}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver al portal
            </Button>
            <div className="flex items-center">
              <div className="bg-blue-600 text-white p-2 rounded-lg mr-2">
                <svg aria-label="Logo" className="w-[20px]" viewBox="0 0 171 224" xmlns="http://www.w3.org/2000/svg">
                  <g>
                    <path
                      fill="currentColor"
                      d="M79.9,203.82c-0.05,0-0.11,0-0.16,0c-34.33,0-49.97-26.89-49.97-51.88c0-3.95,0.35-8.25,1.06-13.15l0.06-0.39c-6.71-0.82-12.95-2.2-18.45-3.99l-0.02,2.9c-0.2,39.39,16.39,66.14,46.7,75.32c6.67,2.03,13.77,3.05,21.1,3.05c3.58,0,7.14-0.25,10.66-0.72C86.73,211.82,83.03,208.11,79.9,203.82z"
                    ></path>
                    <path
                      fill="currentColor"
                      d="M143.75,131.95c-8.37-19.54-26.77-28.92-45.41-36.14c-3.64-1.41-7.32-2.75-10.97-4.08c-7.65-2.79-14.88-5.42-21.42-8.56C53.18,77.06,44.69,70.24,44.69,56.8c0-0.29,0.01-0.57,0.04-1.06c0.02-0.49,0.05-0.97,0.05-1.48c0-11.88,5.66-22.42,15.54-28.91c2.24-1.48,4.71-2.71,7.32-3.69c-2.58-4.36-5.86-7.63-9.85-9.91c-3.81,1.54-7.42,3.42-10.71,5.67c-12.85,8.74-20.84,24.25-20.84,40.49c0,4.17,0.44,7.86,1.34,11.27c2.32,8.74,7.99,16.73,15.97,22.49c10.02,7.22,22.77,11.59,35.11,15.82c23.73,8.13,46.15,15.81,50.66,42.15c2.09,12.21-0.74,24.98-7.58,34.14c-4.7,6.29-10.99,11.31-18.22,14.75c2.14,4.38,4.67,8.09,7.54,11.01c3.75-1.57,7.34-3.39,10.69-5.52c16.84-10.74,26.9-28.79,26.9-48.26C148.64,147.55,147,139.54,143.75,131.95z"
                    ></path>
                  </g>
                </svg>
              </div>
              <span className="text-lg font-bold text-slate-800">Sanctuary Cap Cana</span>
            </div>
          </div>
        </div>
      </header>

      {/* Login Form */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-white p-8 rounded-lg shadow-md border border-slate-200">
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold text-slate-800">Iniciar Sesión</h1>
              <p className="text-slate-600 mt-2">Accede a tu cuenta para gestionar tus postulaciones</p>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-md text-sm">{error}</div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Correo electrónico</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Contraseña</Label>
                  <Link href="#" className="text-sm text-blue-600 hover:underline">
                    ¿Olvidaste tu contraseña?
                  </Link>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox id="remember" checked={rememberMe} onCheckedChange={(checked) => setRememberMe(!!checked)} />
                <label
                  htmlFor="remember"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Recordarme
                </label>
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
                {isLoading ? "Iniciando sesión..." : "Iniciar Sesión"}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-slate-600">
                ¿No tienes una cuenta?{" "}
                <Link href="#" className="text-blue-600 hover:underline font-medium">
                  Regístrate
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
