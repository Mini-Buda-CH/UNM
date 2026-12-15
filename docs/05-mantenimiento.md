# Fase 5. Mantenimiento

## Cambiar el diseño de las cartas

Editar `tools/build_cards.cjs` y regenerar.

```bash
NODE_PATH=$(npm root -g) node tools/build_cards.cjs
```

Requiere Playwright y la fuente Nunito Black instalada.

## Cambiar reglas

Editar `src/partida/partida.js` y agregar una prueba en `tests`.

## Antes de publicar

```bash
npm test
```

```bash
npm run check
```

## Publicación

GitHub Pages desde la rama `main`. Para el repo público se regenera el ZIP de `publicar/`.

## Regenerar solo algunas imágenes

La variable `SOLO` limita la generación a los nombres indicados, sin tocar el resto.

```bash
SOLO=back,coin-mercy,coin-nomercy NODE_PATH=$(npm root -g) node tools/build_cards.cjs
```

La fuente Nunito Black debe estar instalada con el nombre de familia `Nunito`. Con otra fuente las letras cambian y las imágenes ya publicadas dejan de coincidir.
