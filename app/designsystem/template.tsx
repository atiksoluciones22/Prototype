import type React from "react"
import { DesignSystemNavigation } from "@/components/designsystem/navigation"

export default function DesignSystemTemplate({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-[240px_1fr]">
      <div className="hidden md:block">
        <DesignSystemNavigation />
      </div>
      <div>{children}</div>
    </div>
  )
}
