import { toast } from '../comun/html.js';
import { me, session, ui } from '../comun/estado.js';
import { createGame } from '../partida/partida.js';
import { closeRoom, pushLobby, pushViews } from '../red/sala.js';

async function copy() {
  const url = location.origin + location.pathname + '?sala=' + ui.lobby.code;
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
  if (host.players.length < 2) {
    toast('Se necesitan al menos 2 jugadores.');
    return;
  }
  host.game = createGame(host.players, host.opts);
  pushViews();
}

function leave() {
  if (session.host) closeRoom();
  setTimeout(() => {
    location.href = location.pathname;
  }, 200);
}

export const lobbyActions = { copy, coin, start, leave };
