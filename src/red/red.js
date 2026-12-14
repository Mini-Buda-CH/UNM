const PREFIX = 'unomercy-nm-';
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE_LENGTH = 5;
const JOIN_TIMEOUT_MS = 10000;

export const randomId = () => Math.random().toString(36).slice(2, 10);

export const newCode = () =>
  Array.from(
    { length: CODE_LENGTH },
    () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)],
  ).join('');

export const normCode = (code) =>
  code
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, CODE_LENGTH);

export const roomFromUrl = () =>
  normCode(
    new URLSearchParams(location.search).get('sala') || location.hash.slice(1),
  );

export const projectorFromUrl = () =>
  normCode(new URLSearchParams(location.search).get('proyector') || '');

export function playerId() {
  try {
    let id = sessionStorage.getItem('uno-id');
    if (!id) {
      id = randomId();
      sessionStorage.setItem('uno-id', id);
    }
    return id;
  } catch {
    return randomId();
  }
}

export function openHost(code, handlers) {
  return new Promise((resolve, reject) => {
    const peer = new Peer(PREFIX + code);
    const conns = new Map();

    peer.on('error', reject);

    peer.on('open', () =>
      resolve({
        send: (pid, msg) => {
          const conn = conns.get(pid);
          if (conn && conn.open) conn.send(msg);
        },
        close: () => peer.destroy(),
      }),
    );

    peer.on('connection', (conn) => {
      let pid = null;

      conn.on('data', (msg) => {
        if (pid) {
          handlers.onData(pid, msg);
          return;
        }
        if (msg.t !== 'join' || !msg.id) return;
        pid = msg.id;
        conns.set(pid, conn);
        handlers.onJoin(pid, msg);
      });

      conn.on('close', () => {
        if (!pid || conns.get(pid) !== conn) return;
        conns.delete(pid);
        handlers.onClose(pid);
      });
    });
  });
}

export function joinRoom(code, id, name, rol, handlers) {
  return new Promise((resolve, reject) => {
    const peer = new Peer();
    const timer = setTimeout(() => {
      peer.destroy();
      reject(new Error('timeout'));
    }, JOIN_TIMEOUT_MS);

    peer.on('error', (e) => {
      clearTimeout(timer);
      reject(e);
    });

    peer.on('open', () => {
      const conn = peer.connect(PREFIX + code, { reliable: true });

      conn.on('open', () => {
        clearTimeout(timer);
        conn.send({ t: 'join', id, name, rol });
        resolve({ send: (msg) => conn.open && conn.send(msg) });
      });

      conn.on('data', handlers.onData);
      conn.on('close', handlers.onClose);
    });
  });
}
