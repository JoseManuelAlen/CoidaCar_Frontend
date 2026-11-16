import type { Vehiculo } from '../api'
import { formatearMatricula } from '../matricula'
// Los estilos de la ficha (garaje-ficha-*, garaje-placa, garaje-datos) están en la hoja del garaje
import '../pages/GaragePage.css'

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

// Formato de los kilómetros con punto de miles siempre (8.400 y no 8400)
const formatoKm = new Intl.NumberFormat('es-ES', { useGrouping: 'always' })

// Convierte "2019-03-01" en "1 mar 2019"
function formatearFecha(texto: string) {
  const fecha = new Date(`${texto}T00:00:00`)
  if (Number.isNaN(fecha.getTime())) {
    return texto
  }
  return fecha.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })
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
          <dd className="garaje-datos-km">{formatoKm.format(vehiculo.kilometrajeActual)} km</dd>
        </div>
      </dl>
    </>
  )
}

export default FichaVehiculo
