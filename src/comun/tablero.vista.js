import { COLOR_NAME, describe, imgKey } from '../partida/partida.js';
import { esc, img } from './html.js';

const coinName = (coin) => (coin === 'mercy' ? 'Piedad' : 'Sin piedad');

export function opponent(p, view) {
  const classes = `opp ${p.id === view.turn ? 'turn' : ''} ${p.out ? 'out' : ''}`;
  const cards = p.count + (p.count === 1 ? ' carta' : ' cartas');
  const coin =
    p.coin && !p.coinUsed
      ? ` <img class="coin-s" src="assets/cartas/coin-${p.coin}.webp"
          alt="con moneda ${coinName(p.coin)}" width="18" height="18">`
      : '';
  return `
    <div class="${classes}">
      <b>${esc(p.name)}</b>${p.out ? 'Eliminado' : cards}${coin}${p.armed ? ' · ×2' : ''}
    </div>`;
}

export function boardView(view) {
  const turnName = view.players.find((p) => p.id === view.turn).name;
  const turnLabel = view.winner ? 'Fin' : 'Turno de ' + esc(turnName);
  return `
    <div class="center">
      <div class="status">
        <span class="badge blue">${turnLabel}</span>
        <span class="badge" title="Color en juego">
          <i class="ring ${view.color}"></i> ${COLOR_NAME[view.color]}
        </span>
        <span class="badge" title="Sentido">${view.dir > 0 ? '⟳' : '⟲'}</span>
        ${view.pending ? `<span class="badge pink">Sanción +${view.pending}</span>` : ''}
      </div>
      <div class="piles">
        <div class="pile">
          ${img('back', 'Pila para tomar')}
          <span class="n">${view.drawCount}</span>
        </div>
        <div class="pile top">${img(imgKey(view.top), describe(view.top))}</div>
      </div>
    </div>
    <div class="log" aria-live="polite">
      ${[...view.log]
        .reverse()
        .map((line) => `<div>${esc(line)}</div>`)
        .join('')}
    </div>`;
}
