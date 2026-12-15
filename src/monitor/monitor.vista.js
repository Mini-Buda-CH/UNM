import { esc } from '../comun/html.js';
import { plural, total } from '../comun/formato.js';
import { MAX_PLAYERS, ui } from '../comun/estado.js';
import { boardView, opponent } from '../comun/tablero.vista.js';
import { infoButton } from '../info/info.vista.js';
import { joinUrl, qrSvg } from '../comun/qr.js';

function header(code) {
  return `
    <div class="barra">
      <img class="logo" src="assets/logo/logo-blanco.png"
        width="56" height="56" alt="CH">
      <div class="eyebrow">Monitor · Sala ${esc(code)}</div>
      <button class="btn ghost sm" data-a="proyector">Abrir proyector</button>
      ${infoButton()}
    </div>`;
}

const deckOptions = (selected) =>
  Array.from({ length: 10 }, (_, i) => i + 1)
    .map(
      (n) =>
        `<option value="${n}" ${n === selected ? 'selected' : ''}>${plural(n, 'mazo')}</option>`,
    )
    .join('');

const packOptions = (selected) =>
  [1, 2, 3, 4]
    .map(
      (n) =>
        `<option value="${n}" ${n === selected ? 'selected' : ''}>${n}</option>`,
    )
    .join('');

function optionsCard(opts) {
  return `
    <section class="card opciones">
      <h3>Opciones de partida</h3>
      <div class="field">
        <label for="decks">Mazos</label>
        <select id="decks">${deckOptions(opts.decks)}</select>
      </div>
      <label class="check">
        <input id="exp" type="checkbox" ${opts.expansion ? 'checked' : ''}>
        Paquete de expansión
      </label>
      <div class="field">
        <label for="packs">Paquetes de expansión</label>
        <select id="packs" ${opts.expansion ? '' : 'disabled'}>
          ${packOptions(opts.packs)}
        </select>
      </div>
      <label class="check">
        <input id="coins" type="checkbox"
          ${opts.coins ? 'checked' : ''} ${opts.expansion ? '' : 'disabled'}>
        Monedas Piedad / Sin piedad
      </label>
      <p class="eyebrow">Total: ${total(opts)} cartas</p>
    </section>`;
}

export function monitorLobbyView() {
  const lobby = ui.lobby;
  const { opts } = lobby;
  const few = lobby.players.length < 2;
  return `
    <main class="monitor">
      ${header(lobby.code)}
      <div class="monitor-sala">
        <section class="card codigo-panel">
          <div class="qr" aria-label="Código QR para unirse">
            ${qrSvg(joinUrl(lobby.code))}
          </div>
          <div class="clave">
            <p class="eyebrow">Entra con tu celular</p>
            <div class="roomcode" aria-label="Código de sala">${esc(lobby.code)}</div>
            <small>${esc(joinUrl(lobby.code))}</small>
          </div>
        </section>
        ${optionsCard(opts)}
        <section class="card jugadores-panel">
          <h3>Jugadores (${lobby.players.length}/${MAX_PLAYERS})</h3>
          <div class="row mb-md">
            <span class="badge">${plural(opts.decks, 'mazo')}</span>
            ${opts.expansion ? `<span class="badge pink">Expansión ×${opts.packs}</span>` : ''}
            ${opts.coins ? '<span class="badge blue">Monedas</span>' : ''}
            <span class="badge green">${total(opts)} cartas</span>
          </div>
          <ul class="plist">
            ${
              lobby.players
                .map((p) => `<li><span>${esc(p.name)}</span></li>`)
                .join('') || '<li><span>Esperando jugadores…</span></li>'
            }
          </ul>
          <div class="row mt-md">
            <button class="btn" data-a="start" ${few ? 'disabled' : ''}>
              Iniciar partida
            </button>
            <button class="btn ghost" data-a="leave">Cerrar sala</button>
          </div>
          ${few ? '<p class="eyebrow mt-sm">Necesitas al menos 2 jugadores</p>' : ''}
        </section>
      </div>
    </main>
  `;
}

function winnerModal(view) {
  const winner = view.players.find((p) => p.id === view.winner);
  return `
    <div class="overlay">
      <div class="modal">
        <h2>${esc(winner.name)} gana</h2>
        <button class="btn" data-a="lobby">Volver a la sala</button>
      </div>
    </div>`;
}

export function monitorGameView() {
  const view = ui.view;
  return `
    <main class="monitor">
      ${header(ui.lobby.code)}
      <div class="monitor-mesa">
        <div class="monitor-centro">${boardView(view)}</div>
        <div class="monitor-jugadores">
          ${view.players.map((p) => opponent(p, view)).join('')}
        </div>
      </div>
      ${view.winner ? winnerModal(view) : ''}
    </main>
  `;
}
