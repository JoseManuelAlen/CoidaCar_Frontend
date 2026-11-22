# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Particulares que llevan el mantenimiento de su propio coche (o de los vehículos de su casa). Entran para dar de alta sus vehículos y apuntar lo que se les hace: revisiones, ITV, cambios de aceite, etc. Lo usan tanto desde el ordenador como desde el móvil.

## Product Purpose

CoidaCar registra el mantenimiento de los vehículos de una persona. Existe para sustituir la libreta, los tickets sueltos o la hoja de cálculo. El éxito es que el usuario tenga en un solo sitio todo el historial de cada vehículo y sepa qué le toca hacer después.

## Positioning

Frente a una libreta o una hoja de cálculo, CoidaCar ofrece:

- **Historial en un solo sitio:** todo el mantenimiento de cada vehículo, ordenado y accesible desde cualquier dispositivo.
- **Avisos de lo próximo:** recordar qué toca y cuándo (ITV, revisión por kilómetros...). *Aún no está implementado.*

## Operating Context

- Flujo actual: registro → inicio de sesión → «Mi garaje» (lista de vehículos) → añadir vehículo.
- Datos de cada vehículo: matrícula, marca, modelo, versión, tipo de vehículo, tipo de combustible, fecha de matriculación y kilometraje actual.
- ITV: el usuario indica la fecha de la última ITV o marca que nunca la ha pasado. El servidor calcula la próxima ITV según el tipo de vehículo y su antigüedad; la ficha muestra las dos fechas y avisa si la ITV está caducada.
- La aplicación se usa en pantallas de todos los tamaños, desde el móvil hasta un monitor externo.

## Capabilities and Constraints

- **Funciona hoy:** registro, inicio de sesión, listado de vehículos, alta de vehículo y borrado de vehículo, todo contra el servidor (`https://coidacar-frmo.onrender.com`).
- **Previsto, aún no implementado:** editar un vehículo, añadir registros de mantenimiento a un vehículo (los botones existen en las tarjetas de «Mi garaje», pero todavía no hacen nada) y avisos de mantenimiento.
- **Stack:** frontend en React + TypeScript con Vite y CSS normal (sin Tailwind ni CSS Modules). El backend previsto es Java con Spring Boot.
- **Sin decidir:** qué tipos de mantenimiento se registran, cómo se calculan los avisos y por qué canal llegan.

## Brand Commitments

- Nombre: **CoidaCar**.
- Toda la interfaz está en **español**.

## Evidence on Hand

- `src/assets/coche.jpg`: foto de un coche clásico verde, de Unsplash, con licencia libre.
- No hay testimonios, usuarios reales, cifras ni prensa. No deben inventarse.

## Product Principles

1. **El historial es lo central:** cada pantalla debe acercar al usuario a ver o completar el historial de sus vehículos.
2. **Lo próximo, a la vista:** cuando existan los avisos, lo que toca hacer pronto debe verse antes que el historial antiguo.
3. **Sencillo para cualquiera:** el usuario es un particular, no un mecánico. Usar palabras de uso cotidiano y pedir solo los datos necesarios.
4. **Igual de útil en el móvil que en el ordenador.**
