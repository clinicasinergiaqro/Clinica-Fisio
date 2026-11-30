// Estrés del scrollspy S/O/A/P: reset entre sesiones, sin navs duplicados,
// aria-current, lock que no revierte, dermato, salir/volver.
// Falla con exit!=0 si cualquier aserción falla. Uso: node stress_scrollspy.mjs <baseURL>
import pw from '/opt/node-tools/node_modules/playwright/index.js';
const { chromium } = pw;
const BASE = process.argv[2] || 'http://127.0.0.1:8091';
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 390, height: 850 }, deviceScaleFactor: 2 });
const errs = []; pg.on('pageerror', e => errs.push(String(e)));
const ev = async (fn, a) => { try { return await pg.evaluate(fn, a); } catch (e) { errs.push('evaluate: ' + String(e).split('\n')[0]); return null; } };
const R = []; const ok = (n, c, i) => R.push({ n, ok: !!c, i: i || '' });
const wait = ms => pg.waitForTimeout(ms);

await pg.goto(BASE + '/index.html', { waitUntil: 'domcontentloaded' });
await wait(3400);
const ids = await ev(() => {
  const act = (window.patientsDB || []).filter(p => p && p.id).map(p => p.id);
  const derma = (window.patientsDB || []).find(p => p.valoracion && p.valoracion.dermato && p.valoracion.dermato.es);
  return { a: act[0] || '', b: act[1] || act[0] || '', d: derma ? derma.id : '' };
});
const activeK = () => ev(() => { const x = document.querySelector('.v2-soapnav button.active'); return x ? x.getAttribute('data-k') : null; });
const navCount = () => ev(() => document.querySelectorAll('.v2-soapnav').length);
const ariaCount = () => ev(() => document.querySelectorAll('.v2-soapnav button[aria-current="true"]').length);
const openSoap = async (pid) => { await ev(x => openExpediente(x), pid); await wait(500); await ev(x => nuevaSesionRapida(x), pid); await wait(1100); };
const scrollToKey = (k) => ev((kk) => {
  const scr = document.getElementById('screen-soap'); if (!scr) return false;
  const titles = Array.prototype.slice.call(scr.querySelectorAll('.form-section-title, .soap-s, .soap-o, .soap-a, .soap-p'));
  const map = { S: /^\s*S\s*[—–-]/, O: /^\s*O\s*[—–-]/, A: /^\s*A\s*[—–-]/, P: /^\s*P\s*[—–-]/ };
  const rx = map[kk]; if (!rx) return false;
  const t = titles.find(x => rx.test((x.textContent || '').trim()));
  const sec = t ? (t.closest('.form-section, .soap-section, .section-card') || t) : null;
  if (sec) sec.scrollIntoView({ block: 'start' }); return !!sec;
}, k);

// 1) abrir SOAP paciente A -> activo S, un solo nav, un solo aria-current
await openSoap(ids.a);
ok('A: un solo .v2-soapnav', (await navCount()) === 1, 'navs=' + (await navCount()));
ok('A: arranca en S', (await activeK()) === 'S');
ok('A: aria-current único en el activo', (await ariaCount()) === 1, 'aria=' + (await ariaCount()));

// 2) desplazar a A -> activo A
await scrollToKey('A'); await wait(400);
ok('A: scrollspy a Análisis', (await activeK()) === 'A', 'activo=' + (await activeK()));

// 3) CAMBIO DE PACIENTE: abrir SOAP de B -> NO conservar A, resetear a S
await openSoap(ids.b);
ok('cambio de paciente: resetea a S (no conserva A)', (await activeK()) === 'S', 'activo=' + (await activeK()));
ok('cambio de paciente: sigue 1 solo nav (sin duplicar)', (await navCount()) === 1, 'navs=' + (await navCount()));

// 4) SOAP CONSECUTIVO: volver a A, desplazar a P, reabrir A -> resetea a S
await openSoap(ids.a); await scrollToKey('P'); await wait(400);
ok('consecutivo: scrollspy a Plan', (await activeK()) === 'P', 'activo=' + (await activeK()));
await openSoap(ids.a);
ok('consecutivo: render nuevo resetea a S', (await activeK()) === 'S', 'activo=' + (await activeK()));

// 5) TAP + LOCK: tocar P, esperar más que el lock, debe SEGUIR en P; luego scroll actualiza
await ev(() => { const bs = document.querySelectorAll('.v2-soapnav button'); for (const x of bs) if (x.getAttribute('data-k') === 'P') { x.click(); break; } });
await wait(1200);
ok('tap P: tras pasar el lock sigue en P', (await activeK()) === 'P', 'activo=' + (await activeK()));
await scrollToKey('S'); await wait(400);
ok('tras el lock, el scroll vuelve a actualizar (a S)', (await activeK()) === 'S', 'activo=' + (await activeK()));

// 6) SALIR y VOLVER al SOAP
await ev(() => { try { if (typeof showAgenda === 'function') showAgenda(); else if (typeof goBack === 'function') goBack(); } catch (e) {} });
await wait(500);
ok('fuera del SOAP: screen-soap no activa', !(await ev(() => { const s = document.getElementById('screen-soap'); return !!(s && s.classList.contains('active')); })));
await openSoap(ids.a);
ok('volver al SOAP: nav presente y activo S', (await navCount()) === 1 && (await activeK()) === 'S');

// 7) DERMATO: SOAP dermatofuncional
if (ids.d) {
  await openSoap(ids.d);
  ok('dermato: nav presente', (await navCount()) === 1, 'navs=' + (await navCount()));
  ok('dermato: arranca en S', (await activeK()) === 'S', 'activo=' + (await activeK()));
  await scrollToKey('O'); await wait(400);
  ok('dermato: scrollspy a Objetivo', (await activeK()) === 'O', 'activo=' + (await activeK()));
}

// 8) NO se pierde texto al navegar entre apartados (tap S->P->S)
await openSoap(ids.a); await wait(300);
await ev(() => { const t = document.getElementById('f-sdolor'); if (t) { t.value = 'PRUEBA_TEXTO_123'; t.dispatchEvent(new Event('input', { bubbles: true })); } });
const tapK = (k) => ev((kk) => { const bs = document.querySelectorAll('.v2-soapnav button'); for (const x of bs) if (x.getAttribute('data-k') === kk) { x.click(); break; } }, k);
await tapK('P'); await wait(500); await tapK('S'); await wait(500);
const keptText = await ev(() => { const t = document.getElementById('f-sdolor'); return t ? t.value : null; });
ok('no se pierde texto al navegar S->P->S', keptText === 'PRUEBA_TEXTO_123', 'valor=' + keptText);

// 9) FAB original permanece en el DOM (accesible si el adaptador visual falla)
await ev(x => openExpediente(x), ids.a); await wait(600);
const fabInDom = await ev(() => !!document.getElementById('fab-soap'));
ok('FAB original permanece en el DOM (no se elimina)', fabInDom);

console.log('\n===== ESTRÉS SCROLLSPY S/O/A/P =====');
R.forEach(r => console.log('  ' + (r.ok ? 'OK   ' : 'FALLA ') + r.n + (r.i ? '  [' + r.i + ']' : '')));
console.log('\npageerrors:', errs.length ? errs.slice(0, 5) : 'NINGUNO');
const pass = R.every(r => r.ok) && errs.length === 0;
console.log('RESULTADO:', pass ? 'ESTRÉS OK ✓' : 'REVISAR');
await b.close();
process.exit(pass ? 0 : 1);
