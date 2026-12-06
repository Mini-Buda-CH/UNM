# Fase 3. Arquitectura

## Modelo

El navegador del anfitrión guarda el estado real de la partida y aplica las jugadas con `core/rules.js`. Cada jugador recibe una vista que solo contiene su mano (`viewFor`).

## Módulos

| Carpeta | Responsabilidad |
|---|---|
| `src/core` | Reglas, mazos y vistas. Sin DOM. |
| `src/services` | Conexión PeerJS y manejo de mensajes del anfitrión y el invitado. |
| `src/features/home` | Vista y acciones de la portada. |
| `src/features/lobby` | Vista y acciones de la sala. |
| `src/features/game` | Vista y acciones de la mesa. |
| `src/shared` | Utilidades de DOM, estado compartido y formatos. |
| `src/styles` | Tokens, base, componentes y una hoja por funcionalidad. |

## Mensajes

| Mensaje | Dirección | Contenido |
|---|---|---|
| `join` | invitado a anfitrión | id y nombre |
| `lobby` | anfitrión a todos | código, jugadores y opciones |
| `view` | anfitrión a cada jugador | vista de la partida |
| `act` | invitado a anfitrión | jugada |
| `coin` | invitado a anfitrión | lado de la moneda |
| `err` | anfitrión a un jugador | texto del error |

## Carta

`{ id, c, v }` con color `r`, `b`, `y`, `g` o `w` y valor numérico o de acción.

## Límites

Depende del broker público de PeerJS y de STUN. Sin servidor TURN propio.
