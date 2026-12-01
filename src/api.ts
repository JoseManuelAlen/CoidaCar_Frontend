// Funciones para comunicarse con el servidor (backend en Render conectado a Supabase).

import { obtenerToken } from './sesion'

const URL_REGISTRO = 'https://coidacar-frmo.onrender.com/auth/registro'
const URL_LOGIN = 'https://coidacar-frmo.onrender.com/auth/login'
const URL_COCHES = 'https://coidacar-frmo.onrender.com/coches'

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
// Si son correctos, el servidor responde con un token (algo como { "token": "eyJ..." })
// que hay que enviar después en las peticiones protegidas, como añadir un vehículo.
// Devuelve el token, o null si el servidor rechaza los datos.
// Si no se puede contactar con el servidor, fetch lanza una excepción.
export async function iniciarSesionServidor(credenciales: Credenciales): Promise<string | null> {
  const respuesta = await fetch(URL_LOGIN, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credenciales),
  })

  if (!respuesta.ok) {
    return null
  }

  const datos = await respuesta.json()
  return datos.token
}

// Datos que se envían al añadir un vehículo.
export type NuevoVehiculo = {
  matricula: string
  marca: string
  modelo: string
  version: string
  tipoVehiculo: string
  tipoCombustible: string
  fechaMatriculacion: string // formato AAAA-MM-DD, el que da el campo de fecha. Obligatoria y no futura
  kilometrajeActual: number
  // Última ITV que pasó (AAAA-MM-DD). null = nunca la ha pasado.
  // No puede ser futura ni anterior a la matriculación (si no, el servidor responde 400).
  fechaItv: string | null
}

// Envía los datos del vehículo en formato JSON.
// Esta ruta está protegida: hay que mandar el token del login en la cabecera
// Authorization; sin él, el servidor responde 401 (Unauthorized).
// Si el servidor responde con un error, lanza una excepción.
export async function anadirVehiculo(vehiculo: NuevoVehiculo): Promise<void> {
  const respuesta = await fetch(URL_COCHES, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${obtenerToken()}`,
    },
    body: JSON.stringify(vehiculo),
  })

  if (!respuesta.ok) {
    throw new Error(`Error del servidor: ${respuesta.status}`)
  }
}

// Vehículo tal como lo devuelve el servidor: los mismos datos que se envían al añadirlo
// y, además, el identificador que le asigna la base de datos.
export type Vehiculo = NuevoVehiculo & {
  idCoche: string
  // Próxima ITV (AAAA-MM-DD), calculada por el servidor. Si ya pasó, la ITV está caducada.
  // null = no hay reglas de ITV para ese tipo de vehículo.
  fechaCaducidadItv: string | null
}

// Pide al servidor los vehículos del usuario que ha iniciado sesión.
// El servidor sabe de qué usuario se trata gracias al token.
// Si el servidor responde con un error, lanza una excepción.
export async function obtenerVehiculos(): Promise<Vehiculo[]> {
  const respuesta = await fetch(URL_COCHES, {
    headers: { Authorization: `Bearer ${obtenerToken()}` },
  })

  if (!respuesta.ok) {
    throw new Error(`Error del servidor: ${respuesta.status}`)
  }

  return respuesta.json()
}

// Guarda los cambios de un vehículo del usuario a partir de su identificador.
// Se envían todos los datos del formulario, igual que al añadirlo.
// Si el servidor responde con un error, lanza una excepción.
// Devuelve el vehículo ya guardado (con la próxima ITV recalculada por el servidor).
export async function modificarVehiculo(id: string, vehiculo: NuevoVehiculo): Promise<Vehiculo> {
  const respuesta = await fetch(`${URL_COCHES}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${obtenerToken()}`,
    },
    body: JSON.stringify(vehiculo),
  })

  if (!respuesta.ok) {
    throw new Error(`Error del servidor: ${respuesta.status}`)
  }
  return respuesta.json()
}

// ---------- Mantenimientos de un vehículo ----------

// Dónde se hizo el mantenimiento (el servidor solo admite estos dos valores)
export type LugarMantenimiento = 'CASA' | 'TALLER'

// Datos que se envían al añadir un mantenimiento.
// Los que llevan "| null" son opcionales: se envía null si no se rellenan.
export type NuevoMantenimiento = {
  titulo: string // texto corto: "Cambio de aceite" (máximo 100 caracteres)
  descripcion: string | null // texto libre: marca, referencia, taller, notas...
  fecha: string // formato AAAA-MM-DD; no puede ser una fecha futura
  kilometraje: number | null // km del coche ese día; obligatorio si se indica intervaloKm
  precio: number | null
  lugar: LugarMantenimiento
  intervaloKm: number | null // cada cuántos km toca repetirlo
  intervaloMeses: number | null // cada cuántos meses toca repetirlo
}

// Mantenimiento tal como lo devuelve el servidor: los datos enviados, su identificador
// y cuándo toca el siguiente (el servidor lo calcula a partir de los intervalos).
export type Mantenimiento = NuevoMantenimiento & {
  idMantenimiento: string
  idCoche: string
  kmProximo: number | null
  fechaProxima: string | null
}

// Dirección de los mantenimientos de un vehículo: /coches/{idCoche}/mantenimientos
function urlMantenimientos(idCoche: string) {
  return `${URL_COCHES}/${idCoche}/mantenimientos`
}

// Pide los mantenimientos de un vehículo, del más reciente al más antiguo.
// Si el servidor responde con un error, lanza una excepción.
export async function obtenerMantenimientos(idCoche: string): Promise<Mantenimiento[]> {
  const respuesta = await fetch(urlMantenimientos(idCoche), {
    headers: { Authorization: `Bearer ${obtenerToken()}` },
  })

  if (!respuesta.ok) {
    throw new Error(`Error del servidor: ${respuesta.status}`)
  }

  return respuesta.json()
}

// Añade un mantenimiento a un vehículo.
// Si los km del mantenimiento son más que los del vehículo, el servidor
// actualiza también los km del vehículo; aquí no hay que hacer nada más.
// Si el servidor responde con un error, lanza una excepción.
export async function anadirMantenimiento(
  idCoche: string,
  mantenimiento: NuevoMantenimiento,
): Promise<void> {
  const respuesta = await fetch(urlMantenimientos(idCoche), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${obtenerToken()}`,
    },
    body: JSON.stringify(mantenimiento),
  })

  if (!respuesta.ok) {
    throw new Error(`Error del servidor: ${respuesta.status}`)
  }
}

