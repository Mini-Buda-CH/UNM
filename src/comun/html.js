let toastTimer;

export const $ = (id) => document.getElementById(id);

const ENTITIES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export const esc = (text) =>
  String(text).replace(/[&<>"']/g, (char) => ENTITIES[char]);

export const img = (key, alt, extra = '') =>
  `<img src="assets/cartas/${key}.webp" alt="${esc(alt)}" decoding="async" ${extra}>`;

export function toast(message) {
  const el = $('toast');
  el.textContent = message;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('on'), 2800);
}

export function lsGet(key) {
  try {
    return localStorage.getItem(key) || '';
  } catch {
    return '';
  }
}

export function lsSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    return;
  }
}
