---
name: CoidaCar
description: El libro de revisiones de tus vehículos, con una pestaña y una hoja para cada uno.
colors:
  tapa: "#6e1f2b"
  tapa-oscura: "#561722"
  tapa-texto: "#f1dfe2"
  tapa-noche: "#360e15"
  tinta: "#1b1b1f"
  tinta-suave: "#4a4a52"
  fondo: "#ffffff"
  hoja: "#ffffff"
  hoja-gris: "#f4f2ee"
  pauta: "#d9d6cf"
  antracita: "#383e42"
  pauta-fuerte: "#a8a399"
  sello: "#433a8f"
  sello-claro: "#ecebf6"
  error: "#b42318"
  error-oscuro: "#8c1b12"
  error-claro: "#fbeae8"
  exito: "#1f6f43"
  exito-claro: "#e6f2ea"
  mascara: "#000000"
typography:
  display:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "60px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  display-movil:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "40px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  portada:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "44px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  portada-media:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  portada-movil:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "32px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline-vacio:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    letterSpacing: "-0.01em"
  headline-movil:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "28px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  sello:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "26px"
    fontWeight: 800
    letterSpacing: "0.18em"
  sello-movil:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    letterSpacing: "0.18em"
  title-dialogo:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  placa:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    letterSpacing: "0.1em"
  title-tabla:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "22px"
    fontWeight: 800
  marca:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    letterSpacing: "0.16em"
  marca-movil:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 800
    letterSpacing: "0.16em"
  dato-destacado:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 800
  title-estado:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 700
  body-grande:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.5
  body-entrada:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  body-pequeno:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  nav:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 600
  nav-movil:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 600
  label:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    letterSpacing: "0.06em"
  label-sello:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 800
    letterSpacing: "0.08em"
rounded:
  canto: "2px"
  esquina: "4px"
spacing:
  xxs: "4px"
  xs: "8px"
  sm: "14px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  xxl: "44px"
  pagina: "56px"
components:
  button-primary:
    backgroundColor: "{colors.tapa}"
    textColor: "{colors.hoja}"
    typography: "{typography.body}"
    rounded: "{rounded.esquina}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.tapa-oscura}"
    textColor: "{colors.hoja}"
  button-secondary:
    backgroundColor: "{colors.hoja}"
    textColor: "{colors.tinta}"
    typography: "{typography.body}"
    rounded: "{rounded.esquina}"
    padding: "0 22px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.hoja-gris}"
    textColor: "{colors.tinta}"
  input:
    backgroundColor: "{colors.hoja}"
    textColor: "{colors.tinta}"
    typography: "{typography.body}"
    rounded: "{rounded.esquina}"
    padding: "0 14px"
    height: "48px"
  header:
    backgroundColor: "{colors.tapa}"
    textColor: "{colors.hoja}"
    typography: "{typography.marca}"
    height: "72px"
    padding: "0 24px"
  nav-link:
    textColor: "{colors.tapa-texto}"
    typography: "{typography.nav}"
    padding: "0 14px"
  nav-link-active:
    textColor: "{colors.hoja}"
  tab:
    backgroundColor: "{colors.hoja-gris}"
    textColor: "{colors.tinta-suave}"
    rounded: "{rounded.esquina}"
    padding: "10px 20px"
    height: "56px"
  tab-hover:
    backgroundColor: "{colors.pauta}"
    textColor: "{colors.tinta}"
  tab-active:
    backgroundColor: "{colors.hoja}"
    textColor: "{colors.tinta}"
  plate:
    backgroundColor: "{colors.hoja}"
    textColor: "{colors.tinta}"
    typography: "{typography.placa}"
    rounded: "{rounded.esquina}"
    padding: "6px 16px"
  chip-proximamente:
    textColor: "{colors.sello}"
    typography: "{typography.label-sello}"
    rounded: "{rounded.canto}"
    padding: "2px 8px"
  dialog:
    backgroundColor: "{colors.hoja}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.esquina}"
    padding: "28px 28px 24px"
    width: "460px"
  toast:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.hoja}"
    rounded: "{rounded.esquina}"
    padding: "14px 20px"
  message-error:
    backgroundColor: "{colors.error-claro}"
    textColor: "{colors.error}"
    typography: "{typography.body-pequeno}"
    padding: "10px 14px"
  message-success:
    backgroundColor: "{colors.exito-claro}"
    textColor: "{colors.exito}"
    typography: "{typography.body-pequeno}"
    padding: "10px 14px"
