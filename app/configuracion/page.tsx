"use client"

import { useState } from "react"
import { ChevronLeft, User, Shield, Settings, Lock, Eye, Moon, Sun } from "lucide-react"
import Link from "next/link"
import { useUserRole } from "@/components/sidebar"
import { useToast } from "@/components/ui/use-toast"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

export default function ConfiguracionPage() {
  const { isAdmin, setIsAdmin } = useUserRole()
  const { toast } = useToast()
  const [theme, setTheme] = useState<"light" | "dark" | "system">("light")

  const handleRoleChange = (checked: boolean) => {
    setIsAdmin(checked)

    // Mostrar notificación de cambio de rol
    toast({
      title: `Modo ${checked ? "Administrador" : "Empleado"} activado`,
      description: `Has cambiado al modo ${checked ? "Administrador" : "Empleado"}. Los permisos y accesos han sido actualizados.`,
      duration: 3000,
    })
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="outline" asChild className="gap-2">
          <Link href="/">
            <ChevronLeft className="h-4 w-4" />
            Volver
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Configuración</h1>
          <p className="text-muted-foreground">Administra tus preferencias y ajustes del sistema</p>
        </div>
      </div>

      <Tabs defaultValue="cuenta">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="cuenta">Cuenta</TabsTrigger>
          <TabsTrigger value="apariencia">Apariencia</TabsTrigger>
          <TabsTrigger value="seguridad">Seguridad</TabsTrigger>
        </TabsList>

        <TabsContent value="cuenta" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Información de Usuario
              </CardTitle>
              <CardDescription>Información básica sobre tu cuenta y preferencias de usuario</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium mb-2">Datos personales</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Nombre:</span>
                      <span className="font-medium">Juan Pérez</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Email:</span>
                      <span className="font-medium">juan.perez@hotech.com</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Departamento:</span>
                      <span className="font-medium">Recursos Humanos</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Cargo:</span>
                      <span className="font-medium">Gerente</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium mb-2">Preferencias de rol</h3>
                  <div className="space-y-4">
                    <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Shield className="h-5 w-5 text-blue-600" />
                          <Label htmlFor="role-switch" className="font-medium">
                            Modo Administrador
                          </Label>
                        </div>
                        <Switch
                          id="role-switch"
                          checked={isAdmin}
                          onCheckedChange={handleRoleChange}
                          className="bg-blue-900 border-2 border-white h-6 w-11 data-[state=checked]:bg-blue-600"
                          thumbClassName="bg-blue-300 data-[state=checked]:bg-white h-5 w-5"
                        />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {isAdmin
                          ? "Tienes acceso completo a todas las funcionalidades del sistema."
                          : "Tienes acceso limitado a las funcionalidades básicas del sistema."}
                      </p>
                      <p className="text-sm font-medium mt-2">
                        Rol actual: <span className="text-blue-600">{isAdmin ? "Administrador" : "Empleado"}</span>
                      </p>
                    </div>

                    <div className="text-sm text-muted-foreground">
                      <p>
                        El cambio de rol te permite alternar entre diferentes niveles de acceso sin necesidad de cerrar
                        sesión.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline">Editar perfil</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="apariencia" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Apariencia
              </CardTitle>
              <CardDescription>Personaliza la apariencia visual del sistema</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-4">Tema</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div
                      className={`border rounded-lg p-4 cursor-pointer flex flex-col items-center gap-2 ${
                        theme === "light"
                          ? "border-blue-600 bg-blue-50 dark:bg-blue-900/20"
                          : "border-gray-200 dark:border-gray-700"
                      }`}
                      onClick={() => setTheme("light")}
                    >
                      <Sun className="h-8 w-8 text-orange-400" />
                      <span>Claro</span>
                    </div>
                    <div
                      className={`border rounded-lg p-4 cursor-pointer flex flex-col items-center gap-2 ${
                        theme === "dark"
                          ? "border-blue-600 bg-blue-50 dark:bg-blue-900/20"
                          : "border-gray-200 dark:border-gray-700"
                      }`}
                      onClick={() => setTheme("dark")}
                    >
                      <Moon className="h-8 w-8 text-indigo-400" />
                      <span>Oscuro</span>
                    </div>
                    <div
                      className={`border rounded-lg p-4 cursor-pointer flex flex-col items-center gap-2 ${
                        theme === "system"
                          ? "border-blue-600 bg-blue-50 dark:bg-blue-900/20"
                          : "border-gray-200 dark:border-gray-700"
                      }`}
                      onClick={() => setTheme("system")}
                    >
                      <Settings className="h-8 w-8 text-gray-500" />
                      <span>Sistema</span>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="text-lg font-medium mb-4">Densidad de contenido</h3>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="density-switch">Modo compacto</Label>
                    <Switch id="density-switch" />
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Reduce el espaciado entre elementos para mostrar más contenido en pantalla
                  </p>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button>Guardar cambios</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="seguridad" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                Seguridad
              </CardTitle>
              <CardDescription>Administra la seguridad de tu cuenta</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <Button variant="outline" className="w-full justify-start">
                  Cambiar contraseña
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  Configurar autenticación de dos factores
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  Ver sesiones activas
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
