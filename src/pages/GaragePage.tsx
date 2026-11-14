import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { eliminarVehiculo, obtenerVehiculos, type Vehiculo } from '../api'
import { haySesion } from '../sesion'
import DialogoConfirmar from '../components/DialogoConfirmar'
import './GaragePage.css'

// Nombres para mostrar de los valores que guarda el servidor
const NOMBRES_TIPO: Record<string, string> = {
  TURISMO: 'Coche',
  MOTOCICLETA: 'Moto',
  FURGONETA: 'Furgoneta',
}

const NOMBRES_COMBUSTIBLE: Record<string, string> = {
  GASOLINA: 'Gasolina',
  DIESEL: 'Diésel',
  HIBRIDO: 'Híbrido',
  ELECTRICO: 'Eléctrico',
  GLP: 'Gas (GLP)',
  GNC: 'Gas natural (GNC)',
  OTRO: 'Otro',
}

// Formato de los kilómetros con punto de miles siempre (8.400 y no 8400)
const formatoKm = new Intl.NumberFormat('es-ES', { useGrouping: 'always' })

// Convierte "2019-03-01" en "1 mar 2019"
function formatearFecha(texto: string) {
  const fecha = new Date(`${texto}T00:00:00`)
  if (Number.isNaN(fecha.getTime())) {
    return texto
  }
  return fecha.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })
}

// Número de filas vacías que se dibujan en la hoja de revisiones
const FILAS_HOJA = 5

