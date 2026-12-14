# Fase 1. Requisitos

## Objetivo

Jugar UNO No Mercy en línea con amigos, desde el navegador y sin cuentas.

## Pantallas

| Pantalla  | Dispositivo      | Qué hace                                                                                     | Qué ve                                                               |
| --------- | ---------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Monitor   | PC del anfitrión | Crea la sala, elige mazos, expansión y monedas, inicia y reinicia la partida, cierra la sala | Código y QR, jugadores en vivo y la mesa pública. Nunca ve manos     |
| Proyector | Pantalla grande  | Solo muestra. Se abre desde el monitor o con `?proyector=CODIGO`                             | QR y código mientras se espera, y la mesa pública durante la partida |
| Jugador   | Celular          | Se une con `?sala=CODIGO`, elige moneda y juega                                              | Su mano, la mesa y los conteos de los demás                          |

El anfitrión no juega. Se necesitan al menos 2 celulares para iniciar.

## Requisitos funcionales

- Crear una sala con 1 a 10 mazos de 168 cartas.
- Activar el paquete de expansión, de 1 a 4 paquetes de 24 cartas.
- Activar monedas Piedad y Sin piedad.
- Unirse con un código de 5 caracteres, un enlace o un QR.
- De 2 a 20 jugadores por sala y cualquier número de proyectores.
- Cada jugador ve solo su mano. El monitor y el proyector no reciben manos.
- Sin ayudas: el juego no resalta las cartas jugables, el jugador decide.
- Reglas de UNO No Mercy: acumular cartas para tomar, eliminación con 25 cartas, ruleta de color, Ataque final y Muerte súbita.
- Popup de información con las cartas especiales y enlace a las reglas.
- Reconexión del jugador recargando con el mismo enlace.
- Aviso en el proyector y en los celulares cuando el monitor cierra la sala.

## Requisitos no funcionales

- Interfaz en español, clara y adaptativa: celular 390 px, monitor 1280 px y proyector 1920 px.
- Estilo oscuro de `DESIGN.md`, igual que los demás juegos.
- Contraste mínimo 4.5 a 1 y áreas táctiles de al menos 44 px.
- Sin compilación y publicable en GitHub Pages.
- Sin GitHub Actions.

## Fuera de alcance

- Jugadores controlados por la computadora.
- Cuentas, ranking y chat.
- Instalación como app y modo sin conexión.
