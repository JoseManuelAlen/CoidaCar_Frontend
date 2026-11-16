# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proyecto

CoidaCar es una aplicación web para registrar el mantenimiento de vehículos. Su metáfora visual es un **libro de revisiones**: la cabecera es la tapa burdeos y cada vehículo tiene su pestaña y su hoja. Se está construyendo poco a poco.

Funciona contra el servidor: inicio de sesión, registro, «Mi garaje» (lista de vehículos), añadir, editar y eliminar vehículos. La hoja de revisiones de cada vehículo todavía está vacía, con un sello «Próximamente».

- Este repositorio es el **frontend**: React + TypeScript con Vite.
- El **backend** es Java con Spring Boot y está desplegado en `https://coidacar-frmo.onrender.com`. Su código está en la carpeta hermana `../CoidaCar_Backend`, pero esa copia local **no está actualizada**: no la uses para saber qué rutas existen. Si una ruta, un método o un formato de datos no está documentado aquí, pregunta.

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

La navegación usa **React Router** (paquete `react-router`). Las rutas están en `App.tsx`:

| Ruta | Página | Qué hace |
| --- | --- | --- |
| `/` | `LoginPage` | Inicio de sesión |
| `/registro` | `RegisterPage` | Crear cuenta |
| `/garaje` | `GaragePage` | «Mi garaje»: una pestaña por vehículo. Al entrar no hay ninguna abierta; al pulsar una, su hoja muestra su ficha, los botones «Editar datos» y «Eliminar vehículo» y la tabla de revisiones (aún vacía) |
| `/garaje/nuevo-vehiculo` | `NuevoVehiculoPage` | Añadir un vehículo |
| `/garaje/editar-vehiculo/:id` | `EditarVehiculoPage` | Corregir un vehículo: datos actuales a la izquierda, formulario relleno a la derecha |

Para enlazar páginas se usa `<Link to="...">`, no `<a href>`. Si el enlace debe verse como botón (`boton`), usa un `<button>` con `navigate(...)`: los estilos de `.boton` no centran el texto de un enlace.

### Servidor (`src/api.ts`)

| Función | Petición | Notas |
| --- | --- | --- |
| `registrarUsuario` | `POST /auth/registro` | `{ nombre, apellidos, email, password }` |
| `iniciarSesionServidor` | `POST /auth/login` | `{ email, password }`; devuelve `{ token }` |
| `obtenerVehiculos` | `GET /coches` | Vehículos del usuario del token |
| `anadirVehiculo` | `POST /coches` | Tipo `NuevoVehiculo` |
| `modificarVehiculo` | `PUT /coches/{id}` | Todos los datos del vehículo. `PATCH` no existe (da 405) |
| `eliminarVehiculo` | `DELETE /coches/{id}` | |

- El identificador de un vehículo (`idCoche`) es un **texto (UUID)**, no un número.
- `tipoVehiculo` y `tipoCombustible` se envían en mayúsculas (`TURISMO`, `DIESEL`...). Sus nombres para mostrar están en `FichaVehiculo.tsx` y en los `<option>` de `VehiculoForm.tsx`.
- Las rutas de `/coches` están protegidas: envían el token en la cabecera `Authorization: Bearer ...`.
- El servidor gratuito de Render puede tardar unos segundos en despertar; por eso las páginas muestran un estado de «cargando» con ese aviso.

### Sesión

- `src/sesion.ts` guarda en `localStorage` el email y el token que devuelve el login (`guardarSesion`, `obtenerToken`, `haySesion`, `cerrarSesion`).
- En local (`npm run dev`) también se puede entrar con `admin@admin.com` / `admin` sin pasar por el servidor (comprobado en `LoginForm.tsx` con `import.meta.env.DEV`). Ese acceso no tiene token, así que las llamadas a `/coches` fallarán.
- Las páginas privadas comprueban `haySesion()` y, si no hay sesión, redirigen a `/` con `<Navigate>`.
- El `Header` muestra «Mi garaje», «Añadir vehículo» y «Cerrar sesión» solo cuando hay sesión; usa `useLocation()` para volver a dibujarse al cambiar de página.

### Componentes (`src/components/`)

- `PaginaLibro`: plantilla de login y registro. Libro abierto con la portada burdeos (título y subtítulo) a la izquierda y la hoja blanca con el formulario (`children`) a la derecha.
- `LoginForm`, `RegisterForm`: formularios de esas páginas.
- `CampoContrasena`: campo de contraseña con un botón de ojo para mostrar u ocultar lo escrito. La `<label>` la pone el formulario.
- `VehiculoForm`: formulario de vehículo. Sin propiedades sirve para añadir; con la propiedad `vehiculo` empieza relleno y guarda los cambios. Al terminar vuelve a «Mi garaje».
- `FichaVehiculo`: versión, placa de matrícula y datos principales de un vehículo. La usan «Mi garaje» y la página de editar.
- `DialogoConfirmar`: ventana de confirmación (con `<dialog>`) para acciones peligrosas, como eliminar.
- `Header`: cabecera superior.

Las páginas del garaje (`GaragePage`, `NuevoVehiculoPage`, `EditarVehiculoPage`) no usan plantilla: comparten la estructura de `GaragePage.css` (`garaje-cabecera`, `garaje-pestanas`, `garaje-hoja` con `garaje-ficha` a la izquierda y `garaje-hoja-formulario` o `garaje-revisiones` a la derecha, y los estados `garaje-estado-cargando` / `garaje-estado-error`). Una página nueva del garaje debe seguir esa misma estructura.

## Estilos

- CSS normal: un archivo `.css` junto a cada componente o página, que se importa desde su `.tsx`. No se usa Tailwind ni CSS Modules.
- Los colores y la fuente son variables CSS definidas en `src/index.css` (`--color-tapa`, `--color-tinta`, `--color-hoja`, `--color-sello`, `--color-error`, `--fuente`...). Úsalas en lugar de escribir los valores directamente. La explicación de cada color está en `DESIGN.md`.
- Una sola tipografía, **Libre Franklin** (Google Fonts, cargada en `index.html`), para títulos y texto.
- Botones globales en `src/index.css`: `boton` más `boton-principal`, `boton-secundario` o `boton-peligro`.
- `src/components/Formulario.css`: estilos compartidos por todos los formularios (`formulario-*`). Para poner dos campos en la misma línea se usa `formulario-fila` con un `formulario-campo` por cada campo. Mensajes con `formulario-exito` y `formulario-error`.
- Las clases CSS siguen el patrón `componente-elemento` en español (`formulario-input`, `garaje-ficha`).
- Diseño adaptable con `@media (max-width: ...)` en cada archivo CSS (cortes en 960, 768, 680 y 480 px). Se respeta `prefers-reduced-motion`.

## Convenciones

- Nombres de variables, clases CSS y comentarios en español. Los componentes en PascalCase y exportados con `export default`.
- Accesibilidad: etiquetas `<label>` en todos los campos, `role="status"` / `role="alert"` en los mensajes y navegación con teclado en las pestañas del garaje.
