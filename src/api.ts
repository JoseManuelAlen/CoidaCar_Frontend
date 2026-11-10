// Funciones para comunicarse con el servidor (backend en Render conectado a Supabase).

const URL_REGISTRO = 'https://coidacar-frmo.onrender.com/auth/registro'

// Datos que se envían al registrar un usuario (columnas de la base de datos).
export type NuevoUsuario = {
  nombre: string
  apellidos: string
  email: string
  password: string
}

// Envía los datos del usuario en formato JSON.
// Si el servidor responde con un error, lanza una excepción.
export async function registrarUsuario(usuario: NuevoUsuario): Promise<void> {
  const respuesta = await fetch(URL_REGISTRO, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(usuario),
  })

  if (!respuesta.ok) {
    throw new Error(`Error del servidor: ${respuesta.status}`)
  }
}
