import { buildDeck } from '../core/rules.js';

export const total = (opts) => buildDeck(opts).length;

export const plural = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;
