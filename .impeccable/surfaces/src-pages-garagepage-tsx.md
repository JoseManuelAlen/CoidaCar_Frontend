---
version: 1
slug: "src-pages-garagepage-tsx"
primary_target: "src/pages/GaragePage.tsx"
related_targets: ["src/pages/LoginPage.tsx","src/pages/RegisterPage.tsx","src/pages/NuevoVehiculoPage.tsx","src/components/Header.tsx"]
---

# Surface brief: CoidaCar (toda la web)

Scope: rediseño completo de las cuatro rutas (login, registro, «Mi garaje», añadir vehículo) y la cabecera. Visitor mode: Operate.
Audiencia y tarea: particulares que apuntan el mantenimiento de sus vehículos desde el móvil o el ordenador; entrar, ver sus vehículos, dar de alta uno y borrar uno.
Restricciones: solo se conserva el nombre CoidaCar; español; mismas rutas, funciones y servidor; que no parezca infantil; personalidad y claridad por igual.
Sin decidir: tipos de mantenimiento y avisos (el historial aún no existe; se muestra como «próximamente»).

## Direction contract

THESIS: CoidaCar es el libro de revisiones del vehículo: cada vehículo es una pestaña y su ficha una hoja pautada lista para sellar. Rechaza la rejilla de tarjetas de SaaS y la foto de coche como decorado.
OWN-WORLD: tapa de vinilo burdeos (#6e1f2b) en la cabecera y la portada, hoja blanca con pauta gris piedra (#d9d6cf), tinta casi negra (#1b1b1f), tinta violeta de sello (#433a8f) solo para estados. Libre Franklin de 400 a 800; marca en mayúsculas espaciadas; esquinas casi rectas (4 px); reglas a 1 px; sin sombras difusas.
STORY: el usuario ve sus vehículos como pestañas de un libro, entiende que cada uno tendrá su hoja de revisiones (ahora sellada «Próximamente»), y añade o borra vehículos sin dudar.
FIRST VIEWPORT: barra burdeos de 72 px con la marca a la izquierda y la navegación a la derecha; «Mi garaje» a 60 px con el botón burdeos «Añadir vehículo» a la derecha; debajo, las pestañas de vehículos y la hoja activa: ficha (nombre, versión, matrícula en placa, kilómetros) a la izquierda y la tabla de revisiones a la derecha con el sello violeta.
FORM: libro de revisiones del fabricante; posición 1 de mi lista ordenada (elegido por el usuario como IMPECCABLE’S PICK); seed:a5dcf9672ec535bf. Movimiento propio: el sello violeta que marca el estado de la hoja.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
