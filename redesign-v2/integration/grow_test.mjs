// Verifica que los recuadros de texto CRECEN para mostrar TODO el texto (sin scroll
// interno que se coma líneas). Falla con exit!=0. Uso: node grow_test.mjs <baseURL>
import pw from '/opt/node-tools/node_modules/playwright/index.js';
const { chromium } = pw;
const BASE = process.argv[2] || 'http://127.0.0.1:8080';
const OUT = '/home/user/Clinica-Fisio/scratchpad/audit/growshots';
import fs from 'fs'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 390, height: 850 }, deviceScaleFactor: 2 });
const errs = []; pg.on('pageerror', e => errs.push(String(e)));
const ev = (fn, a) => pg.evaluate(fn, a);
const R = []; const ok = (n, c, i) => R.push({ n, ok: !!c, i: i || '' });

await pg.goto(BASE + '/index.html', { waitUntil: 'domcontentloaded' });
await pg.waitForTimeout(3400);
const pid = await ev(() => (window.patientsDB && patientsDB[0] && patientsDB[0].id) || '');
await ev(x => nuevaSesionRapida(x), pid); await pg.waitForTimeout(1200);

const txt = 'Habiendo\nJddjejd\nDije\nDjjdjn\nLinea cinco\nLinea seis\nLinea siete\nLinea ocho';
// escribir en el textarea de Análisis clínico (o el primer textarea visible del SOAP)
const target = await ev((t) => {
  const scr = document.getElementById('screen-soap');
  let ta = document.getElementById('f-aanalisis');
  if (!ta) ta = Array.from(scr.querySelectorAll('textarea')).find(x => x.offsetParent !== null);
  if (!ta) return null;
  ta.focus(); ta.value = t; ta.dispatchEvent(new Event('input', { bubbles: true }));
  return ta.id || 'soap-textarea';
}, txt);
ok('textarea de Análisis encontrado', !!target, 'id=' + target);
await pg.waitForTimeout(400);

const m = await ev(() => {
  const ta = document.getElementById('f-aanalisis') || Array.from(document.querySelectorAll('#screen-soap textarea')).find(x => x.offsetParent !== null);
  if (!ta) return null;
  return { scrollH: ta.scrollHeight, clientH: ta.clientHeight, overflowY: getComputedStyle(ta).overflowY, lines: ta.value.split('\n').length };
});
// clientH debe cubrir casi todo el scrollH -> no se corta texto
ok('el recuadro crece para mostrar TODO (clientH >= scrollH - 4)', m && m.clientH >= m.scrollH - 4, JSON.stringify(m));
ok('sin scroll interno (overflow-y hidden)', m && m.overflowY === 'hidden', 'overflowY=' + (m && m.overflowY));

// general: ningún textarea visible del SOAP con contenido se desborda
const anyOverflow = await ev(() => {
  return Array.from(document.querySelectorAll('#screen-soap textarea')).some(t => t.offsetParent !== null && t.value && t.scrollHeight > t.clientHeight + 6);
});
ok('ningún textarea del SOAP con contenido se desborda', !anyOverflow);

await pg.screenshot({ path: OUT + '/soap_analisis_grow.png', animations: 'disabled' });
console.log('\n===== AUTO-CRECER RECUADROS =====');
R.forEach(r => console.log('  ' + (r.ok ? 'OK   ' : 'FALLA ') + r.n + (r.i ? '  [' + r.i + ']' : '')));
console.log('\npageerrors:', errs.length ? errs.slice(0, 4) : 'NINGUNO');
const pass = R.every(r => r.ok) && errs.length === 0;
console.log('RESULTADO:', pass ? 'GROW OK ✓' : 'REVISAR');
await b.close();
process.exit(pass ? 0 : 1);
