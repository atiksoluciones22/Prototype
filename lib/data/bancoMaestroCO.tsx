// Banco Maestro de Competencias, Objetivos y 360

export interface Competencia {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: string;
  peso: number; // Peso por defecto calculado automáticamente
  activo: boolean;
  tiposAplicables: ("Competencias" | "Objetivos" | "360")[]; // RF-C-100
  cursoRecomendado?: string; // ID_Curso de Ho-tech - RF-C-102
  escalaEvaluacion: number; // Escala por defecto según tipo de prueba
  fechaCreacion: string;
  fechaModificacion?: string;
}

export interface Objetivo {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: string;
  peso: number; // Peso por defecto calculado automáticamente
  activo: boolean;
  tiposAplicables: ("Competencia" | "Objetivo" | "Tema")[]; // RF-C-100
  cursoRecomendado?: string; // ID_Curso de Ho-tech - RF-C-102
  escalaEvaluacion: number; // Escala por defecto según tipo de prueba
  fechaCreacion: string;
  fechaModificacion?: string;
}

export interface Tema {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: string;
  activo: boolean;
  tiposAplicables: ("Competencia" | "Objetivo" | "Componente")[]; // RF-C-100
  cursoRecomendado?: string; // ID_Curso de Ho-tech - RF-C-102
  escalaEvaluacion: number; // Escala por defecto según tipo de prueba
  fechaCreacion: string;
  fechaModificacion?: string;
}

export interface Evaluacion360 {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: string;
  activo: boolean;
  tiposAplicables: ("Competencia" | "Objetivo" | "Tema")[]; // RF-C-100
}

// Banco de Competencias
export const bancoCompetencias: Competencia[] = [
  {
    id: "001",
    nombre: "Liderazgo",
    descripcion: "Capacidad para dirigir, motivar y orientar a equipos hacia el logro de objetivos",
    categoria: "Liderazgo",
    peso: 20,
    activo: true,
    tiposAplicables: ["Competencias"],
    cursoRecomendado: "CUR-001",
    escalaEvaluacion: 5,
    fechaCreacion: "2024-01-15",
  },
  {
    id: "002",
    nombre: "Comunicación Efectiva",
    descripcion: "Habilidad para transmitir información de manera clara y asertiva",
    categoria: "Comunicación",
    peso: 15,
    activo: true,
    tiposAplicables: ["Competencias"],
    cursoRecomendado: "CUR-002",
    escalaEvaluacion: 5,
    fechaCreacion: "2024-01-16",
  },
  {
    id: "003",
    nombre: "Trabajo en Equipo",
    descripcion: "Capacidad para colaborar eficientemente con otros para alcanzar metas comunes",
    categoria: "Colaboración",
    peso: 15,
    activo: true,
    tiposAplicables: ["Competencias"],
    escalaEvaluacion: 5,
    fechaCreacion: "2024-01-17",
  },
  {
    id: "004",
    nombre: "Orientación al Cliente",
    descripcion: "Enfoque en satisfacer las necesidades y expectativas de los clientes",
    categoria: "Servicio",
    peso: 25,
    activo: true,
    tiposAplicables: ["Competencias"],
    cursoRecomendado: "CUR-003",
    escalaEvaluacion: 5,
    fechaCreacion: "2024-01-18",
  },
  {
    id: "005",
    nombre: "Resolución de Problemas",
    descripcion: "Habilidad para identificar, analizar y resolver situaciones complejas",
    categoria: "Analítica",
    peso: 10,
    activo: true,
    tiposAplicables: ["Competencias", "Objetivos"],
    cursoRecomendado: "CUR-004",
    escalaEvaluacion: 5,
    fechaCreacion: "2024-01-19",
  },
  {
    id: "006",
    nombre: "Innovación",
    descripcion: "Capacidad para proponer y aplicar ideas creativas que agreguen valor",
    categoria: "Estrategia",
    peso: 5,
    activo: true,
    tiposAplicables: ["Competencias"],
    escalaEvaluacion: 5,
    fechaCreacion: "2024-01-20",
  },
  {
    id: "007",
    nombre: "Pensamiento Estratégico",
    descripcion: "Visión de largo plazo y capacidad para planificar estratégicamente",
    categoria: "Estrategia",
    peso: 10,
    activo: true,
    tiposAplicables: ["Competencias"],
    cursoRecomendado: "CUR-005",
    escalaEvaluacion: 5,
    fechaCreacion: "2024-01-21",
  },
  {
    id: "008",
    nombre: "Adaptabilidad",
    descripcion: "Capacidad para ajustarse a cambios y nuevas situaciones",
    categoria: "Desarrollo",
    peso: 15,
    activo: true,
    tiposAplicables: ["Competencias"],
    cursoRecomendado: "CUR-006",
    escalaEvaluacion: 5,
    fechaCreacion: "2024-01-22",
  },
  {
    id: "009",
    nombre: "Gestión del Tiempo",
    descripcion: "Habilidad para organizar y priorizar tareas eficientemente",
    categoria: "Productividad",
    peso: 10,
    activo: true,
    tiposAplicables: ["Competencias", "Objetivos"],
    cursoRecomendado: "CUR-007",
    escalaEvaluacion: 5,
    fechaCreacion: "2024-01-23",
  },
  {
    id: "010",
    nombre: "Integridad",
    descripcion: "Actuar con honestidad y ética en todas las situaciones",
    categoria: "Valores",
    peso: 20,
    activo: true,
    tiposAplicables: ["Competencias"],
    escalaEvaluacion: 5,
    fechaCreacion: "2024-01-24",
  },
];

