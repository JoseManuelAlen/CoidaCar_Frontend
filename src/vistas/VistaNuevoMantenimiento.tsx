import { useOutletContext, useParams } from 'react-router'
import { formatearMatricula } from '../matricula'
import FichaVehiculo from '../components/FichaVehiculo'
import MantenimientoForm from '../components/MantenimientoForm'
import type { ContextoPrincipal } from '../pages/PrincipalPage'
import VehiculoNoEncontrado from './VehiculoNoEncontrado'

// Vista para añadir un mantenimiento a un vehículo.
// Se ve como la hoja del vehículo: a la izquierda su ficha
// y a la derecha el formulario del mantenimiento.
function VistaNuevoMantenimiento() {
  // El identificador del vehículo viene en la dirección: /garaje/:id/nuevo-mantenimiento
  const { id } = useParams()
  const { vehiculos, recargarVehiculos } = useOutletContext<ContextoPrincipal>()
  // Lo buscamos entre los vehículos que ya cargó la página principal
  const vehiculo = vehiculos.find((v) => v.idCoche === id)

  return (
    <>
      <div className="garaje-cabecera">
        <div>
          <h1 className="garaje-titulo">Mi garaje</h1>
          <p className="garaje-subtitulo">Apunta un mantenimiento en la hoja de tu vehículo.</p>
        </div>
      </div>

      {!vehiculo && <VehiculoNoEncontrado />}

      {vehiculo && (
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
                Si los kilómetros del mantenimiento son más que los de la ficha, la ficha se
                actualiza sola.
              </p>
            </div>

            {/* A la derecha, el formulario del mantenimiento. Al guardar, la página
                principal vuelve a pedir los vehículos (pueden haber cambiado sus km) */}
            <div className="garaje-hoja-formulario">
              <MantenimientoForm idCoche={vehiculo.idCoche} onGuardado={recargarVehiculos} />
            </div>
          </section>
        </>
      )}
    </>
  )
}

export default VistaNuevoMantenimiento
