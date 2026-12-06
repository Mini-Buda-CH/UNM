# UNO No Mercy Online

Juego de cartas UNO No Mercy para jugar en el navegador con amigos. Incluye paquete de expansión y monedas Piedad y Sin piedad. De 2 a 20 jugadores, sin cuentas y sin instalar nada.

Esta es la versión con conexión directa entre navegadores (PeerJS).

## Propósito

Una persona crea una sala, comparte el código de 5 caracteres y los demás se unen. El navegador de quien crea la sala actúa como servidor y cada jugador recibe solo su propia mano.

## Tecnologías

- HTML, CSS y JavaScript con módulos ES, sin compilación.
- PeerJS (WebRTC) para la conexión entre navegadores. Se incluye en `src/vendor`.
- Cartas dibujadas por código (SVG a webp) con `tools/build_cards.cjs`.
- Pruebas con el ejecutor de Node.
- Publicación con GitHub Pages desde la rama, sin GitHub Actions.

## Cómo ejecutar

Requiere Node 20 o superior y Python 3.

```bash
npm test
```

```bash
npm run serve
```

Abre `http://localhost:8000`.

Otros comandos:

```bash
npm run format
```

```bash
npm run check
```

## Cómo publicar

En GitHub: Settings, Pages, Source: Deploy from a branch, rama `main`, carpeta `/ (root)`. No hay flujo de Actions.

`publicar/uno-no-mercy-sitio.zip` trae el árbol completo y `INSTRUCCIONES.md` explica cómo subirlo.

## Estructura

```
index.html
src/
  main.js                 arranque, dibujo y eventos
  core/rules.js           reglas y mazos, sin DOM
  services/net.js         conexión PeerJS
  services/session.js     anfitrión, invitado y mensajes
  features/home/          portada
  features/lobby/         sala
  features/game/          mesa de juego
  shared/                 utilidades, estado y formatos
  styles/                 una hoja por funcionalidad
  vendor/                 PeerJS
assets/                   cartas, logo e icono
tests/unit/               pruebas del motor de reglas
tests/e2e/                partida con navegadores reales
docs/                     fases de desarrollo
tools/                    generador de cartas y comprobador de estilo
publicar/                 ZIP e instrucciones
```

## Estado de tareas

| Fase | Estado |
|---|---|
| 1. Requisitos | Hecha |
| 2. Diseño | Hecha, con auditoría en `docs/auditoria-diseno.md` |
| 3. Codificación | Hecha |
| 4. Pruebas | Hecha: 20 pruebas del motor y partida E2E |
| 5. Mantenimiento | En curso, ver `docs/tareas.md` |

## Limitaciones

- Si el anfitrión cierra la pestaña, la partida termina.
- Sin servidor TURN propio: redes con NAT estricto pueden no conectar.
- Con muchos jugadores el anfitrión necesita buena conexión.

## Documentación

- `docs/01-requisitos.md`
- `docs/02-diseno.md`
- `docs/03-arquitectura.md`
- `docs/04-pruebas.md`
- `docs/05-mantenimiento.md`
- `docs/tareas.md`
- `docs/reglas.md`
- `docs/auditoria-diseno.md`
