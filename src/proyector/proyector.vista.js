import { esc } from '../comun/html.js';
import { plural, total } from '../comun/formato.js';
import { ui } from '../comun/estado.js';
import { joinUrl, qrSvg } from '../comun/qr.js';
import { boardView, opponent } from '../comun/tablero.vista.js';

function lostBanner() {
  return `
    <div class="overlay">
      <div class="modal">
        <h2>Sin conexión</h2>
        <p>Se perdió la conexión con el monitor.</p>
        <button class="btn" data-a="reconnect">Reconectar</button>
      </div>
    </div>`;
}

function winnerBanner(winner) {
  return `
    <div class="overlay">
      <div class="modal"><h2>${esc(winner.name)} gana</h2></div>
    </div>`;
}

export function connectingView() {
  return `
    <main class="proyector" data-a="pantalla">
      <h1>Proyector</h1>
      <p>${ui.err ? esc(ui.err) : 'Conectando con la sala…'}</p>
      ${ui.err ? '<button class="btn" data-a="reconnect">Reintentar</button>' : ''}
    </main>`;
}

export function projectorLobbyView() {
  const lobby = ui.lobby;
  const { opts } = lobby;
  return `
    <main class="proyector" data-a="pantalla">
      <div class="proy-sala">
        <div class="qr" aria-label="Código QR para unirse">
          ${qrSvg(joinUrl(lobby.code))}
        </div>
        <div class="clave">
          <p class="eyebrow">Entra con tu celular</p>
          <div class="roomcode" aria-label="Código de sala">${esc(lobby.code)}</div>
          <div class="row">
            <span class="badge">${plural(opts.decks, 'mazo')}</span>
            ${opts.expansion ? `<span class="badge pink">Expansión ×${opts.packs}</span>` : ''}
            ${opts.coins ? '<span class="badge blue">Monedas</span>' : ''}
            <span class="badge green">${total(opts)} cartas</span>
          </div>
        </div>
        <ul class="plist">
          ${
            lobby.players
              .map((p) => `<li><span>${esc(p.name)}</span></li>`)
              .join('') || '<li><span>Esperando jugadores…</span></li>'
          }
        </ul>
      </div>
      ${ui.lost ? lostBanner() : ''}
    </main>`;
}

export function projectorGameView() {
  const view = ui.view;
  const winner = view.players.find((p) => p.id === view.winner);
  return `
    <main class="proyector" data-a="pantalla">
      <div class="proy-mesa">
        <div class="monitor-centro">${boardView(view)}</div>
        <div class="monitor-jugadores">
          ${view.players.map((p) => opponent(p, view)).join('')}
        </div>
      </div>
      ${winner ? winnerBanner(winner) : ''}
      ${ui.lost ? lostBanner() : ''}
    </main>`;
}
