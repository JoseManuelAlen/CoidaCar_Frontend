import { Navigate } from 'react-router'
import VehiculoForm from '../components/VehiculoForm'
import { haySesion } from '../sesion'
// Usa el mismo libro (pestañas y hoja) que «Mi garaje»
import './GaragePage.css'

// Página para añadir un vehículo nuevo al garaje.
// Se ve como una hoja nueva del libro: una pestaña «Nuevo vehículo» con el formulario.
function NuevoVehiculoPage() {
  // Si no hay sesión iniciada, volvemos al login
  if (!haySesion()) {
    return <Navigate to="/" replace />
  }

  return (
    <main className="garaje">
      <div className="garaje-cabecera">
        <div>
          <h1 className="garaje-titulo">Mi garaje</h1>
          <p className="garaje-subtitulo">Añade un vehículo a tu libro de revisiones.</p>
        </div>
      </div>

      {/* Una sola pestaña, la de la hoja nueva (no se puede cambiar: no es una lista de pestañas) */}
      <div className="garaje-pestanas">
        <span className="garaje-pestana garaje-pestana-activa">
          <span className="garaje-pestana-nombre">Nuevo vehículo</span>
          <span className="garaje-pestana-matricula">Hoja en blanco</span>
        </span>
      </div>

      <section className="garaje-hoja" aria-labelledby="alta-titulo">
        {/* A la izquierda, qué se va a rellenar */}
        <div className="garaje-ficha">
          <h2 className="garaje-ficha-nombre" id="alta-titulo">
            Alta de vehículo
          </h2>
          <p className="garaje-alta-texto">
            Rellena sus datos una vez y tendrá su propia hoja en tu garaje.
          </p>
          <p className="garaje-alta-texto">
            La versión es opcional; el resto de campos son obligatorios.
          </p>
        </div>

        {/* A la derecha, el formulario */}
        <div className="garaje-hoja-formulario">
          <VehiculoForm />
        </div>
      </section>
    </main>
  )
}

export default NuevoVehiculoPage
