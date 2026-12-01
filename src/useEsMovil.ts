import { useEffect, useState } from 'react'

// Mismo corte que el CSS para móvil (@media (max-width: 768px))
const CONSULTA_MOVIL = '(max-width: 768px)'

// Dice si la pantalla tiene ancho de móvil, y se actualiza al cambiar el tamaño de la ventana
// (por ejemplo, al girar el móvil). Sirve cuando en móvil hay que dibujar otra cosa,
// no solo cambiar estilos (eso se hace con @media en el CSS).
export function useEsMovil(): boolean {
  const [esMovil, setEsMovil] = useState(() => window.matchMedia(CONSULTA_MOVIL).matches)

  useEffect(() => {
    const consulta = window.matchMedia(CONSULTA_MOVIL)
    const alCambiar = () => setEsMovil(consulta.matches)
    consulta.addEventListener('change', alCambiar)
    return () => consulta.removeEventListener('change', alCambiar)
  }, [])

  return esMovil
}
