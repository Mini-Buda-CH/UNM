import { toast } from '../../shared/dom.js';
import { me, session, ui } from '../../shared/state.js';
import { createGame } from '../../core/rules.js';
import { pushLobby, pushViews } from '../../services/session.js';

async function copy() {
  const url = location.origin + location.pathname + '#' + ui.lobby.code;
  try {
    await navigator.clipboard.writeText(url);
    toast('Enlace copiado');
  } catch {
    toast(url);
  }
}

function coin(button) {
  const side = button.dataset.v;
  const { host, guest } = session;
  if (host) {
    host.players.find((p) => p.id === me).coin = side;
    pushLobby();
  } else {
    guest.send({ t: 'coin', side });
  }
}

function start() {
  const { host } = session;
  host.game = createGame(host.players, host.opts);
  pushViews();
}

function leave() {
  location.hash = '';
  location.reload();
}

export const lobbyActions = { copy, coin, start, leave };
