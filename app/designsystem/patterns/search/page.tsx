"use client"

import { CodeBlock } from "@/components/designsystem/code-block"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function SearchPatternPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Patrones de Búsqueda y Filtrado</h1>
        <p className="text-muted-foreground">
          Guías y mejores prácticas para implementar funcionalidades de búsqueda y filtrado.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Principios de Diseño de Búsqueda</h2>
        <Card className="bg-white">
          <CardContent className="p-6">
            <ul className="ml-6 list-disc space-y-2">
              <li>
                <strong>Accesibilidad:</strong> La búsqueda debe ser fácil de encontrar y usar.
              </li>
              <li>
                <strong>Retroalimentación:</strong> Proporcionar feedback claro sobre los resultados de búsqueda.
              </li>
              <li>
                <strong>Tolerancia a errores:</strong> Implementar corrección ortográfica y sugerencias.
              </li>
              <li>
                <strong>Relevancia:</strong> Mostrar los resultados más relevantes primero.
              </li>
              <li>
                <strong>Eficiencia:</strong> Minimizar el tiempo y esfuerzo necesarios para encontrar información.
              </li>
            </ul>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Barra de Búsqueda Básica</h2>
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Ejemplo de Barra de Búsqueda</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-6 p-4 border rounded-md">
              <div className="relative">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input type="search" placeholder="Buscar..." className="w-full pl-10 pr-4 py-2 border rounded-md" />
              </div>
            </div>

            <CodeBlock
              title="Código de Barra de Búsqueda Básica"
              code={`<div className="relative">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
  <input
    type="search"
    placeholder="Buscar..."
    className="w-full pl-10 pr-4 py-2 border rounded-md"
  />
</div>`}
            />
          </CardContent>
        </Card>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Búsqueda con Autocompletado</h2>
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Patrón de Autocompletado</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">
              El autocompletado ayuda a los usuarios a encontrar lo que buscan más rápidamente, sugiriendo términos
              mientras escriben.
            </p>

            <div className="p-4 border rounded-md mb-4">
              <div className="relative">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="absolute left-3 top-3 h-4 w-4 text-muted-foreground"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  type="search"
                  placeholder="Buscar hotel..."
                  className="w-full pl-10 pr-4 py-2 border rounded-md"
                  value="Hot"
                />
                <div className="absolute top-full left-0 right-0 mt-1 border rounded-md bg-white shadow-md z-10">
                  <ul className="py-1">
                    <li className="px-4 py-2 hover:bg-muted cursor-pointer">Hotel Playa Dorada</li>
                    <li className="px-4 py-2 hover:bg-muted cursor-pointer">Hotel Montaña Azul</li>
                    <li className="px-4 py-2 hover:bg-muted cursor-pointer">Hotel Ciudad Colonial</li>
                    <li className="px-4 py-2 hover:bg-muted cursor-pointer">Hotel Vista Mar</li>
                  </ul>
                </div>
              </div>
            </div>

            <CodeBlock
              title="Código de Búsqueda con Autocompletado"
              code={`import { useState, useEffect, useRef } from "react";

function AutocompleteSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef(null);

  // Simulación de búsqueda
  useEffect(() => {
    if (query.length > 1) {
      // En una aplicación real, aquí harías una llamada a la API
      const mockResults = [
        "Hotel Playa Dorada",
        "Hotel Montaña Azul",
        "Hotel Ciudad Colonial",
        "Hotel Vista Mar",
      ].filter(item => 
        item.toLowerCase().includes(query.toLowerCase())
      );
      
      setResults(mockResults);
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query]);

  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const handleSelectItem = (item) => {
    setQuery(item);
    setIsOpen(false);
  };

  // Cerrar al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (inputRef.current && !inputRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={inputRef}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input
        type="search"
        placeholder="Buscar hotel..."
        className="w-full pl-10 pr-4 py-2 border rounded-md"
        value={query}
        onChange={handleInputChange}
      />
      {isOpen && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 border rounded-md bg-white shadow-md z-10">
          <ul className="py-1">
            {results.map((item, index) => (
              <li
                key={index}
                className="px-4 py-2 hover:bg-muted cursor-pointer"
                onClick={() => handleSelectItem(item)}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}`}
            />
          </CardContent>
        </Card>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Filtros Avanzados</h2>
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Patrón de Filtros Avanzados</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">
              Los filtros avanzados permiten a los usuarios refinar los resultados de búsqueda según criterios
              específicos.
            </p>

            <div className="p-4 border rounded-md mb-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Categoría</label>
                  <select className="w-full px-3 py-2 border rounded-md">
                    <option>Todas las categorías</option>
                    <option>Resort</option>
                    <option>Hotel Urbano</option>
                    <option>Boutique</option>
                    <option>Todo Incluido</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Ubicación</label>
                  <select className="w-full px-3 py-2 border rounded-md">
                    <option>Todas las ubicaciones</option>
                    <option>Punta Cana</option>
                    <option>Santo Domingo</option>
                    <option>La Romana</option>
                    <option>Puerto Plata</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Precio</label>
                  <select className="w-full px-3 py-2 border rounded-md">
                    <option>Cualquier precio</option>
                    <option>$0 - $100</option>
                    <option>$100 - $200</option>
                    <option>$200 - $300</option>
                    <option>$300+</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm flex items-center">
                  Resort
                  <button className="ml-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3 w-3"
                    >
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </svg>
                  </button>
                </div>
                <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm flex items-center">
                  Punta Cana
                  <button className="ml-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3 w-3"
                    >
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="flex justify-between">
                <button className="text-sm text-primary">Limpiar filtros</button>
                <button className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90">
                  Aplicar filtros
                </button>
              </div>
            </div>

            <CodeBlock
              title="Código de Filtros Avanzados"
              code={`import { useState } from "react";

function AdvancedFilters() {
  const [filters, setFilters] = useState({
    category: "",
    location: "",
    price: "",
  });
  
  const [activeFilters, setActiveFilters] = useState([]);
  
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({
      ...filters,
      [name]: value,
    });
  };
  
  const applyFilters = () => {
    const newActiveFilters = Object.entries(filters)
      .filter(([_, value]) => value && value !== "all")
      .map(([key, value]) => ({ key, value }));
    
    setActiveFilters(newActiveFilters);
    // Aquí iría la lógica para filtrar los resultados
  };
  
  const removeFilter = (filterKey) => {
    setActiveFilters(activeFilters.filter(filter => filter.key !== filterKey));
    setFilters({
      ...filters,
      [filterKey]: "",
    });
    // Actualizar resultados
  };
  
  const clearAllFilters = () => {
    setFilters({
      category: "",
      location: "",
      price: "",
    });
    setActiveFilters([]);
    // Resetear resultados
  };

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-1">Categoría</label>
          <select
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
            className="w-full px-3 py-2 border rounded-md"
          >
            <option value="">Todas las categorías</option>
            <option value="resort">Resort</option>
            <option value="urban">Hotel Urbano</option>
            <option value="boutique">Boutique</option>
            <option value="all-inclusive">Todo Incluido</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1">Ubicación</label>
          <select
            name="location"
            value={filters.location}
            onChange={handleFilterChange}
            className="w-full px-3 py-2 border rounded-md"
          >
            <option value="">Todas las ubicaciones</option>
            <option value="punta-cana">Punta Cana</option>
            <option value="santo-domingo">Santo Domingo</option>
            <option value="la-romana">La Romana</option>
            <option value="puerto-plata">Puerto Plata</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1">Precio</label>
          <select
            name="price"
            value={filters.price}
            onChange={handleFilterChange}
            className="w-full px-3 py-2 border rounded-md"
          >
            <option value="">Cualquier precio</option>
            <option value="0-100">$0 - $100</option>
            <option value="100-200">$100 - $200</option>
            <option value="200-300">$200 - $300</option>
            <option value="300+">$300+</option>
          </select>
        </div>
      </div>
      
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {activeFilters.map((filter) => (
            <div 
              key={filter.key}
              className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm flex items-center"
            >
              {filter.value}
              <button 
                className="ml-2"
                onClick={() => removeFilter(filter.key)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3 w-3"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
      
      <div className="flex justify-between">
        <button 
          className="text-sm text-primary"
          onClick={clearAllFilters}
        >
          Limpiar filtros
        </button>
        <button 
          className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
          onClick={applyFilters}
        >
          Aplicar filtros
        </button>
      </div>
    </div>
  );
}`}
            />
          </CardContent>
        </Card>
      </section>

      <div className="flex justify-between mt-12 pt-4 border-t border-border">
        <Link href="/designsystem/patterns" className="text-primary hover:underline">
          ← Volver a Patrones
        </Link>
      </div>
    </div>
  )
}
