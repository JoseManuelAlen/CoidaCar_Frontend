// Funciones para mostrar fechas, kilómetros y precios en formato español.
// Las usan la ficha del vehículo y la tabla de mantenimientos.

// Kilómetros con punto de miles siempre (8.400 y no 8400)
const formatoKm = new Intl.NumberFormat('es-ES', { useGrouping: 'always' })

export function formatearKm(km: number) {
  return `${formatoKm.format(km)} km`
}

// Precio en euros con dos decimales: 120,50 €
const formatoPrecio = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })

export function formatearPrecio(precio: number) {
  return formatoPrecio.format(precio)
}

// Convierte "2019-03-01" en "1 mar 2019"
export function formatearFecha(texto: string) {
  const fecha = new Date(`${texto}T00:00:00`)
  if (Number.isNaN(fecha.getTime())) {
    return texto
  }
  return fecha.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })
}

// Fecha de hoy en formato AAAA-MM-DD (el que usan los campos de fecha y el servidor).
// Sirve para no dejar elegir fechas futuras y para comparar fechas como texto.
export function hoy() {
  const fecha = new Date()
  const mes = String(fecha.getMonth() + 1).padStart(2, '0')
  const dia = String(fecha.getDate()).padStart(2, '0')
  return `${fecha.getFullYear()}-${mes}-${dia}`
}
