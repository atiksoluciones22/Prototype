"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, FilterX, ChevronDown, ChevronUp } from "lucide-react";
import { useState, useEffect } from "react";
import type { DateRange } from "react-day-picker";
import { useMobile } from "@/hooks/use-mobile";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

export interface EvaluacionFilters {
  searchTerm: string;
  tipoSeleccionado: string[];
  estadoSeleccionado: string[];
  empresaSeleccionada: string[];
  sucursalSeleccionada: string[];
  departamentoSeleccionado: string[];
  seccionSeleccionada: string[];
  dateRange?: DateRange;
}

interface EvaluacionFiltersProps {
  onSearchChange?: (searchTerm: string) => void;
  onFiltersChange?: (filters: EvaluacionFilters) => void;
  filtersData?: {
    tipos: { label: string; value: number }[];
    estados: { label: string; value: number }[];
    companies: { label: string; value: number }[];
    subsidiaries: { label: string; value: number; companyId: number }[];
    departments: { label: string; value: number; subsidiaryId: number }[];
    sections: { label: string; value: number; departmentId: number }[];
  } | null;
}

export function EvaluacionFilters({
  onSearchChange,
  onFiltersChange,
  filtersData,
}: EvaluacionFiltersProps) {
  const isMobile = useMobile();
  const [filters, setFilters] = useState<EvaluacionFilters>({
    searchTerm: "",
    tipoSeleccionado: [],
    estadoSeleccionado: [],
    empresaSeleccionada: [],
    sucursalSeleccionada: [],
    departamentoSeleccionado: [],
    seccionSeleccionada: [],
  });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set()
  );

  // Notificar cambios en búsqueda
  useEffect(() => {
    if (onSearchChange) {
      onSearchChange(filters.searchTerm);
    }
  }, [filters.searchTerm, onSearchChange]);

  // Toggle para expandir/colapsar categorías
  const toggleCategory = (key: string) => {
    setExpandedCategories((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(key)) {
        newSet.delete(key);
      } else {
        newSet.add(key);
      }
      return newSet;
    });
  };

  // Renderiza grupo padre + hijos
  const renderFilterGroup = (
    label: string,
    key: keyof EvaluacionFilters,
    options: { label: string; value: number }[] | undefined
  ) => {
    if (!options) return null;
    // Solo procesamos campos que son arrays de strings
    if (key === "dateRange") return null;

    const isExpanded = expandedCategories.has(key as string);
    const selectedChildren = (filters[key] as string[]) || [];
    const allSelected =
      options.length > 0 && selectedChildren.length === options.length;
    const someSelected =
      selectedChildren.length > 0 && selectedChildren.length < options.length;

    const handleParentToggle = (e: React.MouseEvent) => {
      e.stopPropagation();
      setFilters((prev) => ({
        ...prev,
        [key]: allSelected ? [] : options.map((opt) => String(opt.value)),
      }));
    };

    const handleChildToggle = (value: string) => {
      setFilters((prev) => {
        const current = (prev[key] as string[]) || [];
        const updated = current.includes(value)
          ? current.filter((v: string) => v !== value)
          : [...current, value];
        return { ...prev, [key]: updated };
      });
    };

    return (
      <div className='border-b border-gray-200 px-4 py-3' key={key}>
        <div
          className='flex items-center justify-between cursor-pointer'
          onClick={() => toggleCategory(key as string)}
        >
          <label
            className='flex items-center space-x-2 font-medium text-gray-800 flex-1 cursor-pointer'
            onClick={(e) => e.stopPropagation()}
          >
            <input
              type='checkbox'
              className='h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500'
              checked={allSelected}
              ref={(el) => {
                if (el) el.indeterminate = someSelected;
              }}
              onChange={(e) => {
                e.stopPropagation();
                handleParentToggle(e as any);
              }}
              onClick={(e) => e.stopPropagation()}
            />
            <span className='text-sm'>{label}</span>
          </label>
          <div className='ml-2'>
            {isExpanded ? (
              <ChevronUp className='h-4 w-4 text-gray-500' />
            ) : (
              <ChevronDown className='h-4 w-4 text-gray-500' />
            )}
          </div>
        </div>
        {isExpanded && (
          <div className='mt-2 space-y-1 pl-6'>
            {options.map((opt, index) => (
              <label
                key={`${key} - ${opt.value} - ${index}`}
                className='flex items-center space-x-2'
              >
                <input
                  type='checkbox'
                  className='h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500'
                  checked={(selectedChildren as string[]).includes(
                    String(opt.value)
                  )}
                  onChange={() => handleChildToggle(String(opt.value))}
                />
                <span className='text-sm text-gray-600'>{opt.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    );
  };

  const filterFields = [
    {
      label: "Tipo de evaluación",
      name: "tipoSeleccionado",
      options: filtersData?.tipos,
    },
    {
      label: "Estado",
      name: "estadoSeleccionado",
      options: filtersData?.estados,
    },
    {
      label: "Empresa",
      name: "empresaSeleccionada",
      options: filtersData?.companies,
    },
    {
      label: "Sucursal",
      name: "sucursalSeleccionada",
      options: filtersData?.subsidiaries,
    },
    {
      label: "Departamento",
      name: "departamentoSeleccionado",
      options: filtersData?.departments,
    },
    {
      label: "Sección",
      name: "seccionSeleccionada",
      options: filtersData?.sections,
    },
  ];

  const clearFilters = () => {
    const cleared = {
      searchTerm: "",
      tipoSeleccionado: [],
      estadoSeleccionado: [],
      empresaSeleccionada: [],
      sucursalSeleccionada: [],
      departamentoSeleccionado: [],
      seccionSeleccionada: [],
      dateRange: undefined,
    };
    setFilters(cleared);
    onFiltersChange?.(cleared);
    if (onSearchChange) {
      onSearchChange("");
    }
  };

  const applyFilters = () => {
    onFiltersChange?.(filters);
    setIsDropdownOpen(false);
  };

  return (
    <div className='space-y-4 bg-white p-6 rounded-lg border shadow-sm'>
      <div className='grid grid-cols-1 sm:grid-cols-3 gap-3'>
        <div className='relative sm:col-span-2'>
          <Search
            className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400'
            size={18}
          />
          <Input
            placeholder='Buscar evaluaciones...'
            className='pl-10 bg-white h-10'
            value={filters.searchTerm}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, searchTerm: e.target.value }))
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                onFiltersChange?.(filters);
              }
            }}
          />
        </div>

        <div className='sm:col-span-1 flex items-center gap-2'>
          {!isMobile ? (
            <div className='flex items-center gap-2 w-full'>
              <DropdownMenu
                open={isDropdownOpen}
                onOpenChange={setIsDropdownOpen}
              >
                <DropdownMenuTrigger asChild>
                  <Button
                    variant='outline'
                    className='w-full justify-between bg-white h-10 text-sm'
                  >
                    <span className='truncate'>Filtro avanzado</span>
                    <ChevronDown className='ml-1 h-4 w-4 opacity-50 flex-shrink-0' />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className='w-[300px] p-0 border border-gray-200 shadow-lg rounded-md overflow-hidden'>
                  <div className='bg-blue-50 px-4 py-2 border-b border-blue-100 flex justify-between items-center'>
                    <h4 className='text-sm font-medium text-blue-700'>
                      Filtros avanzados
                    </h4>
                    <button
                      className='inline-flex items-center justify-center whitespace-nowrap font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-9 rounded-md px-3 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                      title='Limpiar filtros'
                    >
                      Limpiar
                    </button>
                  </div>
                  <div className='overflow-y-auto max-h-[500px]'>
                    {filterFields.map((field) =>
                      renderFilterGroup(
                        field.label,
                        field.name as keyof EvaluacionFilters,
                        field.options
                      )
                    )}
                  </div>
                  <div className='p-3 border-t border-gray-200 bg-gray-50'>
                    <Button className='w-full' onClick={applyFilters}>
                      Aplicar filtros
                    </Button>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
              <Button
                variant='ghost'
                size='sm'
                onClick={clearFilters}
                className='text-md text-blue-600 hover:text-blue-800'
              >
                <FilterX className='h-4 w-4' />
              </Button>
            </div>
          ) : (
            <div className='w-full flex items-center gap-x-2'>
              <Button
                variant='outline'
                className='w-full bg-white h-10 text-sm'
                onClick={() => setShowMobileFilters(!showMobileFilters)}
              >
                Filtro avanzado
              </Button>
              <Button
                variant='ghost'
                className='h-10 text-sm text-gray-500 hover:text-gray-700'
                onClick={clearFilters}
              >
                <FilterX className='h-4 w-4' />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
