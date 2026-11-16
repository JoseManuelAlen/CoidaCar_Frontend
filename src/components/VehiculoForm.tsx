import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { anadirVehiculo, modificarVehiculo, type Vehiculo } from '../api'
import './Formulario.css'

// Propiedades del formulario
type Props = {
  // Si se pasa un vehículo, el formulario sirve para editarlo:
  // empieza relleno con sus datos y al enviar guarda los cambios.
  // Si no se pasa, sirve para añadir uno nuevo.
  vehiculo?: Vehiculo
}

// Formulario para añadir un vehículo al garaje o modificar uno existente.
// Envía los datos al servidor y, si todo va bien, vuelve a «Mi garaje».
function VehiculoForm({ vehiculo }: Props) {
  const editando = vehiculo !== undefined

  // Cada campo empieza con el dato del vehículo (al editar) o vacío (al añadir)
  const [matricula, setMatricula] = useState(vehiculo?.matricula ?? '')
  const [numeroBastidor, setNumeroBastidor] = useState(vehiculo?.numeroBastidor ?? '')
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
      numeroBastidor,
      marca,
      modelo,
      version,
      tipoVehiculo,
      tipoCombustible,
      fechaMatriculacion,
      kilometrajeActual: Number(kilometraje),
    }

    try {
      if (editando) {
        await modificarVehiculo(vehiculo.idCoche, datos)
      } else {
        await anadirVehiculo(datos)
      }
      setExito(true)
      // Tras 2 segundos mostrando el mensaje, volvemos al garaje
      // («Mi garaje» se abre siempre sin ningún vehículo elegido)
      setTimeout(() => navigate('/garaje'), 2000)
    } catch (excepcion) {
      console.error(excepcion)
      setError(true)
      setEnviando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={enviarFormulario}>
      {/* Matrícula y Número de bastidor en la misma línea */}
      <div className="formulario-fila">
        <div className="formulario-campo">
          <label className="formulario-etiqueta" htmlFor="matricula">
            Matrícula
          </label>
          <input
            className="formulario-input"
            id="matricula"
            type="text"
            required
            value={matricula}
            onChange={(evento) => setMatricula(evento.target.value)}
          />
        </div>

        <div className="formulario-campo">
          <label className="formulario-etiqueta" htmlFor="numero-bastidor">
            Número de bastidor
          </label>
          <input
            className="formulario-input"
            id="numero-bastidor"
            type="text"
            required
            value={numeroBastidor}
            onChange={(evento) => setNumeroBastidor(evento.target.value)}
          />
        </div>
      </div>

      {/* Marca y Modelo en la misma línea */}
      <div className="formulario-fila">
        <div className="formulario-campo">
          <label className="formulario-etiqueta" htmlFor="marca">
            Marca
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
            Modelo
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
            Tipo de vehículo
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
            Tipo de combustible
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
            Fecha de matriculación
          </label>
          <input
            className="formulario-input"
            id="fecha-matriculacion"
            type="date"
            required
            value={fechaMatriculacion}
            onChange={(evento) => setFechaMatriculacion(evento.target.value)}
          />
        </div>

        <div className="formulario-campo">
          <label className="formulario-etiqueta" htmlFor="kilometraje">
            Kilometraje actual (km)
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

      {/* role="status" y role="alert" hacen que los lectores de pantalla lean el mensaje */}
      {exito && (
        <p className="formulario-exito" role="status">
          {editando ? 'Cambios guardados' : 'Vehículo añadido'}. Volviendo a Mi garaje...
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
        <Link className="formulario-enlace" to="/garaje">
          Volver a Mi garaje
        </Link>
      </p>
    </form>
  )
}

export default VehiculoForm
