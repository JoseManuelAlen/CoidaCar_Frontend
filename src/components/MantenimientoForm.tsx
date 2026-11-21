import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import {
  anadirMantenimiento,
  modificarMantenimiento,
  type LugarMantenimiento,
  type Mantenimiento,
} from '../api'
import Obligatorio from './Obligatorio'
import './Formulario.css'

// Propiedades del formulario
type Props = {
  // Vehículo al que pertenece el mantenimiento
  idCoche: string
  // Si se pasa un mantenimiento, el formulario sirve para editarlo:
  // empieza relleno con sus datos y al enviar guarda los cambios.
  // Si no se pasa, sirve para añadir uno nuevo.
  mantenimiento?: Mantenimiento
  // Se llama al guardar, justo antes de volver a «Mi garaje»
  // (la página principal lo usa para volver a pedir los vehículos: pueden cambiar sus km)
  onGuardado: () => void
}

// Fecha de hoy en formato AAAA-MM-DD (el que usa el campo de fecha)
function hoy() {
  const fecha = new Date()
  const mes = String(fecha.getMonth() + 1).padStart(2, '0')
  const dia = String(fecha.getDate()).padStart(2, '0')
  return `${fecha.getFullYear()}-${mes}-${dia}`
}

// Los campos numéricos opcionales se guardan como texto mientras se escriben.
// Al enviar: si están vacíos se manda null; si no, el número.
function textoANumero(texto: string) {
  return texto === '' ? null : Number(texto)
}

// Al revés que textoANumero: para rellenar un campo con un número que puede faltar (null)
function numeroATexto(numero: number | null | undefined) {
  return numero === null || numero === undefined ? '' : String(numero)
}