// Banco de Objetivos
export const bancoObjetivos: Objetivo[] = [
  {
    id: "001",
    nombre: "Incrementar Ventas",
    descripcion: "Aumentar las ventas en un 15% respecto al período anterior",
    categoria: "Ventas",
    peso: 30,
    activo: true,
    tiposAplicables: ["Objetivo"],
    cursoRecomendado: "CUR-010",
    escalaEvaluacion: 100,
    fechaCreacion: "2024-02-01",
  },
  {
    id: "002",
    nombre: "Mejorar Satisfacción del Cliente",
    descripcion: "Lograr un índice de satisfacción del cliente superior al 90%",
    categoria: "Servicio",
    peso: 25,
    activo: true,
    tiposAplicables: ["Objetivo"],
    cursoRecomendado: "CUR-011",
    escalaEvaluacion: 100,
    fechaCreacion: "2024-02-02",
  },
  {
    id: "003",
    nombre: "Reducir Tiempos de Procesamiento",
    descripcion: "Disminuir el tiempo promedio de procesamiento en un 20%",
    categoria: "Eficiencia",
    peso: 20,
    activo: true,
    tiposAplicables: ["Objetivo"],
    cursoRecomendado: "CUR-012",
    escalaEvaluacion: 100,
    fechaCreacion: "2024-02-03",
  },
  {
    id: "004",
    nombre: "Desarrollar Nuevas Habilidades",
    descripcion: "Completar al menos 2 capacitaciones durante el año",
    categoria: "Desarrollo",
    peso: 10,
    activo: true,
    tiposAplicables: ["Objetivo"],
    cursoRecomendado: "CUR-013",
    escalaEvaluacion: 100,
    fechaCreacion: "2024-02-04",
  },
  {
    id: "005",
    nombre: "Optimizar Costos",
    descripcion: "Reducir costos operativos en un 10% sin afectar calidad",
    categoria: "Operaciones",
    peso: 15,
    activo: true,
    tiposAplicables: ["Objetivo"],
    cursoRecomendado: "CUR-014",
    escalaEvaluacion: 100,
    fechaCreacion: "2024-02-05",
  },
  {
    id: "006",
    nombre: "Expandir Red Comercial",
    descripcion: "Incorporar 5 nuevos clientes estratégicos",
    categoria: "Crecimiento",
    peso: 15,
    activo: true,
    tiposAplicables: ["Objetivo"],
    escalaEvaluacion: 100,
    fechaCreacion: "2024-02-06",
  },
  {
    id: "007",
    nombre: "Implementar Mejoras Procesales",
    descripcion: "Ejecutar al menos 3 iniciativas de mejora continua",
    categoria: "Innovación",
    peso: 20,
    activo: true,
    tiposAplicables: ["Objetivo",],
    cursoRecomendado: "CUR-015",
    escalaEvaluacion: 100,
    fechaCreacion: "2024-02-07",
  },
  {
    id: "008",
    nombre: "Mantener Cumplimiento Normativo",
    descripcion: "Lograr 100% de cumplimiento en auditorías internas y externas",
    categoria: "Compliance",
    peso: 10,
    activo: true,
    tiposAplicables: ["Objetivo"],
    cursoRecomendado: "CUR-016",
    escalaEvaluacion: 100,
    fechaCreacion: "2024-02-08",
  },
];

