# 2-1 No Mercy Online

Juego de cartas 2-1 No Mercy para jugar en el navegador con amigos. Incluye paquete de expansión y monedas Piedad y Sin piedad. De 2 a 20 jugadores, sin cuentas y sin instalar nada.

Funciona con conexión directa entre navegadores (PeerJS), sin servidor propio.

## Propósito

Tres pantallas, una por dispositivo:

| Pantalla  | Dispositivo      | Para qué sirve                                                                              |
| --------- | ---------------- | ------------------------------------------------------------------------------------------- |
| Monitor   | PC del anfitrión | Crea la sala, muestra el QR y el código, inicia y reinicia la partida. No juega ni ve manos |
| Proyector | Pantalla grande  | Muestra la mesa para todos. Se abre desde el monitor o con `?proyector=CODIGO`              |
| Jugador   | Celular          | Se une con el QR o `?sala=CODIGO` y juega con su mano                                       |

El navegador del monitor actúa como servidor. Cada jugador recibe solo su propia mano.

## Tecnologías

- HTML, CSS y JavaScript con módulos ES, sin compilación.
- PeerJS (WebRTC) para la conexión entre navegadores. Se incluye en `src/vendor`.
- QR con `qrcode-generator` (MIT), incluido en `src/vendor`.

## Estructura

```
index.html
src/
  main.js                 arranque, rutas por pantalla y eventos
  partida/partida.js      reglas y mazos, sin DOM
  red/red.js              conexión PeerJS
  red/sala.js             monitor, jugadores, proyectores y mensajes
  inicio/                 portada
  monitor/                sala y mesa pública del anfitrión
  proyector/              pantalla grande
  jugador/                unirse, sala y mesa con la mano
  info/                   popup de cartas especiales
  comun/                  utilidades, estado, QR y tablero público
  estilos/                tokens, base, componentes y una hoja por pantalla
  vendor/                 PeerJS y qrcode-generator
assets/                   cartas y logo
docs/                     reglas y requerimientos
```

## Licencia

MIT. Ver [LICENSE](LICENSE).
