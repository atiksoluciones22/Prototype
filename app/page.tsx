import { redirect } from "next/navigation"

export default function Home() {
  // Agregar un comentario para explicar la redirección
  // Esta redirección envía al usuario a la página de solicitudes al cargar la ruta principal
  redirect("/solicitudes")
}
