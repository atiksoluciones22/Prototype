import { notFound } from "next/navigation"
import DetallesPostulacion from "@/components/portal-candidato/detalles-postulacion"

// Simulación de obtención de datos de postulación
const getPostulacion = (id: string) => {
  // Datos de ejemplo para las postulaciones
  const postulacionesData = [
    {
      id: "5",
      vacante: "Gerente de Recursos Humanos",
      codigoVacante: "VAC-005",
      empresa: "Ho-Tech",
      sucursal: "Oficina Central",
      ubicacion: "Santo Domingo",
      departamento: "Recursos Humanos",
      modalidad: "Presencial",
      fechaPostulacion: "25/02/2025",
      fechaCierre: "05/04/2025",
      descripcion:
        "Buscamos un Gerente de Recursos Humanos para liderar los procesos de selección, capacitación y desarrollo del personal en nuestra cadena hotelera.",
      status: "Finalizada",
      resultado: "Seleccionado",
      fechaResultado: "10/03/2025",
      comentarios:
        "Excelente candidato con amplia experiencia en el sector hotelero. Se incorporará al equipo el 01/05/2025.",
      etapas: [
        {
          id: 1,
          nombre: "Aplicación recibida",
          fecha: "20/02/2025",
          estado: "completado",
          descripcion: "Tu aplicación ha sido recibida y está siendo procesada.",
        },
        {
          id: 2,
          nombre: "Revisión de CV",
          fecha: "28/02/2025",
          estado: "completado",
          descripcion: "Tu CV ha sido revisado por nuestro equipo de selección.",
        },
        {
          id: 3,
          nombre: "Prueba técnica",
          fecha: "05/03/2025",
          estado: "completado",
          descripcion: "Has completado la prueba técnica satisfactoriamente.",
        },
        {
          id: 4,
          nombre: "Entrevista",
          fecha: "08/03/2025",
          estado: "completado",
          descripcion: "Has participado en la entrevista con el equipo de selección.",
        },
        {
          id: 5,
          nombre: "Decisión final",
          fecha: "10/03/2025",
          estado: "completado",
          descripcion: "¡Felicidades! Has sido seleccionado para esta posición.",
        },
      ],
    },
    {
      id: "6",
      vacante: "Camarero Resort Exclusivo",
      codigoVacante: "VAC-006",
      empresa: "Ho-Tech",
      sucursal: "The Westin Puntacana",
      ubicacion: "Punta Cana",
      departamento: "Servicio",
      modalidad: "Presencial",
      fechaPostulacion: "20/02/2025",
      fechaCierre: "01/04/2025",
      descripcion:
        "Buscamos camarero con experiencia en restaurantes de alta categoría para nuestro hotel en Punta Cana.",
      status: "Rechazada",
      resultado: "No seleccionado",
      fechaResultado: "15/03/2025",
      comentarios:
        "Agradecemos su interés en nuestra vacante. En esta ocasión hemos seleccionado a otro candidato cuyo perfil se ajusta mejor a nuestras necesidades actuales.",
      etapas: [
        {
          id: 1,
          nombre: "Aplicación recibida",
          fecha: "20/02/2025",
          estado: "completado",
          descripcion: "Tu aplicación ha sido recibida y está siendo procesada.",
        },
        {
          id: 2,
          nombre: "Revisión de CV",
          fecha: "28/02/2025",
          estado: "completado",
          descripcion: "Tu CV ha sido revisado por nuestro equipo de selección.",
        },
        {
          id: 3,
          nombre: "Prueba técnica",
          fecha: "05/03/2025",
          estado: "completado",
          descripcion: "Has completado la prueba técnica satisfactoriamente.",
        },
        {
          id: 4,
          nombre: "Entrevista",
          fecha: "08/03/2025",
          estado: "completado",
          descripcion: "Has participado en la entrevista con el equipo de selección.",
        },
        {
          id: 5,
          nombre: "Decisión final",
          fecha: "15/03/2025",
          estado: "completado",
          descripcion: "Lamentablemente, no has sido seleccionado para esta posición.",
        },
      ],
    },
  ]

  const postulacion = postulacionesData.find((p) => p.id === id)
  if (!postulacion) return null
  return postulacion
}

export default function DetallesPostulacionPage({ params }: { params: { id: string } }) {
  const postulacion = getPostulacion(params.id)

  if (!postulacion) {
    notFound()
  }

  return <DetallesPostulacion postulacion={postulacion} />
}
