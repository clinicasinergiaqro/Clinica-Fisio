const path = require('path');
const { startStatic, startStub, fsGet, bootApp } = require('./harness.cjs');
const { chromium } = require('playwright');

(async () => {
  const stat = await startStatic(path.join(__dirname, 'dist'), 8233);
  const stub = await startStub(8899);
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage();
  const errs = await bootApp(page, 'lftaranda@gmail.com');

  const agenda = await page.evaluate(() => {
    const el = document.querySelector('#screen-agenda');
    if (!el) return false;
    return el.classList.contains('active') || getComputedStyle(el).display !== 'none';
  });

  const id = 'p_boot_' + Date.now();
  const w = await page.evaluate(async (docId) => {
    try {
      await firebase.firestore().collection('pacientes').doc(docId)
        .set({ name:'ZZ BOOT', zonaSecundariaLado:{hombro:'Izquierdo'}, updatedAt: Date.now() });
      return 'ok';
    } catch (e) { return 'ERR:' + ((e&&e.code) || (e&&e.message) || e); }
  }, id);

  const back = await fsGet('pacientes', id);
  const fieldOK = !!(back && back.zonaSecundariaLado && back.zonaSecundariaLado.hombro === 'Izquierdo');
  const realErrs = errs.filter(e => !/cdnjs|gstatic|jsdelivr|opencv|Failed to fetch|NetworkError|sw\.js|manifest/i.test(e));

  console.log('AGENDA visible =', agenda);
  console.log('APP firestore write =', w);
  console.log('EMULATOR readback hombro =', back && back.zonaSecundariaLado && back.zonaSecundariaLado.hombro);
  console.log('pageerrors reales =', realErrs.length, realErrs.slice(0,5));

  const pass = agenda && w === 'ok' && fieldOK && realErrs.length === 0;
  console.log('RESULT:', pass ? 'PASS (app real arranca + escribe en Firestore emulado bajo reglas reales)' : 'FAIL');
  await browser.close(); stat.close(); stub.server.close();
  process.exit(pass ? 0 : 1);
})().catch(e => { console.log('RESULT: FAIL (excepción)', (e && e.stack) || e); process.exit(2); });
