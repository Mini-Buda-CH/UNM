import { $ } from './shared/dom.js';
import { session, ui } from './shared/state.js';
import { gameActions } from './features/game/game.actions.js';
import { gameView } from './features/game/game.view.js';
import {
  homeActions,
  onFormChange,
  onFormInput,
  restoreForm,
  saveForm,
} from './features/home/home.actions.js';
import { homeView } from './features/home/home.view.js';
import { infoActions, bindInfo } from './features/info/info.actions.js';
import { lobbyActions } from './features/lobby/lobby.actions.js';
import { lobbyView } from './features/lobby/lobby.view.js';

const app = $('app');

const actions = {
  ...homeActions,
  ...lobbyActions,
  ...gameActions,
  ...infoActions,
};

const views = { home: homeView, lobby: lobbyView, game: gameView };

function render() {
  document.body.classList.toggle('in-game', ui.screen === 'game');
  const handScroll = app.querySelector('.hand')?.scrollLeft || 0;
  const focusId = document.activeElement?.id;
  const saved = saveForm();
  app.innerHTML = views[ui.screen]();
  restoreForm(saved);
  const hand = app.querySelector('.hand');
  if (hand) hand.scrollLeft = handScroll;
  if (focusId && $(focusId)) $(focusId).focus();
}

app.addEventListener('click', (e) => {
  const button = e.target.closest('[data-a]');
  if (!button || button.disabled) return;
  actions[button.dataset.a]?.(button);
});

app.addEventListener('change', onFormChange);

app.addEventListener('input', onFormInput);

const year = $('year');
if (year) year.textContent = new Date().getFullYear();

bindInfo();

session.render = render;
render();
