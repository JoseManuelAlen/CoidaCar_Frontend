import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { registrarUsuario } from '../api'
import './Formulario.css'

// Tarjeta con el formulario de registro.
// Envía nombre, apellidos y email al servidor. Usuario y contraseña
// todavía no se envían porque aún no existen en la base de datos.
function RegisterForm() {
  const [nombre, setNombre] = useState('')
  const [apellidos, setApellidos] = useState('')
  const [email, setEmail] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [exito, setExito] = useState(false)
  const [error, setError] = useState(false)
  const navigate = useNavigate()

  async function enviarFormulario(evento: FormEvent) {
    evento.preventDefault()
    setEnviando(true)
    setError(false)

    try {
      await registrarUsuario({ nombre, apellidos, email })
      setExito(true)
      // Tras 2 segundos mostrando el mensaje, vamos al inicio de sesión
      setTimeout(() => navigate('/'), 2000)
    } catch (excepcion) {
      console.error(excepcion)
      setError(true)
      setEnviando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={enviarFormulario}>
      <h2 className="formulario-titulo">Crea tu cuenta</h2>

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
        required
        value={email}
        onChange={(evento) => setEmail(evento.target.value)}
      />

      {/* Estos campos todavía no se envían al servidor */}
      <label className="formulario-etiqueta" htmlFor="usuario">
        Usuario
      </label>
      <input className="formulario-input" id="usuario" type="text" />

      <label className="formulario-etiqueta" htmlFor="contrasena">
        Contraseña
      </label>
      <input className="formulario-input" id="contrasena" type="password" />

      <label className="formulario-etiqueta" htmlFor="repetir-contrasena">
        Repetir contraseña
      </label>
      <input className="formulario-input" id="repetir-contrasena" type="password" />

      {exito && <p className="formulario-exito">Usuario registrado correctamente</p>}
      {error && <p className="formulario-error">No se ha podido completar el registro</p>}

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
