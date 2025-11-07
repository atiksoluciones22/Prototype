"use client";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import EmployeeSearchInput from "@/components/solicitudes/inputs/UserSearchInput";
import { useState } from "react";
import { UserSearchResult } from "@/types/user";
import { Input } from "../ui/input";

// Interfaz para los datos de empleado
interface Employee {
  userId: string;
  code: string;
  name: string;
  position: string;
  department: string;
}

interface FormularioConfiguracionProps {
  type: "360" | "competencias" | "objetivos";
}

export default function FormularioConfiguracion({
  type,
}: FormularioConfiguracionProps) {
  // Estado para el selector de empleados
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );
  const [selectedOption, setSelectedOption] = useState<string>("");

  const handleEmployeeSelect = async (employee: UserSearchResult | null) => {
    setSelectedEmployee({
      userId: employee?.userId.toString() || "",
      code: employee?.userId.toString() || "",
      name: employee?.name || "",
      position: employee?.position || "",
      department: employee?.department || "",
    });
  };

  return (
    <div className='flex flex-col gap-4'>
      <div className='space-y-2'>
        <Label htmlFor='type'>Asignar por:</Label>
        <Select onValueChange={(value: string) => setSelectedOption(value)}>
          <SelectTrigger id='type'>
            <SelectValue placeholder='Seleccionar tipo' />
          </SelectTrigger>
          <SelectContent>
            {/* <SelectItem value='360'>Empleado</SelectItem> */}
            <SelectItem value='competencias'>Empresa, sucursal, departamento, sección, unidad</SelectItem>
            <SelectItem value='objetivos'>Por Nivel</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {selectedOption === "360" && (
        <div>
          <Label className='flex items-center'>Seleccionar Empleado</Label>
          <EmployeeSearchInput onSelect={handleEmployeeSelect} />
        </div>
      )}
      <div className='grid grid-cols-2 gap-4'>
        <div className='space-y-2'>
          <span>Tipo de evaluación</span>
          <div className='flex gap-2'>
            <div className='flex items-center'>
              <Input
                id='type-evaluation'
                type='radio'
                name='type-evaluation'
                value='masivo'
                className='mr-2'
              />
              <Label htmlFor='type-evaluation'>Masivo</Label>
            </div>
            <div className='flex items-center'>
              <Input
                id='individual'
                type='radio'
                name='type-evaluation'
                value='individual'
                className='mr-2'
              />
              <Label htmlFor='individual'>Individual</Label>
            </div>
          </div>
        </div>
        <div className='space-y-2'>
          <Label htmlFor='departamento'>Departamento</Label>
          <Select>
            <SelectTrigger id='departamento'>
              <SelectValue placeholder='Seleccionar departamento' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='atencion'>Atención al Cliente</SelectItem>
              <SelectItem value='recepcion'>Recepción</SelectItem>
              <SelectItem value='restaurante'>Restaurante</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className='grid grid-cols-2 gap-4'>
        <div className='space-y-2'>
          <Label htmlFor='fecha'>Fecha de Evaluación</Label>
          <Input id='fecha' type='date' />
        </div>

        <div className='space-y-2'>
          <Label htmlFor='evaluador'>Evaluador</Label>
          <Select>
            <SelectTrigger id='evaluador'>
              <SelectValue placeholder='Seleccionar evaluador' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='maria'>María López</SelectItem>
              <SelectItem value='carlos'>Carlos Méndez</SelectItem>
              <SelectItem value='javier'>Javier Rodríguez</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
