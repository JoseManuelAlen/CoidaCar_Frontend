import { Navigate } from 'react-router'
import PaginaConFoto from '../components/PaginaConFoto'
import VehiculoForm from '../components/VehiculoForm'
import { haySesion } from '../sesion'

// Página para añadir un vehículo nuevo al garaje
function NuevoVehiculoPage() {
  // Si no hay sesión iniciada, volvemos al login
  if (!haySesion()) {
    return <Navigate to="/" replace />
  }

  return (
    <PaginaConFoto>
      <VehiculoForm />
    </PaginaConFoto>
  )
}

export default NuevoVehiculoPage
