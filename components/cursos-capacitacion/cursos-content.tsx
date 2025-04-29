"use client"

import type React from "react"

interface CustomButtonProps {
  children: React.ReactNode
  active?: boolean
  onClick?: () => void
}

export function CustomButton({ children, active, onClick }: CustomButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border h-10 px-4 py-2 ${
        active
          ? "bg-blue-600 text-white hover:bg-blue-700 hover:text-white border-blue-600"
          : "border-input bg-background hover:bg-blue-600 hover:text-white"
      }`}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
