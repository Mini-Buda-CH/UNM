import { apply, viewFor } from '../core/rules.js';
import { toast } from '../shared/dom.js';
import { MAX_PLAYERS, me, session, ui } from '../shared/state.js';
import { joinRoom, newCode, openHost } from './net.js';

export function receive(msg) {
  if (msg.t === 'lobby') {
    ui.lobby = msg;
    ui.view = null;
    ui.screen = 'lobby';
  } else if (msg.t === 'view') {
    ui.view = msg.v;
    ui.screen = 'game';
  } else if (msg.t === 'err') {
    toast(msg.msg);
  }
  session.render();
}

export function pushLobby() {
  const { host } = session;
  const msg = {
    t: 'lobby',
    code: host.code,
    players: host.players,
    opts: host.opts,
    host: me,
  };
  host.players.forEach((p) => {
    if (p.id !== me) host.net.send(p.id, msg);
  });
  receive(msg);
}

export function pushViews() {
  const { host } = session;
  host.game.players.forEach((p) => {
    const msg = { t: 'view', v: viewFor(host.game, p.id) };
    if (p.id === me) receive(msg);
    else host.net.send(p.id, msg);
  });
}

function hostAct(pid, action) {
  const { host } = session;
  if (!host.game) return;
  const result = apply(host.game, pid, action);
  if (!result.ok) {
    if (pid === me) toast(result.error);
    else host.net.send(pid, { t: 'err', msg: result.error });
    return;
  }
  pushViews();
}

export function act(action) {
  if (session.host) hostAct(me, action);
  else session.guest.send({ t: 'act', a: action });
}

function handleJoin(pid, msg) {
  const { host } = session;
  if (host.game) {
    if (host.game.players.some((p) => p.id === pid)) pushViews();
    else host.net.send(pid, { t: 'err', msg: 'La partida ya empezó.' });
    return;
  }
  if (host.players.length >= MAX_PLAYERS) {
    host.net.send(pid, { t: 'err', msg: `Sala llena (${MAX_PLAYERS}).` });
    return;
  }
  if (!host.players.some((p) => p.id === pid)) {
    host.players.push({
      id: pid,
      name: String(msg.name || 'Jugador').slice(0, 16),
      coin: 'mercy',
    });
  }
  pushLobby();
}

function handleData(pid, msg) {
  const { host } = session;
  if (msg.t === 'coin' && !host.game) {
    const player = host.players.find((p) => p.id === pid);
    const validSide = msg.side === 'mercy' || msg.side === 'nomercy';
    if (player && validSide) {
      player.coin = msg.side;
      pushLobby();
    }
  } else if (msg.t === 'act') {
    hostAct(pid, msg.a);
  }
}

function handleClose(pid) {
  const { host } = session;
  if (host.game) return;
  host.players = host.players.filter((p) => p.id !== pid);
  pushLobby();
}

export async function createRoom(name, opts) {
  for (let tries = 0; tries < 3; tries++) {
    const code = newCode();
    try {
      const net = await openHost(code, {
        onJoin: handleJoin,
        onData: handleData,
        onClose: handleClose,
      });
      session.host = {
        code,
        net,
        opts,
        players: [{ id: me, name, coin: 'mercy' }],
        game: null,
      };
      history.replaceState(null, '', '#' + code);
      pushLobby();
      return;
    } catch (e) {
      if (e.type !== 'unavailable-id') throw e;
    }
  }
  throw new Error('No se pudo crear la sala.');
}

export async function joinGame(name, code) {
  session.guest = await joinRoom(code, me, name, {
    onData: receive,
    onClose: () => {
      toast('Se perdió la conexión con el anfitrión.');
      session.guest = null;
      ui.screen = 'home';
      session.render();
    },
  });
}

export function errText(e) {
  if (e.type === 'peer-unavailable') return 'No existe esa sala.';
  if (e.message === 'timeout')
    return 'No se pudo conectar (¿red restringida?).';
  return 'Error de conexión: ' + (e.type || e.message);
}
