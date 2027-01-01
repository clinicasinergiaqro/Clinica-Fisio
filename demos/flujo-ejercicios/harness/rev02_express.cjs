// REV02 — ACEPTACIÓN del MODO CLÍNICO EXPRESS manejando las funciones REALES de index.html sobre la
// réplica aislada (stub de Firebase Storage/Auth/Firestore + saveDB en memoria). Prueba, sin relajar:
//   EX1 staging DURABLE en IndexedDB (journal por paciente+opId, con el Blob; NO base64 en el documento)
//   EX2 cola LIMITADA (concurrencia medible: _exActivas nunca rebasa _exMaxConc) con % real
//   EX3 flujo continuo: grabar/subir → dosificar MIENTRAS sube → "grabar otro" APPEND sin perder lo tecleado
//   EX4 cancelar REAL (en cola y en vuelo) → la fila no se materializa
//   EX5 reintento individual tras error
//   EX6 recuperación al reabrir (simula cierre/recarga): journal → filas + re-encola, con la dosis tecleada
//   EX7 "Finalizar y enviar": materializa lo listo y abre el envío; el journal de lo materializado se limpia
//   EX8 el video clínico/solo-clínica y la casa-sin-dosis NO entran a la rutina del paciente
// Correr: node demos/flujo-ejercicios/harness/rev02_express.cjs
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'); const path = require('path');
const REPO = '/home/user/Clinica-Fisio';
const STUB = fs.readFileSync(path.join(REPO, 'demos/flujo-ejercicios/harness/stub_firebase.js'), 'utf8');
const PORT = 8094;

let PASS = 0, FAIL = 0;
function ok(cond, msg){ if(cond){ PASS++; console.log('  ✓ ' + msg); } else { FAIL++; console.log('  ✗ ' + msg); } }