// Página "Mi garaje": el libro de revisiones del usuario.
// Cada vehículo es una pestaña; la pestaña elegida muestra su hoja.
function GaragePage() {
  const navigate = useNavigate()
  const [vehiculos, setVehiculos] = useState<Vehiculo[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(false)

  // Identificador del vehículo cuya pestaña está abierta
  const [idActivo, setIdActivo] = useState<number | null>(null)

  // Vehículo que el usuario quiere eliminar (null si el diálogo está cerrado)
  const [aEliminar, setAEliminar] = useState<Vehiculo | null>(null)
  const [eliminando, setEliminando] = useState(false)
  const [errorEliminar, setErrorEliminar] = useState('')

  // Mensaje breve que aparece abajo tras una acción
  const [aviso, setAviso] = useState('')

  // Referencias a los botones de las pestañas, para mover el foco con el teclado
  const pestanas = useRef<Map<number, HTMLButtonElement>>(new Map())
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

  // Pide los vehículos al servidor y guarda el resultado (o el error) cuando llega
  function pedirVehiculos() {
    obtenerVehiculos()
      .then((lista) => {
        setVehiculos(lista)
        // Abrimos la primera pestaña
        setIdActivo(lista.length > 0 ? lista[0].idCoche : null)
      })
      .catch((excepcion) => {
        console.error(excepcion)
        setError(true)
      })
      .finally(() => setCargando(false))
  }

  // Al abrir la página, pedimos los vehículos (una sola vez).
  // "cargando" ya empieza en true, así que no hace falta cambiarlo aquí.
  useEffect(() => {
    if (haySesion()) {
      pedirVehiculos()
    }
  }, [])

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

  // Botón "Reintentar": vuelve a mostrar "cargando" y pide los vehículos otra vez
  function reintentar() {
    setCargando(true)
    setError(false)
    pedirVehiculos()
  }

  // Abre una pestaña y le pone el foco
  function abrirPestana(id: number) {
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
    // El % hace que al pasar del último se vuelva al primero (y al revés)
    const siguiente = (posicion + paso + vehiculos.length) % vehiculos.length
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
      setVehiculos(restantes)
      setAviso(`${aEliminar.marca} ${aEliminar.modelo} se ha eliminado de tu garaje.`)
      setAEliminar(null)

      // Abrimos otra pestaña y llevamos el foco a ella (o al título si no queda ninguna),
      // para que quien usa el teclado no salte al principio de la página
      if (restantes.length > 0) {
        setIdActivo(restantes[0].idCoche)
        setTimeout(() => pestanas.current.get(restantes[0].idCoche)?.focus(), 0)
      } else {
        setIdActivo(null)
        setTimeout(() => tituloLista.current?.focus(), 0)
      }
    } catch (excepcion) {
      console.error(excepcion)
      setErrorEliminar('No se ha podido eliminar. Comprueba tu conexión e inténtalo de nuevo.')
    } finally {
      setEliminando(false)
    }
  }

  // Si no hay sesión iniciada, volvemos al login
  if (!haySesion()) {
    return <Navigate to="/" replace />
  }

  const listaCargada = !cargando && !error
  const garajeVacio = listaCargada && vehiculos.length === 0
  const activo = vehiculos.find((v) => v.idCoche === idActivo) ?? null

  // Texto del contador: "1 vehículo" o "N vehículos"
  const textoContador = vehiculos.length === 1 ? '1 vehículo' : `${vehiculos.length} vehículos`

  return (
    <main className="garaje">
      <div className="garaje-cabecera">
        <div>
          <h1 className="garaje-titulo">Mi garaje</h1>
          <p className="garaje-subtitulo">
            {listaCargada && !garajeVacio
              ? `${textoContador} en tu libro de revisiones.`
              : 'Tus vehículos, cada uno con su hoja de revisiones.'}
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

      {/* Mientras llega la respuesta. El servidor gratuito puede tardar en despertar. */}
      {cargando && (
        <div className="garaje-estado garaje-estado-cargando" role="status">
          <div>
            <p className="garaje-estado-titulo">Abriendo tu libro...</p>
            <p className="garaje-estado-texto">
              La primera vez puede tardar unos segundos mientras el servidor arranca.
            </p>
          </div>
          {/* Las líneas de la hoja se van trazando mientras se espera */}
          <div className="garaje-cargando" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      )}

      {/* Si la carga ha fallado: explicación y botón para volver a intentarlo */}
      {!cargando && error && (
        <div className="garaje-estado garaje-estado-error" role="alert">
          <div>
            <p className="garaje-estado-titulo">No hemos podido cargar tus vehículos</p>
            <p className="garaje-estado-texto">
              Puede que no haya conexión o que el servidor no responda. Tus datos siguen guardados.
            </p>
          </div>
          <button className="boton boton-secundario" type="button" onClick={reintentar}>
            Reintentar
          </button>
        </div>
      )}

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

      {/* Libro con vehículos: pestañas arriba y la hoja del vehículo elegido debajo */}
      {listaCargada && activo && (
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
            {vehiculos.map((vehiculo) => {
              const elegido = vehiculo.idCoche === activo.idCoche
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
                  // Solo la pestaña abierta entra en el recorrido con Tab; las demás, con flechas
                  tabIndex={elegido ? 0 : -1}
                  onClick={() => setIdActivo(vehiculo.idCoche)}
                >
                  <span className="garaje-pestana-nombre">
                    {vehiculo.marca} {vehiculo.modelo}
                  </span>
                  <span className="garaje-pestana-matricula">{vehiculo.matricula}</span>
                </button>
              )
            })}
          </div>

          {/* La hoja del vehículo abierto. La "key" hace que el sello se vuelva a estampar
              (se repita la animación) cada vez que se cambia de pestaña. */}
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
              {activo.version && <p className="garaje-ficha-version">{activo.version}</p>}

              <p className="garaje-placa" aria-label={`Matrícula ${activo.matricula}`}>
                {activo.matricula}
              </p>

              <dl className="garaje-datos">
                <div>
                  <dt>Tipo</dt>
                  <dd>{NOMBRES_TIPO[activo.tipoVehiculo] ?? 'Vehículo'}</dd>
                </div>
                <div>
                  <dt>Combustible</dt>
                  <dd>{NOMBRES_COMBUSTIBLE[activo.tipoCombustible] ?? 'Sin indicar'}</dd>
                </div>
                <div>
                  <dt>Matriculación</dt>
                  <dd>{formatearFecha(activo.fechaMatriculacion)}</dd>
                </div>
                <div>
                  <dt>Kilómetros</dt>
                  <dd className="garaje-datos-km">{formatoKm.format(activo.kilometrajeActual)} km</dd>
                </div>
              </dl>

              <div className="garaje-ficha-acciones">
                {/* Editar todavía no existe: se ve, se puede enfocar y avisa al pulsarlo */}
                <button
                  className="garaje-accion"
                  type="button"
                  aria-disabled="true"
                  onClick={() => setAviso('Podrás editar los datos del vehículo muy pronto.')}
                >
                  Editar datos <span className="garaje-pronto">Próximamente</span>
                </button>
                <button
                  className="garaje-accion garaje-accion-eliminar"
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

            {/* Hoja de revisiones, a la derecha: vacía y sellada «Próximamente» */}
            <div className="garaje-revisiones">
              <table className="garaje-tabla">
                <caption className="garaje-tabla-titulo">Revisiones y mantenimientos</caption>
                <thead>
                  <tr>
                    <th scope="col">Fecha</th>
                    <th scope="col" className="garaje-tabla-num">
                      Kilómetros
                    </th>
                    <th scope="col">Trabajo realizado</th>
                    <th scope="col">Taller</th>
                  </tr>
                </thead>
                {/* Filas en blanco: solo dibujan la pauta, así que se ocultan al lector de pantalla */}
                <tbody aria-hidden="true">
                  {Array.from({ length: FILAS_HOJA }, (_, numero) => (
                    <tr key={numero}>
                      <td />
                      <td />
                      <td />
                      <td />
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* El sello: el estado de la hoja */}
              <div className="garaje-sello" aria-hidden="true">
                <span>Próximamente</span>
              </div>
              <p className="garaje-revisiones-nota">
                Pronto podrás apuntar aquí cada revisión, con su fecha, sus kilómetros y el taller.
              </p>
              {/* Número de hoja, como el folio al pie de un libro */}
              <p className="garaje-folio">
                Hoja {vehiculos.findIndex((v) => v.idCoche === activo.idCoche) + 1} de{' '}
                {vehiculos.length}
              </p>
            </div>
          </section>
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
          El vehículo con matrícula <strong>{aEliminar?.matricula}</strong> desaparecerá de tu
          garaje. Esta acción no se puede deshacer.
        </p>
      </DialogoConfirmar>

      {/* Aviso flotante. El contenedor está siempre para que los lectores de pantalla lo lean. */}
      <div className="garaje-aviso-zona" role="status">
        {aviso && <p className="garaje-aviso">{aviso}</p>}
      </div>
    </main>
  )
}

export default GaragePage
