import { esc, img } from '../comun/html.js';
import { INFO_RULES, INFO_SECTIONS, REGLAS_URL } from './info.datos.js';

export const infoButton = () => `
  <button class="info-btn" data-a="info"
    aria-label="Cartas especiales y reglas" title="Cartas especiales">i</button>
`;

const itemRow = (item) => `
  <li class="info-item">
    ${img(item.key, item.name)}
    <div>
      <b>${esc(item.name)}</b>
      <p>${esc(item.text)}</p>
    </div>
  </li>`;

const section = (s) => `
  <h4>${esc(s.title)}</h4>
  <ul class="info-list">${s.items.map(itemRow).join('')}</ul>`;

export const infoView = () => `
  <div class="overlay" data-close="backdrop">
    <div class="modal info" role="dialog" aria-modal="true"
      aria-labelledby="info-title">
      <div class="info-head">
        <h3 id="info-title">Cartas especiales</h3>
        <button class="btn ghost sm" data-close="button">Cerrar</button>
      </div>
      ${INFO_SECTIONS.map(section).join('')}
      <h4>Reglas clave</h4>
      <ul class="info-rules">
        ${INFO_RULES.map((rule) => `<li>${esc(rule)}</li>`).join('')}
      </ul>
      <p class="mt-md">
        <a href="${REGLAS_URL}" target="_blank" rel="noopener noreferrer">
          Reglas completas
        </a>
      </p>
    </div>
  </div>
`;
