"use client"

import type React from "react"

import { useState } from "react"

export function ColorPicker({ color: initialColor, onChange }: { color: string; onChange: (color: string) => void }) {
  const [color, setColor] = useState(initialColor)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setColor(e.target.value)
    onChange(e.target.value)
  }

  return (
    <input
      type="color"
      value={color}
      onChange={handleChange}
      className="h-8 w-8 rounded-md border border-input bg-background"
    />
  )
}
