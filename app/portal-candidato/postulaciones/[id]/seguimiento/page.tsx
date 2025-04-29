import SeguimientoPostulacion from "@/components/portal-candidato/seguimiento-postulacion"

export default function SeguimientoPostulacionPage({ params }: { params: { id: string } }) {
  // Datos de ejemplo - en una aplicación real, estos datos vendrían de una API
  const etapasPostulacion = [
    {
      id: 1,
      nombre: "Aplicación recibida",
      fecha: "15/03/2025",
      descripcion: "Tu aplicación ha sido recibida y está siendo procesada.",
      estado: "completado" as const,
      icono: "documento" as const,
    },
    {
      id: 2,
      nombre: "Revisión de CV",
      fecha: "18/03/2025",
      descripcion: "Tu CV ha sido revisado por nuestro equipo de selección.",
      estado: "completado" as const,
      icono: "usuario" as const,
    },
    {
      id: 3,
      nombre: "Prueba técnica",
      fecha: "25/03/2025",
      descripcion: "Si tu perfil es seleccionado, pasarás a la etapa de prueba técnica.",
      estado: params.id === "5" ? ("actual" as const) : ("pendiente" as const),
      icono: "prueba" as const,
      estimacion: "1-2 semanas",
    },
    {
      id: 4,
      nombre: "Entrevista",
      fecha: "Por determinar",
      descripcion: "Si superas la prueba técnica, serás convocado a una entrevista.",
      estado: "pendiente" as const,
      icono: "entrevista" as const,
    },
    {
      id: 5,
      nombre: "Decisión final",
      fecha: "Por determinar",
      descripcion: "Tras completar todas las etapas, se tomará una decisión final.",
      estado: "pendiente" as const,
      icono: "decision" as const,
    },
  ]

  // Para la postulación 6, mostramos un resultado (rechazado)
  const resultado = params.id === "6" ? ("rechazado" as const) : null

  // Datos de ejemplo para los detalles de la oferta
  const detallesOferta = {
    vacante: "Gerente de Recursos Humanos",
    empresa: "Ho-Tech",
    ubicacion: "Santo Domingo",
    departamento: "Recursos Humanos",
    modalidad: "Presencial",
    fechaPublicacion: "25/02/2025",
    fechaCierre: "05/04/2025",
    fechaPostulacion: "05/03/2025",
    salario: "RD$ 80,000 - 100,000",
    descripcion:
      "Buscamos un Gerente de Recursos Humanos para liderar los procesos de selección, capacitación y desarrollo del personal en nuestra cadena hotelera.",
    requisitos: [
      "Experiencia mínima de 5 años en posiciones similares",
      "Licenciatura en Psicología, Administración de Empresas o afines",
      "Maestría en Recursos Humanos (deseable)",
      "Dominio del inglés (nivel avanzado)",
      "Conocimientos de legislación laboral dominicana",
      "Experiencia en el sector hotelero (deseable)",
    ],
    responsabilidades: [
      "Dirigir y supervisar los procesos de reclutamiento y selección",
      "Desarrollar e implementar políticas y procedimientos de RRHH",
      "Gestionar el proceso de evaluación de desempeño",
      "Coordinar programas de capacitación y desarrollo",
      "Administrar la nómina y beneficios del personal",
      "Asegurar el cumplimiento de las leyes laborales",
    ],
    beneficios: [
      "Salario competitivo",
      "Seguro médico complementario",
      "Bonificaciones por desempeño",
      "Oportunidades de crecimiento profesional",
      "Descuentos en servicios del hotel",
      "Programa de bienestar corporativo",
    ],
  }

  return (
    <SeguimientoPostulacion
      postulacionId={params.id}
      etapas={etapasPostulacion}
      resultado={resultado}
      detallesOferta={detallesOferta}
    />
  )
}
