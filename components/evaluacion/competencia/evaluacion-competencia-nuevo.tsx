import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Plus,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  User,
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
import { configuracionEvaluacionData } from "@/lib/data/configuracionEvaluacion";
import { Input } from "@/components/ui/input";
import { NuevaEvaluacionModal } from "../modals/nueva-evaluacion-modal";
import { EliminarItemModal } from "../modals/eliminar-item-modal";
import { DetalleConfiguracionModal } from "../modals/detalle-configuracion-modal";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function EvaluacionCompetenciaNuevo() {
  const [showModal, setShowModal] = useState(false);
  // Estados para resultados de búsqueda
  const [searchQuery, setSearchQuery] = useState("");
  const [filterEstado, setFilterEstado] = useState("todos");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [itemAEliminar, setItemAEliminar] = useState<string | null>(null);
  const [showDetalleModal, setShowDetalleModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [configuracionSeleccionada, setConfiguracionSeleccionada] = useState<any>(null);
  
  // Estado para vista lista/grilla
  const [viewMode, setViewMode] = useState<"list" | "grid">(() => {
    if (typeof window === "undefined") return "list"
    const isMobile = window.innerWidth < 640
    if (isMobile) return "grid"
    const saved = localStorage.getItem("evaluacionCompetenciaTable-viewMode")
    return (saved === "list" || saved === "grid") ? saved : "list"
  })

  useEffect(() => {
    const checkMobile = () => {
      const isMobile = window.innerWidth < 640
      if (isMobile && viewMode === "list") {
        setViewMode("grid")
      } else if (!isMobile) {
        const saved = localStorage.getItem("evaluacionCompetenciaTable-viewMode")
        if (saved && (saved === "list" || saved === "grid")) {
          setViewMode(saved)
        }
      }
    }
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  // Filtrar configuraciones
  const filteredConfiguraciones = configuracionEvaluacionData.filter(
    (config) => {
      const matchesSearch =
        config.codigo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        config.titulo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        config.descripcion.toLowerCase().includes(searchQuery.toLowerCase()) ||
        config.creadorResponsable
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      const matchesEstado =
        filterEstado === "todos" ||
        config.estado.toLowerCase() === filterEstado.toLowerCase();

      return matchesSearch && matchesEstado;
    }
  );

  // Paginación
  const totalPages = Math.ceil(filteredConfiguraciones.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedConfiguraciones = filteredConfiguraciones.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handleDelete = (id: string) => {
    setItemAEliminar(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (itemAEliminar) {
      // Aquí se implementaría la lógica real de eliminación
      console.log("Eliminando evaluación con id:", itemAEliminar);
      setItemAEliminar(null);
    }
  };

  const handleVerDetalles = (config: any) => {
    setConfiguracionSeleccionada(config);
    setShowDetalleModal(true);
  };

  const handleEditar = (config: any) => {
    setConfiguracionSeleccionada(config);
    setShowEditModal(true);
  };

  const getBadgeStyles = (estado: string) => {
    switch (estado.toLowerCase()) {
      case "activo":
        return "bg-green-50 text-green-700 border-green-200";
      case "completado":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "en proceso":
        return "bg-orange-50 text-orange-700 border-orange-200";
      case "borrador":
        return "bg-gray-50 text-gray-700 border-gray-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className='flex flex-col gap-4'>
      <div>
        {/* Barra de búsqueda y filtros */}
        <div className='flex gap-3 items-center'>
          <div className='relative flex-1'>
            <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400' />
            <Input
              placeholder='Buscar por código, título, descripción o responsable...'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className='pl-10'
            />
          </div>

          <Button className='w-[280px]' onClick={() => setShowModal(true)}>
            <Plus className='h-4 w-4 mr-2' /> Crear competencia
          </Button>
          
          <ViewToggle 
            viewMode={viewMode} 
            onViewChange={setViewMode}
            storageKey="evaluacionCompetenciaTable-viewMode"
          />
        </div>
      </div>
      
      {/* Vista de grilla */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginatedConfiguraciones.length === 0 ? (
            <div className="col-span-full text-center py-12 text-muted-foreground">
              <p className="text-sm">No se encontraron configuraciones de evaluación</p>
            </div>
          ) : (
            paginatedConfiguraciones.map((config) => (
              <div
                key={config.id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-200"
              >
                {/* Header */}
                <div className="p-4 border-b border-gray-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-base text-gray-900 truncate">{config.titulo}</h3>
                      <p className="text-xs font-bold text-blue-600 mt-0.5">Código: {config.codigo}</p>
                    </div>
                    <Badge variant='outline' className={`flex-shrink-0 ${getBadgeStyles(config.estado)}`}>
                      {config.estado}
                    </Badge>
                  </div>
                </div>

                {/* Contenido - Información en dos columnas */}
                <div className="p-4 space-y-2">
                  {config.descripcion && (
                    <div className="flex justify-between items-start">
                      <span className="text-xs font-medium text-gray-500">Descripción:</span>
                      <span className="text-sm text-gray-700 text-right line-clamp-2 max-w-[60%]">{config.descripcion}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-medium text-gray-500">F. Creación:</span>
                    <span className="text-sm font-semibold text-gray-900 text-right">
                      {new Date(config.fechaCreacion).toLocaleDateString("es-ES", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-medium text-gray-500">Responsable:</span>
                    <span className="text-sm font-semibold text-gray-900 text-right">{config.creadorResponsable}</span>
                  </div>
                </div>

                {/* Footer con botones en grilla de 2 */}
                <div className="p-4 border-t border-gray-200 grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleVerDetalles(config)}
                    className="text-xs border-gray-200 hover:bg-gray-50 flex items-center justify-center gap-1"
                  >
                    Ver detalles <ChevronRight className="h-3 w-3" />
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm" className="text-xs border-gray-200 hover:bg-gray-50 flex items-center justify-center gap-1">
                        Acciones <Plus className="h-3 w-3" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleVerDetalles(config)}>
                        <Eye className='h-4 w-4 mr-2' />
                        Ver detalles
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleEditar(config)}>
                        <Edit className='h-4 w-4 mr-2' />
                        Editar
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleDelete(config.id)}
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
        /* Vista de lista */
        <div className='rounded-md border'>
          <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Código</TableHead>
              <TableHead>Título</TableHead>
              <TableHead>Fecha Creación</TableHead>
              <TableHead>Creador/Responsable</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className='text-center'>Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedConfiguraciones.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className='text-center py-8 text-muted-foreground'
                >
                  No se encontraron configuraciones de evaluación
                </TableCell>
              </TableRow>
            ) : (
              paginatedConfiguraciones.map((config) => (
                <TableRow key={config.id}>
                  <TableCell>
                    <div className='font-bold text-blue-600'>
                      {config.codigo}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className='font-medium'>{config.titulo}</div>
                  </TableCell>
                  <TableCell>
                    <div className='text-sm text-gray-600'>
                      {new Date(config.fechaCreacion).toLocaleDateString(
                        "es-ES",
                        {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        }
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className='font-medium'>
                      {config.creadorResponsable}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant='outline'
                      className={getBadgeStyles(config.estado)}
                    >
                      {config.estado}
                    </Badge>
                  </TableCell>
                  <TableCell className='text-right'>
                    <div className='flex justify-end gap-2'>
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
                            onClick={() => handleVerDetalles(config)}
                          >
                            <Eye className='h-4 w-4 mr-2' />
                            Ver detalles
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleEditar(config)}
                          >
                            <Edit className='h-4 w-4 mr-2' />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDelete(config.id)}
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
       {filteredConfiguraciones.length > 0 && (
        <div className='flex flex-col sm:flex-row items-center mt-6 mb-4 gap-4'>
          <div className='flex items-center gap-2'>
            <span className='text-sm text-gray-500'>
              Mostrando {startIndex + 1}-
              {Math.min(
                startIndex + itemsPerPage,
                filteredConfiguraciones.length
              )}{" "}
              de {filteredConfiguraciones.length} configuraciones
            </span>
            <Select
              value={itemsPerPage.toString()}
              onValueChange={(value) => {
                setCurrentPage(1)
                setItemsPerPage(Number.parseInt(value))
              }}
            >
              <SelectTrigger className='w-[80px] h-8 text-xs'>
                <SelectValue placeholder={itemsPerPage.toString()} />
              </SelectTrigger>
              <SelectContent>
                {["10", "25", "50"].map((pageSize) => (
                  <SelectItem key={pageSize} value={pageSize}>
                    {pageSize}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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
                {Array.from({ length: 1 }, (_, i) => i + 1).map((page) => (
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
                ))}
              </div>
              <span className='text-sm text-gray-500 sm:hidden px-1'>
                {currentPage}/1
              </span>
              <Button
                variant='outline'
                size='icon'
                className='h-8 w-8'
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={true}
                title='Página siguiente'
              >
                <ChevronRight className='h-4 w-4' />
              </Button>
              <Button
                variant='outline'
                size='icon'
                className='h-8 w-8 hidden sm:flex'
                onClick={() => setCurrentPage(1)}
                disabled={true}
                title='Última página'
              >
                <ChevronsRight className='h-4 w-4' />
              </Button>
            </nav>
          </div>
        </div>
      )}

      {showModal && (
        <NuevaEvaluacionModal
          open={showModal}
          onOpenChange={setShowModal}
          tipoEvaluacion='competencias'
        />
      )}

      <EliminarItemModal
        open={showDeleteModal}
        onOpenChange={setShowDeleteModal}
        onConfirm={confirmDelete}
        titulo="Eliminar evaluación"
        descripcion="¿Está seguro que desea eliminar esta evaluación? Esta acción no se puede deshacer."
      />

      <DetalleConfiguracionModal
        open={showDetalleModal}
        onOpenChange={setShowDetalleModal}
        configuracion={configuracionSeleccionada}
      />

      {showEditModal && configuracionSeleccionada && (
        <NuevaEvaluacionModal
          open={showEditModal}
          onOpenChange={(open) => {
            setShowEditModal(open);
            if (!open) {
              setConfiguracionSeleccionada(null);
            }
          }}
          tipoEvaluacion='competencias'
        />
      )}
    </div>
  );
}
