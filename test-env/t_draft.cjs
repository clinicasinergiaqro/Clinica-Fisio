// REVISIÓN pre-merge (pedido de Carlos): "borrador sobrante tras un alta exitosa".
// Verifica la lógica REAL del candidato (#729 / MV2) contra el emulador:
//  A) un borrador SOBRANTE cuya huella coincide con el sello del alta recién guardada
//     (sinergia_alta_draft_cleared) se DESCARTA EN SILENCIO (sin ofrecer recuperar).
//  B) un borrador DISTINTO (otro contenido) SÍ se ofrece (diálogo de recuperación).
// Prueba las funciones reales: _altaDraftFirma / _altaDraftSellar / cargarBorradorNuevoSiExiste.
const path = require('path');
const { startStatic, startStub, bootApp } = require('./harness.cjs');
const { chromium } = require('playwright');

(async () => {
  const stat = await startStatic(path.join(__dirname, 'dist'), 8233);  // bootApp navega a :8233
  const stub = await startStub(8899);
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();

  // Contador de diálogos (confirm): en A no debe salir ninguno; en B deben salir (se descartan).
  let dialogs = 0;
  page.on('dialog', async d => { dialogs++; try { await d.dismiss(); } catch (_) {} });

  const errs = await bootApp(page, 'lftaranda@gmail.com');

  // ── CASO A: sobrante con la MISMA huella que el sello → debe descartarse en silencio ──
  const rA = await page.evaluate(async () => {
    const out = {};
    out.tieneFns = (typeof _altaDraftFirma === 'function') && (typeof cargarBorradorNuevoSiExiste === 'function')
      && (typeof _altaDraftSellar === 'function') && (typeof _sha256Hex === 'function');
    out.KEY = (typeof DRAFT_NUEVO !== 'undefined') ? DRAFT_NUEVO : null;
    if (!out.tieneFns || !out.KEY) return out;
    const SELLO = 'sinergia_alta_draft_cleared';
    const dataA = { 'n-nombre': 'ZZ SOBRANTE', 'n-padecimiento': 'dolor tobillo derecho + hombro izquierdo', 'n-telefono': '5512345678' };
    out.sigA = _altaDraftFirma(dataA);
    // sello del alta recién guardada + un autosave TARDÍO que re-creó la clave con el mismo contenido:
    localStorage.setItem(SELLO, JSON.stringify({ ts: Date.now(), sig: out.sigA }));
    localStorage.setItem(out.KEY, JSON.stringify({ updatedAt: Date.now(), data: dataA }));
    try { if (typeof idbSet === 'function') await idbSet('__draft__' + out.KEY, ''); } catch (_) {}
    await cargarBorradorNuevoSiExiste();
    out.A_quedaClave = !!localStorage.getItem(out.KEY);   // debe ser false (lo borró en silencio)
    return out;
  });
  const dialogsTrasA = dialogs;         // tras el caso A: debe ser 0 (descartado en silencio)

  // ── CASO B: borrador DISTINTO (no coincide con el sello) → debe OFRECERSE (diálogo) ──
  const rB = await page.evaluate(async (KEY) => {
    const out = {};
    const dataA = { 'n-nombre': 'ZZ SOBRANTE', 'n-padecimiento': 'dolor tobillo derecho + hombro izquierdo', 'n-telefono': '5512345678' };
    const dataB = { 'n-nombre': 'YY OTRO PACIENTE', 'n-padecimiento': 'cervicalgia', 'n-telefono': '5599999999' };
    out.sigDistintas = _altaDraftFirma(dataA) !== _altaDraftFirma(dataB);
    // el sello sigue siendo el de dataA; el borrador ahora es dataB (contenido distinto)
    localStorage.setItem(KEY, JSON.stringify({ updatedAt: Date.now(), data: dataB }));
    try { if (typeof idbSet === 'function') await idbSet('__draft__' + KEY, ''); } catch (_) {}
    await cargarBorradorNuevoSiExiste();   // debe disparar confirm (se descarta en el handler)
    return out;
  }, rA.KEY);
  const dialogsTrasB = dialogs - dialogsTrasA;   // diálogos exclusivamente del caso B
  const r = Object.assign({}, rA, rB);

  const realErrs = errs.filter(e => !/cdnjs|gstatic|jsdelivr|opencv|Failed to fetch|NetworkError|sw\.js|manifest/i.test(e));

  console.log('tieneFns =', r.tieneFns, '· DRAFT key =', r.KEY);
  console.log('huella alta (a1:...) =', (r.sigA || '').slice(0, 14) + '…', '· huellas A≠B =', r.sigDistintas);
  console.log('CASO A (sobrante = huella del sello): clave borrada =', r.A_quedaClave === false, '· diálogos =', dialogsTrasA, '(debe 0)');
  console.log('CASO B (borrador distinto): diálogos acumulados =', dialogsTrasB, '(debe ≥1 = se ofreció)');
  console.log('pageerrors reales =', realErrs.length, realErrs.slice(0, 4));

  const passA = r.tieneFns && !!r.KEY && r.A_quedaClave === false && dialogsTrasA === 0;
  const passB = r.sigDistintas === true && dialogsTrasB >= 1;
  const pass = passA && passB && realErrs.length === 0;
  console.log('RESULT:', pass ? 'PASS (sobrante tras alta exitosa se descarta en silencio; borrador distinto sí se ofrece)' : 'FAIL');

  await browser.close(); stat.close(); stub.server.close();
  process.exit(pass ? 0 : 1);
})().catch(e => { console.log('RESULT: FAIL (excepción)', (e && e.stack) || e); process.exit(2); });