---

# Design System: CoidaCar

## Overview

**Creative North Star: "Libro de revisiones"**

CoidaCar se presenta como el libro de revisiones que el fabricante entrega con cada vehículo: una tapa de vinilo burdeos, hojas blancas con pauta gris piedra, tinta casi negra para escribir y una tinta violeta de sello reservada para marcar estados. Cada vehículo es una pestaña del libro y su ficha es una hoja pautada lista para sellar. La cabecera y la portada de las páginas de acceso son la tapa; todo lo demás es la hoja.

El sistema es plano y de papel: la profundidad se dibuja con reglas de tinta de 1 px y con la pauta, nunca con sombras difusas. Las esquinas son casi rectas (4 px). Una sola familia, Libre Franklin, hace todo el trabajo: títulos en peso 800 con el tracking cerrado, etiquetas en mayúsculas espaciadas como las cabeceras de las casillas de un formulario impreso, la marca en mayúsculas muy espaciadas como el rótulo de una tapa. La densidad es la de un documento: datos alineados con números tabulares, filas separadas por la pauta.

Compromisos de marca que limitan el sistema: el único elemento fijo es el nombre CoidaCar; toda la interfaz está en español; el resultado no debe parecer infantil. La rejilla de tarjetas de SaaS y la foto de coche como decorado quedan rechazadas: el mundo anterior («El garaje bien cuidado», crema y verde con foto) está retirado.

**Key Characteristics:**
- Tapa burdeos para la cabecera, la portada y la acción principal; hoja blanca para el contenido, sobre un fondo de página blanco.
- Reglas de tinta de 1 px en lugar de sombras; pauta gris piedra para separar filas.
- Tinta violeta de sello solo para estados: «Vacío», «Próximamente», el foco del teclado y la selección de texto.
- Una sola familia (Libre Franklin 400 a 800), títulos en 800 con tracking negativo y etiquetas en mayúsculas espaciadas.
- Esquinas casi rectas (4 px; 2 px en la etiqueta «Próximamente»).
- Movimiento corto y con propósito: el sello se estampa, la pauta se traza mientras se carga.

## Colors

Una paleta de libro impreso: un burdeos de tapa, blanco y gris piedra de papel, tinta casi negra y un violeta de sello que solo aparece para decir en qué estado está algo.

### Primary
- **Burdeos de tapa** (tapa): cabecera, portada de las páginas de acceso, todos los botones (salvo «Cancelar» del diálogo), franja superior de la pestaña abierta, enlaces de texto en formularios, cursor de escritura y controles nativos (`caret-color`, `accent-color`).
- **Burdeos de tapa en sombra** (tapa-oscura): solo el hover de los botones.
- **Rosa pálido de rótulo** (tapa-texto): texto secundario sobre la tapa (enlaces del menú en reposo, subtítulo de la portada).
- **Burdeos noche** (tapa-noche): fondo del diálogo modal, siempre al 45 % de opacidad. El fondo oscurecido es burdeos muy oscuro, nunca negro.

### Secondary
- **Violeta de sello** (sello): el sello «Vacío» de la hoja de mantenimientos vacía, la etiqueta «Próximamente» junto a acciones sin construir y el contorno de foco (2 px, separado 2 px).
- **Violeta lavado** (sello-claro): fondo del texto seleccionado.

