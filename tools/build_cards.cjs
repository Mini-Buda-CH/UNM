const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const OUT = path.resolve(
  process.argv[2] || path.join(__dirname, '..', 'assets', 'cards'),
);
const W = 360,
  H = 560;
const DK = '#3c3c3c',
  NAVY = '#000437',
  WH = '#ffffff';
const COL = {
  r: ['#ff4b4b', '#d33131'],
  b: ['#1cb0f6', '#1899d6'],
  y: ['#ffc800', '#d9a600'],
  g: ['#58cc02', '#46a302'],
  k: [NAVY, '#00001f'],
};
const MINI = { r: '#ff4b4b', b: '#1cb0f6', y: '#ffc800', g: '#58cc02' };
const FONT = 'font-family="Nunito, Arial, sans-serif" font-weight="900"';
const CY = 274;

const sh = (extra, fill) =>
  `fill="${fill}" stroke="${DK}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" ${extra}`;
const stroked = (fn, w, c) => fn(w + 16, DK) + fn(w, c);
const ringS = (r, w, c) =>
  stroked(
    (sw, col) =>
      `<circle r="${r}" fill="none" stroke="${col}" stroke-width="${sw}"/>`,
    w,
    c,
  );
const lineS = (x1, y1, x2, y2, w, c) =>
  stroked(
    (sw, col) =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>`,
    w,
    c,
  );
const card = (x, y, rot, c, w = 64, h = 92) =>
  `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="12" transform="translate(${x} ${y}) rotate(${rot})" ${sh('', c)}/>`;
const joined = (parts, c) =>
  parts.map((p) => p.o).join('') + parts.map((p) => p.f(c)).join('');
const polyP = (d, tf = '') => ({
  o: `<path d="${d}" transform="${tf}" fill="${DK}" stroke="${DK}" stroke-width="18" stroke-linejoin="round"/>`,
  f: (c) =>
    `<path d="${d}" transform="${tf}" fill="${c}" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>`,
});
const strokeP = (d, w) => ({
  o: `<path d="${d}" fill="none" stroke="${DK}" stroke-width="${w + 16}" stroke-linecap="round"/>`,
  f: (c) =>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`,
});
const headP = (px, py, tx, ty, L, K) =>
  polyP(
    `M ${(px + tx * L).toFixed(1)} ${(py + ty * L).toFixed(1)} L ${(px - tx * 6 - ty * K).toFixed(1)} ${(py - ty * 6 + tx * K).toFixed(1)} L ${(px - tx * 6 + ty * K).toFixed(1)} ${(py - ty * 6 - tx * K).toFixed(1)} Z`,
  );
const ARROW = 'M -70 -13 L 22 -13 L 22 -34 L 82 0 L 22 34 L 22 13 L -70 13 Z';
const rev = (c, s = 1) =>
  `<g transform="scale(${s})">${joined([polyP(ARROW, 'rotate(-45) translate(-6 -30)'), polyP(ARROW, 'rotate(135) translate(-6 -30)')], c)}</g>`;
const circ = (c, r = 58, w = 24) => {
  const th = (d) => (d * Math.PI) / 180,
    pt = (d) => [r * Math.cos(th(d)), r * Math.sin(th(d))];
  const [sx, sy] = pt(-50),
    [ex, ey] = pt(40);
  return joined(
    [
      strokeP(
        `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 1 0 ${ex.toFixed(1)} ${ey.toFixed(1)}`,
        w,
      ),
      headP(ex, ey, Math.sin(th(40)), -Math.cos(th(40)), 46, 40),
    ],
    c,
  );
};
const pile = (x, y, w, c) =>
  [26, 17, 8, 0]
    .map(
      (dy) =>
        `<rect x="${x - w / 2}" y="${y + dy}" width="${w}" height="26" rx="8" ${sh('', c)}/>`,
    )
    .join('');
const fan = (cols, pileC, arrowC = WH) =>
  cols
    .map((c, i) =>
      card(
        -46 + i * 31,
        -52 - (i === 1 || i === 2 ? 6 : 0),
        [-26, -9, 9, 26][i],
        c,
        56,
        82,
      ),
    )
    .join('') +
  joined(
    [
      strokeP('M 56 -18 Q 82 32 18 54', 12),
      headP(18, 54, -0.945, 0.325, 36, 28),
    ],
    arrowC,
  ) +
  pile(-52, 70, 84, pileC);
