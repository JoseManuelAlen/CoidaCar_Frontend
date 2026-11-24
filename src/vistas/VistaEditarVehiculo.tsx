import { useOutletContext, useParams } from 'react-router'
import { formatearMatricula } from '../matricula'
import FichaVehiculo from '../components/FichaVehiculo'
import VehiculoForm from '../components/VehiculoForm'
import type { ContextoPrincipal } from '../pages/PrincipalPage'
import VehiculoNoEncontrado from './VehiculoNoEncontrado'

// Vista para corregir los datos de un vehículo.
// Se ve como la hoja del vehículo: a la izquierda sus datos actuales
// y a la derecha el formulario, ya relleno, para cambiar lo que haga falta.
function VistaEditarVehiculo() {
  // El identificador del vehículo viene en la dirección: /garaje/editar-vehiculo/:id
  const { id } = useParams()
  const { vehiculos, recargarVehiculos } = useOutletContext<ContextoPrincipal>()
  // Lo buscamos entre los vehículos que ya cargó la página principal
  const vehiculo = vehiculos.find((v) => v.idCoche === id)

  return (
    <>
      <div className="garaje-cabecera">
        <div>
          <h1 className="garaje-titulo">Mi garaje</h1>
          <p className="garaje-subtitulo">Corrige los datos de tu vehículo.</p>
        </div>
      </div>

      {!vehiculo && <VehiculoNoEncontrado />}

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
            </div>

            {/* A la derecha, el formulario relleno con los mismos datos.
                Al guardar, la página principal vuelve a pedir los vehículos */}
            <div className="garaje-hoja-formulario">
              {/* "key" con la ITV: si se cambia desde el lápiz de la ficha, el formulario
                  se vuelve a crear con la fecha nueva (si no, al guardar la devolvería a la antigua) */}
              <VehiculoForm
                key={vehiculo.fechaItv ?? 'nunca'}
                vehiculo={vehiculo}
                onGuardado={recargarVehiculos}
              />
            </div>
          </section>
        </>
      )}
    </>
  )
}

export default VistaEditarVehiculo
