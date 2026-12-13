import { useEffect, useRef } from 'react'
import type { Mantenimiento } from '../api'
import { formatearFecha, formatearKm, formatearPrecio } from '../formato'
// Usa el mismo aspecto que la ventana de confirmar (clases "dialogo-...")
import './DialogoConfirmar.css'
import './DialogoMantenimiento.css'

type Props = {
  mantenimiento: Mantenimiento | null // null: la ventana está cerrada
  onCerrar: () => void
  onEditar: (mantenimiento: Mantenimiento) => void
  onEliminar: (mantenimiento: Mantenimiento) => void
}

// Ventana emergente con todos los datos de un mantenimiento, con botones para editarlo o eliminarlo.
// Se abre al pulsar una fila de la tabla de mantenimientos.
// Como DialogoConfirmar, usa <dialog>: oscurece el fondo y se cierra con Esc.
function DialogoMantenimiento({ mantenimiento, onCerrar, onEditar, onEliminar }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null)
  const abierto = mantenimiento !== null

  // Abrimos o cerramos el <dialog> cuando cambia el mantenimiento elegido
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
      aria-labelledby="mantenimiento-titulo"
      // Al pulsar Esc el navegador cierra la ventana: avisamos para que se actualice el estado
      onCancel={(evento) => {
        evento.preventDefault()
        onCerrar()
      }}
    >
      {mantenimiento && (
        <>
          <h2 className="dialogo-titulo" id="mantenimiento-titulo">
            {mantenimiento.titulo}
          </h2>

          {/* Datos del mantenimiento; los opcionales solo salen si tienen valor */}
          <dl className="garaje-datos mantenimiento-datos">
            <div>
              <dt>Fecha</dt>
              <dd>{formatearFecha(mantenimiento.fecha)}</dd>
            </div>
            <div>
              <dt>Lugar</dt>
              <dd>{mantenimiento.lugar === 'CASA' ? 'Casa' : 'Taller'}</dd>
            </div>
            {mantenimiento.kilometraje !== null && (
              <div>
                <dt>Kilómetros</dt>
                <dd>{formatearKm(mantenimiento.kilometraje)}</dd>
              </div>
            )}
            {mantenimiento.precio !== null && (
              <div>
                <dt>Precio</dt>
                <dd>{formatearPrecio(mantenimiento.precio)}</dd>
              </div>
            )}
            {/* Cuándo toca el siguiente (lo calcula el servidor con los intervalos) */}
            {mantenimiento.fechaProxima !== null && (
              <div>
                <dt>Próximo (fecha)</dt>
                <dd>{formatearFecha(mantenimiento.fechaProxima)}</dd>
              </div>
            )}
            {mantenimiento.kmProximo !== null && (
              <div>
                <dt>Próximo (km)</dt>
                <dd>{formatearKm(mantenimiento.kmProximo)}</dd>
              </div>
            )}
          </dl>

          {/* Descripción: texto libre, debajo de los datos */}
          {mantenimiento.descripcion && (
            <div className="mantenimiento-descripcion">
              <p className="mantenimiento-descripcion-titulo">Descripción</p>
              <p>{mantenimiento.descripcion}</p>
            </div>
          )}

          {/* "Cerrar" va primero y recibe el foco, como "Cancelar" en DialogoConfirmar */}
          <div className="dialogo-botones mantenimiento-botones">
            <button className="boton boton-secundario" type="button" autoFocus onClick={onCerrar}>
              Cerrar
            </button>
            <button
              className="boton boton-principal"
              type="button"
              onClick={() => onEditar(mantenimiento)}
            >
              Editar
            </button>
            <button
              className="boton boton-principal"
              type="button"
              onClick={() => onEliminar(mantenimiento)}
            >
              Eliminar
            </button>
          </div>
        </>
      )}
    </dialog>
  )
}

export default DialogoMantenimiento
