# Fase 5. Mantenimiento

## Cambiar el diseño de las cartas

Editar `tools/build_cards.cjs` y regenerar.

```bash
NODE_PATH=$(npm root -g) node tools/build_cards.cjs
```

Requiere Playwright y la fuente Nunito Black instalada.

## Cambiar reglas

Editar `src/core/rules.js` y agregar una prueba en `tests/unit`.

## Antes de publicar

```bash
npm test
```

```bash
npm run check
```

## Publicación

GitHub Pages desde la rama `main`. Para el repo público se regenera el ZIP de `publicar/`.
