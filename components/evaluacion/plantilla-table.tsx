import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Plus,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Search,
  Eye,
  Edit,
  Trash2,
  MoreVertical,
} from "lucide-react";
import { ViewToggle } from "@/components/ui/view-toggle";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { bancoPlantillas, Plantilla } from "@/lib/data/plantillas";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { NuevaPlantillaModal } from "./modals/nueva-plantilla-modal";
import { EliminarItemModal } from "./modals/eliminar-item-modal";

export default function PlantillaTable() {
  const [data, setData] = useState<Plantilla[]>(bancoPlantillas);
  const [showModal, setShowModal] = useState(false);
  const [plantillaEditando, setPlantillaEditando] = useState<Plantilla | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTipo, setFilterTipo] = useState("todos");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [itemAEliminar, setItemAEliminar] = useState<string | null>(null);
  
  // Estado para vista lista/grilla con inicialización desde localStorage y detección móvil
  const [viewMode, setViewMode] = useState<"list" | "grid">(() => {
    if (typeof window === "undefined") return "list"
    const isMobile = window.innerWidth < 640
    if (isMobile) return "grid"
    const saved = localStorage.getItem("plantillaTable-viewMode")
    return (saved === "list" || saved === "grid") ? saved : "list"
  })

  useEffect(() => {
    const checkMobile = () => {
      const isMobile = window.innerWidth < 640
      if (isMobile && viewMode === "list") {
        setViewMode("grid")
      } else if (!isMobile) {
        const saved = localStorage.getItem("plantillaTable-viewMode")
        if (saved && (saved === "list" || saved === "grid")) {
          setViewMode(saved)
        }
      }
    }
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  // Filtrar plantillas
  const filteredData = data.filter((item) => {
    const matchesSearch =
      item.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.aplicaA.label.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTipo =
      filterTipo === "todos" ||
      item.tipoPrueba.toLowerCase() === filterTipo.toLowerCase();

    return matchesSearch && matchesTipo;
  });

  // Paginación
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handleSave = (plantilla: any) => {
    if (plantillaEditando) {
      // Modo edición: actualizar plantilla existente
      setData(data.map((item) => (item.id === plantillaEditando.id ? plantilla : item)));
      setPlantillaEditando(null);
    } else {
      // Modo creación: agregar nueva plantilla
      setData([...data, plantilla]);
    }
  };

  const handleDelete = (id: string) => {
    setItemAEliminar(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (itemAEliminar) {
      setData(data.filter((item) => item.id !== itemAEliminar));
      setItemAEliminar(null);
    }
  };

  const getBadgeStyles = (activo: boolean) => {
    return activo
      ? "bg-green-50 text-green-700 border-green-200"
      : "bg-gray-50 text-gray-700 border-gray-200";
  };

  const getTipoBadgeColor = (tipo: string) => {
    switch (tipo) {
      case "Competencias":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Objetivos":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "360":
        return "bg-orange-100 text-orange-800 border-orange-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className='flex flex-col gap-4'>
      <div>
        {/* Barra de búsqueda y filtros */}
        <div className='flex flex-col sm:flex-row gap-3'>
          {/* Input de búsqueda - arriba en móvil */}
          <div className='relative w-full sm:flex-1'>
            <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400' />
            <Input
              placeholder='Buscar por código, nombre o aplicación...'
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className='pl-10 w-full'
            />
          </div>

          {/* Botones y filtros - abajo en móvil */}
          <div className='flex gap-3 items-center w-full sm:w-auto'>
            <div className='w-full sm:w-48'>
              {filterTipo ? (
                <Select value={filterTipo} onValueChange={setFilterTipo}>
                  <SelectTrigger className='w-full'>
                    <SelectValue placeholder='Todos los tipos' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='todos'>Todos los tipos</SelectItem>
                    <SelectItem value='Competencias'>Por Competencias</SelectItem>
                    <SelectItem value='Objetivos'>Por Objetivos</SelectItem>
                    <SelectItem value='360'>360°</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <Select onValueChange={setFilterTipo}>
                  <SelectTrigger className='w-full'>
                    <SelectValue placeholder='Todos los tipos' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='todos'>Todos los tipos</SelectItem>
                    <SelectItem value='Competencias'>Por Competencias</SelectItem>
                    <SelectItem value='Objetivos'>Por Objetivos</SelectItem>
                    <SelectItem value='360'>360°</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </div>

            <Button className='flex-1 sm:w-[180px]' onClick={() => {
              setPlantillaEditando(null);
              setShowModal(true);
            }}>
              <Plus className='h-4 w-4 mr-2' /> Crear Plantilla
            </Button>
            
            <ViewToggle 
              viewMode={viewMode} 
              onViewChange={setViewMode}
              storageKey="plantillaTable-viewMode"
            />
          </div>
        </div>
      </div>

      {/* Vista de grilla */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginatedData.length === 0 ? (
            <div className="col-span-full text-center py-12 text-muted-foreground">
              <p className="text-sm">No se encontraron plantillas</p>
            </div>
          ) : (
            paginatedData.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-200"
              >
                {/* Header con nombre y badge */}
                <div className="p-4 sm:p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-base sm:text-lg text-gray-900 leading-tight">{item.nombre}</h3>
                      <p className="text-xs text-gray-500 mt-1">Código: {item.id}</p>
                    </div>
                    <Badge variant='outline' className={`flex-shrink-0 ${getBadgeStyles(item.activo)}`}>
                      {item.activo ? "Activo" : "Inactivo"}
                    </Badge>
                  </div>
                </div>

                {/* Contenido principal - Información en dos columnas */}
                <div className="p-4 sm:p-4 space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-xs font-medium text-gray-500 whitespace-nowrap">Tipo Prueba:</span>
                    <span className="text-sm font-semibold text-gray-900 text-right break-words">{item.tipoPrueba}</span>
                  </div>
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-xs font-medium text-gray-500 whitespace-nowrap">Aplica a:</span>
                    <span className="text-sm font-semibold text-gray-900 text-right break-words">{item.aplicaA.label}</span>
                  </div>
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-xs font-medium text-gray-500 whitespace-nowrap">Items:</span>
                    <span className="text-sm font-semibold text-gray-900 text-right">{item.itemsSeleccionados.length} items</span>
                  </div>
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-xs font-medium text-gray-500 whitespace-nowrap">F. Creación:</span>
                    <span className="text-sm font-semibold text-gray-900 text-right">
                      {new Date(item.fechaCreacion).toLocaleDateString("es-ES", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                </div>

                {/* Footer con botones en grilla de 2 */}
                <div className="p-4 sm:p-4 border-t border-gray-200 grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => console.log("Ver detalles", item)}
                    className="text-xs sm:text-sm border-gray-200 hover:bg-gray-50 flex items-center justify-center gap-1 py-2"
                  >
                    Ver detalles <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm" className="text-xs sm:text-sm border-gray-200 hover:bg-gray-50 flex items-center justify-center gap-1 py-2">
                        Acciones <Plus className="h-3 w-3 sm:h-4 sm:w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => console.log("Ver detalles", item)}>
                        <Eye className='h-4 w-4 mr-2' />
                        Ver detalles
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => {
                          setPlantillaEditando(item);
                          setShowModal(true);
                        }}
                      >
                        <Edit className='h-4 w-4 mr-2' />
                        Editar
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleDelete(item.id)}
                        className='text-red-600 focus:text-red-600 focus:bg-red-50'
                      >
                        <Trash2 className='h-4 w-4 mr-2' />
                        Eliminar
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        /* Vista de lista (tabla original) */
        <div className='rounded-md border'>
          <Table>
          <TableHeader>
            <TableRow>
              <TableHead className='w-[100px]'>Código</TableHead>
              <TableHead className='w-[280px]'>Nombre de Plantilla</TableHead>
              <TableHead className='w-[140px]'>Tipo Prueba</TableHead>
              <TableHead className='w-[180px]'>Aplica a (puesto)</TableHead>
              <TableHead className='w-[100px]'>C/O/C</TableHead>
              <TableHead className='w-[130px]'>F. Creación</TableHead>
              <TableHead className='w-[100px]'>Estado</TableHead>
              <TableHead className='text-center w-[100px]'>Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={9}
                  className='text-center py-8 text-muted-foreground'
                >
                  No se encontraron plantillas
                </TableCell>
              </TableRow>
            ) : (
              paginatedData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className=''>
                      {item.id}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className='font-[400]'>{item.nombre}</div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-gray-500">
                      {item.tipoPrueba}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className='text-sm font-[400]'>
                      <div className=''>{item.aplicaA.label}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className='text-sm text-gray-500'>
                      {item.itemsSeleccionados.length} items
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className='text-sm text-gray-500'>
                      {new Date(item.fechaCreacion).toLocaleDateString("es-ES", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant='outline' className={getBadgeStyles(item.activo)}>
                      {item.activo ? "Activo" : "Inactivo"}
                    </Badge>
                  </TableCell>
                  <TableCell className='text-right'>
                    <div className='flex justify-center gap-2'>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant='outline'
                            size='icon'
                            className='h-9 w-9'
                          >
                            <MoreVertical className='h-4 w-4' />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align='end'>
                          <DropdownMenuItem
                            onClick={() => console.log("Ver detalles", item)}
                          >
                            <Eye className='h-4 w-4 mr-2' />
                            Ver detalles
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => {
                              setPlantillaEditando(item);
                              setShowModal(true);
                            }}
                          >
                            <Edit className='h-4 w-4 mr-2' />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDelete(item.id)}
                            className='text-red-600 focus:text-red-600 focus:bg-red-50'
                          >
                            <Trash2 className='h-4 w-4 mr-2' />
                            Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      )}

      {/* Paginación */}
      {filteredData.length > 0 && (
        <div className='flex flex-col sm:flex-row items-center mt-6 mb-4 gap-4'>
          <div className='flex items-center gap-2'>
            <span className='text-sm text-gray-500'>
              Mostrando {startIndex + 1}-
              {Math.min(startIndex + itemsPerPage, filteredData.length)} de{" "}
              {filteredData.length} plantillas
            </span>
            {itemsPerPage ? (
              <Select
                value={itemsPerPage.toString()}
                onValueChange={(value) => {
                  setCurrentPage(1);
                  setItemsPerPage(Number.parseInt(value));
                }}
              >
                <SelectTrigger className='w-[80px] h-8 text-xs'>
                  <SelectValue placeholder={itemsPerPage.toString()} />
                </SelectTrigger>
                <SelectContent>
                  {["5", "10", "25", "50"].map((pageSize) => (
                    <SelectItem key={pageSize} value={pageSize}>
                      {pageSize}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <Select
                onValueChange={(value) => {
                  setCurrentPage(1);
                  setItemsPerPage(Number.parseInt(value));
                }}
              >
                <SelectTrigger className='w-[80px] h-8 text-xs'>
                  <SelectValue placeholder={itemsPerPage.toString()} />
                </SelectTrigger>
                <SelectContent>
                  {["5", "10", "25", "50"].map((pageSize) => (
                    <SelectItem key={pageSize} value={pageSize}>
                      {pageSize}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
          <div className='flex-1'></div>
          <div className='flex items-center gap-2 ml-auto'>
            <nav className='flex items-center gap-1'>
              <Button
                variant='outline'
                size='icon'
                className='h-8 w-9'
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
                title='Primera página'
              >
                <ChevronsLeft className='h-4 w-4' />
              </Button>
              <Button
                variant='outline'
                size='icon'
                className='h-8 w-8'
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                title='Página anterior'
              >
                <ChevronLeft className='h-4 w-4' />
              </Button>
              <div className='hidden sm:flex items-center gap-1'>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <Button
                      key={page}
                      variant={page === currentPage ? "default" : "outline"}
                      size='icon'
                      className={`h-8 w-8 ${
                        page === currentPage
                          ? "bg-blue-600 text-white hover:bg-blue-700"
                          : ""
                      }`}
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </Button>
                  )
                )}
              </div>
              <span className='text-sm text-gray-500 sm:hidden px-1'>
                {currentPage}/{totalPages}
              </span>
              <Button
                variant='outline'
                size='icon'
                className='h-8 w-8'
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                title='Página siguiente'
              >
                <ChevronRight className='h-4 w-4' />
              </Button>
              <Button
                variant='outline'
                size='icon'
                className='h-8 w-8 hidden sm:flex'
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
                title='Última página'
              >
                <ChevronsRight className='h-4 w-4' />
              </Button>
            </nav>
          </div>
        </div>
      )}

      {showModal && (
        <NuevaPlantillaModal
          open={showModal}
          onOpenChange={(open) => {
            setShowModal(open);
            if (!open) {
              setPlantillaEditando(null);
            }
          }}
          onSave={handleSave}
          plantilla={plantillaEditando}
        />
      )}

      <EliminarItemModal
        open={showDeleteModal}
        onOpenChange={setShowDeleteModal}
        onConfirm={confirmDelete}
        titulo="Eliminar plantilla"
        descripcion="¿Está seguro que desea eliminar esta plantilla? Esta acción no se puede deshacer."
      />
    </div>
  );
}
