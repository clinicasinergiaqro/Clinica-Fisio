// Capturas 390px para revisar checks visuales: barra sticky S/O/A/P, chip de
// versión, modo oscuro, avisos de sync. Uso: node shots_checks.mjs <baseURL>
import pw from '/opt/node-tools/node_modules/playwright/index.js';
const { chromium } = pw;
const BASE = process.argv[2] || 'http://127.0.0.1:8096';
const OUT = '/home/user/Clinica-Fisio/scratchpad/audit/checkshots';
import fs from 'fs'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 390, height: 850 }, deviceScaleFactor: 2 });
const ev = (fn, a) => pg.evaluate(fn, a);
const shot = n => pg.screenshot({ path: `${OUT}/${n}.png`, animations: 'disabled' });
await pg.goto(BASE + '/index.html', { waitUntil: 'domcontentloaded' });
await pg.waitForTimeout(3400);
await shot('01_agenda');
const pid = await ev(() => (window.patientsDB && patientsDB[0] && patientsDB[0].id) || '');
await ev(x => openExpediente(x), pid); await pg.waitForTimeout(700); await shot('02_expediente');
await ev(x => nuevaSesionRapida(x), pid); await pg.waitForTimeout(1200); await shot('03_soap_top');
// scroll a la mitad para ver barra sticky + letra activa + chip
await ev(() => { var sc = document.querySelector('#screen-soap .content') || document.scrollingElement; if (sc) sc.scrollTop = 700; window.dispatchEvent(new Event('scroll')); });
await pg.waitForTimeout(500); await shot('04_soap_scroll');
// modo oscuro
await ev(() => document.body.classList.add('modo-oscuro')); await pg.waitForTimeout(400); await shot('05_soap_oscuro');
await ev(() => document.body.classList.remove('modo-oscuro'));
// aviso de sync visible
await ev(() => { var s = document.getElementById('sync-indicator'); if (s) { s.style.display = 'block'; s.textContent = '⟳ Sincronizando…'; } });
await ev(x => openExpediente(x), pid); await pg.waitForTimeout(600); await shot('06_sync');
console.log('capturas en', OUT);
await b.close();
