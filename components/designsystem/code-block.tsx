"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { cn } from "@/lib/utils"

interface CodeBlockProps {
  code: string
  language?: string
  showLineNumbers?: boolean
  className?: string
  title?: string
}

export function CodeBlock({ code, language = "tsx", showLineNumbers = true, className, title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={cn("relative rounded-md overflow-hidden my-4", className)}>
      {title && <div className="bg-muted px-4 py-2 text-sm font-medium border-b">{title}</div>}
      <div className="relative">
        <pre className={cn("p-4 overflow-x-auto bg-muted text-sm", showLineNumbers && "pl-12")}>
          {showLineNumbers && (
            <div className="absolute left-0 top-0 h-full w-8 bg-muted-foreground/10 flex flex-col items-center py-4 text-muted-foreground text-xs">
              {code.split("\n").map((_, i) => (
                <div key={i} className="leading-5">
                  {i + 1}
                </div>
              ))}
            </div>
          )}
          <code className="font-mono">{code}</code>
        </pre>
        <button
          onClick={copyToClipboard}
          className="absolute top-2 right-2 p-2 rounded-md bg-background/80 hover:bg-background transition-colors"
          aria-label="Copiar código"
        >
          {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4 text-muted-foreground" />}
        </button>
      </div>
    </div>
  )
}
