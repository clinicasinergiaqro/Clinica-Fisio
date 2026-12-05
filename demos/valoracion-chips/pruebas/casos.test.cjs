/* Pruebas de los casos reproducidos del prototipo de captura por región.
 * Corre: node demos/valoracion-chips/pruebas/casos.test.cjs
 * Usa el Chromium preinstalado (Playwright en /opt/node-tools).
 */
const path = require('path');
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const FILE = 'file://' + path.resolve(__dirname, '..', 'chips_valoracion.html');

let pass = 0, fail = 0;
function ok(cond, name) { if (cond) { pass++; console.log('  ✓ ' + name); } else { fail++; console.log('  ✗ ' + name); } }
async function texto(page, sec) { return await page.$eval('#' + sec + '-out', e => e.value); }
async function estadoActivo(page, sec) { return await page.$eval('#' + sec + '-estado .est.on', e => e.textContent.trim()).catch(() => null); }

(async () => {
  const b = await chromium.launch({ args: ['--no-sandbox', '--headless'] });
  const page = await b.newPage({ viewport: { width: 420, height: 1000 } });
  // auto-aceptar confirm() salvo que una prueba lo intercepte antes
  let dialogMode = 'accept';
  page.on('dialog', async d => { (dialogMode === 'accept') ? await d.accept() : await d.dismiss(); });
  async function reset() { await page.goto(FILE, { waitUntil: 'networkidle' }); }

  // ---------- 1) Pendiente por defecto = vacío, sin "No evaluado" automático ----------
  console.log('\n[1] Pendiente por defecto');
  await reset();
  ok((await texto(page, 'sig')) === '', 'signos arranca vacío');
  ok((await texto(page, 'pal')) === '', 'palpación arranca vacío');
  ok((await texto(page, 'prb')) === '', 'pruebas arranca vacío');
  ok((await estadoActivo(page, 'sig')) === 'Pendiente', 'etiqueta Pendiente visible');
  ok(!(await texto(page, 'sig')).includes('No evaluado'), 'no genera "No evaluado" solo');

  // ---------- 2) Signo: reproduce el ejemplo exacto de Carlos ----------
  console.log('\n[2] Edema y otros signos (ejemplo exacto)');
  await reset();
  await page.selectOption('#zonaSel', 'Tobillo / pie');
  await page.evaluate(() => { setEstado('sig', 'con'); sigOpen('Edema'); sigB('inten', 'Leve'); sigB('region', 'Región lateral'); sigB('lado', 'Derecho'); sigExtra('Equimosis'); sigAdd(); });
  ok((await texto(page, 'sig')) === 'Edema leve en región lateral del tobillo derecho, con equimosis', 'arma la frase exacta del ejemplo');

  // ---------- 3) Palpación músculo: NO escribe "Contractura" automática ----------
  console.log('\n[3] Hallazgo muscular explícito (sin "Contractura")');
  await reset();
  await page.selectOption('#zonaSel', 'Hombro');
  await page.evaluate(() => { setEstado('pal', 'con'); palOpen('musc', 'Trapecio superior'); palB('hall', 'Banda tensa'); palB('lado', 'Izquierdo'); palAdd(); });
  const t3 = await texto(page, 'pal');
  ok(t3 === 'Trapecio superior (hombro) · banda tensa, izquierdo', 'arma el hallazgo muscular elegido');
  ok(!/contractura/i.test(t3), 'NO contiene "contractura" automática');

  // ---------- 4) Validación palpación: sin hallazgo/lado NO agrega; sin fallback "Dolor" ----------
  console.log('\n[4] Validación palpación (sin fallback "Dolor")');
  await reset();
  await page.evaluate(() => { setEstado('pal', 'con'); palOpen('sitio', 'Supraespinoso'); });
  let disabled = await page.$eval('#pal-body .b-add', e => e.disabled);
  ok(disabled === true, 'Agregar deshabilitado sin hallazgo ni lado');
  await page.evaluate(() => { palAdd(); }); // intento forzado
  ok((await texto(page, 'pal')) === '', 'palAdd no agrega nada si faltan datos (sin "Dolor" fantasma)');
  await page.evaluate(() => { palB('hall', 'Dolor a la palpación'); palB('lado', 'Derecho'); });
  disabled = await page.$eval('#pal-body .b-add', e => e.disabled);
  ok(disabled === false, 'Agregar se habilita con hallazgo + lado');
  await page.evaluate(() => { ST.pal.build.reprod = true; palAdd(); });
  ok((await texto(page, 'pal')) === 'Supraespinoso (hombro) · dolor a la palpación, derecho, reproduce su dolor habitual', 'sitio con reproducción del dolor habitual');

  // ---------- 5) Pruebas negativas CON NOMBRE, sin declarar "Con hallazgos" ----------
  console.log('\n[5] Pruebas negativas con nombre');
  await reset();
  await page.selectOption('#zonaSel', 'Rodilla');
  await page.evaluate(() => { setEstado('prb', 'real'); prbOpen('Lachman'); prbB('res', 'Negativo'); prbB('lado', 'Izquierdo'); prbAdd(); });
  await page.evaluate(() => { prbOpen('McMurray'); prbB('res', 'Positivo'); prbB('lado', 'Izquierdo'); ST.prb.build.resp = 'clic doloroso'; prbAdd(); });
  const t5 = await texto(page, 'prb');
  ok(t5.includes('Lachman (rodilla) izquierdo: negativo'), 'registra la prueba NEGATIVA con nombre');
  ok(t5.includes('McMurray (rodilla) izquierdo: positivo — clic doloroso'), 'registra la positiva con respuesta');
  ok((await estadoActivo(page, 'prb')) === 'Pruebas realizadas', 'no exige "Con hallazgos" para negativas');

  // ---------- 6) Validación pruebas: resultado/lado requeridos; "No realizada" exige motivo ----------
  console.log('\n[6] Validación pruebas');
  await reset();
  await page.evaluate(() => { setEstado('prb', 'real'); prbOpen('Neer'); });
  ok(await page.$eval('#prb-body .b-add', e => e.disabled) === true, 'deshabilitado sin resultado/lado');
  await page.evaluate(() => { prbB('res', 'No realizada'); prbB('lado', 'Derecho'); });
  ok(await page.$eval('#prb-body .b-add', e => e.disabled) === true, '"No realizada" sigue deshabilitado sin motivo');
  await page.evaluate(() => { ST.prb.build.resp = 'no colabora'; renderPrb(); });
  ok(await page.$eval('#prb-body .b-add', e => e.disabled) === false, '"No realizada" + motivo habilita');

  // ---------- 7) "Otro" requiere descripción ----------
  console.log('\n[7] "Otro" requiere descripción');
  await reset();
  await page.evaluate(() => { setEstado('pal', 'con'); palOpen('sitio', 'Otro'); palB('hall', 'Engrosamiento'); palB('lado', 'Derecho'); });
  ok(await page.$eval('#pal-body .b-add', e => e.disabled) === true, 'Otro sin nombre: deshabilitado');
  await page.evaluate(() => { ST.pal.build.custom = 'bursa subacromial'; renderPal(); });
  ok(await page.$eval('#pal-body .b-add', e => e.disabled) === false, 'Otro con nombre: habilitado');

  // ---------- 8) Fijar región de origen: cambiar selector NO reasigna el hallazgo ----------
  console.log('\n[8] Región de origen fija');
  await reset();
  await page.selectOption('#zonaSel', 'Tobillo / pie');
  await page.evaluate(() => { setEstado('pal', 'con'); palOpen('musc', 'Peroneos'); palB('hall', 'Espasmo'); palB('lado', 'Derecho'); });
  await page.selectOption('#zonaSel', 'Hombro'); // cambia el selector global con el builder abierto
  await page.evaluate(() => { palAdd(); });
  ok((await texto(page, 'pal')) === 'Peroneos (tobillo/pie) · espasmo, derecho', 'conserva la región original (tobillo/pie), no la nueva (hombro)');

  // ---------- 9) Conservar edición manual en repintados ----------
  console.log('\n[9] Edición manual conservada');
  await reset();
  await page.evaluate(() => { setEstado('pal', 'con'); });
  await page.fill('#pal-out', 'Hallazgo escrito a mano por la fisio');
  await page.evaluate(() => { onEdit('pal'); });
  await page.selectOption('#zonaSel', 'Codo'); // repintado
  await page.evaluate(() => { palOpen('sitio', 'Olécranon'); }); // abre builder (repintado)
  ok((await texto(page, 'pal')) === 'Hallazgo escrito a mano por la fisio', 'el texto manual sobrevive al repintado y al abrir un builder');

  // ---------- 10) Agregar un chip conserva el texto previo (append) ----------
  console.log('\n[10] Agregar conserva lo previo');
  await reset();
  await page.selectOption('#zonaSel', 'Hombro');
  await page.evaluate(() => { setEstado('pal', 'con'); });
  await page.fill('#pal-out', 'Dolor difuso periescapular, izquierdo');
  await page.evaluate(() => { onEdit('pal'); palOpen('sitio', 'Troquíter'); palB('hall', 'Dolor a la palpación'); palB('lado', 'Izquierdo'); palAdd(); });
  const t10 = await texto(page, 'pal');
  ok(t10.startsWith('Dolor difuso periescapular, izquierdo; '), 'conserva el texto previo');
  ok(t10.includes('Troquíter (hombro) · dolor a la palpación, izquierdo'), 'y agrega el nuevo hallazgo');

  // ---------- 11) Advertir antes de reemplazar al cambiar de estado ----------
  console.log('\n[11] Advertencia antes de reemplazar');
  await reset();
  await page.evaluate(() => { setEstado('pal', 'con'); });
  await page.fill('#pal-out', 'Dolor a la palpación en supraespinoso, derecho');
  await page.evaluate(() => { onEdit('pal'); });
  // dismiss: debe conservar el texto y marcar inconsistencia
  dialogMode = 'dismiss';
  await page.evaluate(() => { setEstado('pal', 'sin'); });
  ok((await texto(page, 'pal')) === 'Dolor a la palpación en supraespinoso, derecho', 'al cancelar el aviso conserva el texto');
  const wVis = await page.$eval('#pal-warn', e => e.style.display !== 'none');
  ok(wVis === true, 'muestra aviso de inconsistencia (estado "sin" pero hay texto)');
  // accept: reemplaza
  dialogMode = 'accept';
  await reset();
  await page.evaluate(() => { setEstado('pal', 'con'); });
  await page.fill('#pal-out', 'Dolor a la palpación en supraespinoso, derecho');
  await page.evaluate(() => { onEdit('pal'); setEstado('pal', 'sin'); });
  ok((await texto(page, 'pal')) === 'Sin hallazgos a la palpación', 'al aceptar el aviso sí reemplaza');

  // ---------- 12) No evaluado exige motivo y no se autogenera ----------
  console.log('\n[12] No evaluado exige motivo');
  await reset();
  await page.evaluate(() => { setEstado('sig', 'noeval'); });
  ok((await texto(page, 'sig')) === 'No evaluado', 'texto base sin motivo');
  ok((await page.$eval('#sig-warn', e => e.textContent)).includes('MOTIVO'), 'avisa que falta el motivo');
  await page.evaluate(() => { setMotivo('sig', 'paciente no colabora'); });
  ok((await texto(page, 'sig')) === 'No evaluado — paciente no colabora', 'incluye el motivo');
  ok((await page.$eval('#sig-warn', e => e.style.display)) === 'none', 'sin aviso con motivo');

  await b.close();
  console.log('\n================  ' + pass + ' pasaron, ' + fail + ' fallaron  ================');
  process.exit(fail ? 1 : 0);
})();
