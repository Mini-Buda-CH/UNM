import { $ } from '../../shared/dom.js';
import { infoView } from './info.view.js';

let opener = null;

function close() {
  $('info').innerHTML = '';
  if (opener) opener.focus();
  opener = null;
}

function open(button) {
  opener = button;
  $('info').innerHTML = infoView();
  $('info').querySelector('[data-close="button"]').focus();
}

export function bindInfo() {
  $('info').addEventListener('click', (e) => {
    const target = e.target.closest('[data-close]');
    if (!target) return;
    if (target.dataset.close === 'backdrop' && e.target !== target) return;
    close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && $('info').innerHTML) close();
  });
}

export const infoActions = { info: open };
