// Funciones para comunicarse con el servidor (backend en Render conectado a Supabase).

const URL_REGISTRO = 'https://coidacar-frmo.onrender.com/auth/registro'
const URL_LOGIN = 'https://coidacar-frmo.onrender.com/auth/login'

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

// Datos que se envían para iniciar sesión.
export type Credenciales = {
  email: string
  password: string
}

// Envía el email y la contraseña al servidor.
// Devuelve true si son correctos y false si el servidor los rechaza.
// Si no se puede contactar con el servidor, fetch lanza una excepción.
export async function iniciarSesionServidor(credenciales: Credenciales): Promise<boolean> {
  const respuesta = await fetch(URL_LOGIN, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credenciales),
  })

  return respuesta.ok
}
