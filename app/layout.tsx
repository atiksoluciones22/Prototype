import type React from "react"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { Sidebar, SidebarProvider } from "@/components/sidebar"
import { Header } from "@/components/header"
import { ToasterProvider } from "@/components/toaster-provider"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Portal VIPs Ho-Tech",
  description: "Portal empresarial VIPs Ho-Tech",
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <SidebarProvider>
            <div className="flex min-h-screen h-screen">
              <Sidebar />
              <div className="flex flex-col flex-1 overflow-hidden">
                <Header />
                <main className="flex-1 p-6 bg-[#f8f9fc] overflow-auto">{children}</main>
              </div>
            </div>
            <ToasterProvider />
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
