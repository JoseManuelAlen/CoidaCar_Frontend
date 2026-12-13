# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proyecto

CoidaCar es una aplicación web para registrar el mantenimiento de vehículos. Su metáfora visual es un **libro de revisiones**: la cabecera es la tapa burdeos y cada vehículo tiene su pestaña y su hoja. Se está construyendo poco a poco.

Funciona contra el servidor: inicio de sesión, registro, «Mi garaje» (lista de vehículos), añadir, editar y eliminar vehículos, y ver, añadir, editar y eliminar los mantenimientos de cada vehículo en su hoja.

- Este repositorio es el **frontend**: React + TypeScript con Vite.
- El **backend** es Java con Spring Boot y está desplegado en `https://coidacar-frmo.onrender.com`. Su código está en la carpeta hermana `../CoidaCar_Backend`. Esa copia local se actualizó el 16 nov 2026 y se puede leer para conocer rutas y formatos (los mantenimientos están en `mantenimientos/`), pero puede volver a quedarse atrás respecto a lo desplegado: si algo no cuadra con el servidor o una ruta no aparece, pregunta antes de suponer.

## Forma de trabajar

- El usuario está aprendiendo a programar. Escribe código simple y claro, con comentarios breves en español que expliquen la intención.
- **Consulta antes de tomar cualquier decisión**, sobre todo las de apariencia de la interfaz. La referencia de diseño y de producto está en `DESIGN.md` y `PRODUCT.md`; si algo no está ahí, pregunta antes de inventarlo.
- No hagas commits. El usuario revisa los cambios y hace los commits él mismo.
- Al terminar una tarea, da un resumen de 3 o 4 líneas e indica cualquier cosa que hayas decidido sin consultar.

## Comandos

```bash
npm install       # instalar dependencias
npm run dev       # servidor de desarrollo de Vite
npm run build     # comprobar tipos (tsc -b) y generar dist/
npm run lint      # oxlint
npm run preview   # servir el build generado
```

Todavía no hay tests. La herramienta prevista es **Vitest**; consulta antes de instalarla.

## Arquitectura

### Rutas

La navegación usa **React Router** (paquete `react-router`). Solo hay **dos páginas** (`src/pages/`); cada una carga dentro, con `<Outlet />`, el componente de la ruta hija que coincide con la dirección. Las rutas están en `App.tsx`:

| Ruta | Página | Componente que carga | Qué hace |
| --- | --- | --- | --- |
| `/` | `LoginPage` | `LoginForm` | Inicio de sesión |
| `/registro` | `LoginPage` | `RegisterForm` | Crear cuenta |
| `/contacto` | `LoginPage` | `ContactoForm` | Formulario de contacto. Lo puede usar cualquiera, con sesión o sin ella; se llega desde «Contacto» del pie |
| `/garaje` | `PrincipalPage` | `VistaGaraje` | «Mi garaje»: una tarjeta por vehículo (`garaje-tarjeta`), una debajo de otra, en ordenador y en móvil. Al entrar no hay ninguna abierta (salvo si el usuario tiene un solo vehículo, que se abre directamente (también al borrar y quedar uno), o al volver de editar un vehículo o de las vistas de mantenimiento, que piden abrir la de su vehículo); al pulsar una se abre su hoja justo debajo, como un acordeón (`aria-expanded`), y al pulsarla otra vez se cierra. La hoja (`dibujarHoja`) muestra su ficha, los botones «Editar datos» y «Eliminar vehículo» y la tabla de mantenimientos |
| `/garaje/nuevo-vehiculo` | `PrincipalPage` | `VistaNuevoVehiculo` | Añadir un vehículo |
| `/garaje/editar-vehiculo/:id` | `PrincipalPage` | `VistaEditarVehiculo` | Corregir un vehículo: datos actuales a la izquierda, formulario relleno a la derecha |
| `/garaje/:id/nuevo-mantenimiento` | `PrincipalPage` | `VistaNuevoMantenimiento` | Añadir un mantenimiento: ficha del vehículo a la izquierda, formulario a la derecha |
| `/garaje/:id/editar-mantenimiento/:idMantenimiento` | `PrincipalPage` | `VistaEditarMantenimiento` | Corregir un mantenimiento: ficha del vehículo a la izquierda, formulario relleno a la derecha |

