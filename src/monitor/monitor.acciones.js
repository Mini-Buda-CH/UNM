import { ui } from '../comun/estado.js';

function openProjector() {
  window.open(
    location.pathname + '?proyector=' + ui.lobby.code,
    '_blank',
    'noopener',
  );
}

export const monitorActions = { proyector: openProjector };
