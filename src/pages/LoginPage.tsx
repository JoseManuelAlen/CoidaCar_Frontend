import PaginaLibro from '../components/PaginaLibro'
import LoginForm from '../components/LoginForm'

// Página de inicio de sesión
function LoginPage() {
  return (
    <PaginaLibro
      titulo="Tu libro de mantenimientos"
      subtitulo="Gestiona el mantenimiento de tus vehículos."
    >
      <LoginForm />
    </PaginaLibro>
  )
}

export default LoginPage
