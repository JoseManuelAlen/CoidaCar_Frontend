// Asterisco (*) que se pone junto a la etiqueta de un campo obligatorio.
// Se oculta al lector de pantalla porque el campo ya lleva "required",
// y el lector ya anuncia que es obligatorio.
// El estilo (formulario-obligatorio) está en Formulario.css.
function Obligatorio() {
  return (
    <span className="formulario-obligatorio" aria-hidden="true">
      {' '}
      *
    </span>
  )
}

export default Obligatorio
