import { useEffect, useState } from 'react'
import { Navigate, Outlet, useNavigate } from 'react-router'
import { obtenerVehiculos, type Vehiculo } from '../api'
import { haySesion } from '../sesion'
import './PrincipalPage.css'

// Lo que la página principal comparte con cada vista (se lee con useOutletContext)
export type ContextoPrincipal = {
  // Vehículos del usuario, ya cargados del servidor
  vehiculos: Vehiculo[]
  // Vuelve a pedir los vehículos (tras guardar algo que los cambia)
  recargarVehiculos: () => void
  // Quita un vehículo de la lista sin volver a pedirla (tras eliminarlo)
  quitarVehiculo: (idCoche: string) => void
  // Cambia un vehículo de la lista por su versión nueva, sin volver a pedirla
  // (tras cambiar la última ITV desde la ficha; así no se cierra la pestaña abierta)
  actualizarVehiculo: (vehiculo: Vehiculo) => void
}

// Página principal: el libro de revisiones del usuario.
// Pide los vehículos al servidor una sola vez y, cuando han llegado,
// <Outlet /> carga la vista de la acción que toca según la dirección
// («Mi garaje», añadir vehículo, editar un mantenimiento...). Ver App.tsx.
function PrincipalPage() {
  const navigate = useNavigate()
  const [vehiculos, setVehiculos] = useState<Vehiculo[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(false)
  // Número de intento: al subir en 1 se vuelven a pedir los vehículos
  const [intento, setIntento] = useState(0)

  // Al abrir la página (y en cada recarga) pedimos los vehículos al servidor.
  // "cargando" ya empieza en true, así que no hace falta cambiarlo aquí.
  useEffect(() => {
    if (!haySesion()) {
      return
    }
    obtenerVehiculos()
      .then((lista) => setVehiculos(lista))
      .catch((excepcion) => {
        console.error(excepcion)
        setError(true)
      })
      .finally(() => setCargando(false))
  }, [intento])

  // Muestra otra vez "cargando" y pide los vehículos de nuevo.
  // La usan el botón «Reintentar» y las vistas tras guardar cambios.
  function recargarVehiculos() {
    setCargando(true)
    setError(false)
    setIntento(intento + 1)
  }

  function quitarVehiculo(idCoche: string) {
    setVehiculos(vehiculos.filter((vehiculo) => vehiculo.idCoche !== idCoche))
  }

  function actualizarVehiculo(nuevo: Vehiculo) {
    setVehiculos(
      vehiculos.map((vehiculo) => (vehiculo.idCoche === nuevo.idCoche ? nuevo : vehiculo)),
    )
  }

  // Si no hay sesión iniciada, volvemos al login
  if (!haySesion()) {
    return <Navigate to="/" replace />
  }

  // Con los vehículos ya cargados, se muestra la vista de la acción
  if (!cargando && !error) {
    const contexto: ContextoPrincipal = {
      vehiculos,
      recargarVehiculos,
      quitarVehiculo,
      actualizarVehiculo,
    }
    return (
      <main className="garaje">
        <Outlet context={contexto} />
      </main>
    )
  }

  // Mientras llegan los vehículos (o si ha fallado la carga), la cabecera de «Mi garaje»
  return (
    <main className="garaje">
      <div className="garaje-cabecera">
        <div>
          <h1 className="garaje-titulo">Mi garaje</h1>
          <p className="garaje-subtitulo">Tus vehículos, cada uno con su hoja de mantenimiento.</p>
        </div>
        <button
          className="boton boton-principal garaje-boton"
          type="button"
          onClick={() => navigate('/garaje/nuevo-vehiculo')}
        >
          Añadir vehículo
        </button>
      </div>

      {/* Mientras llega la respuesta. El servidor gratuito puede tardar en despertar. */}
      {cargando && (
        <div className="garaje-estado garaje-estado-cargando" role="status">
          <div>
            <p className="garaje-estado-titulo">Abriendo tu libro...</p>
            <p className="garaje-estado-texto">
              La primera vez puede tardar unos segundos mientras el servidor arranca.
            </p>
          </div>
          {/* Las líneas de la hoja se van trazando mientras se espera */}
          <div className="garaje-cargando" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      )}

      {/* Si la carga ha fallado: explicación y botón para volver a intentarlo */}
      {!cargando && error && (
        <div className="garaje-estado garaje-estado-error" role="alert">
          <div>
            <p className="garaje-estado-titulo">No hemos podido cargar tus vehículos</p>
            <p className="garaje-estado-texto">
              Puede que no haya conexión o que el servidor no responda. Tus datos siguen guardados.
            </p>
          </div>
          <button className="boton boton-principal" type="button" onClick={recargarVehiculos}>
            Reintentar
          </button>
        </div>
      )}
    </main>
  )
}

export default PrincipalPage
