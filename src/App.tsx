import { BrowserRouter, Routes, Route } from 'react-router'
import ContactoForm from './components/ContactoForm'
import Footer from './components/Footer'
import Header from './components/Header'
import LoginForm from './components/LoginForm'
import RegisterForm from './components/RegisterForm'
import LoginPage from './pages/LoginPage'
import PrincipalPage from './pages/PrincipalPage'
import VistaGaraje from './vistas/VistaGaraje'
import VistaNuevoVehiculo from './vistas/VistaNuevoVehiculo'
import VistaEditarVehiculo from './vistas/VistaEditarVehiculo'
import VistaNuevoMantenimiento from './vistas/VistaNuevoMantenimiento'
import VistaEditarMantenimiento from './vistas/VistaEditarMantenimiento'

// Componente principal: muestra la cabecera, la página que toca según la URL y el pie.
// Solo hay dos páginas. Cada una carga dentro (en su <Outlet />) el componente
// de la ruta hija que coincide con la dirección.
function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        {/* Página de acceso: el libro abierto con el formulario que toca */}
        <Route element={<LoginPage />}>
          <Route path="/" element={<LoginForm />} />
          <Route path="/registro" element={<RegisterForm />} />
          {/* Contacto: lo puede usar cualquiera, con sesión o sin ella */}
          <Route path="/contacto" element={<ContactoForm />} />
        </Route>

        {/* Página principal: pide los vehículos y carga la vista de cada acción */}
        <Route path="/garaje" element={<PrincipalPage />}>
          {/* "index" es la vista de /garaje a secas */}
          <Route index element={<VistaGaraje />} />
          <Route path="nuevo-vehiculo" element={<VistaNuevoVehiculo />} />
          {/* ":id" es el identificador del vehículo que se va a editar */}
          <Route path="editar-vehiculo/:id" element={<VistaEditarVehiculo />} />
          {/* ":id" es el identificador del vehículo al que se añade el mantenimiento */}
          <Route path=":id/nuevo-mantenimiento" element={<VistaNuevoMantenimiento />} />
          {/* ":idMantenimiento" es el identificador del mantenimiento que se va a editar */}
          <Route
            path=":id/editar-mantenimiento/:idMantenimiento"
            element={<VistaEditarMantenimiento />}
          />
        </Route>
      </Routes>
      {/* Pie de página, el mismo en todas las páginas */}
      <Footer />
    </BrowserRouter>
  )
}

export default App
