// Funciones para gestionar la sesión del usuario en el navegador.
// El servidor comprueba el email y la contraseña (ver api.ts) y devuelve un token;
// aquí se guardan el email y ese token en localStorage.

const CLAVE_SESION = 'coidacar-sesion'
const CLAVE_TOKEN = 'coidacar-token'

// Guarda la sesión con el email del usuario y el token que dio el servidor.
// El token puede faltar (acceso de prueba en local), y entonces no se guarda.
export function guardarSesion(email: string, token?: string) {
  localStorage.setItem(CLAVE_SESION, email)
  if (token) {
    localStorage.setItem(CLAVE_TOKEN, token)
  }
}

// Devuelve el token guardado, o una cadena vacía si no hay.
export function obtenerToken(): string {
  return localStorage.getItem(CLAVE_TOKEN) ?? ''
}

export function cerrarSesion() {
  localStorage.removeItem(CLAVE_SESION)
  localStorage.removeItem(CLAVE_TOKEN)
}

export function haySesion(): boolean {
  return localStorage.getItem(CLAVE_SESION) !== null
}
