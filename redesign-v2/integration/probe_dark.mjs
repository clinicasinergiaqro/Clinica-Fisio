// Sonda: en modo oscuro, ¿qué elemento/clase tiene fondo claro en el SOAP y qué
// color tienen las etiquetas? Uso: node probe_dark.mjs <baseURL>
import pw from '/opt/node-tools/node_modules/playwright/index.js';
const { chromium } = pw;
const BASE = process.argv[2] || 'http://127.0.0.1:8094';
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 390, height: 850 }, deviceScaleFactor: 2 });
const ev = (fn, a) => pg.evaluate(fn, a);
await pg.goto(BASE + '/index.html', { waitUntil: 'domcontentloaded' });
await pg.waitForTimeout(3400);
const pid = await ev(() => (window.patientsDB && patientsDB[0] && patientsDB[0].id) || '');
await ev(x => nuevaSesionRapida(x), pid); await pg.waitForTimeout(1000);
await ev(() => document.body.classList.add('modo-oscuro')); await pg.waitForTimeout(300);
const info = await ev(() => {
  function bg(el){ return getComputedStyle(el).backgroundColor; }
  function light(c){ var m = c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/); if(!m) return false; return (+m[1]+ +m[2]+ +m[3]) > 600; }
  // localizar el botón EVA "0" y subir buscando el ancestro con fondo claro
  var evaBtn = Array.from(document.querySelectorAll('#content-soap button, #content-soap .eva-btn, #content-soap [onclick]')).find(e => (e.textContent||'').trim()==='0');
  var chain = [];
  var el = evaBtn;
  for (var i=0; i<8 && el; i++){ chain.push({ tag: el.tagName, cls: el.className, bg: bg(el), lightBg: light(bg(el)) }); el = el.parentElement; }
  // etiqueta "EVA inicio"
  var lab = Array.from(document.querySelectorAll('#content-soap *')).find(e => /EVA inicio/i.test(e.textContent) && e.children.length<=2 && e.textContent.length<40);
  var labInfo = lab ? { tag: lab.tagName, cls: lab.className, color: getComputedStyle(lab).color } : null;
  return { chain, labInfo };
});
console.log('--- cadena de ancestros del botón EVA 0 (buscando fondo claro) ---');
info.chain.forEach((c,i)=>console.log(i, c.tag, '| cls="'+c.cls+'"', '| bg='+c.bg, c.lightBg?'<< CLARO':''));
console.log('\n--- etiqueta EVA inicio ---'); console.log(info.labInfo);
await b.close();
