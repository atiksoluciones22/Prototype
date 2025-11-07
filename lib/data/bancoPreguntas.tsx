// Banco de Preguntas vinculadas a C/O/T

export interface BancoPregunta {
  id: string;
  titulo: string; // RF-C-200
  descripcion?: string; // RF-C-200 Opcional
  vinculoTipo: "Competencia" | "Objetivo" | "Componente"; // RF-C-200
  vinculoId: string; // ID de la Competencia/Objetivo/Tema
  vinculoNombre: string; // Nombre de la Competencia/Objetivo/Tema
  escalaNumerica: number; // RF-C-201: Escala 1-5 (Likert)
  activo: boolean;
  fechaCreacion: string;
  fechaModificacion?: string;
  creadoPor?: string;
}

// Banco de Preguntas
export const bancoPreguntas: BancoPregunta[] = [
  {
    id: "001",
    titulo: "Demuestra capacidad para tomar decisiones estratégicas que benefician al equipo",
    descripcion: "Evalúa la habilidad de liderazgo en la toma de decisiones",
    vinculoTipo: "Competencia",
    vinculoId: "001",
    vinculoNombre: "Liderazgo",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-15",
    creadoPor: "Admin",
  },
  {
    id: "002",
    titulo: "Se comunica de manera clara y efectiva con el equipo",
    descripcion: "Evaluación de habilidades de comunicación",
    vinculoTipo: "Competencia",
    vinculoId: "002",
    vinculoNombre: "Comunicación Efectiva",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-15",
    creadoPor: "Admin",
  },
  {
    id: "003",
    titulo: "Colabora activamente con otros miembros del equipo",
    descripcion: "Evalúa la disposición para trabajar en equipo",
    vinculoTipo: "Competencia",
    vinculoId: "003",
    vinculoNombre: "Trabajo en Equipo",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-15",
    creadoPor: "Admin",
  },
  {
    id: "004",
    titulo: "Prioriza las necesidades de los clientes en sus decisiones",
    descripcion: "Evaluación de orientación al cliente",
    vinculoTipo: "Competencia",
    vinculoId: "004",
    vinculoNombre: "Orientación al Cliente",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-15",
    creadoPor: "Admin",
  },
  {
    id: "005",
    titulo: "Identifica y resuelve problemas de manera eficiente",
    descripcion: "Evalúa capacidad de resolución de problemas",
    vinculoTipo: "Competencia",
    vinculoId: "005",
    vinculoNombre: "Resolución de Problemas",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-16",
    creadoPor: "Admin",
  },
  {
    id: "006",
    titulo: "¿Cuál fue el porcentaje de cumplimiento del objetivo de ventas?",
    descripcion: "Medición del objetivo de incrementar ventas",
    vinculoTipo: "Objetivo",
    vinculoId: "001",
    vinculoNombre: "Incrementar Ventas",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-17",
    creadoPor: "Admin",
  },
  {
    id: "007",
    titulo: "¿Cuál fue el nivel de satisfacción del cliente obtenido?",
    descripcion: "Medición de satisfacción del cliente",
    vinculoTipo: "Objetivo",
    vinculoId: "002",
    vinculoNombre: "Mejorar Satisfacción del Cliente",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-17",
    creadoPor: "Admin",
  },
  {
    id: "008",
    titulo: "Maneja conflictos de manera constructiva",
    descripcion: "Evaluación de gestión de conflictos",
    vinculoTipo: "Componente",
    vinculoId: "001",
    vinculoNombre: "Gestión de Conflictos",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-18",
    creadoPor: "Admin",
  },
  {
    id: "009",
    titulo: "Demuestra efectividad en el cumplimiento de sus responsabilidades",
    descripcion: "Evalúa la productividad y desempeño laboral",
    vinculoTipo: "Componente",
    vinculoId: "003",
    vinculoNombre: "Desempeño y Productividad",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-18",
    creadoPor: "Admin",
  },
  {
    id: "010",
    titulo: "Coordina y desarrolla equipos de trabajo de manera eficiente",
    descripcion: "Evaluación de habilidades de liderazgo y gestión de equipos",
    vinculoTipo: "Componente",
    vinculoId: "004",
    vinculoNombre: "Gestión de Equipos",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-18",
    creadoPor: "Admin",
  },
  {
    id: "011",
    titulo: "Mantiene buenas relaciones interpersonales con diferentes públicos",
    descripcion: "Evalúa la capacidad de comunicación y relación interpersonal",
    vinculoTipo: "Componente",
    vinculoId: "002",
    vinculoNombre: "Habilidades Interpersonales",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-18",
    creadoPor: "Admin",
  },
  {
    id: "012",
    titulo: "Muestra eficiencia en la organización y priorización de tareas",
    descripcion: "Evaluación de habilidades de gestión del tiempo",
    vinculoTipo: "Componente",
    vinculoId: "003",
    vinculoNombre: "Desempeño y Productividad",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-18",
    creadoPor: "Admin",
  },
  {
    id: "013",
    titulo: "Facilita la comunicación efectiva entre miembros del equipo",
    descripcion: "Evalúa la capacidad para promover la comunicación en el equipo",
    vinculoTipo: "Componente",
    vinculoId: "004",
    vinculoNombre: "Gestión de Equipos",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-18",
    creadoPor: "Admin",
  },
  // Preguntas adicionales para Evaluación 360 (Componente)
  {
    id: "014",
    titulo: "Demuestra capacidad para adaptarse a cambios y situaciones nuevas",
    descripcion: "Evaluación de flexibilidad y adaptabilidad",
    vinculoTipo: "Componente",
    vinculoId: "001",
    vinculoNombre: "Adaptabilidad",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-19",
    creadoPor: "Admin",
  },
  {
    id: "015",
    titulo: "Muestra iniciativa y proactividad en sus responsabilidades",
    descripcion: "Evalúa la capacidad de tomar iniciativa",
    vinculoTipo: "Componente",
    vinculoId: "003",
    vinculoNombre: "Iniciativa",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-19",
    creadoPor: "Admin",
  },
  {
    id: "016",
    titulo: "Actúa con integridad y ética en todas sus acciones",
    descripcion: "Evaluación de valores éticos y honestidad",
    vinculoTipo: "Componente",
    vinculoId: "002",
    vinculoNombre: "Integridad",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-19",
    creadoPor: "Admin",
  },
  {
    id: "017",
    titulo: "Mantiene un ambiente de trabajo positivo y colaborativo",
    descripcion: "Evalúa la contribución al clima laboral",
    vinculoTipo: "Componente",
    vinculoId: "004",
    vinculoNombre: "Ambiente Laboral",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-19",
    creadoPor: "Admin",
  },
  {
    id: "018",
    titulo: "Demuestra compromiso con los objetivos organizacionales",
    descripcion: "Evaluación de compromiso y lealtad",
    vinculoTipo: "Componente",
    vinculoId: "001",
    vinculoNombre: "Compromiso",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-19",
    creadoPor: "Admin",
  },
  {
    id: "019",
    titulo: "Muestra capacidad para aprender continuamente y mejorar",
    descripcion: "Evalúa la disposición al aprendizaje",
    vinculoTipo: "Componente",
    vinculoId: "003",
    vinculoNombre: "Aprendizaje Continuo",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-19",
    creadoPor: "Admin",
  },
  {
    id: "020",
    titulo: "Maneja el estrés y la presión de manera efectiva",
    descripcion: "Evaluación de resistencia al estrés",
    vinculoTipo: "Componente",
    vinculoId: "002",
    vinculoNombre: "Resistencia al Estrés",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-19",
    creadoPor: "Admin",
  },
  {
    id: "021",
    titulo: "Contribuye al desarrollo y crecimiento de otros miembros del equipo",
    descripcion: "Evalúa la capacidad de mentoring y desarrollo de otros",
    vinculoTipo: "Componente",
    vinculoId: "004",
    vinculoNombre: "Desarrollo de Otros",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-19",
    creadoPor: "Admin",
  },
  {
    id: "022",
    titulo: "Muestra creatividad e innovación en la resolución de problemas",
    descripcion: "Evaluación de pensamiento creativo e innovador",
    vinculoTipo: "Componente",
    vinculoId: "001",
    vinculoNombre: "Creatividad",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-19",
    creadoPor: "Admin",
  },
  {
    id: "023",
    titulo: "Gestiona recursos de manera eficiente y responsable",
    descripcion: "Evalúa la capacidad de gestión de recursos",
    vinculoTipo: "Componente",
    vinculoId: "003",
    vinculoNombre: "Gestión de Recursos",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-19",
    creadoPor: "Admin",
  },
  // Preguntas adicionales para Competencias
  {
    id: "024",
    titulo: "Demuestra habilidades técnicas sólidas en su área de trabajo",
    descripcion: "Evaluación de competencias técnicas",
    vinculoTipo: "Competencia",
    vinculoId: "006",
    vinculoNombre: "Competencia Técnica",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-20",
    creadoPor: "Admin",
  },
  {
    id: "025",
    titulo: "Planifica y organiza su trabajo de manera efectiva",
    descripcion: "Evalúa habilidades de planificación",
    vinculoTipo: "Competencia",
    vinculoId: "007",
    vinculoNombre: "Planificación",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-20",
    creadoPor: "Admin",
  },
  {
    id: "026",
    titulo: "Muestra capacidad de análisis y pensamiento crítico",
    descripcion: "Evaluación de habilidades analíticas",
    vinculoTipo: "Competencia",
    vinculoId: "008",
    vinculoNombre: "Análisis",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-20",
    creadoPor: "Admin",
  },
  // Preguntas adicionales para Objetivos
  {
    id: "027",
    titulo: "¿Cuál fue el porcentaje de cumplimiento del objetivo de reducción de costos?",
    descripcion: "Medición del objetivo de optimización de costos",
    vinculoTipo: "Objetivo",
    vinculoId: "003",
    vinculoNombre: "Reducir Costos",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-21",
    creadoPor: "Admin",
  },
  {
    id: "028",
    titulo: "¿Cuál fue el nivel de cumplimiento del objetivo de mejora de procesos?",
    descripcion: "Medición de mejora continua",
    vinculoTipo: "Objetivo",
    vinculoId: "004",
    vinculoNombre: "Mejorar Procesos",
    escalaNumerica: 5,
    activo: true,
    fechaCreacion: "2024-03-21",
    creadoPor: "Admin",
  },
];

// RF-C-202: Función para validar límite de 10 preguntas por competencia
export const validarLimitePreguntas = (
  vinculoId: string,
  preguntasActuales: BancoPregunta[]
): boolean => {
  const count = preguntasActuales.filter((p) => p.vinculoId === vinculoId).length;
  return count < 10;
};

// Función para obtener preguntas por tipo de vínculo
export const getPreguntasPorVinculo = (
  vinculoId: string,
  tipo: "Competencia" | "Objetivo" | "Tema",
  preguntas: BancoPregunta[]
): BancoPregunta[] => {
  return preguntas.filter(
    (p) => p.vinculoId === vinculoId && p.vinculoTipo === tipo && p.activo
  );
};

// Función para contar preguntas por competencia
export const contarPreguntasPorCompetencia = (
  competenciaId: string,
  preguntas: BancoPregunta[]
): number => {
  return preguntas.filter(
    (p) => p.vinculoId === competenciaId && p.vinculoTipo === "Competencia"
  ).length;
};

