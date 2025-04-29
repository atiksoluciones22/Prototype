import type React from "react"
import type { Metadata } from "next"
import { ThemeProvider } from "@/components/theme-provider"
import { ToasterProvider } from "@/components/toaster-provider"
import { ThemeToggle } from "@/components/theme-toggle"
import "@/app/globals.css"

export const metadata: Metadata = {
  title: "Design System | MOD. Solicitudes",
  description: "Sistema de diseño para MOD. Solicitudes Portal Web",
}

export default function DesignSystemLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <ToasterProvider />
        <div className="flex min-h-screen flex-col">
          <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center justify-between">
              <div className="flex items-center gap-2 font-semibold">
                <a href="/designsystem" className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                  >
                    <path d="M12 2H2v10h10V2z" />
                    <path d="M22 12h-10v10h10V12z" />
                    <path d="M12 12H2v10h10V12z" />
                    <path d="M22 2h-10v10h10V2z" />
                  </svg>
                  <span>Design System</span>
                </a>
                <span className="text-muted-foreground">|</span>
                <a href="/" className="text-sm text-muted-foreground hover:text-foreground">
                  Volver a la aplicación
                </a>
              </div>
              <div className="flex items-center gap-2">
                <ThemeToggle />
              </div>
            </div>
          </header>
          <div className="container py-6">{children}</div>
        </div>
      </ThemeProvider>
    </div>
  )
}