const tile = (s = 1) =>
  `<g transform="scale(${s})">${[
    ['r', -38, -38],
    ['b', 38, -38],
    ['y', -38, 38],
    ['g', 38, 38],
  ]
    .map(
      ([k, x, y]) =>
        `<rect x="${x - 34}" y="${y - 34}" width="68" height="68" rx="16" ${sh('', MINI[k])}/>`,
    )
    .join('')}</g>`;
const wheel = (r) =>
  ['r', 'b', 'g', 'y']
    .map((k, i) => {
      const a0 = ((i * 90 - 90) * Math.PI) / 180,
        a1 = (((i + 1) * 90 - 90) * Math.PI) / 180;
      return `<path d="M0 0 L ${r * Math.cos(a0)} ${r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${r * Math.cos(a1)} ${r * Math.sin(a1)} Z" fill="${MINI[k]}" stroke="${DK}" stroke-width="6" stroke-linejoin="round"/>`;
    })
    .join('') +
  `<circle r="${r}" fill="none" stroke="${DK}" stroke-width="8"/><circle r="22" fill="${WH}" stroke="${DK}" stroke-width="6"/>`;
const txt = (t, size, fill, sw, x = 0, y = 0) =>
  `<text x="${x}" y="${y + size * 0.355}" text-anchor="middle" font-size="${size}" ${FONT} fill="${fill}" ${sw ? `stroke="${DK}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke"` : ''}>${t}</text>`;
const plus = (s = 1, c = WH) =>
  `<path d="M -22 -64 H 22 V -22 H 64 V 22 H 22 V 64 H -22 V 22 H -64 V -22 H -22 Z" transform="scale(${s})" ${sh('', c)}/>`;
function drop(tx, ty, hx, hy, r, fill, sw = 8) {
  const dx = hx - tx,
    dy = hy - ty,
    d = Math.hypot(dx, dy),
    base = Math.atan2(dy, dx),
    off = Math.asin(r / d),
    L = Math.sqrt(d * d - r * r);
  const P = [base - off, base + off].map((a) => [
    tx + L * Math.cos(a),
    ty + L * Math.sin(a),
  ]);
  const cross =
    (P[0][0] - hx) * (P[1][1] - hy) - (P[0][1] - hy) * (P[1][0] - hx);
  const sweep = cross > 0 ? 0 : 1;
  const ctrl = ([px, py], k) => {
    const mx = (tx + px) / 2,
      my = (ty + py) / 2,
      nx = -dy / d,
      ny = dx / d,
      sgn =
        Math.sign((mx - (tx + dx / 2)) * nx + (my - (ty + dy / 2)) * ny) || 1;
    return [mx - sgn * nx * k, my - sgn * ny * k];
  };
  const c1 = ctrl(P[0], 14),
    c2 = ctrl(P[1], 14);
  return `<path d="M ${tx} ${ty} Q ${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)} A ${r} ${r} 0 1 ${sweep} ${P[1][0].toFixed(1)} ${P[1][1].toFixed(1)} Q ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${tx} ${ty} Z" fill="${fill}" stroke="${DK}" stroke-width="${sw}" stroke-linejoin="round"/>`;
}
const comet = () =>
  drop(-104, 36, 26, -40, 40, '#ff9600') +
  drop(-24, 112, 26, -40, 40, '#ff9600') +
  drop(-92, 100, 32, -34, 58, '#ff9600') +
  drop(-62, 74, 32, -34, 38, '#ffc800', 6) +
  `<g transform="translate(32 -34)">${plus(0.5)}</g>`;
const eye = (s = 1) =>
  `<g transform="scale(${s})"><path d="M -94 0 Q 0 -98 94 0 Q 0 98 -94 0 Z" ${sh('', WH)}/>` +
  ['r', 'y', 'g', 'b']
    .map((k, i) => {
      const a = (i * Math.PI) / 2;
      return `<path d="M0 0 L ${50 * Math.cos(a)} ${50 * Math.sin(a)} A 50 50 0 0 1 ${50 * Math.cos(a + Math.PI / 2)} ${50 * Math.sin(a + Math.PI / 2)} Z" fill="${MINI[k]}"/>`;
    })
    .join('') +
  `<circle r="50" fill="none" stroke="${DK}" stroke-width="7"/><circle r="17" fill="${DK}"/><circle cx="-6" cy="-6" r="5" fill="${WH}"/>` +
  [-44, 0, 44]
    .map((x) =>
      lineS(
        x * 1.05,
        -80 + Math.abs(x) * 0.3,
        x * 1.3,
        -110 + Math.abs(x) * 0.2,
        9,
        DK,
      ),
    )
    .join('') +
  `</g>`;
