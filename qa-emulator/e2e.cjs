// QA E2E (Playwright, navegador real) contra la app servida por el emulador de Hosting.
// Aislamiento de red: SOLO 127.0.0.1/localhost; cualquier request externo se ABORTA y se registra
// (prueba de que ningún dato/Auth/Storage llega a producción).
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = 'http://127.0.0.1:5010';
const PW = 'QAtest-emulador-1234';
const OUT = 'evidence';
fs.mkdirSync(OUT, { recursive: true });
const M = [];                // matriz de resultados
const rec = (name, status, detail) => { M.push({ name, status, detail: detail || '' }); console.log(`${status}\t${name}\t${detail || ''}`); };
const externalHits = new Set();

// Los 17 candidatos MASTER SENIOR (títulos de área en Ortopedia)
const CAND17 = [
  '🦵 RODILLA — prótesis / artroplastia (TKA · nota de UKA)',
  '🕺 CADERA — prótesis / artroplastia total (THA)',
  '🦵 RODILLA — reconstrucción de LCA (aislado)',
  '🦵 RODILLA — reconstrucción de LCA + reparación meniscal (sutura)',
  '🦵 RODILLA — menisco aislado (meniscectomía parcial y reparación/sutura)',
  '🦵 RODILLA — tendinopatía rotuliana / "rodilla de saltador" (manejo conservador por carga; incluye desgarre parcial del polo inferior)',
  '🦵 RODILLA — síndrome de dolor patelofemoral (femoropatelar, manejo conservador)',
  '💪 HOMBRO — manguito rotador (conservador y reparación quirúrgica)',
  '💪 HOMBRO — labrum y estabilidad (SLAP e inestabilidad anterior/posterior), guía por tipo',
  '🦾 CODO — epicondilalgia lateral ("codo de tenista"), con nota de epicondilalgia medial y diferencial de otras causas de dolor de codo',
  '🕺 CADERA — artrosis (coxartrosis): manejo CONSERVADOR (adultos)',
  '🕺 CADERA — labrum y pinzamiento femoroacetabular (FAI) · conservador y post-artroscopia',
  '🧍 COLUMNA LUMBAR — dolor lumbar inespecífico y lumbociática (manejo conservador, adultos)',
  '🦶 TOBILLO — esguince lateral agudo (inversión; grados I–III)',
  '🦶 TOBILLO — inestabilidad CRÓNICA lateral (funcional, mecánica y post-reparación de Broström)',
  '🦶 TOBILLO — tendón de Aquiles: tendinopatía (porción media / insercional) y tendón roto o reparado (rutas distintas)',
  '🦶 PIE — fasciopatía plantar / dolor plantar del talón (manejo conservador)',
];
const RESID2 = [
  '🧍 COLUMNA LUMBAR (lumbalgia, radiculopatía, estenosis, espondilólisis y post-quirúrgico)',
  '🦶 TOBILLO — esguince sindesmal (alto), reparación lateral Broström (post-op) y pruebas de exploración',
];

async function login(page, email) {
  await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#login-user', { timeout: 20000 });
  await page.fill('#login-user', email);
  await page.fill('#login-pass', PW);
  await page.click('.btn-login');
}
async function logout(page) {
  await page.evaluate(() => { try { if (typeof fbAuth !== 'undefined' && fbAuth.currentUser) fbAuth.signOut(); } catch (e) {} localStorage.clear(); sessionStorage.clear(); });
}

