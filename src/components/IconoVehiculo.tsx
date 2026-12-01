// Dibujo del vehículo visto de lado, con líneas (sin relleno), según su tipo:
// coche (TURISMO), moto (MOTOCICLETA) o furgoneta (FURGONETA).
// Si el tipo no es ninguno de esos, se dibuja el coche.
// Toma el color del texto que lo rodea ("currentColor"), así que se colorea desde el CSS.
// Es decorativo: se oculta al lector de pantalla, que ya lee el nombre del vehículo.
// Más adelante se podrá sustituir por la foto del vehículo.
type Props = {
  tipo: string // tipoVehiculo, en mayúsculas como lo envía el servidor
  className?: string
}

function IconoVehiculo({ tipo, className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {tipo === 'MOTOCICLETA' && <Moto />}
      {tipo === 'FURGONETA' && <Furgoneta />}
      {tipo !== 'MOTOCICLETA' && tipo !== 'FURGONETA' && <Coche />}
    </svg>
  )
}

// Coche: carrocería baja con el techo redondeado
function Coche() {
  return (
    <>
      {/* Carrocería: desde la rueda de atrás, por el techo, hasta la rueda de delante */}
      <path d="M11 24H6a2 2 0 0 1-2-2v-5a2 2 0 0 1 1.6-2L14 13l7-6.5a4 4 0 0 1 2.7-1h16.6a4 4 0 0 1 2.7 1L50 13l8.4 2a2 2 0 0 1 1.6 2v5a2 2 0 0 1-2 2h-5" />
      {/* Bajo del coche, entre las dos ruedas */}
      <path d="M21 24h22" />
      {/* Línea de las ventanillas y el poste que las separa */}
      <path d="M14 13h36" />
      <path d="M32 5.5V13" />
      {/* Ruedas */}
      <circle cx="16" cy="24" r="5" />
      <circle cx="48" cy="24" r="5" />
    </>
  )
}

// Moto: dos ruedas grandes, el asiento, el depósito y la horquilla delantera
function Moto() {
  return (
    <>
      {/* Ruedas */}
      <circle cx="13" cy="23" r="7" />
      <circle cx="51" cy="23" r="7" />
      {/* Desde la rueda de atrás sube al asiento y sigue por el depósito */}
      <path d="M13 23l7-9h11l4-4h7" />
      {/* Motor: de la rueda de atrás hacia el centro */}
      <path d="M22 23h9l4-9" />
      {/* Horquilla: del manillar a la rueda de delante */}
      <path d="M43 6l8 17" />
      {/* Manillar */}
      <path d="M40 6h6" />
    </>
  )
}

// Furgoneta: caja alta con la cabina delante
function Furgoneta() {
  return (
    <>
      {/* Carrocería: caja alta y morro corto delante */}
      <path d="M11 24H6a2 2 0 0 1-2-2V8a3 3 0 0 1 3-3h33l9 9 9 2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-5" />
      {/* Bajo, entre las dos ruedas */}
      <path d="M21 24h22" />
      {/* Ventanilla de la cabina */}
      <path d="M40 5v9h9" />
      {/* Ventana lateral de la caja */}
      <path d="M9 9h25v5H9z" />
      {/* Ruedas */}
      <circle cx="16" cy="24" r="5" />
      <circle cx="48" cy="24" r="5" />
    </>
  )
}

export default IconoVehiculo