const bar = (w, y, c) =>
  `<rect x="${-w / 2}" y="${y}" width="${w}" height="16" rx="8" fill="${c}" stroke="${DK}" stroke-width="6"/>`;

const ICON = {
  skip: (c) =>
    joined(
      [
        strokeP('M 80 0 A 80 80 0 1 0 -80 0 A 80 80 0 1 0 80 0', 24),
        strokeP('M -56.6 56.6 L 56.6 -56.6', 24),
      ],
      c,
    ),
  skipall: (c) => circ(c, 62, 26),
  rev: (c) => rev(c, 1.15),
  d2: (c) => card(20, -16, 0, c, 74, 104) + card(-20, 18, 0, c, 74, 104),
  d4: (c) =>
    [
      [-48, 40],
      [-16, 12],
      [16, -16],
      [48, -44],
    ]
      .map(([x, y]) => card(x, y, 0, c, 58, 84))
      .join(''),
  discard: (c) => fan([c, c, c, c], c, c),
  rev4: () => tile(1.1) + rev(WH, 0.78),
  rev8: () => tile(1.1) + rev(WH, 0.78),
  d6: () => tile(1.05) + txt('+6', 104, WH, 14),
  d10: () => tile(1.05) + txt('+10', 88, WH, 14),
  roulette: () => wheel(92),
  discardall: () => fan([MINI.g, MINI.b, MINI.r, MINI.y], NAVY),
  final: () => comet(),
  sudden: () => eye(1.12),
};
const LABEL = {
  d2: '+2',
  d4: '+4',
  rev4: '+4',
  rev8: '+8',
  d6: '+6',
  d10: '+10',
};

function corner(c, v, inv) {
  let body;
  if (/^\d$/.test(v) || v === '10') {
    body =
      txt(v, v === '10' ? 64 : 84, WH, 11) +
      (v === '0' || v === '10'
        ? `<g transform="translate(0 56) scale(.3)">${circ(WH, 58, 26)}</g>`
        : '') +
      (v === '7'
        ? `<g transform="translate(0 56) scale(.34)">${lineS(-60, 0, 60, 0, 16, WH)}<path d="M 50 -22 L 84 0 L 50 22 Z" ${sh('', WH)}/><path d="M -50 -22 L -84 0 L -50 22 Z" ${sh('', WH)}/></g>`
        : '') +
      (v === '6' || v === '9' ? bar(46, 46, WH) : '');
  } else if (LABEL[v]) {
    body =
      txt(LABEL[v], LABEL[v].length > 2 ? 54 : 64, WH, 10) +
      (v.startsWith('rev')
        ? `<g transform="translate(0 50) scale(.26)">${rev(WH, 1)}</g>`
        : '');
  } else body = `<g transform="scale(.36)">${ICON[v](WH)}</g>`;
  const at = inv
    ? `rotate(180 180 ${CY}) translate(62 80)`
    : 'translate(62 80)';
  return `<g transform="${at}">${body}</g>`;
}

function face(c, v) {
  const wild = c === 'w';
  const [fc, ec] = COL[wild ? 'k' : c];
  const center = /^\d$/.test(v)
    ? txt(v, 230, fc, 14) + (v === '6' || v === '9' ? bar(120, 96, fc) : '')
    : v === '10'
      ? txt('10', 168, fc, 14)
      : ICON[v](fc);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect x="6" y="18" width="348" height="536" rx="32" fill="${ec}" stroke="${DK}" stroke-width="6"/>
  <rect x="6" y="6" width="348" height="536" rx="32" fill="${fc}" stroke="${DK}" stroke-width="6"/>
  <rect x="24" y="24" width="312" height="500" rx="22" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="4"/>
  <ellipse cx="180" cy="${CY}" rx="116" ry="206" transform="rotate(26 180 ${CY})" fill="${WH}" stroke="${DK}" stroke-width="6"/>
  <g transform="translate(180 ${CY})">${center}</g>${corner(c, v, false)}${corner(c, v, true)}</svg>`;
}

function back() {
  const dots = [
    [40, 44, 'r'],
    [320, 44, 'y'],
    [40, 500, 'g'],
    [320, 500, 'b'],
  ]
    .map(
      ([x, y, k]) =>
        `<circle cx="${x}" cy="${y}" r="12" fill="${MINI[k]}" stroke="${DK}" stroke-width="5"/>`,
    )
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect x="6" y="18" width="348" height="536" rx="32" fill="#00001f" stroke="${DK}" stroke-width="6"/>
  <rect x="6" y="6" width="348" height="536" rx="32" fill="${NAVY}" stroke="${DK}" stroke-width="6"/>
  <rect x="24" y="24" width="312" height="500" rx="22" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="4"/>${dots}
  <ellipse cx="180" cy="${CY}" rx="116" ry="206" transform="rotate(26 180 ${CY})" fill="${WH}" stroke="${DK}" stroke-width="6"/>
  <g transform="translate(180 ${CY}) rotate(-8)">${txt('U', 124, MINI.r, 16, -84, -26)}${txt('N', 124, MINI.y, 16, 0, -26)}${txt('O', 124, MINI.b, 16, 84, -26)}
    <rect x="-142" y="22" width="284" height="74" rx="16" fill="${MINI.g}" stroke="${DK}" stroke-width="6"/>${txt('NO MERCY', 44, WH, 9, 0, 59)}</g></svg>`;
}

