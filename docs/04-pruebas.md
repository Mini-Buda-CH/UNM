# Fase 4. Pruebas

## Unitarias

```bash
npm test
```

20 pruebas del motor de reglas, incluidas simulaciones completas de 2 a 20 jugadores sin errores y sin perder ni duplicar cartas, y la privacidad de las manos.

## De extremo a extremo

`tests/e2e/partida.e2e.cjs` abre un anfitrión y un invitado en navegadores reales, crea la sala, une al invitado y juega hasta que alguien gana.

Requiere Playwright, el servidor estático en el puerto 8000 y un broker PeerJS local en el puerto 9000.

## Estilo

```bash
npm run check
```

Marca líneas largas, varias instrucciones por línea y comentarios con símbolos de relleno.

## Revisión manual

Capturas en 360, 768 y 1280 px sin scroll horizontal.
