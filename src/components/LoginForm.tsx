import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { iniciarSesionServidor } from '../api'
import { guardarSesion } from '../sesion'
import CampoContrasena from './CampoContrasena'
import Obligatorio from './Obligatorio'
import './Formulario.css'

// Tarjeta con el formulario de acceso.
// Envía email y contraseña al servidor; si son correctos, lleva a la página del garaje.
function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [enviando, setEnviando] = useState(false)
  // Texto del error a mostrar; vacío si no hay error
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function enviarFormulario(evento: FormEvent) {
    evento.preventDefault()

    // Acceso de prueba solo en local (npm run dev): no consulta al servidor.
    // import.meta.env.DEV es false en el build de producción, así que allí no funciona.
    if (import.meta.env.DEV && email === 'admin@admin.com' && password === 'admin') {
      guardarSesion(email)
      navigate('/garaje')
      return
    }

    setEnviando(true)
    setError('')

    try {
      const token = await iniciarSesionServidor({ email, password })

      if (token) {
        guardarSesion(email, token)
        navigate('/garaje')
      } else {
        setError('Email o contraseña incorrectos')
      }
    } catch (excepcion) {
      // fetch falla si no hay conexión o el servidor no responde
      console.error(excepcion)
      setError('No se ha podido conectar con el servidor')
    }

    setEnviando(false)
  }

  return (
    <form className="formulario" onSubmit={enviarFormulario}>
      {/* Explica qué significa el asterisco de los campos obligatorios */}
      <p className="formulario-nota">
        Los campos con <span className="formulario-obligatorio">*</span> son obligatorios.
      </p>

      <label className="formulario-etiqueta" htmlFor="email">
        Email<Obligatorio />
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
        Contraseña<Obligatorio />
      </label>
      {/* Campo de contraseña con el botón del ojo a la derecha */}
      <CampoContrasena
        id="contrasena"
        valor={password}
        alCambiar={setPassword}
        autoComplete="current-password"
      />

      {error && (
        <p className="formulario-error" role="alert">
          {error}
        </p>
      )}

      {/* Desactivado mientras se espera la respuesta para evitar envíos repetidos */}
      <button className="boton boton-principal" type="submit" disabled={enviando}>
        {enviando ? 'Entrando...' : 'Iniciar sesión'}
      </button>

      <p className="formulario-texto">
        ¿No tienes una cuenta?{' '}
        <Link className="formulario-enlace" to="/registro">
          Regístrate
        </Link>
      </p>
    </form>
  )
}

export default LoginForm
