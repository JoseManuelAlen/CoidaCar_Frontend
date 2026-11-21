import { useOutletContext } from 'react-router'
import VehiculoForm from '../components/VehiculoForm'
import type { ContextoPrincipal } from '../pages/PrincipalPage'

// Vista para añadir un vehículo nuevo al garaje.
// Se ve como una hoja nueva del libro: una pestaña «Nuevo vehículo» con el formulario.
function VistaNuevoVehiculo() {
  const { recargarVehiculos } = useOutletContext<ContextoPrincipal>()

  return (
    <>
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
        </div>

        {/* A la derecha, el formulario. Al guardar, la página principal vuelve a pedir
            los vehículos para que aparezca el nuevo */}
        <div className="garaje-hoja-formulario">
          <VehiculoForm onGuardado={recargarVehiculos} />
        </div>
      </section>
    </>
  )
}

export default VistaNuevoVehiculo
