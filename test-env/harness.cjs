// Harness compartido para pruebas de integración contra el Emulator Suite.
// Corre DENTRO de `firebase emulators:exec` (así *_EMULATOR_HOST están exportados).
const http = require('http');
const fs = require('fs');
const path = require('path');

const PRJ = 'demo-sinergia-test';
const FH = () => process.env.FIRESTORE_EMULATOR_HOST || '127.0.0.1:8080';

const MIME = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.css':'text/css', '.json':'application/json', '.png':'image/png', '.svg':'image/svg+xml',
  '.webmanifest':'application/manifest+json', '.ico':'image/x-icon' };

function startStatic(dir, port) {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p === '/' || p === '') p = '/index.html';
    const fp = path.join(dir, p);
    if (!fp.startsWith(dir) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
      res.writeHead(404); return res.end('nf');
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(fp)] || 'application/octet-stream' });
    fs.createReadStream(fp).pipe(res);
  });
  return new Promise(r => srv.listen(port, '127.0.0.1', () => r(srv)));
}

// Stub de Apps Script (Sheets) en memoria: tolerante. Guarda "actives" para que un 2º
// contexto los vea (cross-device de ACTIVOS). Jamás toca una hoja real.
function startStub(port) {
  const state = { actives: [], seen: [] };
  const reply = (res, obj) => { res.writeHead(200, {'Content-Type':'application/json','Access-Control-Allow-Origin':'*'}); res.end(JSON.stringify(obj)); };
  const srv = http.createServer((req, res) => {
    let body = '';
    req.on('data', c => body += c);
    req.on('end', () => {
      let action = '';
      try { action = (new URL(req.url,'http://x')).searchParams.get('action') || ''; } catch(_){}
      let payload = {};
      try { payload = body ? JSON.parse(body) : {}; } catch(_){}
      action = action || payload.action || '';
      state.seen.push(action);
      if (/getPacientes|loadFromCloud|getActivos/i.test(action)) return reply(res, { ok:true, pacientes: state.actives, data: state.actives });
      if (/guardar|saveDB|guardarPaciente/i.test(action)) {
        const arr = payload.pacientes || payload.data || (payload.paciente ? [payload.paciente] : []);
        arr.forEach(p => { if(!p||!p.id) return; const i = state.actives.findIndex(x=>x.id===p.id); if(i>=0) state.actives[i]=p; else state.actives.push(p); });
        return reply(res, { ok:true, guardados: arr.length || 1 });
      }
      return reply(res, { ok:true, build:'test-emulator', pacientes: state.actives, data: state.actives, existe:false });
    });
  });
  return new Promise(r => srv.listen(port, '127.0.0.1', () => r({ server: srv, state })));
}

// --- Firestore emulator via REST (para sembrar/verificar desde node) ---
function _enc(v){
  if (v === null) return { nullValue: null };
  if (typeof v === 'string') return { stringValue: v };
  if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(_enc) } };
  if (typeof v === 'object') { const f={}; for (const k in v) f[k]=_enc(v[k]); return { mapValue: { fields: f } }; }
  return { stringValue: String(v) };
}
function _dec(f){
  if (!f) return undefined;
  if ('stringValue' in f) return f.stringValue;
  if ('integerValue' in f) return Number(f.integerValue);
  if ('doubleValue' in f) return f.doubleValue;
  if ('booleanValue' in f) return f.booleanValue;
  if ('nullValue' in f) return null;
  if ('arrayValue' in f) return (f.arrayValue.values||[]).map(_dec);
  if ('mapValue' in f) { const o={}; const ff=f.mapValue.fields||{}; for (const k in ff) o[k]=_dec(ff[k]); return o; }
  return undefined;
}
// 'Bearer owner' = token admin del emulador → BYPASS de reglas (para sembrar/verificar desde node,
// como un backend de confianza). La APP, en cambio, pasa por las reglas reales con su auth de escritor.
const ADMIN = { 'Authorization': 'Bearer owner' };
async function fsSet(coll, id, obj){
  const fields = {}; for (const k in obj) fields[k] = _enc(obj[k]);
  const r = await fetch(`http://${FH()}/v1/projects/${PRJ}/databases/(default)/documents/${coll}?documentId=${id}`,
    { method:'POST', headers:{'Content-Type':'application/json', ...ADMIN}, body: JSON.stringify({ fields }) });
  return r.status;
}
async function fsGet(coll, id){
  const r = await fetch(`http://${FH()}/v1/projects/${PRJ}/databases/(default)/documents/${coll}/${id}`, { headers: ADMIN });
  if (r.status !== 200) return null;
  const j = await r.json(); const o = {}; const ff = (j.fields||{}); for (const k in ff) o[k]=_dec(ff[k]); return o;
}
async function fsList(coll){
  const r = await fetch(`http://${FH()}/v1/projects/${PRJ}/databases/(default)/documents/${coll}`, { headers: ADMIN });
  if (r.status !== 200) return [];
  const j = await r.json(); return (j.documents||[]).map(d => { const o={id:d.name.split('/').pop()}; const ff=d.fields||{}; for(const k in ff)o[k]=_dec(ff[k]); return o; });
}

// Arranca la app REAL en una página Playwright, con auth real del emulador.
async function bootApp(page, email){
  const errs = [];
  page.on('pageerror', e => errs.push(String(e && e.message || e)));
  await page.goto('http://127.0.0.1:8233/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof window.firebase !== 'undefined' && typeof window.entrarComo === 'function', null, { timeout: 20000 });
  // auth real contra el emulador (token.email => isWriter pasa bajo las reglas reales)
  await page.evaluate(async (em) => {
    const auth = firebase.auth();
    try { await auth.createUserWithEmailAndPassword(em, 'test1234'); } catch(_) {}
    try { await auth.signInWithEmailAndPassword(em, 'test1234'); } catch(_) {}
  }, email);
  // entrar a la UI (supervisor). Idempotente aunque onAuthStateChanged también entre.
  const perfil = email === 'lftaranda@gmail.com'
    ? { role:'supervisor', name:'Supervisor Prueba', initials:'SU' }
    : { role:'terapeuta', name:'Fisio Prueba', initials:'FP' };
  await page.evaluate((args) => { try { entrarComo(args.perfil, args.email); } catch(e){} }, { perfil, email });
  await page.waitForSelector('#screen-agenda.active, #screen-agenda', { timeout: 15000 }).catch(()=>{});
  return errs;
}

module.exports = { PRJ, startStatic, startStub, fsSet, fsGet, fsList, bootApp };