(async () => {
  const srv = spawn('python3', ['-m','http.server', String(PORT)], { cwd: REPO, stdio:'ignore' });
  await new Promise(r=>setTimeout(r,900));
  const browser = await chromium.launch({ args:['--no-sandbox'] });
  const page = await browser.newPage();
  const perr = [];
  page.on('pageerror', e=> perr.push(e.message));
  await page.route(/gstatic\.com\/firebasejs/, r=>r.abort());
  await page.route(/\/sw\.js(\?|$)/, r=>r.abort());
  await page.addInitScript(STUB);
  await page.addInitScript(()=>{ window.__STUB = { upload:{ stepMs:45, chunks:6, failPaths:[] } }; });
  await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil:'domcontentloaded', timeout:20000 });
  await page.waitForTimeout(1500);

  await page.evaluate(()=>{
    window.__SAVES = [];
    saveDB = async function(k,v,opts){ window.__SAVES.push({k, ids:(v||[]).map(p=>p.id)}); return { ok:true, guardados:(v||[]).length }; };
    try{ window.showToast = function(){}; }catch(_){}
    try{ window.confirm = function(){ return true; }; }catch(_){}
    currentUser = { role:'terapeuta', name:'Zara' };
  });
  const seed = (pid)=> page.evaluate((pid)=>{
    currentPatient = { id:pid, name:'Paciente '+pid, terapeuta:'Zara', ejercicios:[], ejerciciosToken:'tok_'+pid, ejerciciosLinkActivo:true };
    patientsDB = [currentPatient];
    window._dbRows=[]; window._dbMode='existente'; window._exCola=[]; window._exActivas=0; window._exCancel={};
    return currentPatient.id;
  }, pid);
  const mkFiles = (n,tag)=> page.evaluate(({n,tag})=>{
    window.__files = Array.from({length:n}, (_,i)=> new File([new Uint8Array(400000)], (tag||'IMG')+(7800+i)+'.mp4', {type:'video/mp4'}));
    return window.__files.length;
  }, {n,tag});
  const dispatch = ()=> page.evaluate(()=>{ _subirVariosEjercicios({ target:{ files: window.__files, value:'' } }); });
  const journal = (pid)=> page.evaluate(async (pid)=>{
    var keys=await idbGetAllKeys(); var pref='ex_stage_'+pid+'_'; var out=[];
    for(var i=0;i<keys.length;i++){ var k=keys[i]; if(String(k).indexOf(pref)!==0) continue; var rec=await idbGet(k); out.push({ key:k, hasBlob: !!(rec&&rec.blob), blobIsFile: !!(rec&&rec.blob&&(rec.blob instanceof Blob)), estado:(rec&&rec.meta&&rec.meta.estado), dCasa:(rec&&rec.meta&&rec.meta.dCasa), hasMediaMeta:!!(rec&&rec.meta&&rec.meta.media) }); }
    return out;
  }, pid);
  const waitEvery = (estado, timeout=8000)=> page.waitForFunction((est)=> (window._dbRows||[]).length>0 && (window._dbRows||[]).every(r=>r.estado===est), estado, { timeout });

  // ═══════════════════════════════════════════ EX1 · staging DURABLE en IndexedDB (con Blob)
  console.log('\n[EX1] Staging durable en IndexedDB ANTES de subir (journal con Blob, sin base64)');
  await seed('pA');
  await mkFiles(2,'EXA');
  await dispatch();
  // [REV04] El staging se escribe (journal durable) ANTES de despachar la subida (R04-01). Una fila queda
  // journaleada en cuanto sale de 'encolado'. Esperar a que AMBAS estén despachadas (subiendo/ok) garantiza
  // que sus 2 entradas durables ya existen, sin depender de un timeout fijo.
  await page.waitForFunction(()=> (window._dbRows||[]).length===2 && (window._dbRows||[]).every(r=>['subiendo','ok'].indexOf(r.estado)>=0), null, { timeout:8000 }).catch(()=>{});
  let j1 = await journal('pA');
  ok(j1.length===2, 'journal tiene 2 entradas durables ('+j1.length+')');
  ok(j1.every(e=>e.hasBlob && e.blobIsFile), 'cada entrada guarda el Blob/File del video (no base64 en doc)');
  let doc1 = await page.evaluate(()=> (currentPatient.ejercicios||[]).length);
  ok(doc1===0, 'currentPatient.ejercicios sigue INTACTO (0) hasta Guardar');
  await waitEvery('ok');

  // ═══════════════════════════════════════════ EX2 · cola limitada (concurrencia medible)
  console.log('\n[EX2] Cola LIMITADA: _exActivas nunca rebasa _exMaxConc, con % real');
  await page.evaluate(()=>{ window.__STUB.upload={ stepMs:120, chunks:6, failPaths:[] }; });
  await seed('pB');
  await mkFiles(5,'EXB');
  await dispatch();
  // muestrear la concurrencia durante la subida
  let maxActivas=0, sawPct=false, conc=await page.evaluate(()=>window._exMaxConc);
  for(let i=0;i<40;i++){
    let s = await page.evaluate(()=>({ act:window._exActivas||0, pct:(window._dbRows||[]).some(r=>r.estado==='subiendo'&&r.pct>0&&r.pct<100), done:(window._dbRows||[]).every(r=>r.estado==='ok') }));
    if(s.act>maxActivas) maxActivas=s.act;
    if(s.pct) sawPct=true;
    if(s.done) break;
    await page.waitForTimeout(40);
  }
  await waitEvery('ok');
  ok(maxActivas>0 && maxActivas<=conc, 'concurrencia observada '+maxActivas+' ≤ límite '+conc);
  ok(sawPct, 'se observó % real de subida por archivo (0<pct<100)');
  let allOk = await page.evaluate(()=> (window._dbRows||[]).filter(r=>r.estado==='ok').length);
  ok(allOk===5, 'las 5 terminaron ('+allOk+')');
  await page.evaluate(()=>{ window.__STUB.upload={ stepMs:45, chunks:6, failPaths:[] }; });

  // ═══════════════════════════════════════════ EX3 · flujo continuo (grabar otro = APPEND sin perder)
  console.log('\n[EX3] Grabar otro APPEND: no pierde lo tecleado en las filas previas');
  await seed('pC');
  await mkFiles(1,'EXC1');
  await dispatch();
  await waitEvery('ok');
  let nidC1 = await page.evaluate(()=> (window._dbRows||[])[0].nid);
  await page.evaluate((nid)=>{ document.getElementById('db-casa-'+nid).value='CASA-C1 3x10'; document.getElementById('db-nombre-'+nid).value='Sentadilla'; }, nidC1);
  // "grabar otro" → segunda tanda MIENTRAS el modal sigue abierto en modo subida
  await mkFiles(2,'EXC2');
  await dispatch();
  await page.waitForTimeout(60);
  let s3 = await page.evaluate((nid)=>({
    modo: window._dbMode, filas:(window._dbRows||[]).length,
    casaPrev: (document.getElementById('db-casa-'+nid)||{}).value,
    nombrePrev: (document.getElementById('db-nombre-'+nid)||{}).value,
    overlay: !!document.getElementById('dosis-bloque-overlay')
  }), nidC1);
  ok(s3.modo==='subida' && s3.overlay, 'sigue en el MISMO dosificador (modo subida)');
  ok(s3.filas===3, 'APPEND: ahora 3 filas (1 + 2) sin cerrar ('+s3.filas+')');
  ok(s3.casaPrev==='CASA-C1 3x10' && s3.nombrePrev==='Sentadilla', 'lo tecleado en la fila previa NO se perdió al agregar');
  await waitEvery('ok');
  let j3 = await journal('pC');
  ok(j3.length===3 && j3.some(e=>e.dCasa==='CASA-C1 3x10'), 'journal durable refleja las 3 + la dosis tecleada');

  // ═══════════════════════════════════════════ EX4 · cancelar REAL (en cola y en vuelo)
  console.log('\n[EX4] Cancelar: en cola (no inicia) y en vuelo (aborta) → no se materializa');
  await page.evaluate(()=>{ window.__STUB.upload={ stepMs:150, chunks:8, failPaths:[] }; });
  await seed('pD');
  await mkFiles(4,'EXD');
  await dispatch();
  await page.waitForTimeout(90);   // 2 en vuelo, 2 en cola
  let nidsD = await page.evaluate(()=> (window._dbRows||[]).map(r=>({nid:r.nid, estado:r.estado})));
  let enVuelo = nidsD.find(r=>r.estado==='subiendo');
  let enCola = nidsD.find(r=>r.estado==='encolado');
  ok(!!enVuelo && !!enCola, 'hay al menos 1 en vuelo y 1 en cola');
  await page.evaluate(({v,c})=>{ _exCancelarFila(v); _exCancelarFila(c); }, { v:(enVuelo||{}).nid, c:(enCola||{}).nid });
  await page.waitForTimeout(250);
  let estD = await page.evaluate(({v,c})=>{
    var g=function(nid){ var r=(window._dbRows||[]).find(x=>x.nid===nid); return r?r.estado:null; };
    return { v:g(v), c:g(c), enCola:(window._exCola||[]).length };
  }, { v:(enVuelo||{}).nid, c:(enCola||{}).nid });
  ok(estD.v==='cancelado' && estD.c==='cancelado', 'ambas quedan CANCELADO (vuelo='+estD.v+' cola='+estD.c+')');
  await page.evaluate(()=>{ window.__STUB.upload={ stepMs:45, chunks:6, failPaths:[] }; });
  await page.waitForFunction(()=> (window._dbRows||[]).filter(r=>r.estado==='ok').length>=2, null, {timeout:8000});
  // materializar: las canceladas NO deben entrar
  await page.evaluate(()=>{ (window._dbRows||[]).forEach(function(r){ if(r.estado==='ok'){ var c=document.getElementById('db-casa-'+r.nid); if(c) c.value='3×12 · diario'; } }); });
  await page.evaluate(()=> _dbGuardarSubida());
  await page.waitForTimeout(120);
  let matD = await page.evaluate(()=> (currentPatient.ejercicios||[]).length);
  ok(matD===2, 'solo las 2 subidas se materializan; las canceladas NO ('+matD+')');

  // ═══════════════════════════════════════════ EX5 · reintento individual tras error
  console.log('\n[EX5] Reintento individual tras error de subida');
  await seed('pE');
  await page.evaluate(()=>{ window.__STUB.upload={ stepMs:40, chunks:5, failPaths:['EXE7801'] }; });   // falla la 2a
  await mkFiles(2,'EXE');
  await dispatch();
  await page.waitForFunction(()=> (window._dbRows||[]).some(r=>r.estado==='error'), null, {timeout:8000});
  let errNid = await page.evaluate(()=> ((window._dbRows||[]).find(r=>r.estado==='error')||{}).nid);
  ok(!!errNid, 'una fila quedó en ERROR (subida falló)');
  await page.evaluate(()=>{ window.__STUB.upload={ stepMs:40, chunks:5, failPaths:[] }; });   // quitar el fallo
  await page.evaluate((nid)=> _dbReintentarFila(nid), errNid);
  await page.waitForFunction((nid)=> { var r=(window._dbRows||[]).find(x=>x.nid===nid); return r&&r.estado==='ok'; }, errNid, {timeout:8000});
  let okE = await page.evaluate((nid)=> { var r=(window._dbRows||[]).find(x=>x.nid===nid); return r&&r.estado==='ok'&&!!r.media; }, errNid);
  ok(okE, 'el reintento individual la subió (estado ok + media)');

  // ═══════════════════════════════════════════ EX6 · recuperación al reabrir (simula cierre/recarga)
  console.log('\n[EX6] Recuperación al reabrir: journal → filas + dosis tecleada + re-encola');
  await seed('pF');
  await mkFiles(2,'EXF');
  await dispatch();
  await waitEvery('ok');
  let nidsF = await page.evaluate(()=> (window._dbRows||[]).map(r=>r.nid));
  await page.evaluate((n)=>{ document.getElementById('db-casa-'+n[0]).value='RECUP 3x15'; document.getElementById('db-nombre-'+n[0]).value='Puente'; }, nidsF);
  await page.evaluate(()=> _exFlushTodo());   // vuelca lo tecleado al journal (hook de 2º plano)
  // SIMULA CIERRE/RECARGA: quitar el overlay y vaciar la memoria SIN borrar el journal (no es discard).
  await page.evaluate(()=>{ var o=document.getElementById('dosis-bloque-overlay'); if(o) o.remove(); window._dbRows=[]; window._dbMode='existente'; });
  let jF_before = await journal('pF');
  ok(jF_before.length===2, 'el journal sobrevive al "cierre" (2 entradas)');
  await page.evaluate(()=> _exRecuperar('pF'));
  await page.waitForTimeout(150);
  let recF = await page.evaluate((n)=>({
    overlay: !!document.getElementById('dosis-bloque-overlay'),
    filas:(window._dbRows||[]).length,
    casa:(document.getElementById('db-casa-'+n[0])||{}).value,
    nombre:(document.getElementById('db-nombre-'+n[0])||{}).value,
    okConMedia:(window._dbRows||[]).filter(r=>r.estado==='ok'&&r.media).length
  }), nidsF);
  ok(recF.overlay && recF.filas===2, 'recuperó las 2 filas en el dosificador');
  ok(recF.casa==='RECUP 3x15' && recF.nombre==='Puente', 'recuperó el nombre y la dosis tecleados');
  ok(recF.okConMedia===2, 'conservó el media ya subido (no re-sube lo que ya estaba)');

  // ═══════════════════════════════════════════ EX7 · Finalizar y enviar (materializa + limpia journal)
  console.log('\n[EX7] Finalizar y enviar: materializa lo listo, limpia el journal, no queda pendiente');
  await page.evaluate((n)=>{ document.getElementById('db-casa-'+n[1]).value='3×12 · diario'; }, nidsF);
  await page.evaluate(()=> _exFinalizarYEnviar());
  await page.waitForTimeout(200);
  let finF = await page.evaluate(()=>({
    ejercicios:(currentPatient.ejercicios||[]).length,
    modo: window._dbMode,
    pendientes:(window._dbRows||[]).length
  }));
  ok(finF.ejercicios===2, 'materializó los 2 ejercicios en el paciente ('+finF.ejercicios+')');
  ok(finF.modo!=='subida' && finF.pendientes===0, 'sin pendientes, salió del modo subida');
  let jF_after = await journal('pF');
  ok(jF_after.length===0, 'el journal de los materializados quedó LIMPIO ('+jF_after.length+')');

  // ═══════════════════════════════════════════ EX8 · casa-sin-dosis y solo-clínica fuera de la rutina
  console.log('\n[EX8] Casa-sin-dosis = borrador (no se envía) · solo-clínica fuera de la rutina');
  await seed('pG');
  await mkFiles(3,'EXG');
  await dispatch();
  await waitEvery('ok');
  let nidsG = await page.evaluate(()=> (window._dbRows||[]).map(r=>r.nid));
  await page.evaluate((n)=>{
    document.getElementById('db-casa-'+n[0]).value='3×15 · diario';     // casa con dosis → sí
    // n[1]: casa SIN dosis → borrador, no se envía
    _dbDestino(n[2],'clinica');                                          // n[2]: solo clínica → no se envía
  }, nidsG);
  await page.evaluate(()=> _dbGuardarSubida());
  await page.waitForTimeout(150);
  let rutG = await page.evaluate(()=>{
    var ejs=currentPatient.ejercicios||[];
    return { total:ejs.length, enRutina: ejs.filter(function(e){ return _ejEnRutina(e); }).length,
             borrador: ejs.filter(function(e){ return e.estado==='borrador'; }).length,
             clinica: ejs.filter(function(e){ return e.paraCasa===false; }).length };
  });
  ok(rutG.total===3, 'se guardaron las 3 (con media)');
  ok(rutG.enRutina===1, 'SOLO 1 entra a la rutina del paciente (casa con dosis) — '+rutG.enRutina);
  ok(rutG.borrador===1 && rutG.clinica===1, 'la casa-sin-dosis = borrador y la solo-clínica fuera');

  console.log('\n==================================================');
  console.log('REV02 EXPRESS: ' + PASS + ' ✓  ·  ' + FAIL + ' ✗   (pageerrors: ' + perr.length + ')');
  console.log('==================================================');
  if(perr.length) perr.slice(0,6).forEach(e=>console.log('  pageerror: '+e));
  await browser.close();
  try{ srv.kill(); }catch(_){}
  process.exit(FAIL || perr.length ? 1 : 0);
})();
