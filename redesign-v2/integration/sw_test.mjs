// Test de SERVICE WORKER real (entorno aislado, sin red externa): registro,
// precache de los 4 recursos del reskin, limpieza de caché vieja (27a->29a),
// instalación PARCIAL resiliente (CDN externos bloqueados) y apertura offline.
// Falla con exit!=0. Uso: node sw_test.mjs <baseURL>
import pw from '/opt/node-tools/node_modules/playwright/index.js';
const { chromium } = pw;
const BASE = process.argv[2] || 'http://127.0.0.1:8087';
const b = await chromium.launch();
const ctx = await b.newContext();
// Bloquear SOLO hosts externos (simula red mala: los CDN/gstatic del SHELL no bajan)
await ctx.route('**', r => {
  const u = r.request().url();
  if (/gstatic\.com|cdnjs\.cloudflare|cdn\.jsdelivr|opencv|googleapis\.com|script\.google\.com/.test(u)) return r.abort();
  return r.continue();
});
const pg = await ctx.newPage();
const ev = (fn, a) => pg.evaluate(fn, a);
const R = []; const ok = (n, c, i) => R.push({ n, ok: !!c, i: i || '' });

await pg.goto(BASE + '/index.html', { waitUntil: 'domcontentloaded' });
// 1) sembrar una caché VIEJA para comprobar que activate la borra
await ev(async () => { const c = await caches.open('sinergia-shell-v1-2026-11-27a'); await c.put('./viejo.txt', new Response('old')); });
// 2) registrar el SW real y esperar instalación/activación
await ev(async () => { await navigator.serviceWorker.register('./sw.js'); await navigator.serviceWorker.ready; });
await pg.waitForTimeout(4000); // dar tiempo al waitUntil del install (fetch no-store de locales)

const r = await ev(async () => {
  const keys = await caches.keys();
  const NEW = keys.find(k => k.includes('2026-11-29a'));
  const c = NEW ? await caches.open(NEW) : null;
  const has = async p => !!(c && await c.match(p));
  return {
    keys, hasNew: !!NEW,
    oldGone: !keys.some(k => k.includes('2026-11-27a')),
    v2css: await has('./sinergia_v2.css'), v2js: await has('./sinergia_v2.js'),
    fidcss: await has('./sinergia_fidelidad.css'), fidjs: await has('./sinergia_fidelidad.js'),
    indexCached: await has('./index.html'),
    controller: !!navigator.serviceWorker.controller
  };
});
ok('SW: caché nueva v1-2026-11-29a creada', r.hasNew, r.keys.join(','));
ok('SW: caché vieja v1-2026-11-27a eliminada (no borra datos, solo shell)', r.oldGone);
ok('SW: sinergia_v2.css en caché', r.v2css);
ok('SW: sinergia_v2.js en caché', r.v2js);
ok('SW: sinergia_fidelidad.css en caché', r.fidcss);
ok('SW: sinergia_fidelidad.js en caché', r.fidjs);
ok('SW: index.html en caché (instalación parcial resiliente pese a CDN bloqueados)', r.indexCached);

// 3) OFFLINE: cortar toda la red y recargar -> la app abre desde caché del SW
await ctx.setOffline(true);
let offline_ok = false;
try {
  await pg.goto(BASE + '/index.html', { waitUntil: 'domcontentloaded', timeout: 15000 });
  offline_ok = await ev(() => !!(document.getElementById('screen-login') || document.querySelector('.topbar') || /Sinergia/.test(document.title)));
} catch (e) { offline_ok = false; }
ok('SW: la app abre SIN conexión tras instalar', offline_ok);
await ctx.setOffline(false);

console.log('\n===== SERVICE WORKER / PWA (aislado) =====');
R.forEach(x => console.log('  ' + (x.ok ? 'OK   ' : 'FALLA ') + x.n + (x.i ? '  [' + x.i + ']' : '')));
const pass = R.every(x => x.ok);
console.log('\nRESULTADO:', pass ? 'SW OK ✓' : 'REVISAR');
await b.close();
process.exit(pass ? 0 : 1);
