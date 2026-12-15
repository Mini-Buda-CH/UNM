import { $ } from '../comun/html.js';
import { session, ui } from '../comun/estado.js';
import { pushLobby } from '../red/sala.js';

const OPTION_IDS = ['decks', 'exp', 'packs', 'coins'];

function openProjector() {
  window.open(
    location.pathname + '?proyector=' + ui.lobby.code,
    '_blank',
    'noopener',
  );
}

export function onOptionsChange(e) {
  if (!session.host || !OPTION_IDS.includes(e.target.id)) return;
  const expansion = $('exp').checked;
  session.host.opts = {
    decks: +$('decks').value,
    expansion,
    packs: +$('packs').value,
    coins: expansion && $('coins').checked,
  };
  pushLobby();
}

export const monitorActions = { proyector: openProjector };