- `LoginPage` es el libro abierto (`PaginaLibro`); los textos de su portada dependen de la dirección (objeto `PORTADAS`). Para añadir otro formulario de acceso (por ejemplo, restablecer la contraseña) se añade su ruta hija en `App.tsx` y sus textos en `PORTADAS`.
- `PrincipalPage` comprueba la sesión, pide los vehículos **una sola vez** y muestra el estado de «cargando» / error con la cabecera de «Mi garaje». Con los vehículos cargados, pasa a la vista el contexto `ContextoPrincipal` (`vehiculos`, `recargarVehiculos`, `quitarVehiculo`, `actualizarVehiculo`), que se lee con `useOutletContext<ContextoPrincipal>()`. Las vistas no piden los vehículos: los buscan en ese contexto por el `:id` de la dirección (si no está, `VehiculoNoEncontrado`). Solo `VistaEditarMantenimiento` pide además su mantenimiento al servidor.
- Tras guardar, los formularios llaman a `onGuardado` (la vista les pasa `recargarVehiculos`) y vuelven a `/garaje`; así la lista se vuelve a pedir y se ven los cambios (por ejemplo, los km). Al eliminar un vehículo, `VistaGaraje` usa `quitarVehiculo` en vez de recargar, y al cambiar la ITV desde la ficha se usa `actualizarVehiculo` con el vehículo que devuelve el servidor (recargar mostraría «cargando» y cerraría la pestaña abierta).

Para enlazar páginas se usa `<Link to="...">`, no `<a href>`. Si el enlace debe verse como botón (`boton`), usa un `<button>` con `navigate(...)`: los estilos de `.boton` no centran el texto de un enlace.

### Servidor (`src/api.ts`)

| Función | Petición | Notas |
| --- | --- | --- |
| `registrarUsuario` | `POST /auth/registro` | `{ nombre, apellidos, email, password }` |
| `iniciarSesionServidor` | `POST /auth/login` | `{ email, password }`; devuelve `{ token }` |
| `obtenerVehiculos` | `GET /coches` | Vehículos del usuario del token |
| `anadirVehiculo` | `POST /coches` | Tipo `NuevoVehiculo` |
| `modificarVehiculo` | `PUT /coches/{id}` | Todos los datos del vehículo. `PATCH` no existe (da 405). Devuelve el vehículo guardado, con `fechaCaducidadItv` recalculada |
| `eliminarVehiculo` | `DELETE /coches/{id}` | |
| `obtenerMantenimientos` | `GET /coches/{idCoche}/mantenimientos` | Del más reciente al más antiguo |
| `anadirMantenimiento` | `POST /coches/{idCoche}/mantenimientos` | Tipo `NuevoMantenimiento`. Si sus km superan los del coche, el servidor actualiza los km del coche |
| `obtenerMantenimiento` | `GET /coches/{idCoche}/mantenimientos/{idMantenimiento}` | Uno solo, para rellenar el formulario de editar |
| `modificarMantenimiento` | `PUT /coches/{idCoche}/mantenimientos/{idMantenimiento}` | Mismo cuerpo que al añadir; reemplaza todos los campos. También puede subir los km del coche |
| `eliminarMantenimiento` | `DELETE /coches/{idCoche}/mantenimientos/{idMantenimiento}` | Responde 204. Los km del coche no bajan |
| `enviarContacto` | `POST /contacto` | Tipo `MensajeContacto`. **La ruta todavía no existe en el servidor** y aún no hay dirección de destino: mientras `CONTACTO_DISPONIBLE` sea `false`, `ContactoForm` no la llama y avisa de que el envío no está disponible |

- Un mantenimiento lleva `titulo`, `fecha` (no futura) y `lugar` (`CASA` o `TALLER`) obligatorios; `descripcion`, `kilometraje`, `precio`, `intervaloKm` e `intervaloMeses` son opcionales (se envía `null`). `kilometraje` es obligatorio si hay `intervaloKm`. El servidor devuelve además `idMantenimiento` (UUID), `idCoche`, `kmProximo` y `fechaProxima`, que calcula con los intervalos.
- Solo el propietario del coche puede añadir, editar o borrar mantenimientos (si no, 403).

