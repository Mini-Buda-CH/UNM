import { esc } from '../comun/html.js';
import { ui } from '../comun/estado.js';
import { infoButton } from '../info/info.vista.js';

export function homeView() {
  const busy = ui.busy ? 'disabled' : '';
  return `
    <main class="inicio">
      <div class="info-flotante">${infoButton()}</div>
      <img class="logo-grande" src="assets/logo/logo-blanco.png"
        width="88" height="88" alt="CH">
      <h1>2-1<br>No Mercy</h1>
      <p class="cuerpo">Una pantalla reparte, cada celular es una mano.</p>
      <div class="acciones">
        <button class="btn grande" data-a="create" ${busy}>Crear sala</button>
        <form class="unirse" data-form="join">
          <label for="code">¿Ya hay una sala? Escribe su clave</label>
          <div class="fila">
            <input id="code" class="code" type="text" maxlength="5"
              placeholder="ABCDE" autocomplete="off"
              autocapitalize="characters" required>
            <button class="btn outline" type="submit">Unirme</button>
          </div>
        </form>
      </div>
      <p class="err" role="alert">${esc(ui.err)}</p>
    </main>
  `;
}
