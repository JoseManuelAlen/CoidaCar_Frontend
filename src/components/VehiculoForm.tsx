import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { anadirVehiculo } from '../api'
import './Formulario.css'

// Tarjeta con el formulario para añadir un vehículo al garaje.
// Envía los datos al servidor y, si todo va bien, vuelve a «Mi garaje».
function VehiculoForm() {
  const [matricula, setMatricula] = useState('')
  const [numeroBastidor, setNumeroBastidor] = useState('')
  const [marca, setMarca] = useState('')
  const [modelo, setModelo] = useState('')
  const [version, setVersion] = useState('')
  const [tipoVehiculo, setTipoVehiculo] = useState('')
  const [tipoCombustible, setTipoCombustible] = useState('')
  const [fechaMatriculacion, setFechaMatriculacion] = useState('')
  // Se guarda como texto mientras se escribe y se convierte a número al enviar
  const [kilometraje, setKilometraje] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [exito, setExito] = useState(false)
  const [error, setError] = useState(false)
  const navigate = useNavigate()

  async function enviarFormulario(evento: FormEvent) {
    evento.preventDefault()
    setEnviando(true)
    setError(false)

    try {
      await anadirVehiculo({
        matricula,
        numeroBastidor,
        marca,
        modelo,
        version,
        tipoVehiculo,
        tipoCombustible,
        fechaMatriculacion,
        kilometrajeActual: Number(kilometraje),
      })
      setExito(true)
      // Tras 2 segundos mostrando el mensaje, volvemos al garaje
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
          Vehículo añadido. Volviendo a Mi garaje...
        </p>
      )}
      {error && (
        <p className="formulario-error" role="alert">
          No se ha podido añadir el vehículo. Revisa los datos e inténtalo de nuevo.
        </p>
      )}

      {/* Desactivado mientras se envía (o tras añadirlo) para evitar envíos repetidos */}
      <button className="boton boton-principal" type="submit" disabled={enviando}>
        {enviando ? 'Guardando...' : 'Añadir vehículo'}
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
