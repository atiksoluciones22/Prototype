"use client"

import type React from "react"

import { useState } from "react"
import { CalculadoraISR } from "./calculadora-isr"
import { CalculadoraAFPTSS } from "./calculadora-afp-tss"
import { CalculadoraPrestaciones } from "./calculadora-prestaciones"
import { CalculadoraAntiguedad } from "./calculadora-antiguedad"
import { CalculadoraCostoLaboral } from "./calculadora-costo-laboral"
import { CalculadoraSubsidios } from "./calculadora-subsidios"
import { CalculadoraPrestamos } from "./calculadora-prestamos"

type TabType = "isr" | "afp-tss" | "prestaciones" | "antiguedad" | "costo-laboral" | "subsidios" | "prestamos"

export function CalculadoraTabs() {
  const [activeTab, setActiveTab] = useState<TabType>("isr")

  // Estilo personalizado para el tab activo
  const customTabStyle = `
    .calculadora-tab[data-active="true"] {
      background-color: #ffffff;
      color: hsl(var(--foreground));
      font-weight: 500;
    }
    .calculadora-tab[data-active="false"] {
      background-color: transparent;
      color: hsl(var(--muted-foreground));
    }
    .calculadora-tab[data-active="false"]:hover {
      color: hsl(var(--foreground));
    }
    .calculadora-tabs-container {
      background-color: hsl(var(--muted));
      border-radius: var(--radius);
      padding: 0.25rem;
      margin-bottom: 1.5rem;
    }
  `

  return (
    <div className="space-y-6 bg-white">
      <style>{customTabStyle}</style>
      <div className="calculadora-tabs-container grid grid-cols-7 w-full">
        <TabButton active={activeTab === "isr"} onClick={() => setActiveTab("isr")} dataActive={activeTab === "isr"}>
          ISR
        </TabButton>
        <TabButton
          active={activeTab === "afp-tss"}
          onClick={() => setActiveTab("afp-tss")}
          dataActive={activeTab === "afp-tss"}
        >
          AFP/TSS
        </TabButton>
        <TabButton
          active={activeTab === "prestaciones"}
          onClick={() => setActiveTab("prestaciones")}
          dataActive={activeTab === "prestaciones"}
        >
          Prestaciones
        </TabButton>
        <TabButton
          active={activeTab === "antiguedad"}
          onClick={() => setActiveTab("antiguedad")}
          dataActive={activeTab === "antiguedad"}
        >
          Antigüedad
        </TabButton>
        <TabButton
          active={activeTab === "costo-laboral"}
          onClick={() => setActiveTab("costo-laboral")}
          dataActive={activeTab === "costo-laboral"}
        >
          Costo Laboral
        </TabButton>
        <TabButton
          active={activeTab === "subsidios"}
          onClick={() => setActiveTab("subsidios")}
          dataActive={activeTab === "subsidios"}
        >
          Subsidios
        </TabButton>
        <TabButton
          active={activeTab === "prestamos"}
          onClick={() => setActiveTab("prestamos")}
          dataActive={activeTab === "prestamos"}
        >
          Préstamos
        </TabButton>
      </div>

      <div className="border rounded-lg p-6">
        {activeTab === "isr" && <CalculadoraISR />}
        {activeTab === "afp-tss" && <CalculadoraAFPTSS />}
        {activeTab === "prestaciones" && <CalculadoraPrestaciones />}
        {activeTab === "antiguedad" && <CalculadoraAntiguedad />}
        {activeTab === "costo-laboral" && <CalculadoraCostoLaboral />}
        {activeTab === "subsidios" && <CalculadoraSubsidios />}
        {activeTab === "prestamos" && <CalculadoraPrestamos />}
      </div>
    </div>
  )
}

interface TabButtonProps {
  children: React.ReactNode
  active: boolean
  onClick: () => void
  dataActive: boolean
}

function TabButton({ children, active, onClick, dataActive }: TabButtonProps) {
  return (
    <button
      className="calculadora-tab px-6 py-3 text-sm font-medium flex-1 transition-colors h-10 flex items-center justify-center"
      onClick={onClick}
      data-active={dataActive}
    >
      {children}
    </button>
  )
}
