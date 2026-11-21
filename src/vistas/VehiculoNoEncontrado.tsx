import { useNavigate } from 'react-router'

// Aviso para cuando el vehículo de la dirección no está entre los del usuario
// (por ejemplo, una dirección mal escrita o un vehículo ya eliminado).
// Lo usan las vistas de editar vehículo y de añadir o editar un mantenimiento.
function VehiculoNoEncontrado() {
  const navigate = useNavigate()

  return (
    <div className="garaje-estado garaje-estado-error" role="alert">
      <div>
        <p className="garaje-estado-titulo">No encontramos este vehículo</p>
        <p className="garaje-estado-texto">Puede que se haya eliminado de tu garaje.</p>
      </div>
      {/* Botón (no enlace) para que tenga el mismo aspecto que «Reintentar» */}
      <button className="boton boton-principal" type="button" onClick={() => navigate('/garaje')}>
        Volver a Mi garaje
      </button>
    </div>
  )
}

export default VehiculoNoEncontrado
