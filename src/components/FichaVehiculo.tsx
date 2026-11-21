import type { Vehiculo } from '../api'
import { formatearMatricula } from '../matricula'
import { formatearFecha, formatearKm } from '../formato'
// Los estilos de la ficha (garaje-ficha-*, garaje-placa, garaje-datos) están en la hoja del garaje
import '../pages/PrincipalPage.css'

// Nombres para mostrar de los valores que guarda el servidor
const NOMBRES_TIPO: Record<string, string> = {
  TURISMO: 'Coche',
  MOTOCICLETA: 'Moto',
  FURGONETA: 'Furgoneta',
}

const NOMBRES_COMBUSTIBLE: Record<string, string> = {
  GASOLINA: 'Gasolina',
  DIESEL: 'Diésel',
  HIBRIDO: 'Híbrido',
  ELECTRICO: 'Eléctrico',
  GLP: 'Gas (GLP)',
  GNC: 'Gas natural (GNC)',
  OTRO: 'Otro',
}

// Propiedades de la ficha
type Props = {
  vehiculo: Vehiculo
}

// Datos de un vehículo tal como se ven en su hoja: versión, matrícula y datos principales.
// El nombre (marca y modelo) lo pone cada página, porque el nivel del título cambia.
function FichaVehiculo({ vehiculo }: Props) {
  return (
    <>
      {vehiculo.version && <p className="garaje-ficha-version">{vehiculo.version}</p>}

      <p className="garaje-placa" aria-label={`Matrícula ${vehiculo.matricula}`}>
        {formatearMatricula(vehiculo.matricula)}
      </p>

      <dl className="garaje-datos">
        <div>
          <dt>Tipo</dt>
          <dd>{NOMBRES_TIPO[vehiculo.tipoVehiculo] ?? 'Vehículo'}</dd>
        </div>
        <div>
          <dt>Combustible</dt>
          <dd>{NOMBRES_COMBUSTIBLE[vehiculo.tipoCombustible] ?? 'Sin indicar'}</dd>
        </div>
        <div>
          <dt>Matriculación</dt>
          <dd>{formatearFecha(vehiculo.fechaMatriculacion)}</dd>
        </div>
        <div>
          <dt>Kilómetros</dt>
          <dd className="garaje-datos-km">{formatearKm(vehiculo.kilometrajeActual)}</dd>
        </div>
      </dl>
    </>
  )
}

export default FichaVehiculo
