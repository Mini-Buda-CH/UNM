import { me, session, ui } from '../../shared/state.js';
import { act, pushLobby } from '../../services/session.js';

function stepPlay() {
  const play = ui.play;
  const missing = play.need.find((key) => play[key] == null);
  if (missing) {
    ui.pick = missing;
    session.render();
    return;
  }
  act({
    type: 'play',
    cardId: play.cardId,
    color: play.color,
    discardColor: play.discardColor,
    target: play.target,
  });
  ui.play = ui.pick = null;
  session.render();
}

function startPlay(card) {
  const need = [];
  if (card.v === '7') need.push('target');
  if (card.v === 'discardall') need.push('discardColor');
  if (card.c === 'w') need.push('color');
  ui.play = { cardId: card.id, need };
  stepPlay();
}

function card(button) {
  const you = ui.view.players.find((p) => p.id === me);
  startPlay(you.hand.find((c) => c.id === +button.dataset.id));
}

function pick(button) {
  ui.play[ui.pick] = button.dataset.v;
  ui.pick = null;
  stepPlay();
}

function cancel() {
  ui.play = ui.pick = null;
  session.render();
}

function usecoin() {
  const ok = confirm(
    '¿Usar tu moneda ahora? Solo se puede una vez por partida.',
  );
  if (ok) act({ type: 'coin' });
}

function backToLobby() {
  session.host.game = null;
  pushLobby();
}

export const gameActions = {
  draw: () => act({ type: 'draw' }),
  uno: () => act({ type: 'uno' }),
  catch: () => act({ type: 'catch' }),
  roulette: (button) => act({ type: 'roulette', color: button.dataset.v }),
  usecoin,
  card,
  pick,
  cancel,
  lobby: backToLobby,
};
