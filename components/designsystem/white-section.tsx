import type React from "react"
import { cn } from "@/lib/utils"

interface WhiteSectionProps {
  children: React.ReactNode
  className?: string
}

export function WhiteSection({ children, className }: WhiteSectionProps) {
  return <div className={cn("rounded-lg border bg-white shadow-sm p-6", className)}>{children}</div>
}
