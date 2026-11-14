import type { ReactNode } from 'react'
import './PaginaLibro.css'

// Propiedades de la plantilla
type Props = {
  titulo: string // texto grande de la portada
  subtitulo: string // frase bajo el título
  children: ReactNode // el formulario, que va en la hoja de la derecha
}

// Plantilla común para login y registro.
// Se ve como un libro de revisiones abierto:
// a la izquierda la portada burdeos y a la derecha la hoja blanca con el formulario.
function PaginaLibro({ titulo, subtitulo, children }: Props) {
  return (
    <main className="libro">
      <div className="libro-abierto">
        <section className="libro-portada">
          <h1 className="libro-portada-titulo">{titulo}</h1>
          <p className="libro-portada-subtitulo">{subtitulo}</p>
        </section>

        <section className="libro-hoja">{children}</section>
      </div>
    </main>
  )
}

export default PaginaLibro
