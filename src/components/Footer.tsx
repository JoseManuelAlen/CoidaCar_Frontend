import { Link } from 'react-router'
import './Footer.css'

// El año se calcula solo al cargar la web, así no hay que cambiarlo cada enero.
// Va fuera del componente para no calcularlo en cada dibujo.
const ANIO = new Date().getFullYear()

// Pie de página que se ve en todas las páginas, debajo del contenido.
// Lleva el año y la marca, la frase de la marca y los textos legales.
function Footer() {
  return (
    <footer className="pie">
      <div className="pie-contenido">
        <p className="pie-marca">
          © {ANIO} CoidaCar · Tu libro de mantenimientos
        </p>

        {/* Las páginas legales todavía no existen: por ahora son solo texto.
            Cuando se creen, cada <li> llevará un <Link to="...">, como «Contacto» */}
        <ul className="pie-legal">
          <li>Aviso legal</li>
          <li>Privacidad</li>
          <li>
            <Link className="pie-enlace" to="/contacto">
              Contacto
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  )
}

export default Footer
