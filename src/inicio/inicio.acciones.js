import { $, lsSet } from '../comun/html.js';
import { total } from '../comun/formato.js';
import { session, ui } from '../comun/estado.js';
import { normCode } from '../red/red.js';
import { createRoom, errText, joinGame } from '../red/sala.js';
import { homeOpts } from './inicio.vista.js';

const FIELDS = ['n2', 'code', 'decks', 'exp', 'packs', 'coins'];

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
  const opts = homeOpts();
  ui.busy = true;
  ui.err = '';
  session.render();
  try {
    await createRoom('Monitor', opts, true);
  } catch (e) {
    ui.err = errText(e);
    session.host = null;
  }
  ui.busy = false;
  if (ui.screen === 'home') session.render();
}

export async function enterRoom(name, code) {
  ui.name = name.trim() || 'Jugador';
  lsSet('uno-name', ui.name);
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
  if (ui.screen === 'home' || ui.screen === 'join') session.render();
}

const join = () => enterRoom($('n2').value, normCode($('code').value));

function projectorHome() {
  const code = normCode($('code').value);
  if (code.length !== 5) {
    ui.err = 'El código tiene 5 caracteres.';
    session.render();
    return;
  }
  location.search = '?proyector=' + code;
}

export const homeActions = { create, join, projectorHome };
