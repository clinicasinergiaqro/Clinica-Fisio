// Prueba del SCROLLSPY S/O/A/P del SOAP: al desplazar, la letra activa debe
// corresponder al apartado visible; y el tap debe seguir navegando.
// Uso: node scrollspy_test.mjs <baseURL>
import pw from '/opt/node-tools/node_modules/playwright/index.js';
const { chromium } = pw;
const BASE = process.argv[2] || 'http://127.0.0.1:8098';
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 390, height: 850 }, deviceScaleFactor: 2 });
const errs = []; pg.on('pageerror', e => errs.push(String(e)));
const ev = (fn, a) => pg.evaluate(fn, a);
const R = [];
const ok = (n, c, i) => R.push({ n, ok: !!c, i: i || '' });

await pg.goto(BASE + '/index.html', { waitUntil: 'domcontentloaded' });
await pg.waitForTimeout(3400);
const pid = await ev(() => (window.patientsDB && patientsDB[0] && patientsDB[0].id) || '');
await ev(x => nuevaSesionRapida(x), pid);
await pg.waitForTimeout(1200);

// la barra existe y arranca en S
ok('nav S/O/A/P presente', await ev(() => !!document.querySelector('.v2-soapnav')));
ok('arranca activo = S', await ev(() => { var a = document.querySelector('.v2-soapnav button.active'); return a && a.getAttribute('data-k') === 'S'; }));

// helper en página: localizar la sección por clave igual que soapSections()
const scrollToKey = (k) => ev((kk) => {
  var scr = document.getElementById('screen-soap');
  var titles = Array.prototype.slice.call(scr.querySelectorAll('.form-section-title, .soap-s, .soap-o, .soap-a, .soap-p'));
  var map = { S: /^\s*S\s*[—–-]/, O: /^\s*O\s*[—–-]/, A: /^\s*A\s*[—–-]/, P: /^\s*P\s*[—–-]/ };
  var t = titles.find(function (x) { return map[kk].test((x.textContent || '').trim()); });
  var sec = t ? (t.closest('.form-section, .soap-section, .section-card') || t) : null;
  if (sec) sec.scrollIntoView({ block: 'start' });
  return !!sec;
}, k);
const activeK = () => ev(() => { var a = document.querySelector('.v2-soapnav button.active'); return a ? a.getAttribute('data-k') : null; });

// SCROLLSPY: desplazar a O, A, P y comprobar que la letra activa sigue (sin tap)
for (const k of ['O', 'A', 'P', 'S']) {
  const found = await scrollToKey(k);
  await pg.waitForTimeout(400); // deja correr el rAF del spy
  const cur = await activeK();
  ok('scrollspy: al desplazar a ' + k + ' el activo = ' + k, found && cur === k, 'activo=' + cur);
}

// TAP: tocar P debe activar P (y navegar)
await ev(() => { var btns = document.querySelectorAll('.v2-soapnav button'); for (const x of btns) if (x.getAttribute('data-k') === 'P') { x.click(); break; } });
await pg.waitForTimeout(500);
ok('tap: tocar P activa P', (await activeK()) === 'P');

console.log('\n===== SCROLLSPY S/O/A/P =====');
R.forEach(r => console.log('  ' + (r.ok ? 'OK   ' : 'FALLA ') + r.n + (r.i ? '  [' + r.i + ']' : '')));
console.log('\npageerrors:', errs.length ? errs.slice(0, 4) : 'NINGUNO');
const _pass = R.every(r => r.ok) && errs.length === 0;
console.log('RESULTADO:', _pass ? 'SCROLLSPY OK ✓' : 'REVISAR');
await b.close();
process.exit(_pass ? 0 : 1);   // exit != 0 si CUALQUIER comprobación falla
