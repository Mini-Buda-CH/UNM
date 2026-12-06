import { $, lsSet } from '../../shared/dom.js';
import { total } from '../../shared/format.js';
import { session, ui } from '../../shared/state.js';
import { normCode } from '../../services/net.js';
import { createRoom, errText, joinGame } from '../../services/session.js';
import { homeOpts } from './home.view.js';

const FIELDS = ['n1', 'n2', 'code', 'decks', 'exp', 'packs', 'coins'];

const isCheckbox = (el) => el.type === 'checkbox';

export function saveForm() {
  if (ui.screen !== 'home' || !$('decks')) return [];
  return FIELDS.map((id) => [
    id,
    isCheckbox($(id)) ? $(id).checked : $(id).value,
  ]);
}

export function restoreForm(saved) {
  saved.forEach(([id, value]) => {
    const el = $(id);
    if (isCheckbox(el)) el.checked = value;
    else el.value = value;
  });
  if (ui.screen !== 'home') return;
  $('packs').disabled = $('coins').disabled = !$('exp').checked;
  $('total').textContent = `Total: ${total(homeOpts())} cartas`;
}

export function onFormChange(e) {
  const { id } = e.target;
  if (id === 'exp') {
    $('packs').disabled = $('coins').disabled = !e.target.checked;
    if (!e.target.checked) $('coins').checked = false;
  }
  if (['decks', 'exp', 'packs'].includes(id)) {
    $('total').textContent = `Total: ${total(homeOpts())} cartas`;
  }
}

export function onFormInput(e) {
  if (e.target.id === 'code') e.target.value = normCode(e.target.value);
}

async function create() {
  ui.name = $('n1').value.trim() || 'Anfitrión';
  lsSet('uno-name', ui.name);
  const opts = homeOpts();
  ui.busy = true;
  ui.err = '';
  session.render();
  try {
    await createRoom(ui.name, opts);
  } catch (e) {
    ui.err = errText(e);
    session.host = null;
  }
  ui.busy = false;
  if (ui.screen === 'home') session.render();
}

async function join() {
  ui.name = $('n2').value.trim() || 'Jugador';
  lsSet('uno-name', ui.name);
  const code = normCode($('code').value);
  if (code.length !== 5) {
    ui.err = 'El código tiene 5 caracteres.';
    session.render();
    return;
  }
  ui.busy = true;
  ui.err = '';
  session.render();
  try {
    await joinGame(ui.name, code);
  } catch (e) {
    ui.err = errText(e);
  }
  ui.busy = false;
  if (ui.screen === 'home') session.render();
}

export const homeActions = { create, join };
