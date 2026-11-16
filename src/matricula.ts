// Formato de las matrículas españolas para mostrarlas en pantalla.
// Contempla los dos modelos:
//   - Actual (desde 2000):   0000 - XXX      (ej. 1234 - BCD)
//   - Provincial (antiguo):  XX - 0000 - XX  (ej. MA - 1234 - AB, M - 1234 - A)
// La regla es la misma para los dos: un guion entre cada grupo de letras y de números.
export function formatearMatricula(matricula: string) {
  // Nos quedamos solo con letras y números, en mayúsculas: "ma–1234 ab" -> "MA1234AB"
  let limpia = matricula.toUpperCase().replace(/[^A-Z0-9]/g, '')

  // En el modelo provincial es fácil escribir un cero en lugar de la letra O
  // ("0U8831NA" en vez de "OU8831NA"). Si las letras de la provincia llevan
  // un cero junto a una letra, ese cero es en realidad una O.
  const provincial = limpia.match(/^([A-Z0]{2})(\d{4})([A-Z]{1,2})$/)
  if (provincial && /[A-Z]/.test(provincial[1])) {
    limpia = provincial[1].replace(/0/g, 'O') + provincial[2] + provincial[3]
  }

  // Separamos los grupos de letras y de números: "MA1234AB" -> ["MA", "1234", "AB"]
  const grupos = limpia.match(/[A-Z]+|[0-9]+/g)

  // Si no queda nada (matrícula vacía o rara), la mostramos tal cual
  if (!grupos) {
    return matricula
  }

  // Unimos los grupos con un guion: "MA - 1234 - AB"
  return grupos.join(' - ')
}
