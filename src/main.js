import { $ } from './comun/html.js';
import { me, session, ui } from './comun/estado.js';
import { gameActions } from './jugador/mesa.acciones.js';
import { gameView } from './jugador/mesa.vista.js';
import {
  homeActions,
  homeForms,
  onFormInput,
} from './inicio/inicio.acciones.js';
import { homeView } from './inicio/inicio.vista.js';
import { infoActions, bindInfo } from './info/info.acciones.js';
import { lobbyActions } from './jugador/sala.acciones.js';
import { lobbyView } from './jugador/sala.vista.js';
import { joinActions } from './jugador/unirse.acciones.js';
import { joinView } from './jugador/unirse.vista.js';
import { projectorFromUrl, roomFromUrl } from './red/red.js';
import { monitorActions, onOptionsChange } from './monitor/monitor.acciones.js';
import { connect, projectorActions } from './proyector/proyector.acciones.js';
import {
  connectingView,
  projectorGameView,
  projectorLobbyView,
} from './proyector/proyector.vista.js';
import { monitorGameView, monitorLobbyView } from './monitor/monitor.vista.js';

const app = $('app');

const actions = {
  ...homeActions,
  ...lobbyActions,
  ...gameActions,
  ...infoActions,
  ...joinActions,
  ...monitorActions,
  ...projectorActions,
};

const isMonitor = () =>
  session.host && !session.host.players.some((p) => p.id === me);

const views = {
  home: homeView,
  join: joinView,
  lobby: () => {
    if (ui.rol === 'proyector') return projectorLobbyView();
    return isMonitor() ? monitorLobbyView() : lobbyView();
  },
  game: () => {
    if (ui.rol === 'proyector') return projectorGameView();
    return isMonitor() ? monitorGameView() : gameView();
  },
  connecting: connectingView,
};

function render() {
  const handScroll = app.querySelector('.hand')?.scrollLeft || 0;
  const focusId = document.activeElement?.id;
  app.innerHTML = views[ui.screen]();
  const hand = app.querySelector('.hand');
  if (hand) hand.scrollLeft = handScroll;
  if (focusId && $(focusId)) $(focusId).focus();
}

app.addEventListener('click', (e) => {
  const button = e.target.closest('[data-a]');
  if (!button || button.disabled) return;
  actions[button.dataset.a]?.(button);
});

app.addEventListener('change', onOptionsChange);

app.addEventListener('submit', (e) => {
  const form = e.target.closest('[data-form]');
  if (!form) return;
  e.preventDefault();
  homeForms[form.dataset.form]();
});

app.addEventListener('input', onFormInput);

bindInfo();

if (projectorFromUrl().length === 5) {
  ui.rol = 'proyector';
  ui.screen = 'connecting';
} else if (roomFromUrl().length === 5) {
  ui.screen = 'join';
}

session.render = render;
render();
if (ui.rol === 'proyector') connect();
