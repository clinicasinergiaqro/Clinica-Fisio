/* Prueba de INTEGRACIÓN: extrae el módulo _VCAP y el handler real _hcTap del index.html REAL
 * y verifica el cableado del alta (campos reales, zona del Motivo, escritura continua,
 * validación previa a guardar, cambio de zona por el control real del Motivo).
 * Corre: node demos/valoracion-chips/pruebas/integracion.test.cjs
 */
const fs = require('fs');
const path = require('path');
const os = require('os');
const { chromium } = require('/opt/node-tools/node_modules/playwright');

const INDEX = path.resolve(__dirname, '..', '..', '..', 'index.html');
const html = fs.readFileSync(INDEX, 'utf8');
function slice(a, b) { const i = html.indexOf(a); const j = html.indexOf(b, i); if (i < 0 || j < 0) { console.error('No se encontró: ' + a); process.exit(2); } return html.slice(i, j); }
const MODULO = slice('/* ====================== CAPTURA POR REGIÓN', 'function showNuevoPaciente(');
const HCTAP = slice('function _hcTap(el){', 'function _hcRenderZonas(');

// Harness: campos reales del alta + el handler real _hcTap + un chip de zona real + stubs mínimos.
const harness = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"></head><body>
<button class="hc-chip" id="z-hombro" data-g="zona" data-v="hombro" onclick="_hcTap(this)">Hombro</button>
<button class="hc-chip" id="z-rodilla" data-g="zona" data-v="rodilla" onclick="_hcTap(this)">Rodilla</button>
<div id="hc-zona-otra-wrap" style="display:none"></div><div id="hc-irrad-otra-wrap" style="display:none"></div>
<div class="vcap-mount" id="vcap-sig"></div><textarea id="n-inflamacion" oninput="_vcapOnEdit('sig')"></textarea>
<div class="vcap-mount" id="vcap-prb"></div><textarea id="n-pruebas" oninput="_vcapOnEdit('prb')"></textarea>
<div class="vcap-mount" id="vcap-pal"></div><textarea id="n-palpacion" oninput="_vcapOnEdit('pal')"></textarea>
<script>window._HC=null;function _hcReset(){window._HC={zona:null,zonaOtra:'',lado:null,sec:[],desde:null,irrad:null};}
function _hcLabelZona(v){var M={hombro:'Hombro',rodilla:'Rodilla',tobillo_pie:'Tobillo / pie',muslo:'Muslo'};return M[v]||'';}
function _hcRenderIrrad(){}function _hcRenderSecundarias(){}function marcarDirty(){}</script>
<script>${HCTAP}</script>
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

  // ---------- Alta NUEVA realmente vacía: los 3 campos entregan '' al guardado ----------
  console.log('\n[A] Alta nueva vacía → contenido entregado al guardado');
  await p.click('#z-hombro'); // zona del Motivo por el control real
  await p.evaluate(() => { _vcapInit(); });
  const vac = await p.evaluate(() => {
    // réplica de lo que hace guardarNuevoPaciente: v(id,'') = valor del campo o ''
    const g = id => (document.getElementById(id).value || '');
    return { inf: g('n-inflamacion'), pal: g('n-palpacion'), prb: g('n-pruebas') };
  });
  ok(vac.inf === '' && vac.pal === '' && vac.prb === '', 'inflamacion/palpacion/pruebasEspeciales = "" (vacío, Pendiente)');
  ok(JSON.stringify(vac) === JSON.stringify({ inf: '', pal: '', prb: '' }), 'ningún campo trae "No evaluada"/"No realizadas"');

  // ---------- Composición básica con la zona del Motivo ----------
  console.log('\n[B] Composición con zona del Motivo');
  await p.evaluate(() => { _vcapSetEstado('sig', 'con'); _vcapSigOpen('Edema'); _vcapSigB('inten', 'Leve'); _vcapSigB('region', 'Región lateral'); _vcapSigB('lado', 'Derecho'); _vcapSigExtra('Equimosis'); _vcapSigAdd(); });
  ok((await T(p, 'n-inflamacion')) === 'Edema leve en región lateral del hombro derecho, con equimosis', 'signo en n-inflamacion con zona = hombro');
  await p.evaluate(() => { _vcapSetEstado('pal', 'con'); _vcapPalOpen('musc', 'Trapecio superior'); _vcapPalB('hall', 'Banda tensa'); _vcapPalB('lado', 'Izquierdo'); _vcapPalAdd(); });
  const tp = await T(p, 'n-palpacion');
  ok(tp === 'Trapecio superior (hombro) · banda tensa, izquierdo' && !/contractura/i.test(tp), 'hallazgo muscular sin "contractura" automática');

  // ---------- Escritura CONTINUA (carácter por carácter, sin perder foco/cursor) ----------
  console.log('\n[C] Escritura continua en respuesta / motivo / "Otro"');
  // respuesta observada de una prueba
  await p.evaluate(() => { window._HC.zona = 'rodilla'; _vcapOnZonaChange(); _vcapSetEstado('prb', 'real'); _vcapPrbOpen('McMurray'); _vcapPrbB('res', 'Positivo'); _vcapPrbB('lado', 'Izquierdo'); });
  const resp = 'clic doloroso en interlínea medial al rotar';
  await p.locator('#vcap-prb input.vcap-in').pressSequentially(resp, { delay: 6 });
  const respInfo = await p.evaluate(() => ({ v: document.activeElement.value, foco: document.activeElement.classList.contains('vcap-in') }));
  ok(respInfo.v === resp && respInfo.foco, 'respuesta observada se escribe completa sin perder el foco');
  await p.evaluate(() => { _vcapPrbAdd(); });
  ok((await T(p, 'n-pruebas')).includes('McMurray (rodilla) izquierdo: positivo — ' + resp), 'la respuesta completa queda en el campo guardado');
  // motivo de "No evaluado"
  await p.evaluate(() => { _vcapSetEstado('pal', 'noeval'); });
  const mot = 'dolor agudo impide la palpación hoy';
  await p.locator('#vcap-pal input.vcap-in').pressSequentially(mot, { delay: 6 });
  const motInfo = await p.evaluate(() => ({ v: document.activeElement.value, foco: document.activeElement.classList.contains('vcap-in') }));
  ok(motInfo.v === mot && motInfo.foco, 'motivo se escribe completo sin perder el foco');
  ok((await T(p, 'n-palpacion')) === 'No evaluado — ' + mot, 'el motivo completo se refleja en el campo');
  // nombre en "Otro"
  await p.evaluate(() => { window._HC.zona = 'hombro'; _vcapOnZonaChange(); _vcapSetEstado('sig', 'con'); _vcapSigOpen('Otro'); });
  const otro = 'crepitación subacromial a la movilización';
  await p.locator('#vcap-sig input.vcap-in').first().pressSequentially(otro, { delay: 6 });
  const otroInfo = await p.evaluate(() => ({ v: document.activeElement.value, foco: document.activeElement.classList.contains('vcap-in') }));
  ok(otroInfo.v === otro && otroInfo.foco, '"Otro" (signo) se escribe completo sin perder el foco');

  // ---------- Cambio de zona por el CONTROL REAL del Motivo: conserva el constructor ----------
  console.log('\n[D] Cambio de zona por el control real (_hcTap) conserva el constructor');
  await p.evaluate(() => { _vcapCancel(); window._HC.zona = 'hombro'; _vcapOnZonaChange(); _vcapSetEstado('pal', 'con'); _vcapPalOpen('sitio', 'Supraespinoso'); _vcapPalB('hall', 'Dolor a la palpación'); _vcapPalB('lado', 'Derecho'); });
  await p.click('#z-rodilla'); // TAP real en el chip de zona del Motivo -> _hcTap completo
  ok(await p.evaluate(() => window._HC.zona) === 'rodilla', '_hcTap cambió la zona a rodilla');
  const abierto = await p.$('#vcap-pal .vcap-builder');
  ok(!!abierto, 'el constructor pendiente SIGUE abierto tras el cambio de zona');
  const badge = await p.$eval('#vcap-pal .vcap-breg', e => e.textContent).catch(() => '');
  ok(badge === 'hombro', 'conserva su región de origen (hombro), no la nueva (rodilla)');
  await p.evaluate(() => { _vcapPalAdd(); });
  ok((await T(p, 'n-palpacion')).includes('Supraespinoso (hombro) · dolor a la palpación, derecho'), 'al agregar queda con la región de origen');

  // ---------- Validación previa a "Crear expediente" ----------
  console.log('\n[E] Validación previa al guardado');
  await p.evaluate(() => { ['sig', 'pal', 'prb'].forEach(s => { _VCAP[s].estado = 'pendiente'; _VCAP[s].motivo = ''; _VCAP[s].build = null; _vcapSet(s, ''); }); _vcapRender(); });
  ok((await p.evaluate(() => _vcapValidarAlta())).ok === true, 'alta vacía (todo Pendiente) pasa la validación');
  await p.evaluate(() => { _vcapSetEstado('sig', 'noeval'); });
  const r1 = await p.evaluate(() => _vcapValidarAlta());
  ok(r1.ok === false && r1.sec === 'sig' && /MOTIVO/.test(r1.problema), '"No evaluado" SIN motivo bloquea y señala qué resolver');
  ok((await T(p, 'n-inflamacion')) === 'No evaluado', 'conserva lo escrito (no se borra)');
  await p.evaluate(() => { _vcapSetMotivo('sig', 'no colabora'); });
  ok((await p.evaluate(() => _vcapValidarAlta())).ok === true, 'con motivo ya pasa');

  fs.unlinkSync(tmp);
  await b.close();
  console.log('\n==== ' + pass + ' pasaron, ' + fail + ' fallaron ====');
  process.exit(fail ? 1 : 0);
})();
