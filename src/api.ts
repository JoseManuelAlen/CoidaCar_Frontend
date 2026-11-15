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
  numeroBastidor: string
  marca: string
  modelo: string
  version: string
  tipoVehiculo: string
  tipoCombustible: string
  fechaMatriculacion: string // formato AAAA-MM-DD, el que da el campo de fecha
  kilometrajeActual: number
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
export async function modificarVehiculo(id: string, vehiculo: NuevoVehiculo): Promise<void> {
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
