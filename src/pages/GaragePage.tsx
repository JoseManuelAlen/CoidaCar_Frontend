import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { eliminarVehiculo, obtenerVehiculos, type Vehiculo } from '../api'
import { haySesion } from '../sesion'
import './GaragePage.css'

// Página "Mi garaje": se muestra después de iniciar sesión.
// Pide al servidor los vehículos del usuario y los muestra en tarjetas.
function GaragePage() {
  const navigate = useNavigate()
  const [vehiculos, setVehiculos] = useState<Vehiculo[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(false)

  // Al abrir la página, pedimos los vehículos al servidor (una sola vez)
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
  }, [])

  // Pide confirmación y, si se acepta, borra el vehículo en el servidor
  // y lo quita de la lista que se ve en pantalla.
  async function borrarVehiculo(vehiculo: Vehiculo) {
    const confirmado = window.confirm(
      `¿Seguro que quieres eliminar ${vehiculo.marca} ${vehiculo.modelo} (${vehiculo.matricula})?`,
    )
    if (!confirmado) {
      return
    }

    try {
      await eliminarVehiculo(vehiculo.idCoche)
      setVehiculos(vehiculos.filter((otro) => otro.idCoche !== vehiculo.idCoche))
    } catch (excepcion) {
      console.error(excepcion)
      window.alert('No se ha podido eliminar el vehículo')
    }
  }

  // Si no hay sesión iniciada, volvemos al login
  if (!haySesion()) {
    return <Navigate to="/" replace />
  }

  // Texto del contador: "1 vehículo" o "N vehículos"
  const textoContador = vehiculos.length === 1 ? '1 vehículo' : `${vehiculos.length} vehículos`

  return (
    <main className="garaje">
      <p className="garaje-antetitulo">Todo en orden</p>

      <div className="garaje-cabecera">
        <div>
          <h1 className="garaje-titulo">Mi garaje</h1>
          <p className="garaje-subtitulo">
            Tus coches y motos, reunidos en un solo lugar. Selecciona uno para consultar su
            mantenimiento.
          </p>
        </div>

        <button
          className="boton boton-principal garaje-boton"
          type="button"
          onClick={() => navigate('/garaje/nuevo-vehiculo')}
        >
          Añadir vehículo
        </button>
      </div>

      <div className="garaje-seccion">
        <h2 className="garaje-seccion-titulo">Tus vehículos</h2>
        <span className="garaje-contador">{textoContador}</span>
      </div>

      {/* Mientras llega la respuesta, o si ha fallado, se muestra un aviso en el recuadro */}
      {cargando && (
        <div className="garaje-vacio">
          <p className="garaje-vacio-texto">Cargando vehículos...</p>
        </div>
      )}

      {!cargando && error && (
        <div className="garaje-vacio">
          <p className="garaje-vacio-texto">No se han podido cargar tus vehículos.</p>
        </div>
      )}

      {/* Mensaje que se muestra cuando todavía no hay vehículos */}
      {!cargando && !error && vehiculos.length === 0 && (
        <div className="garaje-vacio">
          <div className="garaje-vacio-icono">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11M4 11h16v5H4zM6 16v2M18 16v2"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="7.5" cy="13.5" r="0.9" fill="currentColor" />
              <circle cx="16.5" cy="13.5" r="0.9" fill="currentColor" />
            </svg>
          </div>
          <h3 className="garaje-vacio-titulo">Tu garaje está esperando</h3>
          <p className="garaje-vacio-texto">
            Añade tu primer coche o moto para empezar a organizarlo todo.
          </p>
        </div>
      )}

      {/* Lista de vehículos: una tarjeta por cada uno */}
      {!cargando && !error && vehiculos.length > 0 && (
        <div className="garaje-lista">
          {vehiculos.map((vehiculo) => (
            <article className="garaje-tarjeta" key={vehiculo.idCoche}>
              {/* Datos del vehículo, a la izquierda */}
              <div className="garaje-tarjeta-contenido">
                <h3 className="garaje-tarjeta-titulo">
                  {vehiculo.marca} {vehiculo.modelo}
                </h3>
                {vehiculo.version && <p className="garaje-tarjeta-version">{vehiculo.version}</p>}

                <span className="garaje-tarjeta-matricula">{vehiculo.matricula}</span>

                <p className="garaje-tarjeta-datos">
                  {vehiculo.kilometrajeActual.toLocaleString('es-ES')} km
                </p>
              </div>

              {/* Los tres botones de acción, en columna a la derecha */}
              <div className="garaje-tarjeta-acciones">
                {/* Papelera: eliminar el vehículo */}
                <button
                  className="garaje-icono garaje-icono-eliminar"
                  type="button"
                  title="Eliminar vehículo"
                  aria-label="Eliminar vehículo"
                  onClick={() => borrarVehiculo(vehiculo)}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4h6v3"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {/* Llave inglesa: añadir un mantenimiento (todavía no hace nada) */}
                <button
                  className="garaje-icono"
                  type="button"
                  title="Añadir mantenimiento"
                  aria-label="Añadir mantenimiento"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {/* Lápiz: editar el vehículo (todavía no hace nada) */}
                <button
                  className="garaje-icono"
                  type="button"
                  title="Editar vehículo"
                  aria-label="Editar vehículo"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5zM15 5l4 4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}

export default GaragePage
