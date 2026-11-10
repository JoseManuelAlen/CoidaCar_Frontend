// Funciones para gestionar la sesión del usuario en el navegador.
// El servidor comprueba el email y la contraseña (ver api.ts);
// aquí solo se recuerda que hay una sesión iniciada, usando localStorage.

const CLAVE_SESION = 'coidacar-sesion'

// Guarda la sesión con el email del usuario que ha entrado.
export function guardarSesion(email: string) {
  localStorage.setItem(CLAVE_SESION, email)
}

export function cerrarSesion() {
  localStorage.removeItem(CLAVE_SESION)
}

export function haySesion(): boolean {
  return localStorage.getItem(CLAVE_SESION) !== null
}
