import type { Vehiculo } from '../api'
import { formatearMatricula } from '../matricula'
import { formatearFecha, formatearKm, hoy } from '../formato'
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
  // La ITV está caducada si la próxima fecha ya pasó.
  // Las fechas AAAA-MM-DD se pueden comparar como texto.
  const itvCaducada = Boolean(
    vehiculo.fechaCaducidadItv && vehiculo.fechaCaducidadItv.slice(0, 10) < hoy(),
  )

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
          <dt>Última ITV</dt>
          <dd>{vehiculo.fechaItv ? formatearFecha(vehiculo.fechaItv) : 'Nunca ha pasado la ITV'}</dd>
        </div>
        {/* Sin fecha de próxima ITV (no hay reglas para su tipo) no se muestra nada */}
        {vehiculo.fechaCaducidadItv && (
          <div>
            <dt>Próxima ITV</dt>
            <dd className={itvCaducada ? 'garaje-datos-caducada' : undefined}>
              {formatearFecha(vehiculo.fechaCaducidadItv)}
              {itvCaducada && (
                <span className="garaje-datos-aviso">
                  {/* Triángulo de peligro */}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
                    <path d="M12 9v4" />
                    <path d="M12 17h.01" />
                  </svg>
                  ITV caducada
                </span>
              )}
            </dd>
          </div>
        )}
        <div>
          <dt>Kilómetros</dt>
          <dd className="garaje-datos-km">{formatearKm(vehiculo.kilometrajeActual)}</dd>
        </div>
      </dl>
    </>
  )
}

export default FichaVehiculo