- Un vehículo lleva `fechaMatriculacion` obligatoria (no futura) y `fechaItv`: la última ITV (no futura ni anterior a la matriculación) o `null` si nunca la ha pasado (check «Nunca ha pasado la ITV» de `VehiculoForm`; al editar, empieza marcado si viene `null`). Si no, 400. El servidor devuelve además `fechaCaducidadItv`: la próxima ITV, que calcula con las reglas de su tabla `regla_itv` según el tipo y la antigüedad; si ya pasó, la ITV está caducada; es `null` si no hay reglas para ese tipo.
- El identificador de un vehículo (`idCoche`) es un **texto (UUID)**, no un número.
- `tipoVehiculo` y `tipoCombustible` se envían en mayúsculas (`TURISMO`, `DIESEL`...). Sus nombres para mostrar están en `FichaVehiculo.tsx` y en los `<option>` de `VehiculoForm.tsx`.
- Las rutas de `/coches` están protegidas: envían el token en la cabecera `Authorization: Bearer ...`.
- El servidor gratuito de Render puede tardar unos segundos en despertar; por eso las páginas muestran un estado de «cargando» con ese aviso.

### Formato

- `src/formato.ts` da formato español a fechas («1 mar 2019»), kilómetros («8.400 km») y precios («120,50 €»). También tiene `hoy()` (la fecha de hoy en AAAA-MM-DD), para el `max` de los campos de fecha y para comparar fechas como texto.
- `src/matricula.ts` muestra las matrículas con guiones entre letras y números: `1234 - BCD` o `MA - 1234 - AB` (1 o 2 letras). En el formato provincial, un cero junto a las letras de la provincia se muestra como O. Solo cambia lo que se ve; se guarda lo que escribió el usuario.

### Sesión

- `src/sesion.ts` guarda en `localStorage` el email y el token que devuelve el login (`guardarSesion`, `obtenerToken`, `haySesion`, `cerrarSesion`).
- En local (`npm run dev`) también se puede entrar con `admin@admin.com` / `admin` sin pasar por el servidor (comprobado en `LoginForm.tsx` con `import.meta.env.DEV`). Ese acceso no tiene token, así que las llamadas a `/coches` fallarán.
- `PrincipalPage` comprueba `haySesion()` y, si no hay sesión, redirige a `/` con `<Navigate>` (las vistas no necesitan comprobarlo).
- El `Header` muestra «Mi garaje» y «Cerrar sesión» solo cuando hay sesión y no se está en `/` ni en `/registro` (en `/contacto` sí se muestran) (puede quedar una sesión antigua en `localStorage`); usa `useLocation()` para volver a dibujarse al cambiar de página.

### Componentes (`src/components/`)

