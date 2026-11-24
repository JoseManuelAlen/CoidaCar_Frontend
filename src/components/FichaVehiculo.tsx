import { useState } from 'react'
import { useOutletContext } from 'react-router'
import { modificarVehiculo, type Vehiculo } from '../api'
import { formatearMatricula } from '../matricula'
import { formatearFecha, formatearKm, hoy } from '../formato'
import type { ContextoPrincipal } from '../pages/PrincipalPage'
import DialogoConfirmar from './DialogoConfirmar'
import './Formulario.css'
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
  // Opcional: para mostrar el aviso flotante de «Mi garaje» tras cambiar la ITV
  onAviso?: (texto: string) => void
}

// Datos de un vehículo tal como se ven en su hoja: versión, matrícula y datos principales.
// El nombre (marca y modelo) lo pone cada página, porque el nivel del título cambia.
// A la derecha de la fecha de la última ITV hay un botón con un lápiz que abre una ventana para cambiarla.
function FichaVehiculo({ vehiculo, onAviso }: Props) {
  // La ficha siempre está dentro de la página principal: de ahí sale la función
  // que cambia el vehículo en la lista tras guardar la ITV
  const { actualizarVehiculo } = useOutletContext<ContextoPrincipal>()

  // Ventana para cambiar la última ITV
  const [editandoItv, setEditandoItv] = useState(false)
  const [fechaItv, setFechaItv] = useState('')
  const [nuncaItv, setNuncaItv] = useState(false)
  const [guardandoItv, setGuardandoItv] = useState(false)
  const [errorItv, setErrorItv] = useState('')

  // La fecha de matriculación en AAAA-MM-DD, para comparar y para el "min" del campo
  const matriculacion = vehiculo.fechaMatriculacion.slice(0, 10)

  // Abre la ventana con los datos actuales del vehículo
  function abrirEditarItv() {
    setFechaItv(vehiculo.fechaItv?.slice(0, 10) ?? '')
    setNuncaItv(!vehiculo.fechaItv)
    setErrorItv('')
    setEditandoItv(true)
  }

  // Comprueba la fecha y guarda en el servidor todos los datos del vehículo con la ITV nueva
  // (PUT reemplaza todos los campos, así que se mandan también los que no cambian)
  async function guardarItv() {
    if (!nuncaItv) {
      if (fechaItv === '') {
        setErrorItv('Indica la fecha de la última ITV o marca «Nunca ha pasado la ITV».')
        return
      }
      if (fechaItv > hoy()) {
        setErrorItv('La fecha de la ITV no puede ser posterior a hoy.')
        return
      }
      if (fechaItv < matriculacion) {
        setErrorItv('La fecha de la ITV no puede ser anterior a la de matriculación.')
        return
      }
    }

    setGuardandoItv(true)
    setErrorItv('')

    try {
      const guardado = await modificarVehiculo(vehiculo.idCoche, {
        matricula: vehiculo.matricula,
        marca: vehiculo.marca,
        modelo: vehiculo.modelo,
        version: vehiculo.version,
        tipoVehiculo: vehiculo.tipoVehiculo,
        tipoCombustible: vehiculo.tipoCombustible,
        fechaMatriculacion: matriculacion,
        kilometrajeActual: vehiculo.kilometrajeActual,
        fechaItv: nuncaItv ? null : fechaItv,
      })
      // El servidor devuelve el vehículo con la próxima ITV ya recalculada
      actualizarVehiculo(guardado)
      setEditandoItv(false)
      onAviso?.(`Se ha guardado la última ITV de ${vehiculo.marca} ${vehiculo.modelo}.`)
    } catch (excepcion) {
      console.error(excepcion)
      setErrorItv('No se ha podido guardar la fecha. Comprueba tu conexión e inténtalo de nuevo.')
    } finally {
      setGuardandoItv(false)
    }
  }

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
          <dd className="garaje-datos-con-boton">
            {vehiculo.fechaItv ? formatearFecha(vehiculo.fechaItv) : 'Nunca ha pasado la ITV'}
            {/* Botón con un lápiz, a la derecha de la fecha, para cambiar la última ITV */}
            <button
              className="garaje-datos-editar"
              type="button"
              aria-label="Editar la fecha de la última ITV"
              title="Editar la fecha de la última ITV"
              onClick={abrirEditarItv}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M17 3a2.85 2.85 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                <path d="m15 5 4 4" />
              </svg>
            </button>
          </dd>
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

      {/* Ventana para cambiar la fecha de la última ITV */}
      <DialogoConfirmar
        abierto={editandoItv}
        titulo="Fecha de la última ITV"
        textoConfirmar="Guardar"
        textoConfirmando="Guardando..."
        confirmando={guardandoItv}
        error={errorItv}
        onConfirmar={guardarItv}
        onCancelar={() => setEditandoItv(false)}
      >
        <label className="formulario-etiqueta" htmlFor={`fecha-itv-${vehiculo.idCoche}`}>
          Fecha de la última ITV
        </label>
        <input
          className="formulario-input garaje-dialogo-fecha"
          id={`fecha-itv-${vehiculo.idCoche}`}
          type="date"
          // No puede ser anterior a la matriculación ni una fecha futura
          min={matriculacion}
          max={hoy()}
          disabled={nuncaItv}
          // Desactivada se ve vacía; la fecha escrita se recupera al desmarcar el check
          value={nuncaItv ? '' : fechaItv}
          onChange={(evento) => setFechaItv(evento.target.value)}
        />
        <label className="formulario-check" htmlFor={`nunca-itv-${vehiculo.idCoche}`}>
          <input
            id={`nunca-itv-${vehiculo.idCoche}`}
            type="checkbox"
            checked={nuncaItv}
            onChange={(evento) => setNuncaItv(evento.target.checked)}
          />
          Nunca ha pasado la ITV
        </label>
      </DialogoConfirmar>
    </>
  )
}

export default FichaVehiculo