function coin(kind) {
  const m = kind === 'mercy',
    ring = m ? '#58cc02' : '#ff4b4b',
    edge = m ? '#46a302' : '#d33131';
  const eyeP = (x, flip) =>
    m
      ? `<path d="M ${x - 17} -6 Q ${x} -28 ${x + 17} -6" fill="none" stroke="${DK}" stroke-width="9" stroke-linecap="round"/>`
      : `<path d="M ${x - 18 * flip} -22 L ${x + 18 * flip} -4" fill="none" stroke="${DK}" stroke-width="9" stroke-linecap="round"/><circle cx="${x}" cy="4" r="6" fill="${DK}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="-120 -120 240 240">
  <circle r="112" cy="6" fill="${edge}" stroke="${DK}" stroke-width="6"/><circle r="112" fill="${ring}" stroke="${DK}" stroke-width="6"/>
  <circle r="84" fill="${WH}" stroke="${DK}" stroke-width="6"/>${eyeP(-28, 1)}${eyeP(28, -1)}
  <path d="${m ? 'M -38 18 Q 0 64 38 18 Z' : 'M -34 38 Q 0 6 34 38 Z'}" fill="${m ? DK : '#ff4b4b'}" stroke="${DK}" stroke-width="7" stroke-linejoin="round"/>
  ${m ? txt('7', 30, WH, 0, 0, 33) : txt('×2', 38, ring, 9, 0, 60)}
  <rect x="-34" y="-108" width="68" height="30" rx="12" fill="#ffc800" stroke="${DK}" stroke-width="6"/>${txt('UNO', 22, DK, 0, 0, -93)}</svg>`;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const jobs = {};
  for (const c of 'rbyg')
    for (const v of [
      '0',
      '1',
      '2',
      '3',
      '4',
      '5',
      '6',
      '7',
      '8',
      '9',
      '10',
      'skipall',
      'rev',
      'skip',
      'discard',
      'd2',
      'd4',
    ])
      jobs[`${c}-${v}`] = face(c, v);
  for (const v of [
    'rev4',
    'roulette',
    'd10',
    'd6',
    'discardall',
    'rev8',
    'final',
  ])
    jobs[`w-${v}`] = face('w', v);
  jobs.sudden = face('w', 'sudden');
  jobs['coin-mercy'] = coin('mercy');
  jobs['coin-nomercy'] = coin('nomercy');
  jobs.back = back();

  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent('<canvas id="c"></canvas>');
  let bad = 0;
  for (const [name, svg] of Object.entries(jobs)) {
    const d = await page.evaluate(async (s) => {
      const img = new Image();
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
      try {
        await img.decode();
      } catch {
        return null;
      }
      const c = document.getElementById('c');
      c.width = img.width;
      c.height = img.height;
      const x = c.getContext('2d');
      x.clearRect(0, 0, c.width, c.height);
      x.drawImage(img, 0, 0, c.width, c.height);
      return c.toDataURL('image/webp', 0.9);
    }, svg);
    if (!d) {
      console.error('SVG inválido:', name);
      bad++;
      continue;
    }
    fs.writeFileSync(
      path.join(OUT, name + '.webp'),
      Buffer.from(d.split(',')[1], 'base64'),
    );
  }
  await browser.close();
  const files = fs.readdirSync(OUT).filter((f) => f.endsWith('.webp'));
  console.log(
    files.length,
    'imágenes en',
    OUT,
    bad ? `(${bad} con error)` : '',
  );
  if (bad) process.exitCode = 1;
})();
