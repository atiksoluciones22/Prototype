"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Link from "@tiptap/extension-link"
import Placeholder from "@tiptap/extension-placeholder"

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  showCount?: boolean
  maxCount?: number
  isRichText?: boolean
}

const MenuBar = ({ editor }: { editor: any }) => {
  if (!editor) {
    return null
  }

  return (
    <div className="flex flex-wrap gap-1 p-1 mb-1 border-b border-input">
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={cn(
          "p-1 text-xs rounded hover:bg-gray-100 dark:hover:bg-gray-800",
          editor.isActive("bold") ? "bg-gray-200 dark:bg-gray-700" : "",
        )}
        title="Negrita"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"></path>
          <path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"></path>
        </svg>
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={cn(
          "p-1 text-xs rounded hover:bg-gray-100 dark:hover:bg-gray-800",
          editor.isActive("italic") ? "bg-gray-200 dark:bg-gray-700" : "",
        )}
        title="Cursiva"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="19" y1="4" x2="10" y2="4"></line>
          <line x1="14" y1="20" x2="5" y2="20"></line>
          <line x1="15" y1="4" x2="9" y2="20"></line>
        </svg>
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        className={cn(
          "p-1 text-xs rounded hover:bg-gray-100 dark:bg-gray-800",
          editor.isActive("underline") ? "bg-gray-200 dark:bg-gray-700" : "",
        )}
        title="Subrayado"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 3v7a6 6 0 0 0 6 6 6 6 0 0 0 6-6V3"></path>
          <line x1="4" y1="21" x2="20" y2="21"></line>
        </svg>
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleStrike().run()}
        className={cn(
          "p-1 text-xs rounded hover:bg-gray-100 dark:bg-gray-800",
          editor.isActive("strike") ? "bg-gray-200 dark:bg-gray-700" : "",
        )}
        title="Tachado"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="5" y1="12" x2="19" y2="12"></line>
          <path d="M16 6C16 6 14.5 4 12 4C9.5 4 8 6 8 8C8 10 10 12 16 12C22 12 22 16 22 16"></path>
          <path d="M8 16C8 16 10 20 16 20C19 20 22 18 22 16"></path>
        </svg>
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={cn(
          "p-1 text-xs rounded hover:bg-gray-100 dark:bg-gray-800",
          editor.isActive("bulletList") ? "bg-gray-200 dark:bg-gray-700" : "",
        )}
        title="Lista con viñetas"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="8" y1="6" x2="21" y2="6"></line>
          <line x1="8" y1="12" x2="21" y2="12"></line>
          <line x1="8" y1="18" x2="21" y2="18"></line>
          <line x1="3" y1="6" x2="3.01" y2="6"></line>
          <line x1="3" y1="12" x2="3.01" y2="12"></line>
          <line x1="3" y1="18" x2="3.01" y2="18"></line>
        </svg>
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={cn(
          "p-1 text-xs rounded hover:bg-gray-100 dark:bg-gray-800",
          editor.isActive("orderedList") ? "bg-gray-200 dark:bg-gray-700" : "",
        )}
        title="Lista numerada"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="10" y1="6" x2="21" y2="6"></line>
          <line x1="10" y1="12" x2="21" y2="12"></line>
          <line x1="10" y1="18" x2="21" y2="18"></line>
          <path d="M4 6h1v4"></path>
          <path d="M4 10h2"></path>
          <path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"></path>
        </svg>
      </button>
      <button
        type="button"
        onClick={() => {
          const url = window.prompt("URL:")
          if (url) {
            editor.chain().focus().setLink({ href: url }).run()
          }
        }}
        className={cn(
          "p-1 text-xs rounded hover:bg-gray-100 dark:bg-gray-800",
          editor.isActive("link") ? "bg-gray-200 dark:bg-gray-700" : "",
        )}
        title="Enlace"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
        </svg>
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().unsetLink().run()}
        className={cn("p-1 text-xs rounded hover:bg-gray-100 dark:hover:bg-gray-800")}
        title="Quitar enlace"
        disabled={!editor.isActive("link")}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path>
          <line x1="12" y1="2" x2="12" y2="12"></line>
        </svg>
      </button>
    </div>
  )
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      showCount = true,
      maxCount = 2000,
      maxLength,
      onChange,
      value,
      defaultValue,
      isRichText = false,
      placeholder,
      ...props
    },
    ref,
  ) => {
    const [count, setCount] = React.useState(() => {
      if (typeof value === "string") return value.length
      if (typeof defaultValue === "string") return defaultValue.length
      return 0
    })

    // Texto de ejemplo con saltos de línea
    const templateText = `Estimado/a {nombre}, 

Gracias por postularte al puesto de {puesto} en {empresa}.

Hemos recibido tu solicitud y estamos revisando tu perfil.

Te contactaremos pronto para informarte sobre el estado de tu postulación.

Saludos cordiales,

Equipo de Reclutamiento
{empresa}`

    // Determinar el valor inicial
    const initialValue =
      (typeof value === "string" ? value : typeof defaultValue === "string" ? defaultValue : "") || ""

    // Estilos personalizados para el editor de texto enriquecido
    const styles = `
  .formatted-content .ProseMirror {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    font-size: 1rem;
    line-height: 1.5;
    color: #333;
    white-space: pre-wrap;
  }
  
  .formatted-content .ProseMirror p {
    margin-bottom: 1em;
  }
  
  /* Colorear texto entre llaves */
  .curly-braces {
    color: #0ea5e9 !important;
    font-weight: 500;
  }

  .formatted-content .ProseMirror p.is-editor-empty:first-child::before {
    content: attr(data-placeholder);
    float: left;
    color: #adb5bd;
    pointer-events: none;
    height: 0;
    white-space: pre-wrap;
  }
  
  /* Estilos para modo oscuro */
  .dark .formatted-content .ProseMirror {
    color: #e5e7eb;
  }
`

    // Añadir los estilos al documento
    React.useEffect(() => {
      if (typeof document !== "undefined") {
        const styleElement = document.createElement("style")
        styleElement.innerHTML = styles
        document.head.appendChild(styleElement)

        return () => {
          // Verificar si el elemento sigue siendo hijo de document.head antes de intentar eliminarlo
          if (styleElement.parentNode === document.head) {
            document.head.removeChild(styleElement)
          }
        }
      }
    }, [styles])

    const editor = useEditor({
      extensions: [
        StarterKit,
        Link.configure({
          openOnClick: false,
        }),
        Placeholder.configure({
          placeholder: placeholder || "Escribe aquí...",
        }),
      ],
      content: initialValue,
      onUpdate: ({ editor }) => {
        const html = editor.getHTML()
        const text = editor.getText()
        setCount(text.length)

        // Formatear texto entre llaves
        setTimeout(() => {
          const element = document.querySelector(".formatted-content .ProseMirror")
          if (!element) return

          // Buscar y formatear texto entre llaves
          const textNodes = Array.from(element.querySelectorAll("*")).filter(
            (node) => node.childNodes.length > 0 && node.nodeName !== "PRE" && node.nodeName !== "CODE",
          )

          textNodes.forEach((node) => {
            const html = node.innerHTML
            if (html.includes("{") && html.includes("}")) {
              const newHtml = html.replace(/(\{[^{}]*\})/g, '<span class="curly-braces">$1</span>')
              if (newHtml !== html) {
                node.innerHTML = newHtml
              }
            }
          })
        }, 10)

        // Simular un evento de cambio para mantener compatibilidad con el onChange existente
        if (onChange) {
          const syntheticEvent = {
            target: {
              value: html,
              name: props.name,
            },
            currentTarget: {
              value: html,
              name: props.name,
            },
          } as React.ChangeEvent<HTMLTextAreaElement>
          onChange(syntheticEvent)
        }
      },
    })

    // Función para insertar el texto de plantilla
    const insertTemplateText = React.useCallback(() => {
      if (editor) {
        // Convertir el texto de plantilla a formato HTML con párrafos
        const htmlContent = templateText
          .split("\n\n")
          .map((paragraph) => `<p>${paragraph}</p>`)
          .join("")

        editor.commands.setContent(htmlContent)
      }
    }, [editor, templateText])

    // Insertar el texto de plantilla cuando el editor esté listo
    React.useEffect(() => {
      // No insertar automáticamente la plantilla
    }, [editor, initialValue, insertTemplateText])

    // Botón para insertar la plantilla
    const insertTemplate = () => {
      if (editor) {
        insertTemplateText()
      }
    }

    // Actualizar el contenido del editor cuando cambia el valor externamente
    React.useEffect(() => {
      if (editor && typeof value === "string" && value !== editor.getHTML()) {
        editor.commands.setContent(value)
      }
    }, [editor, value])

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setCount(e.target.value.length)
      onChange?.(e)
    }

    // Usar maxLength si está definido, de lo contrario usar maxCount
    const charLimit = maxLength ?? maxCount ?? 2000

    // Determina la clase del contador basado en la cuenta
    const getCountClassName = () => {
      if (charLimit && count >= charLimit) {
        return "text-red-500 font-medium"
      } else if (charLimit && count > charLimit * 0.9) {
        return "text-amber-500 font-medium"
      }
      return ""
    }

    return (
      <div className="relative">
        {isRichText ? (
          <div className={cn("border border-input rounded-md overflow-hidden bg-background", className)}>
            <MenuBar editor={editor} />
            <div className="p-3">
              <EditorContent
                editor={editor}
                className="min-h-[200px] prose prose-sm max-w-none focus:outline-none formatted-content"
              />
              {!initialValue && (
                <button
                  type="button"
                  onClick={insertTemplate}
                  className="mt-2 text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                >
                  Insertar plantilla de correo
                </button>
              )}
            </div>
          </div>
        ) : (
          <textarea
            className={cn(
              "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
              className,
            )}
            ref={ref}
            onChange={handleChange}
            value={value}
            defaultValue={defaultValue}
            maxLength={charLimit}
            placeholder={placeholder || "Escribe aquí..."}
            {...props}
          />
        )}
        {false && (
          <div className="text-xs text-gray-500 text-right mt-1 flex justify-end items-center">
            <span className={getCountClassName()}>{count}</span>
            {charLimit ? <span className="ml-0.5">/{charLimit}</span> : ""}
          </div>
        )}
      </div>
    )
  },
)
Textarea.displayName = "Textarea"

export { Textarea }

// --- El componente Input se mantiene igual ---
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      ref={ref}
      {...props}
    />
  )
})
Input.displayName = "Input"

export { Input }
