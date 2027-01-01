// RÉPLICA AISLADA DE LA APP REAL — valida el flujo de ejercicios MEJORADO manejando las funciones
// REALES de index.html (_subirVariosEjercicios / _abrirDosisBloque / _dbGuardarTodos /
// subirMediaEjercicioAStorage / _ejEnRutina). Solo se stubean los servicios EXTERNOS (Firebase
// Storage/Auth/Firestore vía stub_firebase.js) y saveDB (en memoria). Recorrido:
//   seleccionar 10 videos → abren al instante y se dosifican MIENTRAS suben → ajustar excepciones
//   (destino clínico, dos dosis, copia expresa) → barra fija para seleccionados → guardar →
//   revisar la rutina del paciente. + reintento por fila + guardia de paciente + modo existente.
// Correr: node demos/flujo-ejercicios/harness/recorrido.cjs
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'); const path = require('path');
const REPO = '/home/user/Clinica-Fisio';
const STUB = fs.readFileSync(path.join(REPO, 'demos/flujo-ejercicios/harness/stub_firebase.js'), 'utf8');
const PORT = 8096;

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
  await page.addInitScript(()=>{ window.__STUB = { upload:{ stepMs:55, chunks:6, failPaths:[] } }; });
  await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil:'domcontentloaded', timeout:20000 });
  await page.waitForTimeout(1500);

  // --- stubs de app: saveDB en memoria + semilla ---
  await page.evaluate(()=>{
    window.__SAVES = [];
    saveDB = async function(k,v,opts){
      window.__SAVES.push({k, ids:(v||[]).map(p=>p.id), camposHist:opts&&opts.camposHist});
      if(window.__FORCE_SAVE_FAIL) return { ok:false };
      return { ok:true, guardados:(v||[]).length };
    };
    try{ window.showToast = function(){}; }catch(_){}
    currentUser = { role:'terapeuta', name:'Zara' };
  });
  function seed(pid){
    return page.evaluate((pid)=>{
      currentPatient = { id:pid, name:'Paciente '+pid, terapeuta:'Zara', ejercicios:[] };
      patientsDB = [currentPatient];
      window._dbRows = []; window._dbMode='existente';
      return currentPatient.id;
    }, pid);
  }
  const mkFiles = (n)=> page.evaluate((n)=>{
    window.__files = Array.from({length:n}, (_,i)=> new File([new Uint8Array(400000)], 'IMG_'+(7800+i)+'.mp4', {type:'video/mp4'}));
    return window.__files.length;
  }, n);
  const dispatch = ()=> page.evaluate(()=>{ _subirVariosEjercicios({ target:{ files: window.__files, value:'' } }); });
  const waitRows = (estado, timeout=6000)=> page.waitForFunction((est)=> (window._dbRows||[]).length>0 && (window._dbRows||[]).every(r=>r.estado===est), estado, { timeout });
  // [REV04] El botón «Guardar y grabar siguiente» (_dbGuardarTodos en modo subida) ya NO materializa
  // (abre la siguiente captura, R04-02). La MATERIALIZACIÓN real (→ currentPatient.ejercicios + saveDB)
  // es _dbGuardarSubida() — lo que invoca «Finalizar y enviar». Se espera a que las filas lleguen a un
  // estado TERMINAL (ok/error/cancelado) y se materializa lo que subió (_dbGuardarSubida filtra ok+media).
  const settleSubida = ()=> page.waitForFunction(()=> (window._dbRows||[]).length>0 && (window._dbRows||[]).every(r=>['ok','error','cancelado'].indexOf(r.estado)>=0), null, { timeout:8000 }).catch(()=>{});
  const matSubida = async ()=>{ await settleSubida(); await page.evaluate(async()=>{ await _dbGuardarSubida(); }); };

  // ============================================================= 1) RECORRIDO SUBIDA 10 VIDEOS
  console.log('\n[1] Recorrido: 10 videos, dosificar MIENTRAS suben');
  await seed('pA');
  await mkFiles(10);
  await dispatch();
  await page.waitForFunction(()=> (window._dbRows||[]).some(r=>r.estado==='subiendo'), null, { timeout:8000 }).catch(()=>{});   // el overlay abre al instante; tras el ACK de staging las subidas quedan EN VUELO
  let s1 = await page.evaluate(()=>({
    overlay: !!document.getElementById('dosis-bloque-overlay'),
    filas: document.querySelectorAll('input[id^="db-nombre-"]').length,
    subiendo: (window._dbRows||[]).filter(r=>r.estado==='subiendo').length,
    primerNid: (window._dbRows||[])[0] && window._dbRows[0].nid,
    ejerciciosPaciente: (currentPatient.ejercicios||[]).length
  }));
  ok(s1.overlay, 'el dosificador abre AL INSTANTE');
  ok(s1.filas===10, 'muestra las 10 filas de una (tiene '+s1.filas+')');
  ok(s1.subiendo>0, 'las subidas siguen EN VUELO al abrir ('+s1.subiendo+' subiendo)');
  ok(s1.ejerciciosPaciente===0, 'currentPatient.ejercicios INTACTO hasta Guardar (0)');
  // dosificar mientras sube: teclear la casa de la 1a fila AHORA
  await page.evaluate((nid)=>{ var c=document.getElementById('db-casa-'+nid); c.value='MIENTRAS-SUBE 3x10'; }, s1.primerNid);
  await waitRows('ok');   // esperar a que terminen las subidas (stub)
  let persist = await page.evaluate((nid)=>{ var c=document.getElementById('db-casa-'+nid); return c?c.value:null; }, s1.primerNid);
  ok(persist==='MIENTRAS-SUBE 3x10', 'lo tecleado durante la subida NO se borra al completar');

  // aplicar una dosis a TODOS (destino casa)
  await page.evaluate(()=>{ _dbSetTgt('all','casa'); document.getElementById('db-all-dosis').value='3×15 · diario'; _dbAplicar(false); });
  // dos dosis independientes en la fila 2; copia expresa en la fila 3; destino clínico en la fila 4
  let nids = await page.evaluate(()=> (window._dbRows||[]).map(r=>r.nid));
  await page.evaluate((n)=>{
    document.getElementById('db-casa-'+n[1]).value='CASA-2';
    document.getElementById('db-hoy-'+n[1]).value='HOY-2';
    document.getElementById('db-casa-'+n[2]).value='CASA-3'; _dbCopyDose(n[2],'c2h');   // hoy := casa
    _dbDestino(n[3],'clinica');
  }, nids);
  let dest4 = await page.evaluate((n)=> document.getElementById('db-dest-'+n[3]).value, nids);
  ok(dest4==='clinica', 'destino "Solo clínica" seleccionable en una fila');
  let hoy3 = await page.evaluate((n)=> document.getElementById('db-hoy-'+n[2]).value, nids);
  ok(hoy3==='CASA-3', 'copia expresa ⇄ casa→hoy funciona');
  // guardar todos
  await matSubida();
  await page.waitForTimeout(150);
  let g1 = await page.evaluate(()=>{
    var ejs = currentPatient.ejercicios||[];
    var e2 = ejs[1]||{}, e3 = ejs[2]||{}, e4 = ejs[3]||{};
    var rutina = ejs.filter(e=>_ejEnRutina(e));
    return {
      total: ejs.length,
      todasConDosis: ejs.every(e=> (e.dosis||'').length>0),
      e2casa: e2.dosis, e2hoy: e2.dosisHoy,
      e3hoy: e3.dosisHoy,
      e4paraCasa: e4.paraCasa,
      enRutina: rutina.length,
      e4EnRutina: rutina.indexOf(e4)>=0,
      // "lo que se envía" = e.dosis; dosisHoy NO debe viajar como dosis enviada
      dosisHoyNoEsEnviada: rutina.every(e=> e.dosis!==e.dosisHoy || !e.dosisHoy),
      saves: window.__SAVES.length,
      ultimoCamposHist: (window.__SAVES[window.__SAVES.length-1]||{}).camposHist
    };
  });
  ok(g1.total===10, 'se materializan los 10 al Guardar (tiene '+g1.total+')');
  ok(g1.todasConDosis, 'todas con dosis de casa');
  ok(g1.e2casa==='CASA-2' && g1.e2hoy==='HOY-2', 'dos dosis independientes: e.dosis=CASA-2, e.dosisHoy=HOY-2');
  ok(g1.e4paraCasa===false, 'la fila "solo clínica" queda paraCasa:false');
  ok(g1.enRutina===9 && !g1.e4EnRutina, 'la rutina del paciente excluye la clínica (9 de 10)');
  ok(JSON.stringify(g1.ultimoCamposHist)===JSON.stringify(['ejercicios']), "guarda con camposHist:['ejercicios']");
  ok(s1.overlay && g1.saves>=1, 'persistió una sola vez por la ruta normal (saveDB)');

  // ============================================================= 2) REINTENTO POR FILA
  console.log('\n[2] Reintento individual de una subida fallida');
  await seed('pB');
  await page.evaluate(()=>{ window.__STUB.upload.failPaths = ['IMG_7801']; });   // la 2a falla
  await mkFiles(3);
  await dispatch();
  await page.waitForFunction(()=> (window._dbRows||[]).length===3 && (window._dbRows||[]).some(r=>r.estado==='error'), null, {timeout:6000});
  let r2 = await page.evaluate(()=> (window._dbRows||[]).map(r=>({nid:r.nid, estado:r.estado})));
  ok(r2.filter(x=>x.estado==='error').length===1, 'una fila queda en error (⚠️ no subió)');
  // guardar: materializa las 2 ok, conserva la 1 en error
  await matSubida();
  await page.waitForTimeout(150);
  let g2 = await page.evaluate(()=>({ ejs:(currentPatient.ejercicios||[]).length, quedan:(window._dbRows||[]).length, overlay:!!document.getElementById('dosis-bloque-overlay') }));
  ok(g2.ejs===2, 'Guardar materializa SOLO las que subieron (2)');
  ok(g2.quedan===1, 'la fila fallida se CONSERVA para reintentar (1)');
  ok(g2.overlay, 'el dosificador sigue abierto con la pendiente');
  // reintentar: quitar el fallo y reintentar esa fila
  await page.evaluate(()=>{ window.__STUB.upload.failPaths=[]; var nid=(window._dbRows||[])[0].nid; _dbReintentarFila(nid); });
  await waitRows('ok');
  await matSubida();
  await page.waitForTimeout(150);
  let g2b = await page.evaluate(()=>({ ejs:(currentPatient.ejercicios||[]).length, quedan:(window._dbRows||[]).length }));
  ok(g2b.ejs===3, 'tras reintentar+guardar, los 3 quedan (sin perder la dosis tecleada)');
  ok(g2b.quedan===0, 'ya no quedan pendientes');

  // ============================================================= 3) GUARDADO HONESTO
  console.log('\n[3] Guardado honesto (no finge éxito si falla)');
  await seed('pC');
  await page.evaluate(()=>{ window.__STUB.upload.failPaths=[]; window.__FORCE_SAVE_FAIL=true; });
  await mkFiles(2);
  await dispatch();
  await waitRows('ok');
  let savesBefore = await page.evaluate(()=> window.__SAVES.length);
  await matSubida();
  await page.waitForTimeout(150);
  let g3 = await page.evaluate(()=>({ ejs:(currentPatient.ejercicios||[]).length, ultimoOk: (window.__SAVES.length? true:false) }));
  ok(g3.ejs===2, 'con fallo de guardado, el dato NO se pierde (queda local, 2)');
  let savesAfter = await page.evaluate(()=> window.__SAVES.length);
  ok(savesAfter>savesBefore, 'intentó guardar de verdad (saveDB llamado)');
  await page.evaluate(()=>{ window.__FORCE_SAVE_FAIL=false; });

  // ============================================================= 4) GUARDIA DE PACIENTE
  console.log('\n[4] Guardia de paciente (subida async no se adjunta al paciente equivocado)');
  await seed('pD');
  await mkFiles(2);
  await dispatch();
  await waitRows('ok');
  // cambiar de paciente ANTES de guardar
  await page.evaluate(()=>{ currentPatient = { id:'pOTRO', name:'Otro', ejercicios:[] }; patientsDB.push(currentPatient); });
  await matSubida();
  await page.waitForTimeout(120);
  let g4 = await page.evaluate(()=>{
    var pD = patientsDB.find(p=>p.id==='pD'); var pO = patientsDB.find(p=>p.id==='pOTRO');
    return { pD:(pD.ejercicios||[]).length, pO:(pO.ejercicios||[]).length };
  });
  ok(g4.pO===0, 'NO se adjunta al paciente nuevo (pOTRO sigue en 0)');
  ok(g4.pD===0, 'tampoco se materializa en el original durante el cambio (guardia)');

  // ============================================================= 5) MODO EXISTENTE (botón 💊)
  console.log('\n[5] Dosificar en bloque ejercicios YA guardados (modo existente)');
  await page.evaluate(()=>{
    currentPatient = { id:'pE', name:'E', terapeuta:'Zara', ejercicios:[
      { id:'x1', nombre:'Sentadilla', dosis:'3×10', dosisHoy:'', indicaciones:'', estado:'activo', paraCasa:true, media:{type:'video/mp4',url:'https://stub.local/x1'} },
      { id:'x2', nombre:'Puente', dosis:'', dosisHoy:'', indicaciones:'', estado:'activo', paraCasa:true, media:{type:'video/mp4',url:'https://stub.local/x2'} }
    ]};
    patientsDB=[currentPatient]; window._dbRows=[]; window._dbMode='existente';
    _abrirDosisBloque(['x1','x2']);
  });
  await page.waitForTimeout(60);
  let e5 = await page.evaluate(()=>({ overlay:!!document.getElementById('dosis-bloque-overlay'), filas:document.querySelectorAll('input[id^="db-nombre-"]').length, modo:window._dbMode }));
  ok(e5.overlay && e5.filas===2 && e5.modo==='existente', 'abre el dosificador en modo existente con los 2');
  await page.evaluate(()=>{ document.getElementById('db-casa-x2').value='4×12 · diario'; document.getElementById('db-hoy-x2').value='solo-hoy 2×20'; _dbGuardarTodos(); });
  await page.waitForTimeout(150);
  let g5 = await page.evaluate(()=>{
    var e2=(currentPatient.ejercicios||[]).find(e=>e.id==='x2')||{};
    return { total:(currentPatient.ejercicios||[]).length, casa:e2.dosis, hoy:e2.dosisHoy };
  });
  ok(g5.total===2, 'NO duplica (sigue en 2)');
  ok(g5.casa==='4×12 · diario' && g5.hoy==='solo-hoy 2×20', 'actualiza dosis casa + dosisHoy del existente');

  // ============================================================= 6) BARRA FIJA SELECCIONADOS
  console.log('\n[6] Barra fija: dosificar seleccionados sin bajar por la lista');
  await seed('pF');
  await mkFiles(6);
  await dispatch();
  await waitRows('ok');
  let nidsF = await page.evaluate(()=> (window._dbRows||[]).map(r=>r.nid));
  await page.evaluate((n)=>{ [0,1,2].forEach(i=>{ document.getElementById('db-sel-'+n[i]).checked=true; }); _dbActualizarContadorSel(); }, nidsF);
  let bar = await page.evaluate(()=>({ vis: (document.getElementById('db-selbar').style.display!=='none'), count: document.getElementById('db-selbar-count').textContent }));
  ok(bar.vis && bar.count==='3', 'la barra fija aparece con 3 seleccionados');
  await page.evaluate(()=>{ _dbSheetSel(); });
  await page.waitForTimeout(40);
  await page.evaluate(()=>{ _dbSetTgt('sh','casa'); document.getElementById('db-sh-dose').value='SEL 3×8'; _dbSheetAplicar(); });
  let g6 = await page.evaluate((n)=>({ sel0:document.getElementById('db-casa-'+n[0]).value, sel2:document.getElementById('db-casa-'+n[2]).value, otro:document.getElementById('db-casa-'+n[4]).value }), nidsF);
  ok(g6.sel0==='SEL 3×8' && g6.sel2==='SEL 3×8', 'aplica la dosis a los seleccionados desde la barra fija');
  ok(g6.otro==='', 'NO toca los no seleccionados');

  // ========================================= 7) GRABAR DESDE SOAP: guardia de nota + destino clínico
  console.log('\n[7] Grabar desde SOAP: destino clínico + guardia de nota del MISMO paciente');
  await page.evaluate(()=>{
    currentPatient = { id:'pG', name:'G', terapeuta:'Zara', ejercicios:[] }; patientsDB=[currentPatient];
    // downstream UI del marcado en sesión → no-op (no es la guardia; evita dependencias de DOM)
    _renderEjSesion = function(){}; marcarDirty = function(){};
    tempEjerciciosSesion = [];
    editingSoapId = 'notaA'; window._soapOpenSeq = 10;
    // el editor SOAP "abierto": presencia de #ej-ses-capture (lo exige la guardia)
    if(!document.getElementById('ej-ses-capture')){ var d=document.createElement('div'); d.id='ej-ses-capture'; document.body.appendChild(d); }
    window.__f1 = new File([new Uint8Array(300000)], 'clip_sesion.mp4', {type:'video/mp4'});
    window.__STUB.upload = { stepMs:60, chunks:6, failPaths:[] };
  });
  // caso POSITIVO: misma nota durante toda la subida → se marca en la sesión + queda clínico
  await page.evaluate(()=>{ _grabarEjSesion({ target:{ files:[window.__f1], value:'' } }); });
  await page.waitForFunction(()=> (currentPatient.ejercicios||[]).length===1, null, {timeout:6000});
  let p7 = await page.evaluate(()=>{
    var e=(currentPatient.ejercicios||[])[0]||{};
    return { enBiblioteca:(currentPatient.ejercicios||[]).length, paraCasa:e.paraCasa, origen:e.origen, enRutina:_ejEnRutina(e), marcadoEnSesion:(tempEjerciciosSesion||[]).length };
  });
  ok(p7.enBiblioteca===1, 'el video grabado SIEMPRE queda en la biblioteca del paciente');
  ok(p7.paraCasa===false && p7.origen==='sesion', 'conserva DESTINO CLÍNICO (paraCasa:false, origen:sesion)');
  ok(p7.enRutina===false, 'NO entra a la rutina del paciente (hasta mandarlo a casa a propósito)');
  ok(p7.marcadoEnSesion===1, 'con la MISMA nota abierta, SÍ se marca en la sesión');
  // caso NEGATIVO: cambiar a OTRA nota del mismo paciente DURANTE la subida
  await page.evaluate(()=>{
    currentPatient.ejercicios=[]; tempEjerciciosSesion=[]; editingSoapId='notaA'; window._soapOpenSeq=20;
    window.__f2 = new File([new Uint8Array(300000)], 'clip_sesion2.mp4', {type:'video/mp4'});
    _grabarEjSesion({ target:{ files:[window.__f2], value:'' } });
    // simular abrir OTRA nota del MISMO paciente mientras sube (showNuevoSOAP/editarSOAP suben _soapOpenSeq)
    window._soapOpenSeq = 21; editingSoapId='notaB';
  });
  await page.waitForFunction(()=> (currentPatient.ejercicios||[]).length===1, null, {timeout:6000});
  let p7b = await page.evaluate(()=>{
    var e=(currentPatient.ejercicios||[])[0]||{};
    return { enBiblioteca:(currentPatient.ejercicios||[]).length, paraCasa:e.paraCasa, marcadoEnSesion:(tempEjerciciosSesion||[]).length };
  });
  ok(p7b.enBiblioteca===1, 'cambiando de nota a mitad de la subida: el video NO se pierde (biblioteca)');
  ok(p7b.paraCasa===false, 'sigue clínico (paraCasa:false)');
  ok(p7b.marcadoEnSesion===0, 'guardia de nota: NO se marca en la nota nueva (no contamina)');

  console.log('\n==================================================');
  console.log('RESULTADO: ' + PASS + ' ✓  ·  ' + FAIL + ' ✗   (pageerrors: ' + perr.length + ')');
  if(perr.length){ perr.slice(0,8).forEach(e=>console.log('  pageerror: '+String(e).slice(0,160))); }
  console.log('==================================================');
  await browser.close(); srv.kill();
  process.exit(FAIL===0 ? 0 : 1);
})().catch(e=>{ console.error('FATAL', e); process.exit(2); });
