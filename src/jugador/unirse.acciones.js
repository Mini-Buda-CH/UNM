import { $ } from '../comun/html.js';
import { session, ui } from '../comun/estado.js';
import { enterRoom } from '../inicio/inicio.acciones.js';
import { roomFromUrl } from '../red/red.js';

const enter = () => enterRoom($('n3').value, roomFromUrl());

function other() {
  history.replaceState(null, '', location.pathname);
  ui.err = '';
  ui.screen = 'home';
  session.render();
}

export const joinActions = { enter, other };
