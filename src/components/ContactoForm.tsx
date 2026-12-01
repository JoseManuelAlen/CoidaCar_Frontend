import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { CONTACTO_DISPONIBLE, enviarContacto } from '../api'
import { haySesion } from '../sesion'
import Obligatorio from './Obligatorio'
import './Formulario.css'

// Formulario de contacto: nombre, apellidos, email, asunto y mensaje.
// Lo puede usar cualquiera, con sesión o sin ella.
// Por ahora no se envía: el servidor todavía no tiene la ruta (ver CONTACTO_DISPONIBLE en api.ts).
function ContactoForm() {
  const [nombre, setNombre] = useState('')
  const [apellidos, setApellidos] = useState('')
  const [email, setEmail] = useState('')
  const [asunto, setAsunto] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [exito, setExito] = useState(false)
  // Texto del error a mostrar; vacío si no hay error
  const [error, setError] = useState('')

  async function enviarFormulario(evento: FormEvent) {
    evento.preventDefault()
    setExito(false)

    // Mientras el servidor no pueda enviar correos, solo avisamos
    if (!CONTACTO_DISPONIBLE) {
      setError('El envío de mensajes todavía no está disponible. Inténtalo más adelante.')
      return
    }

    setEnviando(true)
    setError('')

    try {
      await enviarContacto({ nombre, apellidos, email, asunto, mensaje })
      setExito(true)
      // Mensaje enviado: vaciamos el formulario por si quiere escribir otro
      setNombre('')
      setApellidos('')
      setEmail('')
      setAsunto('')
      setMensaje('')
    } catch (excepcion) {
      console.error(excepcion)
      setError('No se ha podido enviar el mensaje. Comprueba tu conexión e inténtalo de nuevo.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={enviarFormulario}>
      {/* Nombre y Apellidos en la misma línea */}
      <div className="formulario-fila">
        <div className="formulario-campo">
          <label className="formulario-etiqueta" htmlFor="contacto-nombre">
            Nombre<Obligatorio />
          </label>
          <input
            className="formulario-input"
            id="contacto-nombre"
            type="text"
            autoComplete="given-name"
            required
            value={nombre}
            onChange={(evento) => setNombre(evento.target.value)}
          />
        </div>

        <div className="formulario-campo">
          <label className="formulario-etiqueta" htmlFor="contacto-apellidos">
            Apellidos<Obligatorio />
          </label>
          <input
            className="formulario-input"
            id="contacto-apellidos"
            type="text"
            autoComplete="family-name"
            required
            value={apellidos}
            onChange={(evento) => setApellidos(evento.target.value)}
          />
        </div>
      </div>

      <label className="formulario-etiqueta" htmlFor="contacto-email">
        Email<Obligatorio />
      </label>
      <input
        className="formulario-input"
        id="contacto-email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(evento) => setEmail(evento.target.value)}
      />

      <label className="formulario-etiqueta" htmlFor="contacto-asunto">
        Asunto<Obligatorio />
      </label>
      <input
        className="formulario-input"
        id="contacto-asunto"
        type="text"
        maxLength={150}
        required
        value={asunto}
        onChange={(evento) => setAsunto(evento.target.value)}
      />

      <label className="formulario-etiqueta" htmlFor="contacto-mensaje">
        Mensaje<Obligatorio />
      </label>
      <textarea
        className="formulario-input formulario-textarea"
        id="contacto-mensaje"
        maxLength={5000}
        rows={5}
        required
        value={mensaje}
        onChange={(evento) => setMensaje(evento.target.value)}
      />

      {/* Explica qué significa el asterisco de los campos obligatorios */}
      <p className="formulario-nota">
        Los campos con <span className="formulario-obligatorio">*</span> son obligatorios.
      </p>

      {/* role="status" y role="alert" hacen que los lectores de pantalla lean el mensaje */}
      {exito && (
        <p className="formulario-exito" role="status">
          Mensaje enviado. Te responderemos lo antes posible.
        </p>
      )}
      {error && (
        <p className="formulario-error" role="alert">
          {error}
        </p>
      )}

      {/* Desactivado mientras se envía para evitar envíos repetidos */}
      <button className="boton boton-principal" type="submit" disabled={enviando}>
        {enviando ? 'Enviando...' : 'Enviar'}
      </button>

      {/* Vuelve a «Mi garaje» si hay sesión; si no, al inicio de sesión */}
      <p className="formulario-texto">
        <Link className="formulario-enlace" to={haySesion() ? '/garaje' : '/'}>
          {haySesion() ? 'Volver a Mi garaje' : 'Volver al inicio de sesión'}
        </Link>
      </p>
    </form>
  )
}

export default ContactoForm
