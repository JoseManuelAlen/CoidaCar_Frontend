import { useEffect, useRef, type ReactNode } from 'react'
import './DialogoConfirmar.css'

// Propiedades que recibe el diálogo
type Props = {
  abierto: boolean
  titulo: string
  children: ReactNode // texto explicativo
  textoConfirmar: string
  textoConfirmando: string // texto del botón mientras se hace la acción
  confirmando: boolean
  error: string // vacío si no hay error
  onConfirmar: () => void
  onCancelar: () => void
}

// Ventana de confirmación con el estilo de la web, para acciones peligrosas como borrar.
// Usa el elemento <dialog> del navegador, que ya se encarga de:
// oscurecer el fondo, mantener el foco dentro y cerrarse con la tecla Esc.
function DialogoConfirmar({
  abierto,
  titulo,
  children,
  textoConfirmar,
  textoConfirmando,
  confirmando,
  error,
  onConfirmar,
  onCancelar,
}: Props) {
  const dialogo = useRef<HTMLDialogElement>(null)

  // Abrimos o cerramos el <dialog> cuando cambia la propiedad "abierto"
  useEffect(() => {
    const elemento = dialogo.current
    if (!elemento) {
      return
    }
    if (abierto && !elemento.open) {
      elemento.showModal()
    }
    if (!abierto && elemento.open) {
      elemento.close()
    }
  }, [abierto])

  return (
    <dialog
      ref={dialogo}
      className="dialogo"
      aria-labelledby="dialogo-titulo"
      aria-describedby="dialogo-texto"
      // Al pulsar Esc el navegador cierra el diálogo: avisamos para que se actualice el estado
      onCancel={(evento) => {
        evento.preventDefault()
        if (!confirmando) {
          onCancelar()
        }
      }}
    >
      <h2 className="dialogo-titulo" id="dialogo-titulo">
        {titulo}
      </h2>
      <div className="dialogo-texto" id="dialogo-texto">
        {children}
      </div>

      {error && (
        <p className="dialogo-error" role="alert">
          {error}
        </p>
      )}

      <div className="dialogo-botones">
        {/* "Cancelar" va primero y recibe el foco, para que Intro no borre sin querer */}
        <button
          className="boton boton-secundario"
          type="button"
          autoFocus
          disabled={confirmando}
          onClick={onCancelar}
        >
          Cancelar
        </button>
        <button
          className="boton boton-principal"
          type="button"
          disabled={confirmando}
          onClick={onConfirmar}
        >
          {confirmando ? textoConfirmando : textoConfirmar}
        </button>
      </div>
    </dialog>
  )
}

export default DialogoConfirmar
