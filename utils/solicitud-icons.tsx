import {
  Umbrella,
  Calendar,
  Stethoscope,
  Clock,
  AlarmClock,
  MoveHorizontal,
  Coins,
  BanknoteIcon,
  Mail,
  Tag,
  Home,
  User,
  FileText,
  Briefcase,
} from "lucide-react"

// Objeto centralizado con los íconos para cada tipo de solicitud
export const solicitudIcons = {
  // Tipos principales
  vacaciones: Umbrella,
  permiso: Calendar,
  licencia: Stethoscope,
  suspension: Clock,
  "cambio-horario": AlarmClock,
  "cambio-posicion": MoveHorizontal,
  "cambio-propina": Coins,
  "cambio-salario": BanknoteIcon,
  cartas: Mail,
  uniforme: Tag,
  alojamiento: Home,
  actualizacion: User,
  otros: User,

  // Alias para compatibilidad con nombres existentes
  Vacaciones: Umbrella,
  Permiso: Calendar,
  "Licencia Médica": Stethoscope,
  Suspensión: Clock,
  "Cambio de Horario": AlarmClock,
  "Cambio de Posición": MoveHorizontal,
  "Cambio de Propina": Coins,
  "Cambio de Salario": BanknoteIcon,
  Cartas: Mail,
  Uniforme: Tag,
  "Cambio de Alojamiento": Home,
  Otros: User,
  Ausencias: Calendar,
  "Cambio Alojamiento": Home,
  Amonestación: FileText,
  Salida: Calendar,
  Transferencia: MoveHorizontal,
  "Acción de alta": Briefcase,
  Uniformes: Tag,
}

// Función para obtener el ícono según el tipo de solicitud
export const getSolicitudIcon = (tipo: string) => {
  // Normalizar el tipo (convertir a minúsculas y quitar espacios)
  const normalizedTipo = tipo.toLowerCase().replace(/\s+/g, "-")

  // Intentar obtener el ícono del tipo normalizado
  if (solicitudIcons[normalizedTipo]) {
    return solicitudIcons[normalizedTipo]
  }

  // Si no se encuentra, intentar con el tipo original
  if (solicitudIcons[tipo]) {
    return solicitudIcons[tipo]
  }

  // Si no se encuentra ningún ícono, devolver un ícono predeterminado
  return FileText
}
