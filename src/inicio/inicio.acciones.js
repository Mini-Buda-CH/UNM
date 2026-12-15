import { $, lsSet } from '../comun/html.js';
import { OPCIONES_POR_DEFECTO, session, ui } from '../comun/estado.js';
import { normCode } from '../red/red.js';
import { createRoom, errText, joinGame } from '../red/sala.js';

export function onFormInput(e) {
  if (e.target.id === 'code') e.target.value = normCode(e.target.value);
}

async function create() {
  ui.busy = true;
  ui.err = '';
  session.render();
  try {
    await createRoom('Monitor', OPCIONES_POR_DEFECTO, true);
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

function join() {
  const code = normCode($('code').value);
  if (code.length !== 5) {
    ui.err = 'El código tiene 5 caracteres.';
    session.render();
    return;
  }
  history.replaceState(null, '', '?sala=' + code);
  ui.err = '';
  ui.screen = 'join';
  session.render();
}

export const homeActions = { create };

export const homeForms = { join };