- `PaginaLibro`: plantilla de `LoginPage`. Libro abierto con la portada burdeos (título y subtítulo) a la izquierda y la hoja blanca con el formulario (`children`) a la derecha.
- `LoginForm`, `RegisterForm`: formularios de esas páginas.
- `ContactoForm`: formulario de contacto (nombre, apellidos, email, asunto y mensaje, todos obligatorios). Si `CONTACTO_DISPONIBLE` es `false` muestra un error diciendo que el envío no está disponible todavía. Abajo, «Volver a Mi garaje» o «Volver al inicio de sesión» según haya sesión.
- `Obligatorio`: el asterisco (*) en burdeos que va al final de la etiqueta de cada campo obligatorio (`Email<Obligatorio />`). Se oculta al lector de pantalla porque el campo ya lleva `required`. Al final de cada formulario, antes de los mensajes y del botón, va la nota «Los campos con * son obligatorios.»; los campos opcionales no llevan ninguna marca. El login no lleva ni asteriscos ni nota.
- `CampoContrasena`: campo de contraseña con un botón de ojo para mostrar u ocultar lo escrito. La `<label>` la pone el formulario.
- `VehiculoForm`: formulario de vehículo. Sin `vehiculo` sirve para añadir; con la propiedad `vehiculo` empieza relleno y guarda los cambios. Al añadir, muestra el mensaje de éxito y a los 2 segundos vuelve a «Mi garaje» sin pestaña abierta. Al editar, vuelve enseguida con `state: { idAbrir, aviso }`, igual que `MantenimientoForm`; su «Volver a Mi garaje» también pasa `idAbrir`. Al guardar llama a `onGuardado` antes de volver.
- `FichaVehiculo`: versión, placa de matrícula y datos principales de un vehículo, con «Última ITV» y «Próxima ITV» (en rojo con el aviso «ITV caducada» si ya pasó; sin línea si `fechaCaducidadItv` es `null`). A la derecha de la fecha de la última ITV lleva un botón con un lápiz que abre un `DialogoConfirmar` con la fecha y el check «Nunca ha pasado la ITV»; al guardar manda el vehículo entero con `modificarVehiculo` y llama a `actualizarVehiculo` (lo lee con `useOutletContext`, así que solo funciona dentro de `PrincipalPage`). Su propiedad opcional `onAviso` muestra el aviso flotante (solo se la pasa `VistaGaraje`). En `VistaEditarVehiculo`, `VehiculoForm` lleva `key` con la ITV para rellenarse otra vez si se cambia desde la ficha. La usan «Mi garaje», la vista de editar vehículo y las de mantenimiento.
- `TablaMantenimientos`: hoja de mantenimientos de un vehículo en «Mi garaje». En cada fila solo se ven la fecha y el título del trabajo. La descripción, si existe, sale en una ventana emergente al pasar el ratón por la fila (`garaje-tabla-detalle`, solo CSS) y en un texto oculto para el lector de pantalla. Pide la lista al servidor, rellena las filas vacías hasta 5 y, si no hay ninguno, muestra el sello «Vacío». Tiene el botón «Añadir mantenimiento». Cada fila lleva en su última columna los botones de icono lápiz «Editar» (va a la página de ese mantenimiento) y papelera «Eliminar» (pide confirmación con `DialogoConfirmar`, estado `aEliminar`, y avisa a `VistaGaraje` con `onAviso`); actúan solo sobre el mantenimiento de su fila. Al pulsar la fecha o el trabajo de una fila (el título es un `<button>` para el teclado) se abre `DialogoMantenimiento` con todos sus datos (estado `aVer`). `VistaGaraje` la vuelve a crear al cambiar de vehículo (`key`), así que siempre empieza cargando.
- `MantenimientoForm`: formulario de mantenimiento. Sin `mantenimiento` sirve para añadir; con él empieza relleno y guarda los cambios. Al guardar llama a `onGuardado` y vuelve enseguida a «Mi garaje» (sin mensaje de éxito en el formulario) con `state: { idAbrir, aviso }`: `VistaGaraje` abre la pestaña de ese vehículo y muestra el aviso flotante. «Volver a Mi garaje» solo pasa `idAbrir`.
- `IconoVehiculo`: dibujo SVG del vehículo de lado según su `tipo` (`TURISMO` coche, `MOTOCICLETA` moto, `FURGONETA` furgoneta; cualquier otro, coche), con el color del texto (`currentColor`). Lo usan las tarjetas de «Mi garaje» (icono a la izquierda y el nombre y la matrícula a su derecha) y `TarjetaVehiculo`.
- `TarjetaVehiculo`: la tarjeta del vehículo abierta (`garaje-tarjeta garaje-tarjeta-abierta`, no es un botón), igual que en «Mi garaje». La usan `VistaEditarVehiculo`, `VistaNuevoMantenimiento` y `VistaEditarMantenimiento`, encima de su `garaje-hoja garaje-hoja-acordeon`. `VistaNuevoVehiculo` sigue con la pestaña fija «Nuevo vehículo» (`garaje-pestana-activa`). Todavía no se pueden subir fotos de los vehículos.
- `DialogoConfirmar`: ventana de confirmación (con `<dialog>`) para acciones peligrosas, como eliminar. También sirve de ventana con campos: su contenido (`children`) puede llevar un formulario pequeño, como el de la ITV de `FichaVehiculo`.
- `DialogoMantenimiento`: ventana emergente (con `<dialog>` y el aspecto de `DialogoConfirmar`) que muestra, solo para leer, los datos de un mantenimiento: fecha, lugar, km, precio, próximo (fecha y km) y descripción; los opcionales solo salen si tienen valor. Botones «Cerrar» (`boton-secundario`, con el foco), «Editar» (`onEditar`: va a la página de editar) y «Eliminar» (`onEliminar`: `TablaMantenimientos` cierra la ventana y abre la de confirmar).
- `Header`: cabecera superior.
- `Footer`: pie de página de todas las páginas (en `App.tsx`, después de `<Routes>`). «© año CoidaCar · Tu libro de mantenimientos» y los textos «Aviso legal», «Privacidad» y «Contacto». «Contacto» es un enlace (`pie-enlace`) a `/contacto`; los otros dos todavía son solo texto porque esas páginas no existen. Se queda abajo del todo con `margin-top: auto` (el `#root` es una columna flex).

