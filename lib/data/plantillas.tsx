// Banco de Plantillas de Prueba

export interface Plantilla {
  id: string;
  nombre: string; // RF-C-300: Ej: "Prueba para Personal Mecánico"
  tipoPrueba: "Competencias" | "Objetivos" | "360"; // RF-C-300
  aplicaA: {
    tipo: "puesto" | "nivel";
    valor: string;
    label: string;
  }; // RF-C-300
  itemsSeleccionados: {
    id: string;
    nombre: string;
    descripcion: string;
    categoria: string;
    peso: number;
    tipo: "competencia" | "objetivo" | "360";
  }[]; // RF-C-301: C/O/T vinculados
  totalPonderacion: number; // RF-C-301: Debe sumar 100%
  activo: boolean;
  fechaCreacion: string;
  fechaModificacion?: string;
  creadoPor?: string;
}

// Banco de Plantillas
export const bancoPlantillas: Plantilla[] = [
  {
    id: "001",
    nombre: "Prueba para Personal Mecánico",
    tipoPrueba: "Competencias",
    aplicaA: {
      tipo: "puesto",
      valor: "puesto6",
      label: "Asistente Técnico",
    },
    itemsSeleccionados: [
      {
        id: "005",
        nombre: "Resolución de Problemas",
        descripcion: "Habilidad para identificar, analizar y resolver situaciones complejas",
        categoria: "Analítica",
        peso: 25,
        tipo: "competencia",
      },
      {
        id: "009",
        nombre: "Gestión del Tiempo",
        descripcion: "Habilidad para organizar y priorizar tareas eficientemente",
        categoria: "Productividad",
        peso: 25,
        tipo: "competencia",
      },
      {
        id: "002",
        nombre: "Comunicación Efectiva",
        descripcion: "Habilidad para transmitir información de manera clara y asertiva",
        categoria: "Comunicación",
        peso: 25,
        tipo: "competencia",
      },
      {
        id: "003",
        nombre: "Trabajo en Equipo",
        descripcion: "Capacidad para colaborar eficientemente con otros para alcanzar metas comunes",
        categoria: "Colaboración",
        peso: 25,
        tipo: "competencia",
      },
    ],
    totalPonderacion: 100,
    activo: true,
    fechaCreacion: "2024-03-20",
    creadoPor: "Admin",
  },
  {
    id: "002",
    nombre: "Evaluación de Liderazgo Gerencial",
    tipoPrueba: "Competencias",
    aplicaA: {
      tipo: "nivel",
      valor: "gerencial",
      label: "Gerencial",
    },
    itemsSeleccionados: [
      {
        id: "001",
        nombre: "Liderazgo",
        descripcion: "Capacidad para dirigir, motivar y orientar a equipos hacia el logro de objetivos",
        categoria: "Liderazgo",
        peso: 30,
        tipo: "competencia",
      },
      {
        id: "007",
        nombre: "Pensamiento Estratégico",
        descripcion: "Visión de largo plazo y capacidad para planificar estratégicamente",
        categoria: "Estrategia",
        peso: 35,
        tipo: "competencia",
      },
      {
        id: "002",
        nombre: "Comunicación Efectiva",
        descripcion: "Habilidad para transmitir información de manera clara y asertiva",
        categoria: "Comunicación",
        peso: 35,
        tipo: "competencia",
      },
    ],
    totalPonderacion: 100,
    activo: true,
    fechaCreacion: "2024-03-21",
    creadoPor: "Admin",
  },
  {
    id: "003",
    nombre: "Evaluación de Objetivos - Ventas",
    tipoPrueba: "Objetivos",
    aplicaA: {
      tipo: "puesto",
      valor: "puesto2",
      label: "Director de Operaciones",
    },
    itemsSeleccionados: [
      {
        id: "001",
        nombre: "Incrementar Ventas",
        descripcion: "Aumentar las ventas en un 15% respecto al período anterior",
        categoria: "Ventas",
        peso: 40,
        tipo: "objetivo",
      },
      {
        id: "002",
        nombre: "Mejorar Satisfacción del Cliente",
        descripcion: "Lograr un índice de satisfacción del cliente superior al 90%",
        categoria: "Servicio",
        peso: 35,
        tipo: "objetivo",
      },
      {
        id: "006",
        nombre: "Expandir Red Comercial",
        descripcion: "Incorporar 5 nuevos clientes estratégicos",
        categoria: "Crecimiento",
        peso: 25,
        tipo: "objetivo",
      },
    ],
    totalPonderacion: 100,
    activo: true,
    fechaCreacion: "2024-03-22",
    creadoPor: "Admin",
  },
  {
    id: "004",
    nombre: "Evaluación 360° - Equipos",
    tipoPrueba: "360",
    aplicaA: {
      tipo: "nivel",
      valor: "supervision",
      label: "Supervisión",
    },
    itemsSeleccionados: [
      {
        id: "003",
        nombre: "Desempeño y Productividad",
        descripcion: "Efectividad y eficiencia en el cumplimiento de responsabilidades",
        categoria: "Desempeño",
        peso: 33.33,
        tipo: "360",
      },
      {
        id: "004",
        nombre: "Gestión de Equipos",
        descripcion: "Habilidades para coordinar y desarrollar equipos de trabajo",
        categoria: "Equipos",
        peso: 33.33,
        tipo: "360",
      },
      {
        id: "002",
        nombre: "Habilidades Interpersonales",
        descripcion: "Capacidad de relación y comunicación con diferentes públicos",
        categoria: "Interpersonal",
        peso: 33.34,
        tipo: "360",
      },
    ],
    totalPonderacion: 100,
    activo: true,
    fechaCreacion: "2024-03-23",
    creadoPor: "Admin",
  },
];

