import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { eliminarMantenimiento, obtenerMantenimientos, type Mantenimiento } from '../api'
import { formatearFecha } from '../formato'
import DialogoConfirmar from './DialogoConfirmar'
import DialogoMantenimiento from './DialogoMantenimiento'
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

  // Mantenimiento que el usuario quiere eliminar (null si el diálogo está cerrado)
  const [aEliminar, setAEliminar] = useState<Mantenimiento | null>(null)
  const [eliminando, setEliminando] = useState(false)
  const [errorEliminar, setErrorEliminar] = useState('')

  // Mantenimiento cuyos datos se ven en la ventana emergente (null si está cerrada)
  const [aVer, setAVer] = useState<Mantenimiento | null>(null)

  // Título de la tabla, al que vuelve el foco tras eliminar
  // (la fila borrada desaparece y quien usa el teclado no debe saltar al principio)
  const tituloTabla = useRef<HTMLHeadingElement>(null)

  // Botón papelera de una fila: abre el diálogo para confirmar
  function pedirEliminar(mantenimiento: Mantenimiento) {
    setErrorEliminar('')
    setAEliminar(mantenimiento)
  }

  // Botón «Eliminar» del diálogo: lo borra en el servidor y lo quita de la tabla
  async function confirmarEliminar() {
    if (!aEliminar) {
      return
    }

    setEliminando(true)
    setErrorEliminar('')

    try {
      await eliminarMantenimiento(idCoche, aEliminar.idMantenimiento)
      setMantenimientos(
        mantenimientos.filter((otro) => otro.idMantenimiento !== aEliminar.idMantenimiento),
      )
      onAviso(`«${aEliminar.titulo}» se ha eliminado de la hoja.`)
      setAEliminar(null)
      setTimeout(() => tituloTabla.current?.focus(), 0)
    } catch (excepcion) {
      console.error(excepcion)
      setErrorEliminar('No se ha podido eliminar. Comprueba tu conexión e inténtalo de nuevo.')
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
            {/* Columna de los botones: sin texto visible, solo para el lector de pantalla */}
            <th scope="col">
              <span className="garaje-oculto">Acciones</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {mantenimientos.map((mantenimiento) => {
            return (
              <tr key={mantenimiento.idMantenimiento} className="garaje-tabla-fila">
                {/* Al pulsar la fecha o el trabajo se abre la ventana con todos sus datos */}
                <td
                  className="garaje-tabla-fecha garaje-tabla-pulsable"
                  onClick={() => setAVer(mantenimiento)}
                >
                  {formatearFecha(mantenimiento.fecha)}
                </td>
                <td
                  className="garaje-tabla-celda-trabajo garaje-tabla-pulsable"
                  onClick={() => setAVer(mantenimiento)}
                >
                  {/* El título es un botón para poder abrir la ventana también con el teclado */}
                  <button
                    className="garaje-tabla-trabajo"
                    type="button"
                    aria-label={`Ver detalles de ${mantenimiento.titulo}`}
                  >
                    {mantenimiento.titulo}
                  </button>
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
                {/* Botones de esta fila: actúan solo sobre este mantenimiento.
                    "aria-label" dice al lector de pantalla cuál es (ej. «Editar Cambio de aceite»)
                    y "title" muestra el nombre del botón al pasar el ratón */}
                <td className="garaje-tabla-acciones">
                  <div className="garaje-tabla-botones">
                    <button
                      className="boton boton-principal garaje-boton-icono"
                      type="button"
                      aria-label={`Editar ${mantenimiento.titulo}`}
                      title="Editar"
                      onClick={() =>
                        navigate(
                          `/garaje/${idCoche}/editar-mantenimiento/${mantenimiento.idMantenimiento}`,
                        )
                      }
                    >
                      {/* Icono de lápiz */}
                      <svg
                        width="18"
                        height="18"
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
                      aria-label={`Eliminar ${mantenimiento.titulo}`}
                      title="Eliminar"
                      onClick={() => pedirEliminar(mantenimiento)}
                    >
                      {/* Icono de papelera */}
                      <svg
                        width="18"
                        height="18"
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
                </td>
              </tr>
            )
          })}

          {/* Filas en blanco: solo dibujan la pauta, así que se ocultan al lector de pantalla */}
          {Array.from({ length: filasVacias }, (_, numero) => (
            <tr key={`vacia-${numero}`} aria-hidden="true">
              <td />
              <td />
              <td />
            </tr>
          ))}
        </tbody>
      </table>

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

      {/* Ventana con todos los datos del mantenimiento pulsado */}
      <DialogoMantenimiento
        mantenimiento={aVer}
        onCerrar={() => setAVer(null)}
        // Editar: va a la página de editar ese mantenimiento
        onEditar={(elegido) =>
          navigate(`/garaje/${idCoche}/editar-mantenimiento/${elegido.idMantenimiento}`)
        }
        // Eliminar: cierra esta ventana y abre la de confirmar
        onEliminar={(elegido) => {
          setAVer(null)
          pedirEliminar(elegido)
        }}
      />

      {/* Diálogo para confirmar que se quiere eliminar el mantenimiento de esa fila */}
      <DialogoConfirmar
        abierto={aEliminar !== null}
        titulo={aEliminar ? `¿Eliminar «${aEliminar.titulo}»?` : ''}
        textoConfirmar="Eliminar"
        textoConfirmando="Eliminando..."
        confirmando={eliminando}
        error={errorEliminar}
        onConfirmar={confirmarEliminar}
        onCancelar={() => setAEliminar(null)}
      >
        <p>
          El mantenimiento del{' '}
          <strong>{aEliminar && formatearFecha(aEliminar.fecha)}</strong> desaparecerá de la hoja.
          Esta acción no se puede deshacer.
        </p>
      </DialogoConfirmar>
    </div>
  )
}

export default TablaMantenimientos
