import { Link, NavLink, useLocation, useNavigate } from 'react-router'
import { cerrarSesion, haySesion } from '../sesion'
import './Header.css'

// Cabecera superior: la "tapa" burdeos del libro de revisiones.
// Muestra la marca y, si hay sesión iniciada, la navegación y el botón para salir.
function Header() {
  const navigate = useNavigate()

  // useLocation hace que la cabecera se vuelva a dibujar cada vez que cambia la página,
  // así se actualiza al iniciar o cerrar sesión.
  const { pathname } = useLocation()

  // En el inicio de sesión y el registro nunca se muestran los enlaces privados,
  // aunque quede una sesión antigua guardada en el navegador
  const paginaPublica = pathname === '/' || pathname === '/registro'
  const conSesion = haySesion() && !paginaPublica

  function salir() {
    cerrarSesion()
    navigate('/')
  }

  return (
    <header className="cabecera">
      <div className="cabecera-contenido">
        {/* La marca lleva a la página principal: el garaje con sesión, el acceso sin ella */}
        <Link className="cabecera-marca" to={conSesion ? '/garaje' : '/'}>
          CoidaCar
        </Link>

        {conSesion && (
          <nav className="cabecera-menu" aria-label="Navegación principal">
            {/* NavLink añade la clase "active" y aria-current en la página actual */}
            <NavLink className="cabecera-enlace" to="/garaje" end>
              Mi garaje
            </NavLink>
            <NavLink className="cabecera-enlace cabecera-enlace-anadir" to="/garaje/nuevo-vehiculo">
              Añadir vehículo
            </NavLink>
            <button className="cabecera-enlace cabecera-salir" type="button" onClick={salir}>
              Cerrar sesión
            </button>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header