### Neutral
- **Gris antracita** (antracita): fondo del pie de página.
- **Tinta** (tinta): texto principal, bordes estructurales del libro (contorno, lomo, hoja, diálogo, placa), botón secundario, fondo del aviso flotante.
- **Tinta suave** (tinta-suave): textos secundarios, etiquetas de campo, cabeceras de tabla, pestañas en reposo.
- **Fondo** (fondo): blanco (#ffffff), solo para el fondo de la página, la mesa sobre la que se apoya el libro. Las hojas también son blancas, así que se separan del fondo por su borde de tinta.
- **Hoja** (hoja): fondo de las hojas (la del garaje, los estados, el libro vacío, la del acceso, la pestaña abierta, los campos y el diálogo), texto sobre la tapa. Se usa también como blanco translúcido sobre la tapa y sobre la tinta (filete de la portada al 30 %, separador del menú al 35 %, hover del menú al 45 %, borde interior del aviso al 25 %, fondo de las letras del sello al 85 %).
- **Hoja gris** (hoja-gris): pestañas en reposo y hover del botón secundario.
- **Pauta** (pauta): las líneas de la hoja (filas de la tabla, filas de datos, líneas de carga), el hover de las pestañas y el texto del pie de página.
- **Pauta fuerte** (pauta-fuerte): borde de los campos de formulario y de las pestañas cerradas.
- **Máscara** (mascara): solo como canal alfa en el `mask-image` que difumina la fila de pestañas en móvil. Nunca es un color visible.

### Estados
- **Rojo de error** (error), **rojo de error oscuro** (error-oscuro) y **rojo lavado** (error-claro): mensajes de error, borde del estado de error y aviso «ITV caducada» de la ficha. No se usa en botones: también los de eliminar son burdeos.
- **Verde de éxito** (exito) y **verde lavado** (exito-claro): mensaje de éxito (cuenta creada).

### Named Rules
**The Sello Rule.** El violeta de sello solo marca estados: «Vacío», «Próximamente», el foco y la selección. Nunca decora, nunca es un botón ni un enlace.

**The Tapa Rule.** El burdeos es la tapa y la acción principal. Una pantalla tiene una sola acción burdeos rellena.

## Typography

**Display Font:** Libre Franklin (con Arial, sans-serif)
**Body Font:** Libre Franklin (con Arial, sans-serif)

**Character:** Una grotesca americana de documento técnico, la letra de los libros de mantenimiento impresos. En peso 800 y con tracking cerrado da títulos firmes y adultos; en mayúsculas espaciadas hace de cabecera de casilla.

### Hierarchy
- **Display** (800, 60px, 1.1, -0.03em; 40px en móvil): el título de página, «Mi garaje». Uno por página.
- **Portada** (800, 44px, -0.02em; 34px por debajo de 960px, 32px en móvil): el título de la tapa en inicio de sesión y registro.
- **Headline** (800, 34px, -0.02em; 28px en móvil): el nombre del vehículo en su ficha. El título del libro vacío usa 30px y -0.01em.
- **Sello** (800, 26px, 0.18em, mayúsculas; 20px en móvil): el texto dentro del sello.
- **Title** (800, 24px): título del diálogo y matrícula en la placa (0.1em, números tabulares). 22px para el título de la tabla de mantenimientos («Revisiones y mantenimientos»); 20px para los kilómetros destacados y la marca de la cabecera (0.16em, mayúsculas; 17px en móvil); 18px en 700 para el título de un estado (cargando, error).
- **Body** (400, 16px, 1.5): texto corriente y campos. 18px para el subtítulo de página, 17px para textos de entrada (subtítulo de portada, texto del libro vacío) con un máximo de 30 a 44ch, 15px para notas y mensajes.
- **Nav** (600, 15px; 14px en móvil): enlaces de la cabecera.
- **Label** (700, 13px, 0.06em, mayúsculas): etiquetas de campo, términos de la ficha, cabeceras de tabla. La matrícula en la pestaña usa 13px en 600 con 0.08em.
- **Label de sello** (800, 11px, 0.08em, mayúsculas): la etiqueta «Próximamente».

### Named Rules
**The One Family Rule.** Libre Franklin de 400 a 800 y nada más. La jerarquía sale del peso, el tamaño y el tracking, no de una segunda familia.

**The Tabular Rule.** Matrículas, kilómetros, fechas y contadores llevan `font-variant-numeric: tabular-nums`.

## Layout

El contenido vive en un contenedor de 1200px centrado, con 24px de margen lateral (16px en móvil). La cabecera mide 72px de alto (60px en móvil). «Mi garaje» y las páginas de añadir o editar un vehículo o un mantenimiento comparten la misma estructura: cabecera de página con el título a la izquierda y la acción a la derecha, debajo la fila de pestañas y la hoja. En las páginas de editar y de mantenimientos hay una sola pestaña fija (la del vehículo), con su ficha a la izquierda y el formulario a la derecha. La hoja se divide en ficha (340px) y contenido; por debajo de 960px se apila. Las páginas de acceso son un libro abierto centrado de 1040px como máximo, con portada y hoja en proporción 5:7 (1:1.6 por debajo de 960px); por debajo de 680px la portada pasa a estar encima de la hoja, pero el libro mantiene su contorno, las esquinas, el filete de la portada y la hoja blanca; el lomo pasa a ser una línea horizontal entre portada y hoja.

Ritmo de espaciado observado: 4, 8, 14, 16, 24, 32 y 44px dentro de los componentes; 56px de relleno vertical en la página del libro y 48/72px arriba y abajo en el garaje. Puntos de corte: 960px (la hoja se apila), 768px (cabecera y garaje compactos), 680px (el libro de acceso se apila), 480px (filas de formulario en columna y botones del diálogo a todo el ancho).

En móvil, la fila de pestañas se desplaza en horizontal y difumina su borde derecho cuando quedan pestañas por ver; la tabla de mantenimientos tiene pocas columnas y no oculta ninguna.

## Elevation & Depth

El sistema es plano. No hay sombras difusas: los planos se separan con reglas de tinta de 1 px (contorno del libro, lomo, hoja, diálogo) y las filas con la pauta. Las únicas `box-shadow` son líneas interiores nítidas que dibujan material del libro, nunca elevación.

### Shadow Vocabulary
- **Filete de tapa** (`box-shadow: inset 0 0 0 10px var(--color-tapa), inset 0 0 0 11px rgba(255, 255, 255, 0.3)`): la línea grabada dentro de la portada. Se quita en móvil.
- **Franja de pestaña abierta** (`box-shadow: inset 0 3px 0 var(--color-tapa)`): la marca burdeos sobre la pestaña activa.
- **Borde interior del aviso** (`box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.25)`): separa el aviso flotante del contenido sin sombra.

### Named Rules
**The Ruled Edge Rule.** Si algo necesita separarse de lo que tiene detrás, lleva una regla de tinta de 1 px, no una sombra.

## Shapes

Esquinas casi rectas: 4px en botones, campos, el libro, la hoja, la placa, el sello, el diálogo, los estados y el aviso; 2px solo en la etiqueta «Próximamente». Las pestañas redondean solo arriba (4px 4px 0 0) y la hoja bajo ellas deja recta su esquina superior izquierda (0 4px 4px 4px) para que la pestaña abierta se funda con ella. En móvil, el libro de acceso pierde contorno y radio.

Los grosores de línea tienen significado: 1px para estructura y pauta, 2px para la cabecera de tabla, el subrayado del título del diálogo y el borde de la placa, 3px para el marco exterior del sello y la raya de la página actual en el menú. El sello lleva doble marco (3px fuera, 1px dentro) y va girado -8°.

## Components

### Buttons
Rectos y firmes, de 48px de alto.
- **Shape:** esquinas casi rectas (4px), relleno horizontal de 22px, texto en 700 a 16px.
- **Primary:** tapa con texto blanco; hover a tapa-oscura. Es el botón de toda la web: iniciar sesión, guardar, «Añadir mantenimiento», «Reintentar», «Editar datos», «Eliminar vehículo», «Editar» y «Eliminar» de la tabla y el de confirmar del diálogo.
- **Secondary:** hoja con borde de tinta de 1px; hover a hoja-gris. Solo para «Cancelar» del diálogo, para que no se confunda con la acción que confirma.
- **Hover / Focus:** cambio de color en 0.15s ease-out; foco con contorno violeta de 2px separado 2px. Desactivado: opacidad 0.6 y cursor de espera.
- **Botones de la ficha:** «Editar datos» y «Eliminar vehículo», uno encima de otro a todo el ancho de la ficha, separados 10px.
- **Elegir un mantenimiento:** las filas de la tabla no llevan botones ni se pueden elegir; al pasar el ratón se marcan en hoja-gris. Debajo de la tabla, centrados y separados 12px, dos botones cuadrados de 48px con los colores invertidos (fondo blanco, borde de 2px e icono de 22px en burdeos; en hover se llenan de burdeos con el icono blanco): lápiz para «Editar» y papelera para «Eliminar» (con `aria-label` y `title`). Siempre están activos; si la hoja está vacía no se muestran. Cada uno abre el diálogo del libro con la pregunta «¿Qué mantenimiento quieres editar?» o «¿Qué mantenimiento quieres eliminar?» y la lista de mantenimientos para marcar uno (ver «Diálogo para elegir un mantenimiento»).
- **Diálogo para elegir un mantenimiento:** una línea por mantenimiento, separadas por la pauta (también encima de la primera), de 48px de alto como mínimo y relleno de 8px 10px: un círculo (radio) de 20px en burdeos, la fecha a 15px en tinta suave y el título en 700. Se puede pulsar toda la línea; en hover, fondo hoja-gris; la marcada lleva fondo hoja-gris y franja burdeos de 3px a la izquierda. Si hay muchos, la lista se desplaza dentro del diálogo (320px de alto como máximo). Al abrir no hay ninguno marcado; si se confirma sin marcar, sale el error «Elige un mantenimiento de la lista.». «Editar» lleva a la página de ese mantenimiento. Al eliminar, debajo de la lista va «Desaparecerá de la hoja. Esta acción no se puede deshacer.» y el botón «Eliminar» lo borra en el mismo diálogo y después muestra el aviso flotante.
- **Ventana emergente de descripción:** al pasar el ratón por una fila, si el mantenimiento tiene descripción aparece justo debajo del trabajo una nota blanca con borde de tinta de 1px, radio 4px, relleno 10px 14px, texto de 15px y hasta 320px de ancho. Entra en 0.15s bajando 4px. En la fila no se ve la descripción: solo la fecha y el título.
- **«Añadir mantenimiento»:** junto al título de la tabla; a todo el ancho por debajo de 480px.

### Chips
- **«Próximamente»:** borde violeta de sello de 1px, radio de 2px, 11px en 800 y mayúsculas espaciadas. Acompaña a una acción que aún no existe: la acción se queda en tinta suave, sin subrayado, con `aria-disabled` y sigue siendo enfocable; al pulsarla aparece un aviso flotante.

### Cards / Containers
- **La hoja:** borde de tinta de 1px, radio 4px, sin sombra, fondo blanco (hoja) sobre el blanco de la página; ficha de 340px separada por un lomo de tinta y relleno de 32px (22px 18px en móvil).
- **Estados (cargando, error, vacío):** misma hoja con borde de tinta (rojo de error para el estado de error). El libro vacío se centra con 64px 32px de relleno.
- **Libro de acceso:** portada burdeos y hoja blanca unidas por un lomo de tinta, todo dentro de un contorno de tinta de 1px.

### Inputs / Fields
- **Style:** 48px de alto, borde pauta-fuerte de 1px, radio 4px, fondo blanco, relleno de 14px. Etiqueta encima en estilo Label. Las listas desplegables llevan una flecha propia dibujada en SVG con la tinta.
- **Hover:** el borde pasa a tinta suave.
- **Focus:** el borde pasa a tinta y aparece el contorno violeta de sello de 2px pegado al campo.
- **Texto largo:** el cuadro de varias líneas (descripción) mide 96px como mínimo, con relleno de 12px 14px, y solo se estira hacia abajo.
- **Obligatorio:** un asterisco (*) en burdeos de tapa y 700 al final de la etiqueta de cada campo obligatorio. Al final de cada formulario, justo antes de los mensajes y del botón, la nota «Los campos con * son obligatorios.» (15px, tinta suave, 16px por debajo). El inicio de sesión no lleva ni asteriscos ni nota: sus dos campos son obligatorios y es evidente. Los campos opcionales no llevan ninguna marca. Un campo que solo es obligatorio en algunos casos (los km de un mantenimiento, si se indica cada cuántos km repetirlo) muestra el asterisco solo entonces.
- **Grupo:** varios campos con título propio (ej. «Repetir») se separan con una línea de pauta arriba; título en 700 a 16px y una línea de ayuda de 15px en tinta suave.
- **Check:** casilla de 20px con el texto de 16px a su lado; toda la etiqueta se puede pulsar. Mide 48px de alto, como un campo, para alinearse con el campo de al lado (ej. «Nunca ha pasado la ITV» junto a «Fecha de la última ITV»). Al marcarlo, ese campo se desactiva: fondo hoja-gris, texto tinta suave, vacío y sin asterisco.
- **Fechas:** las fechas no pueden ser futuras (matriculación, última ITV, mantenimiento); la de la última ITV tampoco puede ser anterior a la matriculación.
- **Contraseña:** botón de ojo de 44px dentro del campo, a la derecha, en tinta suave (tinta en hover); tachado cuando la contraseña está visible.
- **Error / Success:** mensaje en bloque con fondo lavado (error-claro o exito-claro), texto de color pleno en 600 a 15px y relleno de 10px 14px.

### Navigation
- **Cabecera:** franja de tapa a todo el ancho, 72px de alto. La marca «CoidaCar» a la izquierda en 800, mayúsculas, 0.16em.
- **Enlaces:** 15px en 600, tapa-texto en reposo; en hover pasan a blanco con una raya inferior blanca al 45 %; la página actual lleva raya blanca plena de 3px. «Cerrar sesión» se separa con una línea blanca al 35 %. El foco en la cabecera es blanco y hacia dentro, para verse sobre el burdeos.
- **Móvil:** 60px de alto y márgenes de 16px.

### Pie de página
En todas las páginas, franja gris antracita a todo el ancho. Contenido con el mismo ancho máximo que la cabecera (1200px), relleno de 20px 24px y texto de 14px en pauta (gris claro). A la izquierda «© año CoidaCar · Tu libro de mantenimientos»; a la derecha «Aviso legal · Privacidad · Contacto» (de momento texto sin enlace). Si la página es corta, baja hasta el borde inferior de la ventana. Por debajo de 768px, todo centrado y en dos líneas, con relleno de 16px.

### Pestañas de vehículo
La seña del sistema. Cada vehículo es una pestaña de 56px de alto mínimo con el nombre (16px, 700, cortado con «…») y la matrícula debajo (Label de 13px). Cerradas: hoja-gris con borde pauta-fuerte; hover a pauta. Abierta: blanca, borde de tinta, unida a la hoja (sin borde inferior) y con la franja burdeos de 3px arriba. Al entrar en «Mi garaje» no hay ninguna abierta y debajo no se ve hoja: solo la fila de pestañas sobre su raya de tinta (salvo al volver de editar un vehículo o de añadir, editar o cancelar un mantenimiento, que abre la de ese vehículo). Pulsar la pestaña abierta la cierra y vuelve a no verse hoja. Se navegan con las flechas del teclado; solo la abierta (o la primera, si no hay ninguna abierta) entra en el recorrido con Tab. En «Añadir vehículo» una pestaña fija «Nuevo vehículo / Hoja en blanco» ocupa el mismo lugar.

### Placa de matrícula
Blanca, borde de tinta de 2px, radio 4px, 24px en 800 con 0.1em y números tabulares. Centrada en la ficha.

### Datos de la ficha
Lista de datos del vehículo: Tipo, Combustible, Matriculación, Última ITV, Próxima ITV y Kilómetros. Cada uno en una línea separada por la pauta, con el nombre a la izquierda en Label y el valor a la derecha en 600. Las fechas en el formato de la web («5 mar 2024»). Última ITV sin fecha: «Nunca ha pasado la ITV». Próxima ITV: si el servidor no da fecha (no hay reglas para ese tipo de vehículo) la línea no aparece; si la fecha ya pasó, va en rojo de error y debajo un triángulo de peligro de 18px con «ITV caducada» en 700 a 15px, también en rojo. Las pestañas no llevan aviso de ITV. A la derecha de la fecha de la última ITV (separado 10px), un botón cuadrado de 26px con un lápiz de 14px: blanco con borde de 2px e icono burdeos; en hover se llena de burdeos con el icono blanco. Sale en todas las páginas con ficha. Abre el diálogo «Fecha de la última ITV» con el campo de fecha (a todo el ancho; no futura ni anterior a la matriculación) y el check «Nunca ha pasado la ITV», y los botones «Cancelar» y «Guardar». Los errores salen dentro del diálogo; al guardar se cierra, la ficha se actualiza y en «Mi garaje» sale el aviso flotante.

### Tabla de mantenimientos
La hoja del vehículo, a la derecha de la ficha. Encima, el título «Revisiones y mantenimientos» (22px, 800) a la izquierda y el botón «Añadir mantenimiento» a la derecha. Solo muestra la fecha y lo que se hizo: columnas Fecha y Trabajo. Los km, el lugar, el precio y el próximo mantenimiento no se ven en la tabla; se consultan y cambian al editar. Cabecera en Label sobre una regla de tinta de 2px; filas de 52px como mínimo separadas por la pauta, texto a 15px con números tabulares y centrado en vertical. En Trabajo, el título en 700; la descripción solo sale en la ventana emergente. Si hay menos de cinco mantenimientos, se completan filas vacías hasta cinco para que siga pareciendo una hoja pautada. Editar y eliminar se hacen desde el diálogo para elegir un mantenimiento; al eliminar, después se muestra el aviso flotante. No lleva número de hoja al pie.

### Sello
El movimiento propio del mundo. Sobre la tabla de mantenimientos vacía y pautada, un sello violeta de doble marco, girado -8°, con el estado en mayúsculas muy espaciadas: «Vacío». Entra en 0.4s con `cubic-bezier(0.16, 1, 0.3, 1)`, desde un 135 % de tamaño hasta asentarse, y se vuelve a estampar al cambiar de pestaña. No recibe eventos de puntero.

### Diálogo de confirmación
Elemento `<dialog>` nativo de hasta 460px: hoja blanca con borde de tinta, título de 24px subrayado por una regla de tinta de 2px, botones abajo a la derecha («Cancelar» primero y con el foco, luego el botón burdeos que confirma). Fondo burdeos noche al 45 %. Entra en 0.2s subiendo 8px. En móvil los botones se reparten el ancho.

### Aviso flotante
Abajo en el centro, a 24px del borde: fondo de tinta, texto blanco en 600, radio 4px, borde interior blanco al 25 %. Entra en 0.25s subiendo 12px y se va solo a los 5 segundos. Confirma lo que se acaba de hacer en «Mi garaje»: eliminar un vehículo o un mantenimiento, cambiar la última ITV desde la ficha, editar un vehículo y añadir o editar un mantenimiento (estos tres vuelven enseguida al garaje con la pestaña del vehículo abierta, sin mensaje verde en el formulario).

### Carga
La hoja traza su pauta: cuatro líneas de 44px de alto que se dibujan de izquierda a derecha una tras otra (2.4s, en bucle, 0.2s de desfase), bajo el texto «Abriendo tu libro...».

## Do's and Don'ts

### Do:
- **Do** separar planos con reglas de tinta de 1px y filas con la pauta.
- **Do** usar las variables de `src/index.css` (`--color-tapa`, `--color-tinta`, `--color-sello`...) en lugar de valores escritos a mano.
- **Do** reservar el violeta de sello para estados: «Vacío», «Próximamente», foco y selección.
- **Do** poner un solo título de página (h1) por pantalla.
- **Do** mostrar las funciones aún no construidas como «Próximamente»: visibles, enfocables y con un aviso al pulsarlas.
- **Do** confirmar las acciones destructivas con el diálogo del libro (`DialogoConfirmar`), con «Cancelar» enfocado por defecto.
- **Do** usar números tabulares en matrículas, kilómetros, fechas y contadores.
- **Do** mantener toda la interfaz en español y con un tono adulto.
- **Do** respetar `prefers-reduced-motion`: sin transiciones ni animaciones.

### Don't:
- **Don't** poner etiquetas o antetítulos (eyebrows) encima de los títulos.
- **Don't** usar sombras difusas para separar o elevar; las únicas sombras son líneas interiores nítidas.
- **Don't** usar el violeta de sello como color de marca, de botón o de enlace.
- **Don't** dejar botones muertos y silenciosos para funciones que no existen.
- **Don't** usar `window.confirm` ni diálogos del navegador.
- **Don't** volver a la rejilla de tarjetas de SaaS ni a la foto de coche como decorado.
- **Don't** añadir una segunda familia tipográfica.
- **Don't** hacer que la interfaz parezca infantil: ni radios por encima de 4px ni colores fuera de esta paleta.
