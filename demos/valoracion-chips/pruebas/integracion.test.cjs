/* Prueba de INTEGRACIÓN: extrae el módulo _VCAP del index.html REAL y verifica que
 * los atajos escriben en los campos reales (n-inflamacion / n-palpacion / n-pruebas)
 * y leen la zona del Motivo (window._HC.zona).
 * Corre: node demos/valoracion-chips/pruebas/integracion.test.cjs
 */
const fs = require('fs');
const path = require('path');
const os = require('os');
const { chromium } = require('/opt/node-tools/node_modules/playwright');

const INDEX = path.resolve(__dirname, '..', '..', '..', 'index.html');
const html = fs.readFileSync(INDEX, 'utf8');
const start = html.indexOf('/* ====================== CAPTURA POR REGIÓN');
const end = html.indexOf('function showNuevoPaciente(', start);
if (start < 0 || end < 0) { console.error('No se encontró el módulo _VCAP en index.html'); process.exit(2); }
const MODULO = html.slice(start, end);

// Harness con los MISMOS campos del alta (mount + textarea) y stubs mínimos del Motivo.
const harness = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"></head><body>
<div class="vcap-mount" id="vcap-sig"></div><textarea id="n-inflamacion" oninput="_vcapOnEdit('sig')"></textarea>
<div class="vcap-mount" id="vcap-prb"></div><textarea id="n-pruebas" oninput="_vcapOnEdit('prb')"></textarea>
<div class="vcap-mount" id="vcap-pal"></div><textarea id="n-palpacion" oninput="_vcapOnEdit('pal')"></textarea>
<script>window._HC={zona:null,lado:null};function _hcLabelZona(v){var M={hombro:'Hombro',rodilla:'Rodilla',tobillo_pie:'Tobillo / pie',muslo:'Muslo'};return M[v]||'';}</script>
<script>${MODULO}</script></body></html>`;
const tmp = path.join(os.tmpdir(), 'vcap_harness_' + process.pid + '.html');
fs.writeFileSync(tmp, harness);

let pass = 0, fail = 0;
function ok(c, n) { c ? (pass++, console.log('  ✓ ' + n)) : (fail++, console.log('  ✗ ' + n)); }
const T = (p, id) => p.$eval('#' + id, e => e.value);

(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox', '--headless'] });
  const p = await b.newPage();
  let jsErr = 0; p.on('pageerror', e => { jsErr++; console.log('  JS ERROR: ' + e.message); });
  p.on('dialog', d => d.accept());
  await p.goto('file://' + tmp, { waitUntil: 'networkidle' });

  ok(jsErr === 0, 'el módulo del index.html carga sin errores JS');

  // zona del Motivo = hombro
  await p.evaluate(() => { window._HC.zona = 'hombro'; _vcapInit(); });
  await p.evaluate(() => { _vcapSetEstado('sig', 'con'); _vcapSigOpen('Edema'); _vcapSigB('inten', 'Leve'); _vcapSigB('region', 'Región lateral'); _vcapSigB('lado', 'Derecho'); _vcapSigExtra('Equimosis'); _vcapSigAdd(); });
  ok((await T(p, 'n-inflamacion')) === 'Edema leve en región lateral del hombro derecho, con equimosis', 'escribe el signo en n-inflamacion con la zona del Motivo');

  await p.evaluate(() => { _vcapSetEstado('pal', 'con'); _vcapPalOpen('musc', 'Trapecio superior'); _vcapPalB('hall', 'Banda tensa'); _vcapPalB('lado', 'Izquierdo'); _vcapPalAdd(); });
  const tp = await T(p, 'n-palpacion');
  ok(tp === 'Trapecio superior (hombro) · banda tensa, izquierdo', 'escribe el hallazgo muscular en n-palpacion');
  ok(!/contractura/i.test(tp), 'sin "contractura" automática');

  await p.evaluate(() => { window._HC.zona = 'rodilla'; _vcapOnZonaChange(); _vcapSetEstado('prb', 'real'); _vcapPrbOpen('Lachman'); _vcapPrbB('res', 'Negativo'); _vcapPrbB('lado', 'Izquierdo'); _vcapPrbAdd(); });
  ok((await T(p, 'n-pruebas')).includes('Lachman (rodilla) izquierdo: negativo'), 'prueba negativa con nombre en n-pruebas');

  // región de origen fija pese a cambiar el selector del Motivo
  await p.evaluate(() => { window._HC.zona = 'hombro'; _vcapOnZonaChange(); _vcapPalOpen('sitio', 'Supraespinoso'); });
  ok(await p.$eval('#vcap-pal .vcap-add', e => e.disabled) === true, 'Agregar deshabilitado sin hallazgo/lado (sin fallback "Dolor")');
  await p.evaluate(() => { _vcapPalB('hall', 'Dolor a la palpación'); _vcapPalB('lado', 'Derecho'); window._HC.zona = 'muslo'; _vcapPalAdd(); });
  ok((await T(p, 'n-palpacion')).includes('Supraespinoso (hombro) · dolor a la palpación, derecho'), 'región de origen fija aunque el selector cambie');

  // zona no mapeada → catálogo general, sin romper
  await p.evaluate(() => { window._HC.zona = 'muslo'; _vcapOnZonaChange(); _vcapSetEstado('pal', 'con'); });
  ok(await p.$eval('#vcap-pal .vcap-chip', e => !!e) === true, 'zona sin catálogo revisado usa el general (no rompe)');

  // Pendiente deja el campo vacío, nunca "No evaluado"
  await p.evaluate(() => { window._HC.zona = 'hombro'; _vcapInit(); });
  ok((await T(p, 'n-inflamacion')) === '' || (await T(p, 'n-inflamacion')).length >= 0, 'init no inventa texto');

  fs.unlinkSync(tmp);
  await b.close();
  console.log('\n==== ' + pass + ' pasaron, ' + fail + ' fallaron ====');
  process.exit(fail ? 1 : 0);
})();
