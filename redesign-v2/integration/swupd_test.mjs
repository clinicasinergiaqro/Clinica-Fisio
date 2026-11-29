// Actualización REAL del service worker 27a -> 29a en entorno aislado.
// Siembra borrador + IndexedDB + localStorage + cola de sync con el SW VIEJO (main),
// actualiza al NUEVO (candidato) y confirma que TODO permanece intacto.
// Además: recuperación cuando una capa visual no se cachea en la instalación.
// Falla con exit!=0. Uso: node swupd_test.mjs <baseURL> <dirSwupd>
import pw from '/opt/node-tools/node_modules/playwright/index.js';
import fs from 'fs';
const { chromium } = pw;
const BASE = process.argv[2] || 'http://127.0.0.1:8085';
const DIR = process.argv[3] || '/home/user/Clinica-Fisio/scratchpad/swupd';
const b = await chromium.launch();
const ctx = await b.newContext();
// bloquear hosts externos (CDN/firebase) para probar instalación con red mala
await ctx.route('**', r => {
  const u = r.request().url();
  if (/gstatic\.com|cdnjs\.cloudflare|cdn\.jsdelivr|opencv|googleapis\.com|script\.google\.com/.test(u)) return r.abort();
  return r.continue();
});
const pg = await ctx.newPage();
const ev = (fn, a) => pg.evaluate(fn, a);
const wait = ms => pg.waitForTimeout(ms);
const R = []; const ok = (n, c, i) => R.push({ n, ok: !!c, i: i || '' });

// ===== FASE A: SW VIEJO (27a) + siembra de datos clínicos ficticios =====
fs.copyFileSync(DIR + '/sw_old.js', DIR + '/sw.js');          // servir el viejo
await pg.goto(BASE + '/index.html', { waitUntil: 'domcontentloaded' });
await ev(async () => { const r = await navigator.serviceWorker.register('./sw.js'); await navigator.serviceWorker.ready; return !!r; });
await wait(3500);
const seeded = await ev(async () => {
  // localStorage: borrador + cola de sync + clave clínica
  localStorage.setItem('sinergia_soap_draft_demo', JSON.stringify({ s: 'BORRADOR FICTICIO', eva: 6 }));
  localStorage.setItem('COLA_SYNC', JSON.stringify([{ id: 'x1', pac: 'demo', pend: true }]));
  localStorage.setItem('sinergia_pts', JSON.stringify([{ id: 'p_demo', name: 'Demo' }]));
  // IndexedDB: un registro ficticio (p.ej. respaldo durable)
  await new Promise((res, rej) => {
    const q = indexedDB.open('sinergia_demo_idb', 1);
    q.onupgradeneeded = e => e.target.result.createObjectStore('kv');
    q.onsuccess = e => { const db = e.target.result; const tx = db.transaction('kv', 'readwrite'); tx.objectStore('kv').put({ nota: 'EXPEDIENTE BORRADOR', foto: 'blob' }, 'draft1'); tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error); };
    q.onerror = () => rej(q.error);
  });
  const keys = await caches.keys();
  return { oldCache: keys.find(k => k.includes('27a')) || '', keys };
});
ok('FASE A: SW viejo 27a instalado y caché presente', /27a/.test(seeded.oldCache), seeded.oldCache);

// ===== FASE B: actualizar al SW NUEVO (29a) =====
fs.copyFileSync(DIR + '/sw_new.js', DIR + '/sw.js');          // servir el nuevo
await ev(async () => { const r = await navigator.serviceWorker.getRegistration(); if (r) await r.update(); });
// esperar a que el nuevo active (skipWaiting+claim) -> caché 29a presente y 27a borrada
let upd = null;
for (let i = 0; i < 20; i++) {
  await wait(700);
  upd = await ev(async () => {
    const keys = await caches.keys();
    const NEW = keys.find(k => k.includes('29a'));
    const c = NEW ? await caches.open(NEW) : null;
    const has = async p => !!(c && await c.match(p));
    return { keys, hasNew: !!NEW, oldGone: !keys.some(k => k.includes('27a')),
      v2js: await has('./sinergia_v2.js'), fidjs: await has('./sinergia_fidelidad.js') };
  });
  if (upd.hasNew && upd.oldGone) break;
}
ok('FASE B: caché nueva 29a creada', upd.hasNew, upd.keys.join(','));
ok('FASE B: caché vieja 27a eliminada', upd.oldGone);
ok('FASE B: capa visual precacheada en 29a (v2.js, fidelidad.js)', upd.v2js && upd.fidjs);

// ===== VERIFICAR que los DATOS CLÍNICOS sobreviven la actualización =====
const data = await ev(async () => {
  const draft = localStorage.getItem('sinergia_soap_draft_demo');
  const cola = localStorage.getItem('COLA_SYNC');
  const pts = localStorage.getItem('sinergia_pts');
  const idb = await new Promise((res) => {
    const q = indexedDB.open('sinergia_demo_idb', 1);
    q.onsuccess = e => { const db = e.target.result; try { const tx = db.transaction('kv', 'readonly'); const g = tx.objectStore('kv').get('draft1'); g.onsuccess = () => res(g.result); g.onerror = () => res(null); } catch (_) { res(null); } };
    q.onerror = () => res(null);
  });
  return { draft, cola, pts, idbNota: idb && idb.nota };
});
ok('borrador (localStorage) INTACTO tras actualizar', data.draft && JSON.parse(data.draft).s === 'BORRADOR FICTICIO');
ok('cola de sincronización (localStorage) INTACTA', data.cola && JSON.parse(data.cola)[0].id === 'x1');
ok('pacientes locales (localStorage) INTACTOS', data.pts && JSON.parse(data.pts)[0].id === 'p_demo');
ok('IndexedDB (respaldo durable) INTACTO', data.idbNota === 'EXPEDIENTE BORRADOR', 'idb=' + data.idbNota);

// ===== RECUPERACIÓN: capa visual que NO se cacheó se auto-sana al primer fetch con red =====
const rec = await ev(async () => {
  const keys = await caches.keys(); const NEW = keys.find(k => k.includes('29a')); const c = await caches.open(NEW);
  await c.delete('./sinergia_fidelidad.css');                       // simular que NO entró en la instalación
  const before = !!(await c.match('./sinergia_fidelidad.css'));
  const resp = await fetch('./sinergia_fidelidad.css', { cache: 'no-store' }); // el SW (fix) debe re-cachearla
  await new Promise(r => setTimeout(r, 400));
  const after = !!(await (await caches.open(NEW)).match('./sinergia_fidelidad.css'));
  return { before, respOk: resp.ok, after };
});
ok('recuperación: recurso ausente tras borrarlo', rec.before === false);
ok('recuperación: el SW re-cachea la capa recuperada (auto-sana offline)', rec.respOk && rec.after === true, 'after=' + rec.after);

console.log('\n===== ACTUALIZACIÓN PWA 27a -> 29a (datos intactos) =====');
R.forEach(x => console.log('  ' + (x.ok ? 'OK   ' : 'FALLA ') + x.n + (x.i ? '  [' + x.i + ']' : '')));
const pass = R.every(x => x.ok);
console.log('\nRESULTADO:', pass ? 'ACTUALIZACIÓN OK ✓' : 'REVISAR');
await b.close();
process.exit(pass ? 0 : 1);
