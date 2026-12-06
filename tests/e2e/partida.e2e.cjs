const { chromium } = require('playwright');
const fs = require('fs');
const S = process.argv[2],
  ROOT = require('path').resolve(__dirname, '../..');
const peerSrc =
  fs.readFileSync(ROOT + '/src/vendor/peerjs.min.js', 'utf8') +
  `;(function () {
  const Original = window.Peer;
  window.Peer = function (id, opts) {
    const local = { host: "127.0.0.1", port: 9000, path: "/" };
    return new Original(id, Object.assign(local, opts || {}));
  };
})();`;
(async () => {
  const b = await chromium.launch();
  const mk = async (w, h) => {
    const c = await b.newContext({
      viewport: { width: w, height: h },
      deviceScaleFactor: 1,
    });
    await c.route('**/src/vendor/peerjs.min.js', (r) =>
      r.fulfill({ contentType: 'text/javascript', body: peerSrc }),
    );
    await c.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
    const p = await c.newPage();
    p.on('pageerror', (e) => console.log('PAGEERR', e.message));
    p.on(
      'console',
      (m) => m.type() === 'error' && console.log('CONSOLE', m.text()),
    );
    return p;
  };
  const host = await mk(1100, 800),
    g1 = await mk(390, 800);
  await host.goto('http://localhost:8000/');
  await host.screenshot({ path: S + '/home.png' });
  await host.fill('#n1', 'Ana');
  await host.selectOption('#decks', '2');
  await host.check('#exp');
  await host.check('#coins');
  await host.click('[data-a=create]');
  await host.waitForSelector('.roomcode');
  const code = (await host.textContent('.roomcode')).trim();
  console.log('code', code);
  await g1.goto('http://localhost:8000/');
  await g1.fill('#n2', 'Beto');
  await g1.fill('#code', code.toLowerCase());
  await g1.click('[data-a=join]');
  await g1.waitForSelector('.roomcode');
  await g1.click('[data-a=coin][data-v=nomercy]');
  await host.waitForFunction(
    () => document.querySelectorAll('.plist li').length === 2,
  );
  await host.screenshot({ path: S + '/lobby.png' });
  await host.click('[data-a=start]');
  await host.waitForSelector('.table');
  await g1.waitForSelector('.table');
  let turns = 0;
  for (let i = 0; i < 60; i++) {
    if (i === 5) {
      await host.screenshot({ path: S + '/mid-host.png' });
      await g1.screenshot({ path: S + '/mid-guest.png' });
    }
    for (const p of [host, g1]) {
      if (await p.locator('.overlay h2').count()) {
        console.log('GANADOR', await p.textContent('.overlay h2'));
        i = 999;
        break;
      }
      const my = (await p.textContent('.status .badge')).includes('Tu turno');
      if (!my) continue;
      if (await p.locator('.modal .pick').count()) {
        await p.locator('.modal .pick').first().click();
        await p.waitForTimeout(150);
        continue;
      }
      const legal = p.locator('.hand button.legal');
      if (await legal.count()) await legal.first().click();
      else if (await p.locator('.actions [data-a=draw]').count())
        await p.click('.actions [data-a=draw]');
      await p.waitForTimeout(150);
      if (await p.locator('.modal .pick').count()) {
        await p.locator('.modal .pick').first().click();
        await p.waitForTimeout(100);
      }
      turns++;
    }
  }
  console.log('turnos jugados', turns);
  await host.screenshot({ path: S + '/game-host.png' });
  await g1.screenshot({ path: S + '/game-guest.png' });
  const leaked = await g1.evaluate(() => JSON.stringify(window.__x || null));
  await b.close();
})().catch((e) => {
  console.error('FAIL', e);
  process.exit(1);
});
