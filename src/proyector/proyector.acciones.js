import { session, ui } from '../comun/estado.js';
import { projectorFromUrl } from '../red/red.js';
import { errText, joinGame } from '../red/sala.js';

export async function connect() {
  ui.err = '';
  session.render();
  try {
    await joinGame('Proyector', projectorFromUrl(), 'proyector');
  } catch (e) {
    ui.err = errText(e);
  }
  session.render();
}

function fullscreen() {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen?.();
}

export const projectorActions = { reconnect: connect, pantalla: fullscreen };
