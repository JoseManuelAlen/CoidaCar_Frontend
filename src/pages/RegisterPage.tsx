import PaginaLibro from '../components/PaginaLibro'
import RegisterForm from '../components/RegisterForm'

// Página de registro de un nuevo usuario
function RegisterPage() {
  return (
    <PaginaLibro
      titulo="Abre tu libro"
      subtitulo="Crea tu cuenta y guarda tus vehículos en un solo lugar."
    >
      <RegisterForm />
    </PaginaLibro>
  )
}

export default RegisterPage
