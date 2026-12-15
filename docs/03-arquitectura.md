# Fase 3. Arquitectura

## Modelo

El navegador del monitor guarda el estado real de la partida y aplica las jugadas con `partida/partida.js`. Cada jugador recibe una vista que solo contiene su mano (`viewFor`). El monitor y los proyectores reciben la vista pública (`viewFor` con id nulo), sin manos.

## Módulos

| Carpeta         | Responsabilidad                                                           |
| --------------- | ------------------------------------------------------------------------- |
| `src/partida`   | Reglas, mazos y vistas. Sin DOM.                                          |
| `src/red`       | Conexión PeerJS y manejo de mensajes del anfitrión y el invitado.         |
| `src/inicio`    | Vista y acciones de la portada.                                           |
| `src/monitor`   | Sala y mesa pública del anfitrión, y botón Abrir proyector.               |
| `src/proyector` | Sala y mesa públicas para pantalla grande, conexión y aviso sin conexión. |
| `src/jugador`   | Unirse, sala y mesa con la mano.                                          |
| `src/info`      | Popup de cartas especiales.                                               |
| `src/comun`     | Utilidades de DOM, estado, formatos, QR y el tablero público compartido.  |
| `src/estilos`   | Tokens, base, componentes y una hoja por pantalla.                        |

## Mensajes

| Mensaje | Dirección                          | Contenido                                             |
| ------- | ---------------------------------- | ----------------------------------------------------- |
| `join`  | jugador o proyector a monitor      | id, nombre y rol (`jugador` o `proyector`)            |
| `lobby` | monitor a todos                    | código, jugadores, opciones y cantidad de proyectores |
| `view`  | monitor a cada jugador y proyector | vista de la partida                                   |
| `act`   | jugador a monitor                  | jugada                                                |
| `coin`  | jugador a monitor                  | lado de la moneda                                     |
| `err`   | monitor a un jugador               | texto del error                                       |
| `bye`   | monitor a todos                    | la sala se cerró                                      |

## Carta

`{ id, c, v }` con color `r`, `b`, `y`, `g` o `w` y valor numérico o de acción.

## Límites

Depende del broker público de PeerJS y de STUN. Sin servidor TURN propio.