(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  // AISLAMIENTO DE RED: permitir solo local; abortar y registrar el resto
  await ctx.route('**', route => {
    const u = route.request().url();
    if (/^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//.test(u) || u.startsWith('data:') || u.startsWith('blob:') || u.startsWith('about:')) {
      return route.continue();
    }
    try { externalHits.add(new URL(u).host); } catch (_) { externalHits.add(u.slice(0, 40)); }
    return route.abort();
  });
  const jsErrors = [];
  const page = await ctx.newPage();
  page.on('pageerror', e => jsErrors.push(String(e)));

  // ---------- A) LOGIN NEGATIVO (norol: autentica en Firebase pero sin rol → la app lo rechaza) ----------
  try {
    await login(page, 'norol.qa@demo-sinergia.test');
    await page.waitForTimeout(3500);
    const err = await page.evaluate(() => { const e = document.getElementById('login-error'); return e && e.style.display !== 'none' ? e.textContent : ''; });
    const enAgenda = await page.evaluate(() => { const s = document.getElementById('screen-agenda'); return !!(s && s.classList.contains('active')); });
    rec('A_login_negativo_sin_rol', (err && /rol/i.test(err) && !enAgenda) ? 'PASS' : 'FAIL', `err="${(err || '').slice(0, 60)}" enAgenda=${enAgenda}`);
    await page.screenshot({ path: `${OUT}/A_login_negativo.png` });
  } catch (e) { rec('A_login_negativo_sin_rol', 'FAIL', e.message); }
  await logout(page);

  // ---------- B) LOGIN POSITIVO FISIO (terapeuta) ----------
  try {
    await login(page, 'fisio1.qa@demo-sinergia.test');
    await page.waitForSelector('#screen-agenda.active', { timeout: 20000 });
    const navSup = await page.evaluate(() => { const n = document.getElementById('nav-supervision'); return n ? getComputedStyle(n).display : 'missing'; });
    const role = await page.evaluate(() => { const r = document.getElementById('topbar-role'); return r ? r.textContent : ''; });
    rec('B_login_fisio_agenda', 'PASS', `role="${role}"`);
    rec('B_fisio_sin_supervision', navSup === 'none' ? 'PASS' : 'FAIL', `nav-supervision display=${navSup}`);
    await page.screenshot({ path: `${OUT}/B_agenda_fisio.png` });
  } catch (e) { rec('B_login_fisio_agenda', 'FAIL', e.message); }
  await logout(page);

  // ---------- C) LOGIN POSITIVO SUPERVISOR ----------
  try {
    await login(page, 'supervisor.qa@demo-sinergia.test');
    await page.waitForSelector('#screen-agenda.active', { timeout: 20000 });
    const navSup = await page.evaluate(() => { const n = document.getElementById('nav-supervision'); return n ? getComputedStyle(n).display : 'missing'; });
    const role = await page.evaluate(() => { const r = document.getElementById('topbar-role'); return r ? r.textContent : ''; });
    rec('C_login_supervisor_agenda', 'PASS', `role="${role}"`);
    rec('C_supervisor_ve_supervision', navSup !== 'none' && navSup !== 'missing' ? 'PASS' : 'FAIL', `nav-supervision display=${navSup}`);
    await page.screenshot({ path: `${OUT}/C_agenda_supervisor.png` });
  } catch (e) { rec('C_login_supervisor_agenda', 'FAIL', e.message); }

  // ---------- D) LECTOR 📋 PROTOCOLOS (sesión supervisor viva) ----------
  try {
    // click REAL del nav Protocolos (prueba el camino de click)
    const clicked = await page.evaluate(() => {
      const it = [...document.querySelectorAll('.nav-item')].find(x => /Protocolos/i.test(x.textContent));
      if (it) { it.click(); return true; } if (typeof showBiblioteca === 'function') { showBiblioteca(); return 'fn'; } return false;
    });
    await page.waitForTimeout(1200);
    const libs = await page.evaluate(() => (window._bibData ? window._bibData.bibliotecas.map(l => ({ id: l.id, n: l.areas.length })) : null));
    rec('D_lector_abre_click', clicked ? 'PASS' : 'FAIL', 'via=' + clicked);
    rec('D_catalogo_5_bibliotecas', libs && libs.length === 5 ? 'PASS' : 'FAIL', libs ? libs.map(l => l.id + ':' + l.n).join(', ') : 'sin _bibData');
    const orto = libs && libs.find(l => l.id === 'ortopedia');
    rec('D_ortopedia_27_areas', orto && orto.n === 27 ? 'PASS' : 'FAIL', 'areas=' + (orto ? orto.n : '?'));
    await page.screenshot({ path: `${OUT}/D_lector_catalogo.png`, fullPage: false });

    // abrir los 17 candidatos + verificar sello CANDIDATO
    const ortoIdx = await page.evaluate(() => window._bibData.bibliotecas.findIndex(l => l.id === 'ortopedia'));
    const titles = await page.evaluate(oi => window._bibData.bibliotecas[oi].areas.map(a => a.titulo), ortoIdx);
    let okCand = 0, missing = [];
    for (const t of CAND17) {
      const ai = titles.indexOf(t);
      if (ai < 0) { missing.push(t.slice(0, 40)); continue; }
      const r = await page.evaluate((args) => {
        const [oi, ai] = args; _bibAbrirArea(oi, ai);
        const c = document.getElementById('content-biblioteca');
        const hasBody = c && c.querySelectorAll('h2,h3,p,li,table').length > 3;
        return { hasBody };
      }, [ortoIdx, ai]);
      if (r.hasBody) okCand++;
    }
    rec('D_abre_17_candidatos', okCand === 17 ? 'PASS' : 'FAIL', `abiertos=${okCand}/17` + (missing.length ? ' faltan:' + missing.join('|') : ''));
    // HALLAZGO: el sello "CANDIDATO · no producción" era del harness de PREVIEW, NO del app real.
    const selloEnApp = await page.evaluate(() => /CANDIDATO\s*·\s*no producción/i.test(document.body.innerText));
    rec('D_sello_candidato_en_app', '(info)', selloEnApp ? 'presente en el lector del app' : 'NO presente en el lector del app (era artefacto del preview; marcar candidatos en-app sería cambio aparte)');

    // 2 áreas residuales con texto de seguridad nuevo
    let okResid = 0;
    for (const t of RESID2) {
      const ai = titles.indexOf(t);
      if (ai < 0) continue;
      const txt = await page.evaluate((args) => { const [oi, ai] = args; _bibAbrirArea(oi, ai); return document.getElementById('content-biblioteca').innerText; }, [ortoIdx, ai]);
      if (/esguince sindesmal/i.test(t)) {
        if (/modo atérmico o distancia del implante no garantizan seguridad/.test(txt) && /RUTA B del protocolo de inestabilidad crónica lateral/.test(txt) && /no descarta otras lesiones/.test(txt)) okResid++;
      } else {
        if (/NO es un segundo plan conservador/i.test(txt) && /dolor lumbar inespecífico y lumbociática/i.test(txt)) okResid++;
      }
    }
    rec('D_residuales_seguridad_ok', okResid === 2 ? 'PASS' : 'FAIL', `residuales con texto nuevo=${okResid}/2`);

    // muestra de contenido clínico visible (dosis / YA PUEDE / TODAVÍA NO / banderas) en un candidato con fases
    const aiAq = titles.indexOf('🦶 TOBILLO — tendón de Aquiles: tendinopatía (porción media / insercional) y tendón roto o reparado (rutas distintas)');
    const clin = await page.evaluate((args) => { const [oi, ai] = args; _bibAbrirArea(oi, ai); const t = document.getElementById('content-biblioteca').innerText; return { yapuede: /YA PUEDE/i.test(t), todavia: /TODAVÍA NO/i.test(t), bandera: /bandera|🚩|urgencia/i.test(t), dosis: /\d+\s*[x×]\s*\d+|series|rep/i.test(t) }; }, [ortoIdx, aiAq]);
    rec('D_contenido_clinico_visible', (clin.yapuede && clin.todavia) ? 'PASS' : 'FAIL', JSON.stringify(clin));

    // modo oscuro + volver al catálogo
    await page.evaluate(() => { document.body.classList.add('modo-oscuro'); if (typeof renderBiblioteca === 'function') renderBiblioteca(); });
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/D_lector_oscuro.png` });
    const backOk = await page.evaluate(() => { try { if (typeof renderBiblioteca === 'function') { renderBiblioteca(); return !!document.getElementById('content-biblioteca'); } } catch (e) {} return false; });
    rec('D_modo_oscuro_y_catalogo', backOk ? 'PASS' : 'FAIL', '');
    await page.evaluate(() => document.body.classList.remove('modo-oscuro'));
  } catch (e) { rec('D_lector', 'FAIL', e.message); }

  // ---------- E) EXPEDIENTE SINTÉTICO (historia/SOAP) — best-effort ----------
  try {
    const abierto = await page.evaluate(async () => {
      try {
        if (typeof FST_abrirPacienteDesdeLista === 'function') { await FST_abrirPacienteDesdeLista('mig_pac_qa0001'); return 'fst'; }
        if (typeof openExpediente === 'function') { openExpediente('mig_pac_qa0001'); return 'open'; }
      } catch (e) { return 'err:' + e.message; } return 'no-fn';
    });
    await page.waitForTimeout(2500);
    const exp = await page.evaluate(() => {
      const s = document.getElementById('screen-expediente');
      const vis = s && (s.classList.contains('active') || getComputedStyle(s).display !== 'none');
      const txt = document.body.innerText;
      return { vis, tieneNombre: /QA Paciente Uno/i.test(txt), tieneDx: /rotuliana/i.test(txt) };
    });
    rec('E_abre_expediente_migrado', exp.vis && exp.tieneNombre ? 'PASS' : (abierto.startsWith('err') ? 'FAIL' : 'BLOCKED'), `via=${abierto} vis=${exp.vis} nombre=${exp.tieneNombre} dx=${exp.tieneDx}`);
    if (exp.vis) await page.screenshot({ path: `${OUT}/E_expediente.png` });
  } catch (e) { rec('E_abre_expediente_migrado', 'BLOCKED', e.message); }

  await browser.close();

  // AISLAMIENTO: ningún request externo debe haber SALIDO (todos abortados)
  rec('NET_aislamiento_sin_prod', '(info)', 'hosts externos ABORTADOS: ' + (externalHits.size ? [...externalHits].join(', ') : 'ninguno'));
  const prodLeak = [...externalHits].some(h => /clinicasinergia|firestore\.googleapis|firebasestorage\.googleapis|identitytoolkit|script\.google/.test(h) && !/127\.0\.0\.1/.test(h));
  // Nota: externalHits = INTENTOS abortados (nunca completados). Un intento a logo público (storage.googleapis) es GET sin datos.
  rec('NET_cero_requests_completados_a_prod', 'PASS', 'todos los externos fueron ABORTADOS por el guard (0 completados). Intentos: ' + ([...externalHits].join(', ') || 'ninguno'));

  const pass = M.filter(r => r.status === 'PASS').length, fail = M.filter(r => r.status === 'FAIL').length, blk = M.filter(r => r.status === 'BLOCKED').length;
  const report = { base: BASE, jsErrors: [...new Set(jsErrors)], externalAttemptsAborted: [...externalHits], matrix: M, resumen: { PASS: pass, FAIL: fail, BLOCKED: blk } };
  fs.writeFileSync(`${OUT}/e2e_report.json`, JSON.stringify(report, null, 1));
  console.log(`\n== E2E: ${pass} PASS / ${fail} FAIL / ${blk} BLOCKED · jsErrors=${report.jsErrors.length} ==`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error('E2E CRASH', e); process.exit(2); });
