import { $, esc, img } from '../comun/html.js';
import { plural, total } from '../comun/formato.js';
import { infoButton } from '../info/info.vista.js';
import { ui } from '../comun/estado.js';
import { roomFromUrl } from '../red/red.js';

const HERO_CARDS = ['r-7', 'w-rev4', 'y-d4', 'g-rev'];

const deckOptions = () =>
  Array.from({ length: 10 }, (_, i) => i + 1)
    .map((n) => `<option value="${n}">${plural(n, 'mazo')}</option>`)
    .join('');

const packOptions = () =>
  [1, 2, 3, 4].map((n) => `<option value="${n}">${n}</option>`).join('');

export function homeView() {
  const hash = roomFromUrl();
  const busy = ui.busy ? 'disabled' : '';
  return `
    <main class="wrap">
      <div class="hero">
        <div>
          <div class="topbar">
            <img class="logo" src="assets/logo/logo-blanco.png"
              width="56" height="56" alt="CH">
            <div class="eyebrow">Multijugador en línea · gratis</div>
            ${infoButton()}
          </div>
          <h1>2-1<br>No Mercy</h1>
          <p class="hero-text">
            Crea una sala y comparte el código, o únete a la de tus amigos.
            Paquete de expansión y monedas incluidos.
          </p>
        </div>
        <div class="hero-art" aria-hidden="true">
          ${HERO_CARDS.map((key) => img(key, '')).join('')}
        </div>
      </div>
      <div class="grid2">
        <section class="card">
          <h3>Nueva partida</h3>
          <p>Esta pantalla será el monitor. Todos juegan desde su celular.</p>
          <div class="field">
            <label for="decks">Mazos</label>
            <select id="decks">${deckOptions()}</select>
          </div>
          <label class="check">
            <input id="exp" type="checkbox"> Paquete de expansión
          </label>
          <div class="field">
            <label for="packs">Paquetes de expansión</label>
            <select id="packs" disabled>${packOptions()}</select>
          </div>
          <label class="check">
            <input id="coins" type="checkbox" disabled>
            Monedas Piedad / Sin piedad
          </label>
          <p class="eyebrow" id="total">Total: ${total({ decks: 1 })} cartas</p>
          <button class="btn" data-a="create" ${busy}>Crear sala</button>
        </section>
        <section class="card">
          <h3>Unirme con código</h3>
          <div class="field">
            <label for="n2">Tu nombre</label>
            <input id="n2" type="text" maxlength="16"
              value="${esc(ui.name)}" autocomplete="nickname">
          </div>
          <div class="field">
            <label for="code">Código de sala</label>
            <input id="code" class="code" type="text" maxlength="5"
              value="${hash}" placeholder="ABCDE"
              autocomplete="off" autocapitalize="characters">
          </div>
          <div class="row">
            <button class="btn outline" data-a="join" ${busy}>Unirme</button>
            <button class="btn ghost" data-a="projectorHome">
              Abrir como proyector
            </button>
          </div>
        </section>
      </div>
      <p class="err" role="alert">${esc(ui.err)}</p>
    </main>
  `;
}

export const homeOpts = () => ({
  decks: +$('decks').value,
  expansion: $('exp').checked,
  packs: +$('packs').value,
  coins: $('exp').checked && $('coins').checked,
});
