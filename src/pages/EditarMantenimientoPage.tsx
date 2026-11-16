import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { obtenerMantenimiento, obtenerVehiculos, type Mantenimiento, type Vehiculo } from '../api'
import { haySesion } from '../sesion'
import { formatearMatricula } from '../matricula'
import FichaVehiculo from '../components/FichaVehiculo'
import MantenimientoForm from '../components/MantenimientoForm'
// Usa el mismo libro (pestañas y hoja) que «Mi garaje»
import './GaragePage.css'

// Página para corregir un mantenimiento.
// Se ve como la hoja del vehículo: a la izquierda su ficha
// y a la derecha el formulario, ya relleno con los datos del mantenimiento.
function EditarMantenimientoPage() {
  // Los identificadores vienen en la dirección:
  // /garaje/:id/editar-mantenimiento/:idMantenimiento
  const { id, idMantenimiento } = useParams()
  const navigate = useNavigate()

  const [vehiculo, setVehiculo] = useState<Vehiculo | null>(null)
  const [mantenimiento, setMantenimiento] = useState<Mantenimiento | null>(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(false)
  // Número de intento: al pulsar «Reintentar» sube en 1 y eso vuelve a pedir los datos
  const [intento, setIntento] = useState(0)

  // Al abrir la página (y en cada reintento) pedimos a la vez el vehículo y el mantenimiento.
  // "cargando" ya empieza en true, así que no hace falta cambiarlo aquí.
  useEffect(() => {
    if (!haySesion() || !id || !idMantenimiento) {
      return
    }
    // Promise.all espera a que lleguen las dos respuestas; si una falla, va al catch
    Promise.all([obtenerVehiculos(), obtenerMantenimiento(id, idMantenimiento)])
      .then(([lista, encontrado]) => {
        setVehiculo(lista.find((v) => v.idCoche === id) ?? null)
        setMantenimiento(encontrado)
      })
      .catch((excepcion) => {
        console.error(excepcion)
        setError(true)
      })
      .finally(() => setCargando(false))
  }, [id, idMantenimiento, intento])

  // Botón "Reintentar": vuelve a mostrar "cargando" y pide los datos otra vez
  function reintentar() {
    setCargando(true)
    setError(false)
    setIntento(intento + 1)
  }

  // Si no hay sesión iniciada, volvemos al login
  if (!haySesion()) {
    return <Navigate to="/" replace />
  }

  return (
    <main className="garaje">
      <div className="garaje-cabecera">
        <div>
          <h1 className="garaje-titulo">Mi garaje</h1>
          <p className="garaje-subtitulo">Corrige un mantenimiento de tu vehículo.</p>
        </div>
      </div>

      {/* Mientras llegan los datos. El servidor gratuito puede tardar en despertar. */}
      {cargando && (
        <div className="garaje-estado garaje-estado-cargando" role="status">
          <div>
            <p className="garaje-estado-titulo">Abriendo la hoja del vehículo...</p>
            <p className="garaje-estado-texto">
              La primera vez puede tardar unos segundos mientras el servidor arranca.
            </p>
          </div>
          <div className="garaje-cargando" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      )}

      {/* Si la carga ha fallado (o el mantenimiento ya no existe): explicación y reintentar */}
      {!cargando && error && (
        <div className="garaje-estado garaje-estado-error" role="alert">
          <div>
            <p className="garaje-estado-titulo">No hemos podido cargar el mantenimiento</p>
            <p className="garaje-estado-texto">
              Puede que no haya conexión, que el servidor no responda o que el mantenimiento se
              haya eliminado.
            </p>
          </div>
          <button className="boton boton-secundario" type="button" onClick={reintentar}>
            Reintentar
          </button>
        </div>
      )}

      {/* El vehículo no está entre los del usuario (por ejemplo, una dirección mal escrita) */}
      {!cargando && !error && !vehiculo && (
        <div className="garaje-estado garaje-estado-error" role="alert">
          <div>
            <p className="garaje-estado-titulo">No encontramos este vehículo</p>
            <p className="garaje-estado-texto">Puede que se haya eliminado de tu garaje.</p>
          </div>
          {/* Botón (no enlace) para que tenga el mismo aspecto que «Reintentar» */}
          <button
            className="boton boton-secundario"
            type="button"
            onClick={() => navigate('/garaje')}
          >
            Volver a Mi garaje
          </button>
        </div>
      )}

      {vehiculo && mantenimiento && (
        <>
          {/* Una sola pestaña, la del vehículo */}
          <div className="garaje-pestanas">
            <span className="garaje-pestana garaje-pestana-activa">
              <span className="garaje-pestana-nombre">
                {vehiculo.marca} {vehiculo.modelo}
              </span>
              <span className="garaje-pestana-matricula">
                {formatearMatricula(vehiculo.matricula)}
              </span>
            </span>
          </div>

          <section className="garaje-hoja" aria-labelledby="mantenimiento-titulo">
            {/* A la izquierda, la ficha del vehículo */}
            <div className="garaje-ficha">
              <h2 className="garaje-ficha-nombre" id="mantenimiento-titulo">
                {vehiculo.marca} {vehiculo.modelo}
              </h2>
              <FichaVehiculo vehiculo={vehiculo} />
              <p className="garaje-alta-texto">
                Estás corrigiendo «{mantenimiento.titulo}». Cambia en el formulario lo que
                necesites y guarda.
              </p>
            </div>

            {/* A la derecha, el formulario relleno con los datos del mantenimiento */}
            <div className="garaje-hoja-formulario">
              <MantenimientoForm idCoche={vehiculo.idCoche} mantenimiento={mantenimiento} />
            </div>
          </section>
        </>
      )}
    </main>
  )
}

export default EditarMantenimientoPage
