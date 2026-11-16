import { BrowserRouter, Routes, Route } from 'react-router'
import Header from './components/Header'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import GaragePage from './pages/GaragePage'
import NuevoVehiculoPage from './pages/NuevoVehiculoPage'
import EditarVehiculoPage from './pages/EditarVehiculoPage'
import NuevoMantenimientoPage from './pages/NuevoMantenimientoPage'
import EditarMantenimientoPage from './pages/EditarMantenimientoPage'

// Componente principal: muestra la cabecera y la página que toca según la URL
function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/registro" element={<RegisterPage />} />
        <Route path="/garaje" element={<GaragePage />} />
        <Route path="/garaje/nuevo-vehiculo" element={<NuevoVehiculoPage />} />
        {/* ":id" es el identificador del vehículo que se va a editar */}
        <Route path="/garaje/editar-vehiculo/:id" element={<EditarVehiculoPage />} />
        {/* ":id" es el identificador del vehículo al que se añade el mantenimiento */}
        <Route path="/garaje/:id/nuevo-mantenimiento" element={<NuevoMantenimientoPage />} />
        {/* ":idMantenimiento" es el identificador del mantenimiento que se va a editar */}
        <Route
          path="/garaje/:id/editar-mantenimiento/:idMantenimiento"
          element={<EditarMantenimientoPage />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
