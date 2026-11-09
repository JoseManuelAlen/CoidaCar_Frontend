// Funciones para comunicarse con el servidor (backend en Render conectado a Supabase).

const URL_USUARIOS = 'https://coidacar-frmo.onrender.com/usuarios'

// Datos que se envían al registrar un usuario.
// De momento solo existen estas columnas en la base de datos.
export type NuevoUsuario = {
  nombre: string
  apellidos: string
  email: string
}

// Envía los datos del usuario en formato JSON.
// Si el servidor responde con un error, lanza una excepción.
export async function registrarUsuario(usuario: NuevoUsuario): Promise<void> {
  const respuesta = await fetch(URL_USUARIOS, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(usuario),
  })

  if (!respuesta.ok) {
    throw new Error(`Error del servidor: ${respuesta.status}`)
  }
}