// Pide un solo mantenimiento (para rellenar el formulario de editar).
// Si el servidor responde con un error (por ejemplo 404 si no existe), lanza una excepción.
export async function obtenerMantenimiento(
  idCoche: string,
  idMantenimiento: string,
): Promise<Mantenimiento> {
  const respuesta = await fetch(`${urlMantenimientos(idCoche)}/${idMantenimiento}`, {
    headers: { Authorization: `Bearer ${obtenerToken()}` },
  })

  if (!respuesta.ok) {
    throw new Error(`Error del servidor: ${respuesta.status}`)
  }

  return respuesta.json()
}

// Guarda los cambios de un mantenimiento. Se envían todos los datos, igual que al añadirlo
// (el servidor reemplaza todos los campos). También puede subir los km del coche.
// Si el servidor responde con un error, lanza una excepción.
export async function modificarMantenimiento(
  idCoche: string,
  idMantenimiento: string,
  mantenimiento: NuevoMantenimiento,
): Promise<void> {
  const respuesta = await fetch(`${urlMantenimientos(idCoche)}/${idMantenimiento}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${obtenerToken()}`,
    },
    body: JSON.stringify(mantenimiento),
  })

  if (!respuesta.ok) {
    throw new Error(`Error del servidor: ${respuesta.status}`)
  }
}

// Elimina un mantenimiento. El servidor responde 204 (sin contenido).
// Ojo: los km del coche no bajan aunque el mantenimiento borrado fuera el que los subió.
// Si el servidor responde con un error, lanza una excepción.
export async function eliminarMantenimiento(
  idCoche: string,
  idMantenimiento: string,
): Promise<void> {
  const respuesta = await fetch(`${urlMantenimientos(idCoche)}/${idMantenimiento}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${obtenerToken()}` },
  })

  if (!respuesta.ok) {
    throw new Error(`Error del servidor: ${respuesta.status}`)
  }
}

// Elimina un vehículo del usuario a partir de su identificador.
// Si el servidor responde con un error, lanza una excepción.
export async function eliminarVehiculo(id: string): Promise<void> {
  const respuesta = await fetch(`${URL_COCHES}/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${obtenerToken()}` },
  })

  if (!respuesta.ok) {
    throw new Error(`Error del servidor: ${respuesta.status}`)
  }
}

// ---------- Contacto ----------

// Datos del formulario de contacto.
export type MensajeContacto = {
  nombre: string
  apellidos: string
  email: string
  asunto: string
  mensaje: string
}

// El servidor todavía no sabe enviar correos y aún no hay dirección de destino.
// Mientras sea false, el formulario de contacto avisa de que el envío no está disponible
// y no llama a enviarContacto. Cuando el servidor tenga la ruta, se cambia a true
// (y se comprueba que URL_CONTACTO y los datos coinciden con lo que espera).
export const CONTACTO_DISPONIBLE = false

// Ruta prevista (todavía no existe en el servidor)
const URL_CONTACTO = 'https://coidacar-frmo.onrender.com/contacto'

// Envía el mensaje de contacto en formato JSON. No necesita sesión.
// Si el servidor responde con un error, lanza una excepción.
export async function enviarContacto(mensaje: MensajeContacto): Promise<void> {
  const respuesta = await fetch(URL_CONTACTO, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(mensaje),
  })

  if (!respuesta.ok) {
    throw new Error(`Error del servidor: ${respuesta.status}`)
  }
}
