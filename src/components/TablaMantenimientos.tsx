import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { eliminarMantenimiento, obtenerMantenimientos, type Mantenimiento } from '../api'
import { formatearFecha } from '../formato'
import DialogoConfirmar from './DialogoConfirmar'
// Los estilos (garaje-revisiones, garaje-tabla...) están en la hoja del garaje
import '../pages/PrincipalPage.css'

// La tabla siempre dibuja al menos estas filas, aunque estén vacías, para que parezca una hoja pautada
const FILAS_HOJA = 5

// Propiedades de la tabla
type Props = {
  idCoche: string
  // Para mostrar el aviso flotante de «Mi garaje» (ej. tras eliminar)
  onAviso: (texto: string) => void
}

// Hoja de mantenimientos de un vehículo: pide la lista al servidor y la muestra en una tabla.
// «Mi garaje» la vuelve a crear (con "key") al cambiar de pestaña, así que
// cada vez empieza cargando y pide los mantenimientos del vehículo nuevo.
function TablaMantenimientos({ idCoche, onAviso }: Props) {
  const navigate = useNavigate()
  const [mantenimientos, setMantenimientos] = useState<Mantenimiento[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(false)
  // Número de intento: al pulsar «Reintentar» sube en 1 y eso vuelve a pedir la lista
  const [intento, setIntento] = useState(0)

  // Pide los mantenimientos al aparecer la tabla y en cada reintento.
  // "cargando" ya empieza en true, así que no hace falta cambiarlo aquí.
  useEffect(() => {
    obtenerMantenimientos(idCoche)
      .then((lista) => setMantenimientos(lista))
      .catch((excepcion) => {
        console.error(excepcion)
        setError(true)
      })
      .finally(() => setCargando(false))
  }, [idCoche, intento])

  // Botón "Reintentar": vuelve a mostrar "cargando" y pide la lista otra vez
  function reintentar() {
    setCargando(true)
    setError(false)
    setIntento(intento + 1)
  }

  // Ventana para elegir el mantenimiento: qué botón la abrió ('editar' o 'eliminar'),
  // o null si está cerrada
  const [accion, setAccion] = useState<'editar' | 'eliminar' | null>(null)
  // Id del mantenimiento marcado en la ventana ('' si todavía no se ha marcado ninguno)
  const [idElegido, setIdElegido] = useState('')
  const [eliminando, setEliminando] = useState(false)
  const [errorDialogo, setErrorDialogo] = useState('')

  // Título de la tabla, al que vuelve el foco tras eliminar
  // (la fila borrada desaparece y quien usa el teclado no debe saltar al principio)
  const tituloTabla = useRef<HTMLHeadingElement>(null)

  // Abre la ventana sin ningún mantenimiento marcado
  function abrirDialogo(nuevaAccion: 'editar' | 'eliminar') {
    setIdElegido('')
    setErrorDialogo('')
    setAccion(nuevaAccion)
  }

  // Botón «Editar» o «Eliminar» de la ventana
  async function confirmarDialogo() {
    const elegido = mantenimientos.find((otro) => otro.idMantenimiento === idElegido)
    if (!elegido) {
      setErrorDialogo('Elige un mantenimiento de la lista.')
      return
    }

    // Editar: va a la página del formulario de ese mantenimiento
    if (accion === 'editar') {
      navigate(`/garaje/${idCoche}/editar-mantenimiento/${elegido.idMantenimiento}`)
      return
    }

    // Eliminar: lo borra en el servidor y lo quita de la tabla
    setEliminando(true)
    setErrorDialogo('')

    try {
      await eliminarMantenimiento(idCoche, elegido.idMantenimiento)
      setMantenimientos(
        mantenimientos.filter((otro) => otro.idMantenimiento !== elegido.idMantenimiento),
      )
      onAviso(`«${elegido.titulo}» se ha eliminado de la hoja.`)
      setAccion(null)
      setTimeout(() => tituloTabla.current?.focus(), 0)
    } catch (excepcion) {
      console.error(excepcion)
      setErrorDialogo('No se ha podido eliminar. Comprueba tu conexión e inténtalo de nuevo.')
    } finally {
      setEliminando(false)
    }
  }

  const listaVacia = !cargando && !error && mantenimientos.length === 0
  // Filas en blanco que faltan para completar la hoja
  const filasVacias = Math.max(0, FILAS_HOJA - mantenimientos.length)

  return (
    <div className="garaje-revisiones">
      {/* Título de la tabla y, a su derecha, el botón para añadir */}
      <div className="garaje-revisiones-cabecera">
        <h4
          className="garaje-tabla-titulo"
          id={`titulo-mantenimientos-${idCoche}`}
          ref={tituloTabla}
          tabIndex={-1}
        >
          Revisiones y mantenimientos
        </h4>
        <button
          className="boton boton-principal"
          type="button"
          onClick={() => navigate(`/garaje/${idCoche}/nuevo-mantenimiento`)}
        >
          Añadir mantenimiento
        </button>
      </div>

      {cargando && (
        <p className="garaje-revisiones-nota" role="status">
          Cargando mantenimientos...
        </p>
      )}

      {error && (
        <div className="garaje-revisiones-error" role="alert">
          <p>No se han podido cargar los mantenimientos.</p>
          <button className="boton boton-principal" type="button" onClick={reintentar}>
            Reintentar
          </button>
        </div>
      )}

      <table className="garaje-tabla" aria-labelledby={`titulo-mantenimientos-${idCoche}`}>
        <thead>
          <tr>
            {/* Solo la fecha y lo que se hizo; el resto de datos se ve al editar */}
            <th scope="col">Fecha</th>
            <th scope="col">Trabajo</th>
          </tr>
        </thead>
        <tbody>
          {mantenimientos.map((mantenimiento) => {
            return (
              <tr key={mantenimiento.idMantenimiento} className="garaje-tabla-fila">
                <td className="garaje-tabla-fecha">{formatearFecha(mantenimiento.fecha)}</td>
                <td>
                  <span className="garaje-tabla-trabajo">{mantenimiento.titulo}</span>
                  {/* La descripción no se ve en la fila: solo en la ventana emergente.
                      Este texto oculto es para que el lector de pantalla la lea igualmente. */}
                  {mantenimiento.descripcion && (
                    <span className="garaje-oculto">{mantenimiento.descripcion}</span>
                  )}
                  {/* Ventana emergente con la descripción: aparece al pasar el ratón por la fila.
                      Se oculta al lector de pantalla porque ya lee el texto oculto de arriba. */}
                  {mantenimiento.descripcion && (
                    <span className="garaje-tabla-detalle" aria-hidden="true">
                      {mantenimiento.descripcion}
                    </span>
                  )}
                </td>
              </tr>
            )
          })}

          {/* Filas en blanco: solo dibujan la pauta, así que se ocultan al lector de pantalla */}
          {Array.from({ length: filasVacias }, (_, numero) => (
            <tr key={`vacia-${numero}`} aria-hidden="true">
              <td />
              <td />
            </tr>
          ))}
        </tbody>
      </table>

      {/* Debajo de la tabla: editar o eliminar un mantenimiento.
          Cada botón abre una ventana para elegir cuál. */}
      {mantenimientos.length > 0 && (
        <div className="garaje-revisiones-acciones">
          {/* Botones de icono: "aria-label" da el nombre al lector de pantalla
              y "title" lo muestra al pasar el ratón */}
          <button
            className="boton boton-principal garaje-boton-icono"
            type="button"
            aria-label="Editar"
            title="Editar"
            onClick={() => abrirDialogo('editar')}
          >
            {/* Icono de lápiz */}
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
              <path d="M17 3a2.85 2.85 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
              <path d="m15 5 4 4" />
            </svg>
          </button>
          <button
            className="boton boton-principal garaje-boton-icono"
            type="button"
            aria-label="Eliminar"
            title="Eliminar"
            onClick={() => abrirDialogo('eliminar')}
          >
            {/* Icono de papelera */}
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
              <path d="M3 6h18" />
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
            </svg>
          </button>
        </div>
      )}

      {/* Hoja sin mantenimientos: el sello «Vacío» y una pista para empezar */}
      {listaVacia && (
        <>
          <div className="garaje-sello" aria-hidden="true">
            <span>Vacío</span>
          </div>
          <p className="garaje-revisiones-nota">
            Todavía no hay mantenimientos. Añade el primero con «Añadir mantenimiento».
          </p>
        </>
      )}

      {/* Ventana para elegir el mantenimiento que se quiere editar o eliminar */}
      <DialogoConfirmar
        abierto={accion !== null}
        titulo={
          accion === 'eliminar'
            ? '¿Qué mantenimiento quieres eliminar?'
            : '¿Qué mantenimiento quieres editar?'
        }
        textoConfirmar={accion === 'eliminar' ? 'Eliminar' : 'Editar'}
        textoConfirmando="Eliminando..."
        confirmando={eliminando}
        error={errorDialogo}
        onConfirmar={confirmarDialogo}
        onCancelar={() => setAccion(null)}
      >
        {/* Lista con un círculo (radio) por mantenimiento: solo se puede marcar uno */}
        <fieldset className="garaje-elegir">
          <legend className="garaje-oculto">Mantenimientos</legend>
          {mantenimientos.map((mantenimiento) => (
            <label key={mantenimiento.idMantenimiento} className="garaje-elegir-opcion">
              <input
                type="radio"
                name="mantenimiento-elegido"
                value={mantenimiento.idMantenimiento}
                checked={idElegido === mantenimiento.idMantenimiento}
                disabled={eliminando}
                onChange={() => {
                  setIdElegido(mantenimiento.idMantenimiento)
                  setErrorDialogo('')
                }}
              />
              <span className="garaje-elegir-fecha">{formatearFecha(mantenimiento.fecha)}</span>
              <span className="garaje-elegir-titulo">{mantenimiento.titulo}</span>
            </label>
          ))}
        </fieldset>

        {accion === 'eliminar' && (
          <p className="garaje-elegir-aviso">
            Desaparecerá de la hoja. Esta acción no se puede deshacer.
          </p>
        )}
      </DialogoConfirmar>
    </div>
  )
}

export default TablaMantenimientos
