import PaginaLibro from '../components/PaginaLibro'
import RegisterForm from '../components/RegisterForm'

// Página de registro de un nuevo usuario
function RegisterPage() {
  return (
    <PaginaLibro
      titulo="Crea tu cuenta"
      subtitulo="Guarda tus vehículos en un solo lugar."
    >
      <RegisterForm />
    </PaginaLibro>
  )
}

export default RegisterPage
