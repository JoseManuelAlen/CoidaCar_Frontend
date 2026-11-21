import { Outlet, useLocation } from 'react-router'
import PaginaLibro from '../components/PaginaLibro'

// Textos de la portada para cada formulario de esta página, según la dirección.
// Para añadir otro formulario (por ejemplo, restablecer la contraseña):
// se añade aquí su dirección con sus textos y su <Route> en App.tsx.
const PORTADAS: Record<string, { titulo: string; subtitulo: string }> = {
  '/': {
    titulo: 'Tu libro de mantenimientos',
    subtitulo: 'Gestiona el mantenimiento de tus vehículos.',
  },
  '/registro': {
    titulo: 'Crea tu cuenta',
    subtitulo: 'Guarda tus vehículos en un solo lugar.',
  },
}

// Página de acceso: el libro abierto con la portada a la izquierda.
// En la hoja de la derecha, <Outlet /> carga el formulario que toca según la dirección
// (inicio de sesión en "/", registro en "/registro").
function LoginPage() {
  const { pathname } = useLocation()
  const portada = PORTADAS[pathname] ?? PORTADAS['/']

  return (
    <PaginaLibro titulo={portada.titulo} subtitulo={portada.subtitulo}>
      <Outlet />
    </PaginaLibro>
  )
}

export default LoginPage
