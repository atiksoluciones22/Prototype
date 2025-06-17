import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { ChevronDown } from "lucide-react"
import { useState } from "react"

type FilterSection = {
  id: string
  title: string
  items: string[]
  selected: string[]
  onChange: (item: string) => void
  onSelectAll: () => void
  maxCount: number
}

interface AdvancedFilterDropdownProps {
  open: boolean
  onOpenChange: (value: boolean) => void
  sections: FilterSection[]
  onClear: () => void
  onApply: () => void
}

export function AdvancedFilterDropdown({
  open,
  onOpenChange,
  sections,
  onClear,
  onApply,
}: AdvancedFilterDropdownProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({})

  const toggleSection = (id: string) => {
    setExpandedSections((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="w-full justify-between bg-white h-10 text-sm">
          <span className="truncate">Filtro avanzado</span>
          <ChevronDown className="ml-1 h-4 w-4 opacity-50 flex-shrink-0" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[300px] p-0 border border-gray-200 shadow-lg rounded-md overflow-hidden">
        <div className="bg-blue-50 px-4 py-2 border-b border-blue-100 flex justify-between items-center">
          <h4 className="text-sm font-medium text-blue-700">Filtros avanzados</h4>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClear}
            className="text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100"
          >
            Limpiar
          </Button>
        </div>

        <div className="p-2 max-h-[450px] overflow-y-auto">
          {sections.map((section) => (
            <div key={section.id} className="mb-2">
              <div
                className="bg-gray-50 px-4 py-2 border-b border-gray-200 cursor-pointer hover:bg-gray-100 flex justify-between items-center"
                onClick={() => toggleSection(section.id)}
              >
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    ref={(el) => {
                        if (el) el.indeterminate = section.selected.length > 0 && section.selected.length < section.maxCount
                    }}
                    checked={section.selected.length === section.maxCount}
                    onChange={section.onSelectAll}
                    />
                  <h5 className="text-xs font-semibold text-gray-700 uppercase">
                    {section.title}
                  </h5>
                </div>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    expandedSections[section.id] ? "rotate-180" : ""
                  }`}
                />
              </div>

              {expandedSections[section.id] && (
                <div className="p-2">
                  {section.items.map((item) => (
                    <div
                      key={item}
                      className={`flex items-center space-x-3 p-2 mb-1 rounded-md transition-colors ${
                        section.selected.includes(item)
                          ? "bg-blue-50 text-blue-700"
                          : "hover:bg-gray-50"
                      }`}
                    >
                      <Checkbox
                        id={`${section.id}-${item}`}
                        checked={section.selected.includes(item)}
                        onCheckedChange={() => section.onChange(item)}
                        className={
                          section.selected.includes(item)
                            ? "border-blue-500 text-blue-500"
                            : ""
                        }
                      />
                      <Label
                        htmlFor={`${section.id}-${item}`}
                        className="flex-grow cursor-pointer font-medium text-sm"
                      >
                        {item}
                      </Label>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="p-3 border-t border-gray-200">
          <Button className="w-full" onClick={onApply}>
            Aplicar filtros
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
