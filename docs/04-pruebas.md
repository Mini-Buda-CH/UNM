# Fase 4. Pruebas

## Unitarias

```bash
npm test
```

24 pruebas: el motor de reglas (simulaciones completas de 2 a 20 jugadores sin perder ni duplicar cartas y privacidad de las manos), la vista pública sin manos, los roles de monitor y proyector, y que cada carta del popup tenga imagen.

## De extremo a extremo

- `partida.e2e.cjs`: un monitor, dos celulares y un proyector en navegadores reales, hasta que alguien gana. Comprueba que el monitor y el proyector no tengan mano.
- `jugador.e2e.cjs`: entrada por `?sala=`, sala y mesa a 390 px, sin scroll horizontal ni botones menores a 44 px.
- `proyector.e2e.cjs`: el proyector muestra el aviso cuando el monitor cierra la sala.

Requiere Playwright, el servidor estático en el puerto 8000 y un broker PeerJS local en el puerto 9000.

## Estilo

```bash
npm run check
```

Marca líneas largas, varias instrucciones por línea y comentarios con símbolos de relleno.

## Revisión manual

Capturas del jugador a 390 px, del monitor a 1280 px y del proyector a 1920 px sin scroll horizontal.
