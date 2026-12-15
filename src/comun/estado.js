import { lsGet } from './html.js';
import { playerId } from '../red/red.js';

export const MAX_PLAYERS = 20;

export const OPCIONES_POR_DEFECTO = {
  decks: 1,
  expansion: false,
  packs: 1,
  coins: false,
};

export const me = playerId();

export const ui = {
  screen: 'home',
  name: lsGet('uno-name'),
  err: '',
  busy: false,
  lobby: null,
  view: null,
  play: null,
  pick: null,
  rol: 'jugador',
  lost: false,
};

export const session = {
  host: null,
  guest: null,
  render: () => {},
};
