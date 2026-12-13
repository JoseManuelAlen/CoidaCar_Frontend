import type { Vehiculo } from '../api'
import { formatearMatricula } from '../matricula'
import IconoVehiculo from './IconoVehiculo'

// Tarjeta fija de un vehículo, abierta sobre su hoja.
// Se ve igual que las tarjetas de «Mi garaje» cuando están abiertas,
// pero no es un botón: la usan las vistas de editar el vehículo y de sus mantenimientos.
function TarjetaVehiculo({ vehiculo }: { vehiculo: Vehiculo }) {
  return (
    <div className="garaje-tarjeta garaje-tarjeta-abierta">
      {/* Icono a la izquierda; a su derecha, el nombre y la matrícula */}
      <IconoVehiculo tipo={vehiculo.tipoVehiculo} className="garaje-tarjeta-icono" />
      <span className="garaje-tarjeta-textos">
        <span className="garaje-pestana-nombre">
          {vehiculo.marca} {vehiculo.modelo}
        </span>
        <span className="garaje-pestana-matricula">{formatearMatricula(vehiculo.matricula)}</span>
      </span>
    </div>
  )
}

export default TarjetaVehiculo
