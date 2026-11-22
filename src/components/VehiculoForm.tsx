import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { anadirVehiculo, modificarVehiculo, type Vehiculo } from '../api'
import { hoy } from '../formato'
import Obligatorio from './Obligatorio'
import './Formulario.css'

// Propiedades del formulario
type Props = {
  // Si se pasa un vehículo, el formulario sirve para editarlo:
  // empieza relleno con sus datos y al enviar guarda los cambios.
  // Si no se pasa, sirve para añadir uno nuevo.
  vehiculo?: Vehiculo
  // Se llama al guardar, justo antes de volver a «Mi garaje»
  // (la página principal lo usa para volver a pedir los vehículos)
  onGuardado: () => void
}

// Formulario para añadir un vehículo al garaje o modificar uno existente.
// Envía los datos al servidor y, si todo va bien, vuelve a «Mi garaje».
function VehiculoForm({ vehiculo, onGuardado }: Props) {
  const editando = vehiculo !== undefined

  // Cada campo empieza con el dato del vehículo (al editar) o vacío (al añadir)
  const [matricula, setMatricula] = useState(vehiculo?.matricula ?? '')
  const [marca, setMarca] = useState(vehiculo?.marca ?? '')
  const [modelo, setModelo] = useState(vehiculo?.modelo ?? '')
  const [version, setVersion] = useState(vehiculo?.version ?? '')
  const [tipoVehiculo, setTipoVehiculo] = useState(vehiculo?.tipoVehiculo ?? '')
  const [tipoCombustible, setTipoCombustible] = useState(vehiculo?.tipoCombustible ?? '')
  // El campo de fecha necesita el formato AAAA-MM-DD (los 10 primeros caracteres)
  const [fechaMatriculacion, setFechaMatriculacion] = useState(
    vehiculo?.fechaMatriculacion.slice(0, 10) ?? '',
  )
  // Se guarda como texto mientras se escribe y se convierte a número al enviar
  const [kilometraje, setKilometraje] = useState(
    vehiculo ? String(vehiculo.kilometrajeActual) : '',
  )
  // Última ITV. Al editar, si el vehículo no tiene (null), el check «Nunca ha pasado la ITV»
  // empieza marcado. Al añadir, empieza desmarcado y con la fecha vacía.
  const [fechaItv, setFechaItv] = useState(vehiculo?.fechaItv?.slice(0, 10) ?? '')
  const [nuncaItv, setNuncaItv] = useState(editando && !vehiculo.fechaItv)
  const [enviando, setEnviando] = useState(false)
  const [exito, setExito] = useState(false)
  const [error, setError] = useState(false)
  const navigate = useNavigate()

  async function enviarFormulario(evento: FormEvent) {
    evento.preventDefault()
    setEnviando(true)
    setError(false)

    const datos = {
      matricula,
      marca,
      modelo,
      version,
      tipoVehiculo,
      tipoCombustible,
      fechaMatriculacion,
      kilometrajeActual: Number(kilometraje),
      // Con el check marcado se envía null: nunca ha pasado la ITV
      fechaItv: nuncaItv ? null : fechaItv,
    }

    try {
      if (editando) {
        await modificarVehiculo(vehiculo.idCoche, datos)
      } else {
        await anadirVehiculo(datos)
      }
      if (editando) {
        // Al editar volvemos enseguida al garaje y le decimos (con "state") que deje
        // abierta la pestaña de este vehículo y qué aviso flotante mostrar
        const aviso = `Se han guardado los cambios de ${marca.trim()} ${modelo.trim()}.`
        onGuardado()
        navigate('/garaje', { state: { idAbrir: vehiculo.idCoche, aviso } })
      } else {
        setExito(true)
        // Al añadir, tras 2 segundos mostrando el mensaje, volvemos al garaje
        // (se abre sin ningún vehículo elegido)
        setTimeout(() => {
          onGuardado()
          navigate('/garaje')
        }, 2000)
      }
    } catch (excepcion) {
      console.error(excepcion)
      setError(true)
      setEnviando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={enviarFormulario}>
      <label className="formulario-etiqueta" htmlFor="matricula">
        Matrícula<Obligatorio />
      </label>
      <input
        className="formulario-input"
        id="matricula"
        type="text"
        required
        value={matricula}
        onChange={(evento) => setMatricula(evento.target.value)}
      />

      {/* Marca y Modelo en la misma línea */}
      <div className="formulario-fila">
        <div className="formulario-campo">
          <label className="formulario-etiqueta" htmlFor="marca">
            Marca<Obligatorio />
          </label>
          <input
            className="formulario-input"
            id="marca"
            type="text"
            required
            value={marca}
            onChange={(evento) => setMarca(evento.target.value)}
          />
        </div>

        <div className="formulario-campo">
          <label className="formulario-etiqueta" htmlFor="modelo">
            Modelo<Obligatorio />
          </label>
          <input
            className="formulario-input"
            id="modelo"
            type="text"
            required
            value={modelo}
            onChange={(evento) => setModelo(evento.target.value)}
          />
        </div>
      </div>

      <label className="formulario-etiqueta" htmlFor="version">
        Versión
      </label>
      <input
        className="formulario-input"
        id="version"
        type="text"
        value={version}
        onChange={(evento) => setVersion(evento.target.value)}
      />

      {/* Tipo de vehículo y Combustible en la misma línea, como listas desplegables */}
      <div className="formulario-fila">
        <div className="formulario-campo">
          <label className="formulario-etiqueta" htmlFor="tipo-vehiculo">
            Tipo de vehículo<Obligatorio />
          </label>
          <select
            className="formulario-input"
            id="tipo-vehiculo"
            required
            value={tipoVehiculo}
            onChange={(evento) => setTipoVehiculo(evento.target.value)}
          >
            <option value="">Selecciona...</option>
            <option value="TURISMO">Coche</option>
            <option value="MOTOCICLETA">Moto</option>
            <option value="FURGONETA">Furgoneta</option>
          </select>
        </div>

        <div className="formulario-campo">
          <label className="formulario-etiqueta" htmlFor="tipo-combustible">
            Tipo de combustible<Obligatorio />
          </label>
          <select
            className="formulario-input"
            id="tipo-combustible"
            required
            value={tipoCombustible}
            onChange={(evento) => setTipoCombustible(evento.target.value)}
          >
            <option value="">Selecciona...</option>
            <option value="GASOLINA">Gasolina</option>
            <option value="DIESEL">Diésel</option>
            <option value="HIBRIDO">Híbrido</option>
            <option value="ELECTRICO">Eléctrico</option>
            <option value="GLP">Gas</option>
            <option value="GNC">GNC</option>
            <option value="OTRO">Otro</option>
          </select>
        </div>
      </div>

      {/* Fecha de matriculación y Kilometraje en la misma línea */}
      <div className="formulario-fila">
        <div className="formulario-campo">
          <label className="formulario-etiqueta" htmlFor="fecha-matriculacion">
            Fecha de matriculación<Obligatorio />
          </label>
          <input
            className="formulario-input"
            id="fecha-matriculacion"
            type="date"
            // No puede ser una fecha futura
            max={hoy()}
            required
            value={fechaMatriculacion}
            onChange={(evento) => setFechaMatriculacion(evento.target.value)}
          />
        </div>

        <div className="formulario-campo">
          <label className="formulario-etiqueta" htmlFor="kilometraje">
            Kilometraje actual (km)<Obligatorio />
          </label>
          <input
            className="formulario-input"
            id="kilometraje"
            type="number"
            min="0"
            required
            value={kilometraje}
            onChange={(evento) => setKilometraje(evento.target.value)}
          />
        </div>
      </div>

      {/* Última ITV y, al lado, el check para cuando nunca la ha pasado */}
      <div className="formulario-fila">
        <div className="formulario-campo">
          <label className="formulario-etiqueta" htmlFor="fecha-itv">
            Fecha de la última ITV
            {/* Solo es obligatoria si el check está desmarcado */}
            {!nuncaItv && <Obligatorio />}
          </label>
          <input
            className="formulario-input"
            id="fecha-itv"
            type="date"
            // No puede ser anterior a la matriculación ni una fecha futura
            min={fechaMatriculacion || undefined}
            max={hoy()}
            required={!nuncaItv}
            disabled={nuncaItv}
            // Desactivada se ve vacía; la fecha escrita se recupera al desmarcar el check
            value={nuncaItv ? '' : fechaItv}
            onChange={(evento) => setFechaItv(evento.target.value)}
          />
        </div>

        <div className="formulario-campo formulario-campo-check">
          <label className="formulario-check" htmlFor="nunca-itv">
            <input
              id="nunca-itv"
              type="checkbox"
              checked={nuncaItv}
              onChange={(evento) => setNuncaItv(evento.target.checked)}
            />
            Nunca ha pasado la ITV
          </label>
        </div>
      </div>

      {/* Explica qué significa el asterisco de los campos obligatorios */}
      <p className="formulario-nota">
        Los campos con <span className="formulario-obligatorio">*</span> son obligatorios.
      </p>

      {/* role="status" y role="alert" hacen que los lectores de pantalla lean el mensaje */}
      {exito && (
        <p className="formulario-exito" role="status">
          Vehículo añadido. Volviendo a Mi garaje...
        </p>
      )}
      {error && (
        <p className="formulario-error" role="alert">
          {editando
            ? 'No se han podido guardar los cambios. Revisa los datos e inténtalo de nuevo.'
            : 'No se ha podido añadir el vehículo. Revisa los datos e inténtalo de nuevo.'}
        </p>
      )}

      {/* Desactivado mientras se envía (o tras guardar) para evitar envíos repetidos */}
      <button className="boton boton-principal" type="submit" disabled={enviando}>
        {enviando ? 'Guardando...' : editando ? 'Guardar cambios' : 'Añadir vehículo'}
      </button>

      <p className="formulario-texto">
        {/* Al editar, volver sin guardar también deja abierta la hoja de este vehículo */}
        <Link
          className="formulario-enlace"
          to="/garaje"
          state={editando ? { idAbrir: vehiculo.idCoche } : undefined}
        >
          Volver a Mi garaje
        </Link>
      </p>
    </form>
  )
}

export default VehiculoForm
