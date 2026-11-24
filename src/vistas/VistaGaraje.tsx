import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useLocation, useNavigate, useOutletContext } from 'react-router'
import { eliminarVehiculo, type Vehiculo } from '../api'
import { formatearMatricula } from '../matricula'
import DialogoConfirmar from '../components/DialogoConfirmar'
import FichaVehiculo from '../components/FichaVehiculo'
import TablaMantenimientos from '../components/TablaMantenimientos'
import type { ContextoPrincipal } from '../pages/PrincipalPage'

// Vista "Mi garaje": cada vehículo es una pestaña; la pestaña elegida muestra su hoja.
// Los vehículos los pide la página principal y llegan con useOutletContext.
function VistaGaraje() {
  const navigate = useNavigate()
  const { vehiculos, quitarVehiculo } = useOutletContext<ContextoPrincipal>()

  // Al volver de editar un vehículo o de un mantenimiento, esa vista nos dice (con "state")
  // qué vehículo abrir y qué aviso mostrar (ver VehiculoForm y MantenimientoForm).
  // En los demás casos no se abre ninguno.
  const location = useLocation()
  const idAbrir: string | undefined = location.state?.idAbrir
  const avisoAlVolver: string | undefined = location.state?.aviso

  // Identificador del vehículo cuya pestaña está abierta (null si no hay ninguna)
  const [idActivo, setIdActivo] = useState<string | null>(idAbrir ?? null)

  // Vehículo que el usuario quiere eliminar (null si el diálogo está cerrado)
  const [aEliminar, setAEliminar] = useState<Vehiculo | null>(null)
  const [eliminando, setEliminando] = useState(false)
  const [errorEliminar, setErrorEliminar] = useState('')

  // Mensaje breve que aparece abajo tras una acción
  const [aviso, setAviso] = useState(avisoAlVolver ?? '')

  // Referencias a los botones de las pestañas, para mover el foco con el teclado
  const pestanas = useRef<Map<string, HTMLButtonElement>>(new Map())
  // Fila de pestañas y si quedan pestañas por ver a la derecha (para difuminar el borde)
  const filaPestanas = useRef<HTMLDivElement>(null)
  const [hayMasPestanas, setHayMasPestanas] = useState(false)

  // Comprueba si la fila de pestañas puede desplazarse más a la derecha
  function comprobarMasPestanas() {
    const fila = filaPestanas.current
    if (fila) {
      setHayMasPestanas(fila.scrollLeft + fila.clientWidth < fila.scrollWidth - 1)
    }
  }

  // Título "Tus vehículos", al que vuelve el foco si se borra el último
  const tituloLista = useRef<HTMLHeadingElement>(null)

  // El aviso desaparece solo a los 5 segundos
  useEffect(() => {
    if (!aviso) {
      return
    }
    const temporizador = setTimeout(() => setAviso(''), 5000)
    // Si llega otro aviso antes, cancelamos el temporizador anterior
    return () => clearTimeout(temporizador)
  }, [aviso])

  // Cuando cambia la pestaña abierta, la desplazamos a la vista
  // (en móvil las pestañas se desplazan en horizontal y la elegida podría quedar fuera)
  useEffect(() => {
    if (idActivo !== null) {
      pestanas.current.get(idActivo)?.scrollIntoView({ block: 'nearest', inline: 'center' })
    }
  }, [idActivo])

  // Al cambiar el tamaño de la ventana puede que ya quepan (o no) todas las pestañas
  useEffect(() => {
    window.addEventListener('resize', comprobarMasPestanas)
    return () => window.removeEventListener('resize', comprobarMasPestanas)
  }, [])

  // Abre una pestaña y le pone el foco
  function abrirPestana(id: string) {
    setIdActivo(id)
    pestanas.current.get(id)?.focus()
  }

  // Flechas izquierda y derecha para moverse entre pestañas (patrón estándar de pestañas)
  function teclaEnPestanas(evento: KeyboardEvent<HTMLDivElement>) {
    if (evento.key !== 'ArrowRight' && evento.key !== 'ArrowLeft') {
      return
    }
    const posicion = vehiculos.findIndex((v) => v.idCoche === idActivo)
    const paso = evento.key === 'ArrowRight' ? 1 : -1
    let siguiente
    if (posicion === -1) {
      // Ninguna abierta todavía: la derecha abre la primera y la izquierda la última
      siguiente = paso === 1 ? 0 : vehiculos.length - 1
    } else {
      // El % hace que al pasar del último se vuelva al primero (y al revés)
      siguiente = (posicion + paso + vehiculos.length) % vehiculos.length
    }
    abrirPestana(vehiculos[siguiente].idCoche)
    evento.preventDefault()
  }

  // Borra en el servidor el vehículo elegido y lo quita de la lista
  async function confirmarEliminar() {
    if (!aEliminar) {
      return
    }

    setEliminando(true)
    setErrorEliminar('')

    try {
      await eliminarVehiculo(aEliminar.idCoche)

      const restantes = vehiculos.filter((otro) => otro.idCoche !== aEliminar.idCoche)
      quitarVehiculo(aEliminar.idCoche)
      setAviso(`${aEliminar.marca} ${aEliminar.modelo} se ha eliminado de tu garaje.`)
      setAEliminar(null)

      // No queda ninguna pestaña abierta. Llevamos el foco a la primera pestaña
      // (o al título si no queda ninguna) para que quien usa el teclado no salte
      // al principio de la página
      setIdActivo(null)
      if (restantes.length > 0) {
        setTimeout(() => pestanas.current.get(restantes[0].idCoche)?.focus(), 0)
      } else {
        setTimeout(() => tituloLista.current?.focus(), 0)
      }
    } catch (excepcion) {
      console.error(excepcion)
      setErrorEliminar('No se ha podido eliminar. Comprueba tu conexión e inténtalo de nuevo.')
    } finally {
      setEliminando(false)
    }
  }

  const garajeVacio = vehiculos.length === 0
  // Si el vehículo pedido ya no existe, no queda ninguna pestaña abierta
  const activo = vehiculos.find((v) => v.idCoche === idActivo) ?? null

  // Texto del contador: "1 vehículo" o "N vehículos"
  const textoContador = vehiculos.length === 1 ? '1 vehículo' : `${vehiculos.length} vehículos`

  return (
    <>
      <div className="garaje-cabecera">
        <div>
          <h1 className="garaje-titulo">Mi garaje</h1>
          <p className="garaje-subtitulo">
            {garajeVacio
              ? 'Tus vehículos, cada uno con su hoja de mantenimiento.'
              : `${textoContador} en tu libro de mantenimiento.`}
          </p>
        </div>

        {/* Con el garaje vacío, el botón está dentro de la hoja de bienvenida */}
        {!garajeVacio && (
          <button
            className="boton boton-principal garaje-boton"
            type="button"
            onClick={() => navigate('/garaje/nuevo-vehiculo')}
          >
            Añadir vehículo
          </button>
        )}
      </div>

      <h2 className="garaje-oculto" ref={tituloLista} tabIndex={-1}>
        Tus vehículos
      </h2>

      {/* Libro vacío: todavía no hay vehículos */}
      {garajeVacio && (
        <div className="garaje-vacio">
          <p className="garaje-vacio-titulo">Tu libro está en blanco</p>
          <p className="garaje-vacio-texto">
            Añade tu primer vehículo y tendrá aquí su propia hoja de revisiones.
          </p>
          <button
            className="boton boton-principal"
            type="button"
            onClick={() => navigate('/garaje/nuevo-vehiculo')}
          >
            Añadir mi primer vehículo
          </button>
        </div>
      )}

      {/* Libro con vehículos: pestañas arriba y, si se ha elegido uno, su hoja debajo */}
      {!garajeVacio && (
        <div className="garaje-libro">
          <div
            ref={(fila) => {
              filaPestanas.current = fila
              // Al aparecer la fila, miramos si hay pestañas fuera de la vista
              if (fila) requestAnimationFrame(comprobarMasPestanas)
            }}
            className={hayMasPestanas ? 'garaje-pestanas garaje-pestanas-mas' : 'garaje-pestanas'}
            role="tablist"
            aria-label="Vehículos"
            onKeyDown={teclaEnPestanas}
            onScroll={comprobarMasPestanas}
          >
            {vehiculos.map((vehiculo, posicion) => {
              const elegido = vehiculo.idCoche === activo?.idCoche
              // Solo una pestaña entra en el recorrido con Tab (las demás, con flechas):
              // la abierta o, si no hay ninguna abierta, la primera
              const conTab = activo ? elegido : posicion === 0
              return (
                <button
                  key={vehiculo.idCoche}
                  ref={(boton) => {
                    // Guardamos el botón para poder darle el foco más tarde
                    if (boton) pestanas.current.set(vehiculo.idCoche, boton)
                    else pestanas.current.delete(vehiculo.idCoche)
                  }}
                  className="garaje-pestana"
                  type="button"
                  role="tab"
                  id={`pestana-${vehiculo.idCoche}`}
                  aria-selected={elegido}
                  aria-controls="hoja-vehiculo"
                  tabIndex={conTab ? 0 : -1}
                  // Si la pestaña ya está abierta, se cierra (no queda ninguna abierta);
                  // si no, se abre la de este vehículo
                  onClick={() => setIdActivo(elegido ? null : vehiculo.idCoche)}
                >
                  <span className="garaje-pestana-nombre">
                    {vehiculo.marca} {vehiculo.modelo}
                  </span>
                  <span className="garaje-pestana-matricula">{formatearMatricula(vehiculo.matricula)}</span>
                </button>
              )
            })}
          </div>

          {/* La hoja del vehículo abierto (solo si se ha pulsado una pestaña).
              La "key" hace que el sello se vuelva a estampar
              (se repita la animación) cada vez que se cambia de pestaña. */}
          {activo && (
          <section
            className="garaje-hoja"
            id="hoja-vehiculo"
            role="tabpanel"
            aria-labelledby={`pestana-${activo.idCoche}`}
            key={activo.idCoche}
          >
            {/* Ficha del vehículo, a la izquierda */}
            <div className="garaje-ficha">
              <h3 className="garaje-ficha-nombre">
                {activo.marca} {activo.modelo}
              </h3>
              <FichaVehiculo vehiculo={activo} onAviso={setAviso} />

              {/* Botones burdeos, como todos los de la web */}
              <div className="garaje-ficha-acciones">
                <button
                  className="boton boton-principal"
                  type="button"
                  onClick={() => navigate(`/garaje/editar-vehiculo/${activo.idCoche}`)}
                >
                  Editar datos
                </button>
                <button
                  className="boton boton-principal"
                  type="button"
                  onClick={() => {
                    setErrorEliminar('')
                    setAEliminar(activo)
                  }}
                >
                  Eliminar vehículo
                </button>
              </div>
            </div>

            {/* Hoja de mantenimientos, a la derecha */}
            <TablaMantenimientos
              idCoche={activo.idCoche}
              onAviso={setAviso}
            />
          </section>
          )}
        </div>
      )}

      {/* Diálogo para confirmar que se quiere eliminar un vehículo */}
      <DialogoConfirmar
        abierto={aEliminar !== null}
        titulo={aEliminar ? `¿Eliminar ${aEliminar.marca} ${aEliminar.modelo}?` : ''}
        textoConfirmar="Eliminar"
        textoConfirmando="Eliminando..."
        confirmando={eliminando}
        error={errorEliminar}
        onConfirmar={confirmarEliminar}
        onCancelar={() => setAEliminar(null)}
      >
        <p>
          El vehículo con matrícula <strong>{aEliminar && formatearMatricula(aEliminar.matricula)}</strong> desaparecerá de tu
          garaje. Esta acción no se puede deshacer.
        </p>
      </DialogoConfirmar>

      {/* Aviso flotante. El contenedor está siempre para que los lectores de pantalla lo lean. */}
      <div className="garaje-aviso-zona" role="status">
        {aviso && <p className="garaje-aviso">{aviso}</p>}
      </div>
    </>
  )
}

export default VistaGaraje
