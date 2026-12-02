import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate, useOutletContext } from 'react-router'
import { eliminarVehiculo, type Vehiculo } from '../api'
import { formatearMatricula } from '../matricula'
import DialogoConfirmar from '../components/DialogoConfirmar'
import FichaVehiculo from '../components/FichaVehiculo'
import IconoVehiculo from '../components/IconoVehiculo'
import TablaMantenimientos from '../components/TablaMantenimientos'
import type { ContextoPrincipal } from '../pages/PrincipalPage'

// Vista "Mi garaje": cada vehículo es una tarjeta, una debajo de otra (en ordenador y en móvil).
// Al pulsar una tarjeta, la hoja del vehículo se abre justo debajo (como un acordeón).
// Los vehículos los pide la página principal y llegan con useOutletContext.
function VistaGaraje() {
  const navigate = useNavigate()
  const { vehiculos, quitarVehiculo } = useOutletContext<ContextoPrincipal>()

  // Al volver de editar un vehículo o de un mantenimiento, esa vista nos dice (con "state")
  // qué vehículo abrir y qué aviso mostrar (ver VehiculoForm y MantenimientoForm).
  // En los demás casos no se abre ninguno, salvo que el usuario tenga un solo vehículo:
  // entonces se abre ese directamente.
  const location = useLocation()
  const idAbrir: string | undefined = location.state?.idAbrir
  const avisoAlVolver: string | undefined = location.state?.aviso
  const idUnico = vehiculos.length === 1 ? vehiculos[0].idCoche : null

  // Identificador del vehículo cuya tarjeta está abierta (null si no hay ninguna)
  const [idActivo, setIdActivo] = useState<string | null>(idAbrir ?? idUnico)

  // Vehículo que el usuario quiere eliminar (null si el diálogo está cerrado)
  const [aEliminar, setAEliminar] = useState<Vehiculo | null>(null)
  const [eliminando, setEliminando] = useState(false)
  const [errorEliminar, setErrorEliminar] = useState('')

  // Mensaje breve que aparece abajo tras una acción
  const [aviso, setAviso] = useState(avisoAlVolver ?? '')

  // Referencias a los botones de las tarjetas, para darles el foco más tarde
  const tarjetas = useRef<Map<string, HTMLButtonElement>>(new Map())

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

  // Cuando se abre una tarjeta, la desplazamos a la vista
  // (podría quedar por encima de la pantalla)
  useEffect(() => {
    if (idActivo !== null) {
      tarjetas.current.get(idActivo)?.scrollIntoView({ block: 'nearest' })
    }
  }, [idActivo])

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

      // Si solo queda un vehículo, abrimos su hoja; si quedan varios, ninguna.
      // Llevamos el foco a la primera tarjeta (o al título si no queda ninguna)
      // para que quien usa el teclado no salte al principio de la página
      setIdActivo(restantes.length === 1 ? restantes[0].idCoche : null)
      if (restantes.length > 0) {
        setTimeout(() => tarjetas.current.get(restantes[0].idCoche)?.focus(), 0)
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
  // Si el vehículo pedido ya no existe, no queda ninguna tarjeta abierta
  const activo = vehiculos.find((v) => v.idCoche === idActivo) ?? null

  // Texto del contador: "1 vehículo" o "N vehículos"
  const textoContador = vehiculos.length === 1 ? '1 vehículo' : `${vehiculos.length} vehículos`

  // Hoja de un vehículo, debajo de su tarjeta: su ficha a la izquierda
  // y sus mantenimientos a la derecha (en móvil, uno debajo del otro).
  // La "key" hace que el sello se vuelva a estampar (se repita la animación)
  // cada vez que se cambia de vehículo.
  function dibujarHoja(vehiculo: Vehiculo) {
    return (
      <section
        className="garaje-hoja garaje-hoja-acordeon"
        id={`hoja-${vehiculo.idCoche}`}
        role="region"
        aria-labelledby={`tarjeta-${vehiculo.idCoche}`}
        key={vehiculo.idCoche}
      >
        {/* Ficha del vehículo, a la izquierda */}
        <div className="garaje-ficha">
          <h3 className="garaje-ficha-nombre">
            {vehiculo.marca} {vehiculo.modelo}
          </h3>
          <FichaVehiculo vehiculo={vehiculo} onAviso={setAviso} />

          {/* Botones burdeos, como todos los de la web */}
          <div className="garaje-ficha-acciones">
            <button
              className="boton boton-principal"
              type="button"
              onClick={() => navigate(`/garaje/editar-vehiculo/${vehiculo.idCoche}`)}
            >
              Editar datos
            </button>
            <button
              className="boton boton-principal"
              type="button"
              onClick={() => {
                setErrorEliminar('')
                setAEliminar(vehiculo)
              }}
            >
              Eliminar vehículo
            </button>
          </div>
        </div>

        {/* Hoja de mantenimientos, a la derecha */}
        <TablaMantenimientos idCoche={vehiculo.idCoche} onAviso={setAviso} />
      </section>
    )
  }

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

      {/* Tarjetas una debajo de otra; la hoja se abre justo debajo de la tarjeta pulsada
          (como un acordeón). Cada tarjeta es un botón que abre o cierra su hoja. */}
      {!garajeVacio && (
        <div className="garaje-acordeon">
          {vehiculos.map((vehiculo) => {
            const elegido = vehiculo.idCoche === activo?.idCoche
            return (
              <div key={vehiculo.idCoche} className="garaje-acordeon-elemento">
                <button
                  ref={(boton) => {
                    // Guardamos el botón para poder darle el foco más tarde
                    if (boton) tarjetas.current.set(vehiculo.idCoche, boton)
                    else tarjetas.current.delete(vehiculo.idCoche)
                  }}
                  className="garaje-tarjeta"
                  type="button"
                  id={`tarjeta-${vehiculo.idCoche}`}
                  aria-expanded={elegido}
                  aria-controls={`hoja-${vehiculo.idCoche}`}
                  // Si la tarjeta ya está abierta, se cierra; si no, se abre la de este vehículo
                  onClick={() => setIdActivo(elegido ? null : vehiculo.idCoche)}
                >
                  {/* Icono a la izquierda; a su derecha, el nombre y la matrícula */}
                  <IconoVehiculo tipo={vehiculo.tipoVehiculo} className="garaje-tarjeta-icono" />
                  <span className="garaje-tarjeta-textos">
                    <span className="garaje-pestana-nombre">
                      {vehiculo.marca} {vehiculo.modelo}
                    </span>
                    <span className="garaje-pestana-matricula">
                      {formatearMatricula(vehiculo.matricula)}
                    </span>
                  </span>
                </button>

                {elegido && dibujarHoja(vehiculo)}
              </div>
            )
          })}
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
