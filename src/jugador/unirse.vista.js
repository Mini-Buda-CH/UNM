import { esc } from '../comun/html.js';
import { ui } from '../comun/estado.js';
import { infoButton } from '../info/info.vista.js';
import { roomFromUrl } from '../red/red.js';

export function joinView() {
  const busy = ui.busy ? 'disabled' : '';
  return `
    <main class="wrap unirse">
      <div class="topbar">
        <img class="logo" src="assets/logo/logo-blanco.png"
          width="56" height="56" alt="CH">
        ${infoButton()}
      </div>
      <p class="eyebrow">Unirte a la sala</p>
      <div class="roomcode" aria-label="Código de sala">${esc(roomFromUrl())}</div>
      <section class="card">
        <div class="field">
          <label for="n3">Tu nombre</label>
          <input id="n3" type="text" maxlength="16"
            value="${esc(ui.name)}" autocomplete="nickname">
        </div>
        <button class="btn grande" data-a="enter" ${busy}>Entrar</button>
        <p class="err" role="alert">${esc(ui.err)}</p>
      </section>
      <button class="btn ghost sm mt-md" data-a="other">Otra sala</button>
    </main>
  `;
}