### Vistas (`src/vistas/`)

Los componentes que `PrincipalPage` carga para cada acción: `VistaGaraje`, `VistaNuevoVehiculo`, `VistaEditarVehiculo`, `VistaNuevoMantenimiento` y `VistaEditarMantenimiento`, más `VehiculoNoEncontrado` (el aviso cuando el `:id` de la dirección no es de ningún vehículo del usuario). Cada vista devuelve un fragmento (`<>...</>`) que va dentro del `<main className="garaje">` de `PrincipalPage`, con la estructura de `PrincipalPage.css`: `garaje-cabecera`, `TarjetaVehiculo` (o `garaje-pestanas` en «Nuevo vehículo»), `garaje-hoja` con `garaje-ficha` a la izquierda y `garaje-hoja-formulario` o `garaje-revisiones` a la derecha, y los estados `garaje-estado-cargando` / `garaje-estado-error`. Una vista nueva debe seguir esa misma estructura y añadirse como ruta hija de `/garaje` en `App.tsx`.

## Estilos

- CSS normal: un archivo `.css` junto a cada componente o página, que se importa desde su `.tsx`. No se usa Tailwind ni CSS Modules.
- Los colores y la fuente son variables CSS definidas en `src/index.css` (`--color-tapa`, `--color-tinta`, `--color-hoja`, `--color-sello`, `--color-error`, `--fuente`...). Úsalas en lugar de escribir los valores directamente. La explicación de cada color está en `DESIGN.md`.
- Una sola tipografía, **Libre Franklin** (Google Fonts, cargada en `index.html`), para títulos y texto.
- Botones globales en `src/index.css`: `boton` más `boton-principal` (burdeos, el de todos los botones de la web) o `boton-secundario` (blanco con borde, solo para «Cancelar» del diálogo).
- `src/components/Formulario.css`: estilos compartidos por todos los formularios (`formulario-*`). Para poner dos campos en la misma línea se usa `formulario-fila` con un `formulario-campo` por cada campo. Mensajes con `formulario-exito` y `formulario-error`. También: `formulario-textarea` (texto de varias líneas), `formulario-nota` (la frase «Los campos con * son obligatorios.» al principio de cada formulario), `formulario-obligatorio` (el asterisco), `formulario-grupo` con `formulario-grupo-titulo` y `formulario-ayuda` (campos agrupados bajo un título) `formulario-contrasena` / `formulario-ojo` (los usa `CampoContrasena`) y `formulario-check` dentro de un `formulario-campo-check` (casilla con su texto, alineada con el campo de al lado).
- Las clases CSS siguen el patrón `componente-elemento` en español (`formulario-input`, `garaje-ficha`).
- Diseño adaptable con `@media (max-width: ...)` en cada archivo CSS (cortes en 960, 768, 680 y 480 px). Se respeta `prefers-reduced-motion`.

## Convenciones

- Nombres de variables, clases CSS y comentarios en español. Los componentes en PascalCase y exportados con `export default`.
- Accesibilidad: etiquetas `<label>` en todos los campos, `role="status"` / `role="alert"` en los mensajes y las tarjetas del garaje como botones con `aria-expanded`.
