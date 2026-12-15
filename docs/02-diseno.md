# Fase 2. Diseño

## Estilo

Tema oscuro tipo Discord, definido en `DESIGN.md` y compartido con los demás juegos del autor: fondo `#0e0f2d` con degradado, azul violeta `#5865f2` solo en el botón principal y el foco, títulos en Nunito 900 en mayúsculas, texto en Inter, radios de 12, 16 y 24 px, botones en forma de píldora y sin sombras.

## Colores

Los colores viven como variables `--color-*` en `src/estilos/tokens.css`. Las cartas conservan sus colores propios (`--color-card-*`).

## Pantallas

- Monitor (1280 px): crear sala, QR y código, jugadores en vivo, iniciar y mesa pública.
- Proyector (1920 px): QR y código gigantes, y mesa pública sin controles. Un toque alterna pantalla completa.
- Jugador (390 px): unirse, sala con moneda y mesa con la mano en abanico.
- Portada como la Lotería: logo, título, Crear sala y clave de 5 letras. Mazos, expansión y monedas se eligen en la sala del monitor.
- Popup de información común a todos. No hay pie de página.

## Cartas

Generadas por código en estilo plano de bordes gruesos. Frente, dorso y fichas con y sin piedad. 79 imágenes de 360 por 560. No resaltan las jugables.

## Adaptación

Móvil primero con cortes en 640 y 900 px. El proyector escala con `vw` y `clamp`.

## Auditoría

Ver `auditoria-diseno.md`.