// Formulario para añadir un mantenimiento a un vehículo o modificar uno existente.
// Envía los datos al servidor y, si todo va bien, vuelve a «Mi garaje» con ese vehículo abierto.
function MantenimientoForm({ idCoche, mantenimiento, onGuardado }: Props) {
  const editando = mantenimiento !== undefined

  // Cada campo empieza con el dato del mantenimiento (al editar) o vacío (al añadir)
  const [titulo, setTitulo] = useState(mantenimiento?.titulo ?? '')
  // Al añadir, la fecha empieza en hoy. El campo necesita AAAA-MM-DD (10 primeros caracteres)
  const [fecha, setFecha] = useState(mantenimiento?.fecha.slice(0, 10) ?? hoy())
  const [lugar, setLugar] = useState<string>(mantenimiento?.lugar ?? '')
  const [kilometraje, setKilometraje] = useState(numeroATexto(mantenimiento?.kilometraje))
  const [precio, setPrecio] = useState(numeroATexto(mantenimiento?.precio))
  const [descripcion, setDescripcion] = useState(mantenimiento?.descripcion ?? '')
  const [intervaloKm, setIntervaloKm] = useState(numeroATexto(mantenimiento?.intervaloKm))
  const [intervaloMeses, setIntervaloMeses] = useState(
    numeroATexto(mantenimiento?.intervaloMeses),
  )
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState(false)
  const navigate = useNavigate()

  async function enviarFormulario(evento: FormEvent) {
    evento.preventDefault()
    setEnviando(true)
    setError(false)

    const datos = {
      titulo,
      // Si la descripción está vacía (o solo tiene espacios), no se envía
      descripcion: descripcion.trim() === '' ? null : descripcion,
      fecha,
      kilometraje: textoANumero(kilometraje),
      precio: textoANumero(precio),
      // El <select> ya obliga a elegir CASA o TALLER
      lugar: lugar as LugarMantenimiento,
      intervaloKm: textoANumero(intervaloKm),
      intervaloMeses: textoANumero(intervaloMeses),
    }

    try {
      if (editando) {
        await modificarMantenimiento(idCoche, mantenimiento.idMantenimiento, datos)
      } else {
        await anadirMantenimiento(idCoche, datos)
      }
      // Volvemos enseguida al garaje y le decimos (con "state") que abra la pestaña
      // de este vehículo y qué aviso flotante mostrar
      const aviso = editando
        ? `Se han guardado los cambios de «${titulo.trim()}».`
        : `«${titulo.trim()}» se ha añadido a la hoja.`
      onGuardado()
      navigate('/garaje', { state: { idAbrir: idCoche, aviso } })
    } catch (excepcion) {
      console.error(excepcion)
      setError(true)
      setEnviando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={enviarFormulario}>
      <label className="formulario-etiqueta" htmlFor="titulo">
        Trabajo realizado<Obligatorio />
      </label>
      <input
        className="formulario-input"
        id="titulo"
        type="text"
        placeholder="Ej.: Cambio de aceite"
        maxLength={100}
        required
        value={titulo}
        onChange={(evento) => setTitulo(evento.target.value)}
      />

      {/* Fecha y Lugar en la misma línea */}
      <div className="formulario-fila">
        <div className="formulario-campo">
          <label className="formulario-etiqueta" htmlFor="fecha">
            Fecha<Obligatorio />
          </label>
          <input
            className="formulario-input"
            id="fecha"
            type="date"
            // El servidor no admite fechas futuras
            max={hoy()}
            required
            value={fecha}
            onChange={(evento) => setFecha(evento.target.value)}
          />
        </div>

        <div className="formulario-campo">
          <label className="formulario-etiqueta" htmlFor="lugar">
            Lugar<Obligatorio />
          </label>
          <select
            className="formulario-input"
            id="lugar"
            required
            value={lugar}
            onChange={(evento) => setLugar(evento.target.value)}
          >
            <option value="">Selecciona...</option>
            <option value="TALLER">Taller</option>
            <option value="CASA">Casa</option>
          </select>
        </div>
      </div>

      {/* Kilómetros y Precio en la misma línea */}
      <div className="formulario-fila">
        <div className="formulario-campo">
          <label className="formulario-etiqueta" htmlFor="kilometraje-mantenimiento">
            Kilómetros
            {/* Solo son obligatorios si se indica cada cuántos km toca repetirlo */}
            {intervaloKm !== '' && <Obligatorio />}
          </label>
          <input
            className="formulario-input"
            id="kilometraje-mantenimiento"
            type="number"
            min="0"
            required={intervaloKm !== ''}
            value={kilometraje}
            onChange={(evento) => setKilometraje(evento.target.value)}
          />
        </div>

        <div className="formulario-campo">
          <label className="formulario-etiqueta" htmlFor="precio">
            Precio (€)
          </label>
          <input
            className="formulario-input"
            id="precio"
            type="number"
            min="0"
            step="0.01"
            value={precio}
            onChange={(evento) => setPrecio(evento.target.value)}
          />
        </div>
      </div>

      <label className="formulario-etiqueta" htmlFor="descripcion">
        Descripción
      </label>
      <textarea
        className="formulario-input formulario-textarea"
        id="descripcion"
        placeholder="Marca, referencia, taller, notas..."
        maxLength={5000}
        rows={3}
        value={descripcion}
        onChange={(evento) => setDescripcion(evento.target.value)}
      />

      {/* Cada cuánto toca repetirlo: con esto el servidor calcula el próximo */}
      <fieldset className="formulario-grupo">
        <legend className="formulario-grupo-titulo">
          Repetir
        </legend>
        <p className="formulario-ayuda">
          Si lo rellenas, en la hoja verás cuándo toca el siguiente.
        </p>
        <div className="formulario-fila">
          <div className="formulario-campo">
            <label className="formulario-etiqueta" htmlFor="intervalo-km">
              Cada (km)
            </label>
            <input
              className="formulario-input"
              id="intervalo-km"
              type="number"
              min="1"
              max="1000000"
              placeholder="Ej.: 15000"
              value={intervaloKm}
              onChange={(evento) => setIntervaloKm(evento.target.value)}
            />
          </div>

          <div className="formulario-campo">
            <label className="formulario-etiqueta" htmlFor="intervalo-meses">
              Cada (meses)
            </label>
            <input
              className="formulario-input"
              id="intervalo-meses"
              type="number"
              min="1"
              max="600"
              placeholder="Ej.: 12"
              value={intervaloMeses}
              onChange={(evento) => setIntervaloMeses(evento.target.value)}
            />
          </div>
        </div>
      </fieldset>

      {/* Explica qué significa el asterisco de los campos obligatorios */}
      <p className="formulario-nota">
        Los campos con <span className="formulario-obligatorio">*</span> son obligatorios.
      </p>

      {/* role="alert" hace que los lectores de pantalla lean el mensaje.
          Si todo va bien no hay mensaje aquí: «Mi garaje» muestra el aviso flotante. */}
      {error && (
        <p className="formulario-error" role="alert">
          {editando
            ? 'No se han podido guardar los cambios. Revisa los datos e inténtalo de nuevo.'
            : 'No se ha podido añadir el mantenimiento. Revisa los datos e inténtalo de nuevo.'}
        </p>
      )}

      {/* Desactivado mientras se envía para evitar envíos repetidos */}
      <button className="boton boton-principal" type="submit" disabled={enviando}>
        {enviando ? 'Guardando...' : editando ? 'Guardar cambios' : 'Añadir mantenimiento'}
      </button>

      <p className="formulario-texto">
        {/* Al volver sin guardar, también se abre la hoja de este vehículo */}
        <Link className="formulario-enlace" to="/garaje" state={{ idAbrir: idCoche }}>
          Volver a Mi garaje
        </Link>
      </p>
    </form>
  )
}

export default MantenimientoForm
