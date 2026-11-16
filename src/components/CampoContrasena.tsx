import { useState } from 'react'
// Los estilos (formulario-contrasena, formulario-ojo) están con los del resto de formularios
import './Formulario.css'

// Propiedades del campo
type Props = {
  id: string
  valor: string
  alCambiar: (valor: string) => void
  // "current-password" en el login y "new-password" en el registro
  autoComplete: string
}

// Campo de contraseña con un botón de ojo para ver lo que se ha escrito.
// La etiqueta (<label>) la pone cada formulario, apuntando al mismo id.
function CampoContrasena({ id, valor, alCambiar, autoComplete }: Props) {
  // true cuando el usuario pulsa el ojo para ver la contraseña escrita
  const [verPassword, setVerPassword] = useState(false)

  return (
    <div className="formulario-contrasena">
      <input
        className="formulario-input"
        id={id}
        // Si verPassword es true se muestra el texto; si no, los puntos
        type={verPassword ? 'text' : 'password'}
        autoComplete={autoComplete}
        required
        value={valor}
        onChange={(evento) => alCambiar(evento.target.value)}
      />
      <button
        className="formulario-ojo"
        type="button"
        aria-label={verPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
        aria-controls={id}
        onClick={() => setVerPassword(!verPassword)}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Ojo abierto */}
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
          {/* Cuando la contraseña se ve, el ojo aparece tachado para ocultarla */}
          {verPassword && <path d="M4 4l16 16" />}
        </svg>
      </button>
    </div>
  )
}

export default CampoContrasena
