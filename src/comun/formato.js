import { buildDeck } from '../partida/partida.js';

export const total = (opts) => buildDeck(opts).length;

export const plural = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;
