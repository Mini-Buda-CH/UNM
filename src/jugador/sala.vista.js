import { infoButton } from '../info/info.vista.js';
import { esc } from '../comun/html.js';
import { plural, total } from '../comun/formato.js';
import { MAX_PLAYERS, me, ui } from '../comun/estado.js';

const coinName = (coin) => (coin === 'mercy' ? 'Piedad' : 'Sin piedad');

function playerRow(p, lobby) {
  const tag =
    (p.id === me ? ' (tú)' : '') + (p.id === lobby.host ? ' · anfitrión' : '');
  const coinBadge = lobby.opts.coins
    ? `<span class="badge ${p.coin === 'mercy' ? 'green' : 'pink'}">${coinName(p.coin)}</span>`
    : '';
  return `<li><span>${esc(p.name)}${tag}</span>${coinBadge}</li>`;
}

function coinPanel(mine) {
  const toggle = (side, label) => `
    <button class="btn ${mine.coin === side ? '' : 'ghost'}"
      data-a="coin" data-v="${side}"
      aria-pressed="${mine.coin === side}">${label}</button>`;
  return `
    <h3>Tu moneda</h3>
    <p>Se usa una sola vez por partida, en tu turno.</p>
    <div class="row mb-md">
      ${toggle('mercy', 'Piedad')}
      ${toggle('nomercy', 'Sin piedad')}
    </div>
    <p class="eyebrow">
      Piedad: cambia tu mano por 7 nuevas · Sin piedad: duplica tu próxima carta para tomar
    </p>`;
}

function startPanel(lobby) {
  if (lobby.host !== me) {
    return '<p>Esperando a que el anfitrión inicie la partida…</p>';
  }
  const few = lobby.players.length < 2;
  return `
    <button class="btn" data-a="start" ${few ? 'disabled' : ''}>Iniciar partida</button>
    ${few ? '<p class="eyebrow mt-sm">Necesitas al menos 2 jugadores</p>' : ''}`;
}

export function lobbyView() {
  const lobby = ui.lobby;
  const { opts } = lobby;
  const mine = lobby.players.find((p) => p.id === me);
  return `
    <main class="wrap">
      <div class="topbar">
        <div class="eyebrow">Sala</div>
        ${infoButton()}
      </div>
      <div class="roomcode" aria-label="Código de sala">${esc(lobby.code)}</div>
      <div class="row mb-md">
        <button class="btn ghost sm" data-a="copy">Copiar enlace</button>
        <span class="badge">${plural(opts.decks, 'mazo')}</span>
        ${opts.expansion ? `<span class="badge pink">Expansión ×${opts.packs}</span>` : ''}
        ${opts.coins ? '<span class="badge blue">Monedas</span>' : ''}
        <span class="badge green">${total(opts)} cartas</span>
      </div>
      <div class="grid2 ${lobby.host === me ? '' : 'invitado'}">
        <section class="card">
          <h3>Jugadores (${lobby.players.length}/${MAX_PLAYERS})</h3>
          <ul class="plist">
            ${lobby.players.map((p) => playerRow(p, lobby)).join('')}
          </ul>
        </section>
        <section class="card">
          ${opts.coins ? coinPanel(mine) : ''}
          ${startPanel(lobby)}
        </section>
      </div>
      <button class="btn ghost sm mt-lg" data-a="leave">Salir</button>
    </main>
  `;
}