// Banco de Temas
export const bancoTemas: Tema[] = [
  {
    id: "001",
    nombre: "Gestión de Conflictos",
    descripcion: "Capacidad para manejar y resolver situaciones de desacuerdo",
    categoria: "Interpersonal",
    activo: true,
    tiposAplicables: ["Competencia"],
    cursoRecomendado: "CUR-020",
    escalaEvaluacion: 5,
    fechaCreacion: "2024-03-01",
  },
  {
    id: "002",
    nombre: "Ética Profesional",
    descripcion: "Adherencia a principios éticos en el ámbito laboral",
    categoria: "Valores",
    activo: true,
    tiposAplicables: ["Competencia"],
    cursoRecomendado: "CUR-021",
    escalaEvaluacion: 5,
    fechaCreacion: "2024-03-02",
  },
  {
    id: "003",
    nombre: "Diversidad e Inclusión",
    descripcion: "Promoción de un ambiente diverso e inclusivo",
    categoria: "Cultura",
    activo: true,
    tiposAplicables: ["Competencia"],
    escalaEvaluacion: 5,
    fechaCreacion: "2024-03-03",
  },
];

// Banco de 360°
export const banco360: Evaluacion360[] = [
  {
    id: "360-001",
    nombre: "Competencias de Liderazgo",
    descripcion: "Evaluación de habilidades directivas desde múltiples perspectivas",
    categoria: "Liderazgo",
    activo: true,
    tiposAplicables: ["Tema"],
  },
  {
    id: "360-002",
    nombre: "Habilidades Interpersonales",
    descripcion: "Capacidad de relación y comunicación con diferentes públicos",
    categoria: "Interpersonal",
    activo: true,
    tiposAplicables: ["Tema"],
  },
  {
    id: "360-003",
    nombre: "Desempeño y Productividad",
    descripcion: "Efectividad y eficiencia en el cumplimiento de responsabilidades",
    categoria: "Desempeño",
    activo: true,
    tiposAplicables: ["Tema"],
  },
  {
    id: "360-004",
    nombre: "Gestión de Equipos",
    descripcion: "Habilidades para coordinar y desarrollar equipos de trabajo",
    categoria: "Equipos",
    activo: true,
    tiposAplicables: ["Tema"],
  },
  {
    id: "360-005",
    nombre: "Visión y Estrategia",
    descripcion: "Capacidad de visión de futuro y planificación estratégica",
    categoria: "Estrategia",
    activo: true,
    tiposAplicables: ["Tema"],
  },
];

// RF-C-101: Funciones de ponderación por defecto según tipo de prueba
export const getPonderacionPorDefecto = (tipoPrueba: "Competencias" | "Objetivos" | "360"): number => {
  switch (tipoPrueba) {
    case "Competencias":
      return 5; // Escala de 1 a 5
    case "Objetivos":
      return 100; // Escala porcentual 0-100
    case "360":
      return 5; // Escala de 1 a 5
    default:
      return 5;
  }
};

export const getTipoEscala = (tipoPrueba: "Competencias" | "Objetivos" | "360"): string => {
  switch (tipoPrueba) {
    case "Competencias":
      return "Escala 1-5 (1: Insuficiente, 2: Suficiente, 3: Regular, 4: Buena, 5: Excelente)";
    case "Objetivos":
      return "Escala 0-100% (Porcentaje de cumplimiento)";
    case "360":
      return "Escala 1-5 (1: Insuficiente, 2: Suficiente, 3: Regular, 4: Buena, 5: Excelente)";
    default:
      return "Sin definir";
  }
};

// Opciones de Puestos
export const puestosOptions = [
  { value: "puesto1", label: "Gerente General" },
  { value: "puesto2", label: "Director de Operaciones" },
  { value: "puesto3", label: "Supervisor de Área" },
  { value: "puesto4", label: "Coordinador" },
  { value: "puesto5", label: "Analista" },
  { value: "puesto6", label: "Asistente" },
];

// Opciones de Niveles
export const nivelesOptions = [
  { value: "gerencial", label: "Gerencial" },
  { value: "supervision", label: "Supervisión" },
  { value: "profesional", label: "Profesional" },
  { value: "operativo", label: "Operativo" },
  { value: "tecnico", label: "Técnico" },
];

