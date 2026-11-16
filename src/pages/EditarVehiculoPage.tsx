import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { obtenerVehiculos, type Vehiculo } from '../api'
import { haySesion } from '../sesion'
import { formatearMatricula } from '../matricula'
import FichaVehiculo from '../components/FichaVehiculo'
import VehiculoForm from '../components/VehiculoForm'
// Usa el mismo libro (pestañas y hoja) que «Mi garaje»
import './GaragePage.css'

// Página para corregir los datos de un vehículo.
// Se ve como la hoja del vehículo: a la izquierda sus datos actuales
// y a la derecha el formulario, ya relleno, para cambiar lo que haga falta.
function EditarVehiculoPage() {
  // El identificador del vehículo viene en la dirección: /garaje/editar-vehiculo/:id
  const { id } = useParams()
  const navigate = useNavigate()

  const [vehiculo, setVehiculo] = useState<Vehiculo | null>(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(false)

  // Pedimos los vehículos del usuario y buscamos el que se quiere editar
  // (el identificador es un texto, por ejemplo "6df09120-3187-...")
  function pedirVehiculo(idBuscado: string | undefined) {
    obtenerVehiculos()
      .then((lista) => {
        const encontrado = lista.find((v) => v.idCoche === idBuscado)
        setVehiculo(encontrado ?? null)
      })
      .catch((excepcion) => {
        console.error(excepcion)
        setError(true)
      })
      .finally(() => setCargando(false))
  }

  // Al abrir la página, pedimos los datos
  useEffect(() => {
    if (haySesion()) {
      pedirVehiculo(id)
    }
  }, [id])

  // Botón "Reintentar": vuelve a mostrar "cargando" y pide los datos otra vez
  function reintentar() {
    setCargando(true)
    setError(false)
    pedirVehiculo(id)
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
          <p className="garaje-subtitulo">Corrige los datos de tu vehículo.</p>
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

      {/* Si la carga ha fallado: explicación y botón para volver a intentarlo */}
      {!cargando && error && (
        <div className="garaje-estado garaje-estado-error" role="alert">
          <div>
            <p className="garaje-estado-titulo">No hemos podido cargar el vehículo</p>
            <p className="garaje-estado-texto">
              Puede que no haya conexión o que el servidor no responda. Tus datos siguen guardados.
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

      {vehiculo && (
        <>
          {/* Una sola pestaña, la del vehículo que se edita */}
          <div className="garaje-pestanas">
            <span className="garaje-pestana garaje-pestana-activa">
              <span className="garaje-pestana-nombre">
                {vehiculo.marca} {vehiculo.modelo}
              </span>
              <span className="garaje-pestana-matricula">{formatearMatricula(vehiculo.matricula)}</span>
            </span>
          </div>

          <section className="garaje-hoja" aria-labelledby="editar-titulo">
            {/* A la izquierda, los datos que hay guardados ahora */}
            <div className="garaje-ficha">
              <h2 className="garaje-ficha-nombre" id="editar-titulo">
                {vehiculo.marca} {vehiculo.modelo}
              </h2>
              <FichaVehiculo vehiculo={vehiculo} />
              <p className="garaje-alta-texto">
                Estos son los datos guardados ahora. Cambia en el formulario lo que necesites y
                guarda.
              </p>
            </div>

            {/* A la derecha, el formulario relleno con los mismos datos */}
            <div className="garaje-hoja-formulario">
              <VehiculoForm vehiculo={vehiculo} />
            </div>
          </section>
        </>
      )}
    </main>
  )
}

export default EditarVehiculoPage
