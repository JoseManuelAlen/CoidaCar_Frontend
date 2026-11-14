import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { registrarUsuario } from '../api'
import './Formulario.css'

// Tarjeta con el formulario de registro.
// Envía nombre, apellidos, email y contraseña al servidor.
function RegisterForm() {
  const [nombre, setNombre] = useState('')
  const [apellidos, setApellidos] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [repetirPassword, setRepetirPassword] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [exito, setExito] = useState(false)
  // Texto del error a mostrar; vacío si no hay error
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function enviarFormulario(evento: FormEvent) {
    evento.preventDefault()

    // Las dos contraseñas deben coincidir antes de enviar nada
    if (password !== repetirPassword) {
      setError('Las contraseñas no coinciden')
      return
    }

    setEnviando(true)
    setError('')

    try {
      await registrarUsuario({ nombre, apellidos, email, password })
      setExito(true)
      // Tras 2 segundos mostrando el mensaje, vamos al inicio de sesión
      setTimeout(() => navigate('/'), 2000)
    } catch (excepcion) {
      console.error(excepcion)
      setError('No se ha podido completar el registro')
      setEnviando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={enviarFormulario}>
      {/* Nombre y Apellidos en la misma línea */}
      <div className="formulario-fila">
        <div className="formulario-campo">
          <label className="formulario-etiqueta" htmlFor="nombre">
            Nombre
          </label>
          <input
            className="formulario-input"
            id="nombre"
            type="text"
            autoComplete="given-name"
            required
            value={nombre}
            onChange={(evento) => setNombre(evento.target.value)}
          />
        </div>

        <div className="formulario-campo">
          <label className="formulario-etiqueta" htmlFor="apellidos">
            Apellidos
          </label>
          <input
            className="formulario-input"
            id="apellidos"
            type="text"
            autoComplete="family-name"
            required
            value={apellidos}
            onChange={(evento) => setApellidos(evento.target.value)}
          />
        </div>
      </div>

      <label className="formulario-etiqueta" htmlFor="email">
        Email
      </label>
      <input
        className="formulario-input"
        id="email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(evento) => setEmail(evento.target.value)}
      />

      <label className="formulario-etiqueta" htmlFor="contrasena">
        Contraseña
      </label>
      <input
        className="formulario-input"
        id="contrasena"
        type="password"
        autoComplete="new-password"
        required
        value={password}
        onChange={(evento) => setPassword(evento.target.value)}
      />

      <label className="formulario-etiqueta" htmlFor="repetir-contrasena">
        Repetir contraseña
      </label>
      <input
        className="formulario-input"
        id="repetir-contrasena"
        type="password"
        autoComplete="new-password"
        required
        value={repetirPassword}
        onChange={(evento) => setRepetirPassword(evento.target.value)}
      />

      {/* role="status" y role="alert" hacen que los lectores de pantalla lean el mensaje */}
      {exito && (
        <p className="formulario-exito" role="status">
          Cuenta creada. Te llevamos al inicio de sesión...
        </p>
      )}
      {error && (
        <p className="formulario-error" role="alert">
          {error}
        </p>
      )}

      {/* Desactivado mientras se envía (o tras registrarse) para evitar envíos repetidos */}
      <button className="boton boton-principal" type="submit" disabled={enviando}>
        {enviando ? 'Registrando...' : 'Registrarse'}
      </button>

      <p className="formulario-texto">
        ¿Ya tienes una cuenta?{' '}
        <Link className="formulario-enlace" to="/">
          Inicia sesión
        </Link>
      </p>
    </form>
  )
}

export default RegisterForm
