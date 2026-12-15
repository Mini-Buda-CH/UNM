import { COLORS, COLOR_NAME, describe, imgKey } from '../partida/partida.js';
import { infoButton } from '../info/info.vista.js';
import { esc, img } from '../comun/html.js';
import { me, session, ui } from '../comun/estado.js';
import { opponent } from '../comun/tablero.vista.js';

const BUTTON_UNO = '<button class="btn outline" data-a="uno">¡2-1!</button>';

const BUTTON_CATCH =
  '<button class="btn outline" data-a="catch">¡Atrapar sin 2-1!</button>';

const ORDER = { r: 0, b: 1, y: 2, g: 3, w: 4 };

const coinName = (coin) => (coin === 'mercy' ? 'Piedad' : 'Sin piedad');

function compareCards(a, b) {
  const byColor = ORDER[a.c] - ORDER[b.c];
  if (byColor) return byColor;
  if (isNaN(a.v) || isNaN(b.v)) return String(a.v).localeCompare(String(b.v));
  return a.v - b.v;
}

const sortHand = (hand) => [...hand].sort(compareCards);

function colorModal(title, action, cancellable) {
  const buttons = COLORS.map(
    (c) =>
      `<button class="pick ${c}" data-a="${action}" data-v="${c}">${COLOR_NAME[c]}</button>`,
  ).join('');
  const cancel = cancellable
    ? '<button class="btn ghost sm mt-md" data-a="cancel">Cancelar</button>'
    : '';
  return `
    <div class="overlay">
      <div class="modal">
        <h3>${title}</h3>
        <div class="picks">${buttons}</div>
        ${cancel}
      </div>
    </div>`;
}

function targetModal(view) {
  const buttons = view.players
    .filter((p) => p.id !== me && !p.out)
    .map(
      (p) =>
        `<button class="pick player" data-a="pick" data-v="${esc(p.id)}">
          ${esc(p.name)} (${p.count})
        </button>`,
    )
    .join('');
  return `
    <div class="overlay">
      <div class="modal">
        <h3>Intercambiar mano con…</h3>
        <div class="picks">${buttons}</div>
        <button class="btn ghost sm mt-md" data-a="cancel">Cancelar</button>
      </div>
    </div>`;
}

function pickModal(view) {
  if (ui.pick === 'target') return targetModal(view);
  const title =
    ui.pick === 'discardColor'
      ? '¿Qué color descartar de tu mano?'
      : '¿Con qué color sigue el juego?';
  return colorModal(title, 'pick', true);
}

function handCard(card, active) {
  return `
    <button role="listitem"
      data-a="card" data-id="${card.id}" ${active ? '' : 'disabled'}
      aria-label="${esc(describe(card))}">${img(imgKey(card), describe(card))}</button>`;
}

function winnerModal(view) {
  const winner = view.players.find((p) => p.id === view.winner);
  const footer = session.host
    ? '<button class="btn" data-a="lobby">Volver a la sala</button>'
    : '<p>Esperando al anfitrión…</p>';
  return `
    <div class="overlay">
      <div class="modal">
        <h2>${esc(winner.name)} gana</h2>
        ${footer}
      </div>
    </div>`;
}

export function gameView() {
  const view = ui.view;
  const you = view.players.find((p) => p.id === me);
  const turnName = view.players.find((p) => p.id === view.turn).name;
  const myTurn = view.turn === me && !view.winner;
  const hand = sortHand(you.hand || []);
  const canDraw = myTurn && view.phase === 'play' && view.mustPlay == null;
  const showCoin =
    you.coin &&
    !you.coinUsed &&
    ((myTurn && view.phase === 'play') || (you.out && you.coin === 'mercy'));
  const showUno = hand.length <= 2 && !you.out;
  const showCatch = view.catch && view.catch !== me;
  const roulette = view.phase === 'roulette' && myTurn;
  const drawLabel = view.pending ? 'Tomar ' + view.pending : 'Robar';
  const turnLabel = view.winner
    ? 'Fin'
    : myTurn
      ? 'Tu turno'
      : 'Turno de ' + esc(turnName);

  return `
    <main class="table">
      <div class="opps">
        ${view.players
          .filter((p) => p.id !== me)
          .map((p) => opponent(p, view))
          .join('')}
      </div>
      <div class="center">
        <div class="status">
          <span class="badge ${myTurn ? '' : 'blue'}">${turnLabel}</span>
          <span class="badge" title="Color en juego">
            <i class="ring ${view.color}"></i> ${COLOR_NAME[view.color]}
          </span>
          <span class="badge" title="Sentido">${view.dir > 0 ? '⟳' : '⟲'}</span>
          ${infoButton()}
          ${view.pending ? `<span class="badge pink">Sanción +${view.pending}</span>` : ''}
        </div>
        <div class="piles">
          <div class="pile">
            <button data-a="draw" ${canDraw ? '' : 'disabled'}
              aria-label="${drawLabel}">${img('back', 'Pila para tomar')}</button>
            <span class="n">${view.drawCount}</span>
          </div>
          <div class="pile top">${img(imgKey(view.top), describe(view.top))}</div>
        </div>
        <div class="actions">
          ${canDraw ? `<button class="btn" data-a="draw">${drawLabel}</button>` : ''}
          ${showUno ? BUTTON_UNO : ''}
          ${showCatch ? BUTTON_CATCH : ''}
          ${
            showCoin
              ? `<button class="btn ghost" data-a="usecoin">
                  ${img('coin-' + you.coin, '', 'class="coin"')} Usar ${coinName(you.coin)}
                </button>`
              : ''
          }
        </div>
      </div>
      <div class="mine">
        <div class="log" aria-live="polite">
          ${[...view.log]
            .reverse()
            .map((line) => `<div>${esc(line)}</div>`)
            .join('')}
        </div>
        <div class="hand" role="list">
          ${
            you.out
              ? '<p>Estás eliminado.</p>'
              : hand.map((c) => handCard(c, myTurn)).join('')
          }
        </div>
      </div>
      ${ui.pick ? pickModal(view) : ''}
      ${roulette ? colorModal('Ruleta de color: elige un color', 'roulette', false) : ''}
      ${view.winner ? winnerModal(view) : ''}
    </main>
  `;
}
