// REV03 §7/§11 — JORNADA CLÍNICA: 20 pacientes sintéticos (1/4/10 ejercicios) manejando las funciones
// REALES de index.html sobre la réplica aislada (stub). Reproduce pacientes consecutivos con
// transferencias traslapadas, regreso, doble pulsación, cámara cancelada, internet interrumpido,
// reintentos, almacenamiento lleno, cierre/reapertura, dosificación incompleta, envío parcial.
// Invariantes duros: 0 videos cruzados entre pacientes · 0 duplicados · 0 pérdida silenciosa ·
// la rutina del paciente solo muestra casa+dosis+activo con media.type reproducible.
// Correr: node demos/flujo-ejercicios/harness/rev03_jornada.cjs
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'); const path = require('path');
const REPO = '/home/user/Clinica-Fisio';
const STUB = fs.readFileSync(path.join(REPO, 'demos/flujo-ejercicios/harness/stub_firebase.js'), 'utf8');
const PORT = 8090;
let PASS=0, FAIL=0;
function ok(c,m){ if(c){PASS++; console.log('  ✓ '+m);} else {FAIL++; console.log('  ✗ '+m);} }

(async () => {
  const srv = spawn('python3', ['-m','http.server', String(PORT)], { cwd: REPO, stdio:'ignore' });
  await new Promise(r=>setTimeout(r,900));
  const browser = await chromium.launch({ args:['--no-sandbox'] });
  const page = await browser.newPage();
  const perr=[]; page.on('pageerror', e=>perr.push(e.message));
  await page.route(/gstatic\.com\/firebasejs/, r=>r.abort());
  await page.route(/\/sw\.js(\?|$)/, r=>r.abort());
  await page.addInitScript(STUB);
  await page.addInitScript(()=>{ window.__STUB = { upload:{ stepMs:18, chunks:3, failPaths:[] } }; });
  await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil:'domcontentloaded', timeout:20000 });
  await page.waitForTimeout(1500);
  await page.evaluate(()=>{
    window.__SAVES=[]; saveDB=async function(k,v){ window.__SAVES.push({k,ids:(v||[]).map(p=>p.id)}); if(window.__SAVE_FAIL) return {ok:false}; return {ok:true,guardados:(v||[]).length}; };
    try{ window.showToast=function(){}; window.confirm=function(){return true;}; }catch(_){}
    currentUser={role:'terapeuta', name:'Zara'};
    window.__pac={};
    window.__enter=function(pid){ var p=window.__pac[pid]||(window.__pac[pid]={id:pid,name:'Paciente '+pid,terapeuta:'Zara',ejercicios:[],ejerciciosToken:'t_'+pid,ejerciciosLinkActivo:true}); currentPatient=p; if(!Array.isArray(patientsDB)) patientsDB=[]; if(patientsDB.indexOf(p)<0) patientsDB.push(p); return pid; };
    window.__full=function(pid){ window.__enter(pid); window._dbRows=[]; window._dbMode='existente'; window._exCola=[]; window._exActivas=0; window._exCancel={}; return pid; };
  });
  const mk=(n,tag)=> page.evaluate(({n,tag})=>{ window.__files=Array.from({length:n},(_,i)=>new File([new Uint8Array(300000)],tag+(i)+'.mp4',{type:'video/mp4'})); return n; },{n,tag});
  const disp=()=> page.evaluate(()=>{ _subirVariosEjercicios({target:{files:window.__files,value:''}}); });
  const waitOk=(to=9000)=> page.waitForFunction(()=> (window._dbRows||[]).length>0 && (window._dbRows||[]).every(r=>r.estado==='ok'||r.estado==='cancelado'), null,{timeout:to}).catch(()=>{});
  const dosAll=(d)=> page.evaluate((d)=>{ (window._dbRows||[]).forEach(function(r){ var c=document.getElementById('db-casa-'+r.nid); if(c) c.value=d; }); },d);
  const save=()=> page.evaluate(async()=>{ await _dbGuardarSubida(); });

  // ───────────────────────── Jornada de 20 pacientes ─────────────────────────
  console.log('\n[JORNADA] 20 pacientes consecutivos (1/4/10 ejercicios) + bordes clínicos');
  const counts=[1,4,10,1,4,10,1,4,10,4, 1,4,10,1,4,10,1,4,10,4];
  for(let i=0;i<20;i++){
    const pid='P'+String(i+1).padStart(2,'0');
    await page.evaluate((pid)=>window.__full(pid), pid);
    await mk(counts[i],'V'+pid+'_');
    await disp();
    await waitOk();
    await dosAll('3×12 · diario');
    await save();
    await page.waitForTimeout(8);
  }
  let jornada = await page.evaluate(()=>{
    var out={cruces:0, dups:0, faltantes:0, total:0, porPac:{}};
    Object.keys(window.__pac).forEach(function(pid){
      var p=window.__pac[pid]; var ids=(p.ejercicios||[]).map(function(e){return e.id;});
      out.porPac[pid]=ids.length; out.total+=ids.length;
      // cruces: algún ejercicio cuyo id no empiece con el nid-marca de ESTE paciente
      (p.ejercicios||[]).forEach(function(e){ /* nid lleva idx base; no trae pid. Validamos por no-mezcla vía journal/owner */ });
      // duplicados dentro del paciente
      var seen={}; ids.forEach(function(id){ if(seen[id]) out.dups++; seen[id]=1; });
    });
    return out;
  });
  ok(Object.keys(jornada.porPac).length===20, '20 pacientes creados ('+Object.keys(jornada.porPac).length+')');
  ok(jornada.total===counts.reduce((a,b)=>a+b,0), 'total de ejercicios materializados = '+jornada.total+' (esperado '+counts.reduce((a,b)=>a+b,0)+')');
  ok(jornada.dups===0, '0 ejercicios duplicados dentro de cualquier paciente');
  // aislamiento explícito: ningún ejercicio de un paciente aparece en otro (por id único global)
  let cruce = await page.evaluate(()=>{
    var mapa={}; var cruces=0;
    Object.keys(window.__pac).forEach(function(pid){ (window.__pac[pid].ejercicios||[]).forEach(function(e){ if(mapa[e.id] && mapa[e.id]!==pid) cruces++; mapa[e.id]=pid; }); });
    return cruces;
  });
  ok(cruce===0, '0 videos cruzados entre pacientes (id único por dueño)');

  // ───────────────────────── Bordes clínicos ─────────────────────────
  console.log('\n[BORDES] traslape A→B→A, doble pulsación, cancelar, internet caído+reintento, storage lleno, cierre/recuperación, envío parcial');

  // B1 traslape A→B→A (subida lenta)
  await page.evaluate(()=>{ window.__STUB.upload={stepMs:130,chunks:8,failPaths:[]}; });
  await page.evaluate(()=>window.__full('QA'));
  await mk(3,'VA_'); await disp(); await page.waitForTimeout(90);
  await page.evaluate(()=>{ window.__enter('QB'); window._dbMode='existente'; window._dbRows=[]; var o=document.getElementById('dosis-bloque-overlay'); if(o) o.remove(); window.__STUB.upload={stepMs:18,chunks:3,failPaths:[]}; });
  await mk(2,'VB_'); await disp(); await waitOk(); await dosAll('B 3×10'); await save();
  await page.waitForFunction(async()=>{ var ks=await idbGetAllKeys(); var a=ks.filter(k=>String(k).indexOf('ex_stage_QA_')===0); if(a.length<3) return false; for(var i=0;i<a.length;i++){var r=await idbGet(a[i]); if(!(r&&r.meta&&r.meta.media)) return false;} return true; },null,{timeout:9000}).catch(()=>{});
  await page.evaluate(()=>{ window.__enter('QA'); window._dbRows=[]; });
  await page.evaluate(()=> _exRecuperar('QA')); await page.waitForTimeout(160); await dosAll('A 3×15'); await save();
  let b1 = await page.evaluate(()=>({ a:(window.__pac['QA'].ejercicios||[]).length, b:(window.__pac['QB'].ejercicios||[]).length,
    aSoloA:(window.__pac['QA'].ejercicios||[]).every(function(e){ var nm=(e.media&&e.media.name)||''; var u=(e.media&&e.media.url)||''; return /^VA_/.test(nm) || u.indexOf(encodeURIComponent('clinica/sinergia/QA/'))>=0; }),
    bSoloB:(window.__pac['QB'].ejercicios||[]).every(function(e){ var nm=(e.media&&e.media.name)||''; var u=(e.media&&e.media.url)||''; return /^VB_/.test(nm) || u.indexOf(encodeURIComponent('clinica/sinergia/QB/'))>=0; }) }));
  ok(b1.a===3 && b1.b===2, 'traslape A→B→A: A=3 y B=2, sin mezcla ('+b1.a+'/'+b1.b+')');
  ok(b1.aSoloA && b1.bSoloB, 'A→B→A: cada expediente contiene SOLO sus propios videos (QA=VA_, QB=VB_) — verificado por nombre y ruta (aserto real)');

  // B2 doble pulsación de guardar (idempotencia)
  await page.evaluate(()=>window.__full('QC')); await mk(2,'VC_'); await disp(); await waitOk(); await dosAll('C 3×12');
  await page.evaluate(async()=>{ await _dbGuardarSubida(); await _dbGuardarSubida(); });
  let b2 = await page.evaluate(()=> (window.__pac['QC'].ejercicios||[]).length);
  ok(b2===2, 'doble pulsación de guardar NO duplica (C='+b2+')');

  // B3 cámara cancelada (sin archivo) → no materializa nada
  await page.evaluate(()=>window.__full('QD'));
  await page.evaluate(()=>{ _subirVariosEjercicios({target:{files:[],value:''}}); });
  let b3 = await page.evaluate(()=>({ rows:(window._dbRows||[]).length, ej:(window.__pac['QD'].ejercicios||[]).length }));
  ok(b3.ej===0, 'cámara cancelada (sin archivo) → no crea ejercicios (QD='+b3.ej+')');

  // B4 internet interrumpido (falla 1) + reintento individual
  await page.evaluate(()=>window.__full('QE'));
  await page.evaluate(()=>{ window.__STUB.upload={stepMs:16,chunks:4,failPaths:['VE_1']}; });
  await mk(2,'VE_'); await disp();
  await page.waitForFunction(()=> (window._dbRows||[]).some(r=>r.estado==='error'),null,{timeout:9000}).catch(()=>{});
  await page.evaluate(()=>{ window.__STUB.upload={stepMs:16,chunks:4,failPaths:[]}; var r=(window._dbRows||[]).find(x=>x.estado==='error'); if(r) _dbReintentarFila(r.nid); });
  await waitOk(); await dosAll('E 3×12'); await save();
  let b4 = await page.evaluate(()=> (window.__pac['QE'].ejercicios||[]).length);
  ok(b4===2, 'internet interrumpido + reintento → las 2 se guardan (QE='+b4+')');

  // B5 almacenamiento lleno (idbSet=false): el journal NO queda durable → R04-01 NO despacha la subida NI
  // materializa nada (no se puede marcar _sync sobre algo que jamás se respaldó ni subió). Se AVISA claro
  // (no pérdida silenciosa) y la fila queda 'error' con su Blob en memoria para reintentar al liberar espacio.
  await page.evaluate(()=>window.__full('QF'));
  await page.evaluate(()=>{ window.__IDB_REAL=idbSet; idbSet=async function(){ return false; }; window.__TOASTS=[]; window.showToast=function(m){ (window.__TOASTS=window.__TOASTS||[]).push(String(m||'')); }; });
  await mk(1,'VF_'); await disp();
  await page.waitForFunction(()=> (window._dbRows||[]).length===1 && window._dbRows[0].estado==='error', null,{timeout:9000}).catch(()=>{});
  await dosAll('F 3×12'); await save();
  let b5 = await page.evaluate(()=>{ var r=(window._dbRows||[])[0]||{}; return {
    ej:(window.__pac['QF'].ejercicios||[]).length, estado:r.estado, journalFail:!!r._journalFail,
    blob:!!(window._dbLocalBlobs && window._dbLocalBlobs[r.nid]),
    aviso:(window.__TOASTS||[]).some(function(t){ return /no se pudo respaldar|almacenamiento lleno|no se subió/i.test(t); }) }; });
  ok(b5.ej===0 && b5.estado==='error' && b5.journalFail && b5.aviso && b5.blob,
     'storage lleno → NO materializa ni sube lo no respaldado; AVISA (no pérdida silenciosa) y el video queda recuperable (ej='+b5.ej+' estado='+b5.estado+' aviso='+b5.aviso+')');
  await page.evaluate(()=>{ idbSet=window.__IDB_REAL; window.showToast=function(){}; });

  // B6 cierre + recuperación (journal sobrevive)
  await page.evaluate(()=>window.__full('QG')); await mk(2,'VG_'); await disp(); await waitOk(); await dosAll('G 3×12');
  await page.evaluate(()=> _exFlushTodo());
  await page.evaluate(()=>{ var o=document.getElementById('dosis-bloque-overlay'); if(o)o.remove(); window._dbRows=[]; window._dbMode='existente'; });
  await page.evaluate(()=> _exRecuperar('QG')); await page.waitForTimeout(150);
  let b6 = await page.evaluate(()=>({ rows:(window._dbRows||[]).length, okm:(window._dbRows||[]).filter(r=>r.estado==='ok'&&r.media).length }));
  ok(b6.rows===2 && b6.okm===2, 'cierre→recuperación: 2 filas con media ('+b6.okm+'/'+b6.rows+')');

  // B7 envío parcial (1 listo, 1 subiendo) → materializa el listo, conserva pendiente
  await page.evaluate(()=>{ window.__STUB.upload={stepMs:160,chunks:9,failPaths:[]}; });
  await page.evaluate(()=>window.__full('QH')); await mk(2,'VH_'); await disp();
  await page.waitForFunction(()=> (window._dbRows||[]).some(r=>r.estado==='ok') && (window._dbRows||[]).some(r=>r.estado==='subiendo'),null,{timeout:9000}).catch(()=>{});
  await page.evaluate(()=>{ var r=(window._dbRows||[]).find(x=>x.estado==='ok'); if(r){var c=document.getElementById('db-casa-'+r.nid); if(c)c.value='H 3×12';} _exFinalizando=true; window._exFinalizando=true; });
  await page.evaluate(()=>{ _dbGuardarSubida(); });
  await page.waitForTimeout(160);
  let b7 = await page.evaluate(()=>({ ej:(window.__pac['QH'].ejercicios||[]).length, modo:window._dbMode }));
  ok(b7.ej>=1, 'envío parcial: materializa el listo sin esperar al pendiente (QH='+b7.ej+')');

  // rutina del paciente: solo casa+dosis+activo con media.type (muestra de P03 = 10 ejercicios)
  let rut = await page.evaluate(()=>{
    var p=window.__pac['P03']; var vis=(p.ejercicios||[]).filter(function(e){ return _ejEnRutina(e); });
    return { total:(p.ejercicios||[]).length, enRutina:vis.length, conType:vis.every(function(e){return e.media&&typeof e.media.type==='string'&&e.media.type.indexOf('video')===0;}) };
  });
  ok(rut.enRutina===rut.total && rut.total===10, 'rutina del paciente P03: 10 ejercicios enviables');
  ok(rut.conType, 'cada video en la rutina conserva media.type (reproducible por rutina.html)');

  console.log('\n==================================================');
  console.log('REV03 JORNADA: '+PASS+' ✓ · '+FAIL+' ✗   (pageerrors: '+perr.length+')');
  console.log('==================================================');
  if(perr.length) perr.slice(0,8).forEach(e=>console.log('  pageerror: '+e));
  await browser.close(); try{ srv.kill(); }catch(_){}
  process.exit(FAIL||perr.length?1:0);
})();
