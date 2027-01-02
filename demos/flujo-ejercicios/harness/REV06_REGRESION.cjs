// REV06 — REGRESIÓN ROBUSTA del flujo de ejercicios contra las funciones REALES de index.html (stub de
// Firebase, IndexedDB real). Cubre, con esperas tolerantes al contenedor (poll hasta 'ok'), lo mismo que
// los recorridos REV03/04/05 + los fixes REV06: materialización de N, dos dosis independientes, exclusión
// de "solo clínica" de la rutina, guardado parcial + reintento conservando lo tecleado, idempotencia (sin
// duplicados), atajos de dosis por fila, autoguardado incremental, y pausar/descartar. NO modifica las
// suites committeadas (que quedan byte-idénticas a producción).
//   node demos/flujo-ejercicios/harness/REV06_REGRESION.cjs
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs=require('fs'),path=require('path');
const REPO='/home/user/Clinica-Fisio';
const STUB=fs.readFileSync(path.join(REPO,'demos/flujo-ejercicios/harness/stub_firebase.js'),'utf8');
const PORT=8090;
let PASS=0,FAIL=0;
function ok(c,m){ if(c){PASS++;console.log('  ✓ '+m);} else {FAIL++;console.log('  ✗ '+m);} }

(async()=>{
  const srv=spawn('python3',['-m','http.server',String(PORT)],{cwd:REPO,stdio:'ignore'});
  await new Promise(r=>setTimeout(r,900));
  const b=await chromium.launch({args:['--no-sandbox']}); const ctx=await b.newContext(); const p=await ctx.newPage();
  const perr=[]; p.on('pageerror',e=>perr.push(e.message));
  await p.route(/gstatic\.com\/firebasejs/,r=>r.abort()); await p.route(/\/sw\.js(\?|$)/,r=>r.abort());
  await p.addInitScript(STUB);
  await p.addInitScript(()=>{ window.__STUB={upload:{stepMs:30,chunks:4,failPaths:[]}}; });
  await p.goto(`http://localhost:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:20000});
  await p.waitForTimeout(1500);
  await p.evaluate(()=>{
    window.__T=[]; try{ showToast=function(m,t){ window.__T.push({m:String(m||''),t:t||''}); }; }catch(_){}
    window.__SAVES=[]; saveDB=async function(k,v,o){ window.__SAVES.push({k,camposHist:o&&o.camposHist}); if(window.__FORCE_SAVE_FAIL) return {ok:false}; return {ok:true,guardados:(v||[]).length}; };
    currentUser={role:'terapeuta',name:'Zara'};
    currentPatient={id:'pA',name:'Paciente A',terapeuta:'Zara',ejercicios:[]}; patientsDB=[currentPatient];
    window._exMaxConc=2;
  });
  // poll hasta que N filas (de _dbRows) lleguen a 'ok' (robusto al contenedor)
  async function waitOkAll(timeout=15000){
    const t0=Date.now();
    while(Date.now()-t0<timeout){
      const done=await p.evaluate(()=>{ var r=(window._dbRows||[]); return r.length>0 && r.every(function(x){return x.estado==='ok'||x.estado==='error'||x.estado==='cancelado';}); });
      if(done) return true; await p.waitForTimeout(150);
    }
    return false;
  }
  async function capturar(nv,nf){
    await p.evaluate(({nv,nf})=>{ var files=[]; for(var i=0;i<nv;i++) files.push(new File([new Blob([new Uint8Array(2500)])],'vid'+i+'.mp4',{type:'video/mp4'})); for(var j=0;j<nf;j++) files.push(new File([new Blob([new Uint8Array(1800)])],'foto'+j+'.jpg',{type:'image/jpeg'})); window.__cap=_subirVariosEjercicios({target:{files:files,value:'x'}}); }, {nv,nf});
    await p.waitForTimeout(400);
  }

  // ───────────────────────────── 1) MATERIALIZACIÓN + 2 DOSIS + SOLO CLÍNICA ─────────────────────────────
  console.log('\n[1] Captura 5 (3 vid + 2 foto) → dosificar (2 dosis + 1 solo-clínica) → materializa todo');
  await capturar(3,2);
  ok(await waitOkAll(), 'las 5 subidas llegan a estado terminal (ok)');
  await p.evaluate(()=>{
    var ids=(window._dbIds||[]);
    ids.forEach(function(id,i){
      var c=document.getElementById('db-casa-'+id); if(c) c.value='CASA-'+i;
      var h=document.getElementById('db-hoy-'+id); if(h) h.value='HOY-'+i;
    });
    // la última → solo clínica
    _dbDestino(ids[ids.length-1],'clinica');
  });
  await p.evaluate(()=>{ window._exFinalizando=false; return _dbGuardarSubida(); });
  await p.waitForTimeout(400);
  const r1=await p.evaluate(()=>{
    var ej=currentPatient.ejercicios||[];
    var porRutina=ej.filter(function(e){ return (e.estado==='activo'||!e.estado) && e.paraCasa!==false; });
    return { n:ej.length,
      dosOk:ej.every(function(e){ return /^CASA-/.test(e.dosis||'') && /^HOY-/.test(e.dosisHoy||''); }),
      indep:ej.every(function(e){ return e.dosis!==e.dosisHoy; }),
      clinica:ej.filter(function(e){return e.paraCasa===false;}).length,
      rutina:porRutina.length,
      save:(window.__SAVES[window.__SAVES.length-1]||{}).camposHist };
  });
  ok(r1.n===5, 'se materializan los 5 ejercicios: '+r1.n);
  ok(r1.dosOk, 'cada ejercicio conserva su dosis CASA y su dosis HOY');
  ok(r1.indep, 'las dos dosis (casa/hoy) son independientes por ejercicio');
  ok(r1.clinica===1, 'el ejercicio marcado "solo clínica" queda paraCasa:false: '+r1.clinica);
  ok(r1.rutina===4, 'la rutina del paciente excluye el de solo clínica (4 de 5): '+r1.rutina);
  ok(JSON.stringify(r1.save)===JSON.stringify(['ejercicios']), 'guarda por la ruta normal con camposHist:[ejercicios]');

  // sin verde prematuro (H7): el ✅ verde sólo tras ACK
  const t1=await p.evaluate(()=>window.__T.map(function(x){return {m:x.m.slice(0,34),t:x.t};}));
  const idxNeutro=t1.findIndex(x=>/respald|sincroniz/i.test(x.m)&&x.t!=='success');
  const idxVerde=t1.findIndex(x=>x.t==='success'&&/sincronizad\w* en el expediente/i.test(x.m));
  ok(idxNeutro>=0 && idxVerde>idxNeutro, 'estado neutro antes del ACK y ✅ verde sólo después (sin verde prematuro)');

  // ───────────────────────────── 2) IDEMPOTENCIA (sin duplicados) ─────────────────────────────
  console.log('\n[2] Re-guardar no duplica (idempotente por id)');
  await p.evaluate(()=>{
    // reabrir modo subida con las MISMAS filas (simula reintento de guardado)
    window._dbMode='subida';
    window._dbRows=(currentPatient.ejercicios||[]).map(function(e){ return { nid:e.id, opId:e.id, nombre:e.nombre, estado:'ok', media:e.media, dCasa:e.dosis, dHoy:e.dosisHoy, indic:e.indicaciones, destino:(e.paraCasa===false?'clinica':'casa'), ter:'Zara', pid:'pA', idx:0 }; });
    window._dbIds=window._dbRows.map(function(r){return r.nid;});
    return _dbGuardarSubida();
  });
  await p.waitForTimeout(300);
  const r2=await p.evaluate(()=>({ n:(currentPatient.ejercicios||[]).length }));
  ok(r2.n===5, 're-materializar las mismas 5 NO duplica (sigue en 5): '+r2.n);

  // ───────────────────────────── 3) GUARDADO PARCIAL + REINTENTO (nada se pierde) ─────────────────────────────
  console.log('\n[3] 1 de 3 falla → guardar parcial → reintentar → todo presente, lo tecleado se conserva');
  await p.evaluate(()=>{ currentPatient.ejercicios=[]; window._dbRows=[]; window._dbMode='existente'; window.__T=[]; });
  await p.evaluate(()=>{ window.__STUB.upload.failPaths=['vid1']; });   // la 2a (vid1) falla
  await capturar(3,0);
  await p.waitForTimeout(3500);   // deja subir/ fallar
  await p.evaluate(()=>{ var ids=(window._dbIds||[]); ids.forEach(function(id,i){ var c=document.getElementById('db-casa-'+id); if(c) c.value='D'+i; }); });
  const r3a=await p.evaluate(()=>{ return _dbGuardarSubida().then(function(){ return { mat:(currentPatient.ejercicios||[]).length, rows:(window._dbRows||[]).length, falladaDosis:((window._dbRows||[])[0]||{}).dCasa, estados:(window._dbRows||[]).map(function(r){return r.estado;}) }; }); });
  ok(r3a.mat===2, 'guardado parcial: materializa las 2 que subieron: '+r3a.mat);
  ok(r3a.rows===1, 'queda 1 fila pendiente (la fallida) en el dosificador: '+r3a.rows);
  ok(/^D/.test(r3a.falladaDosis||''), 'la fila fallida CONSERVA su dosis tecleada: '+r3a.falladaDosis);
  // reintento OK
  await p.evaluate(()=>{ window.__STUB.upload.failPaths=[]; var nid=(window._dbRows||[])[0].nid; _dbReintentarFila(nid); });
  await p.waitForTimeout(3500);
  const r3b=await p.evaluate(()=>{ return _dbGuardarSubida().then(function(){ return { mat:(currentPatient.ejercicios||[]).length, dosis3:(currentPatient.ejercicios||[]).map(function(e){return e.dosis;}) }; }); });
  ok(r3b.mat===3, 'tras reintento + guardar: los 3 ejercicios están (nada se perdió): '+r3b.mat);
  ok(r3b.dosis3.every(function(d){return /^D/.test(d||'');}), 'los 3 conservan su dosis tecleada: '+r3b.dosis3.join(','));

  // ───────────────────────────── 4) ATAJOS POR FILA + AUTOGUARDADO ─────────────────────────────
  console.log('\n[4] Atajos de dosis por fila + autoguardado incremental al journal');
  const r4=await p.evaluate(async ()=>{
    currentPatient.ejercicios=[]; window.__T=[];
    window._dbMode='subida';
    var nid='x4_'+Date.now();
    window._dbRows=[{ nid:nid, opId:nid, nombre:'EX', estado:'ok', media:{url:'u',type:'video/mp4',name:'x.mp4'}, dCasa:'', dHoy:'', indic:'', destino:'casa', ter:'Zara', pid:'pA', idx:0 }];
    window._dbIds=[nid];
    _abrirDosisBloque(null,{modo:'subida'});
    // atajo por fila: escribe en db-casa-<nid>
    window._dbPonerVol('3×12','db-casa-'+nid); window._dbPonerFrec('diario','db-casa-'+nid);
    var casaVal=document.getElementById('db-casa-'+nid).value;
    // autoguardado incremental → journal
    _exAutoguardarFila(nid);
    await new Promise(r=>setTimeout(r,800));
    var pend=await _exJournalPend('pA');
    var jr=pend.find(function(x){ return x.meta && x.meta.nid===nid; });
    try{ _dbCerrar(true); }catch(_){}
    return { casaVal:casaVal, journalCasa:(jr&&jr.meta&&jr.meta.dCasa)||null };
  });
  ok(r4.casaVal==='3×12 · diario', 'el atajo por fila escribe en la dosis de casa de ESA fila: '+r4.casaVal);
  ok(r4.journalCasa==='3×12 · diario', 'el autoguardado incremental deja la dosis en el journal durable: '+r4.journalCasa);

  // ───────────────────────────── 5) PAUSAR vs DESCARTAR ─────────────────────────────
  console.log('\n[5] Pausar (conserva) vs Descartar (borra respaldo)');
  const r5=await p.evaluate(async ()=>{
    window._dbMode='subida';
    var a='pz_'+Date.now(), d='dz_'+Date.now();
    window._dbRows=[
      { nid:a, opId:a, nombre:'Pausa', estado:'subiendo', file:new File([new Blob([new Uint8Array(500)])],'p.mp4',{type:'video/mp4'}), media:null, dCasa:'3×12', dHoy:'', indic:'', destino:'casa', ter:'Zara', pid:'pA', idx:0 },
      { nid:d, opId:d, nombre:'Desc', estado:'encolado', file:new File([new Blob([new Uint8Array(500)])],'d.mp4',{type:'video/mp4'}), media:null, dCasa:'', dHoy:'', indic:'', destino:'casa', ter:'Zara', pid:'pA', idx:1 }
    ];
    window._dbIds=[a,d];
    try{ _exJournalPut(window._dbRows[0]); _exJournalPut(window._dbRows[1]); }catch(_){}
    await new Promise(r=>setTimeout(r,200));
    _exPausarFila(a);
    await new Promise(r=>setTimeout(r,200));
    var pausada=(window._dbRows.find(function(x){return x.nid===a;})||{}).estado;
    var jPaus=(await _exJournalPend('pA')).some(function(x){return x.meta&&x.meta.nid===a;});
    // descartar (sin confirm: se invoca el terminal directo, como hace la UI tras confirmar)
    _exCancelarFila(d);
    await new Promise(r=>setTimeout(r,200));
    var descEstado=(window._dbRows.find(function(x){return x.nid===d;})||{}).estado;
    var jDesc=(await _exJournalPend('pA')).some(function(x){return x.meta&&x.meta.nid===d;});
    return { pausada:pausada, jPaus:jPaus, descEstado:descEstado, jDesc:jDesc };
  });
  ok(r5.pausada==='pausado' && r5.jPaus===true, 'Pausar deja la fila "pausado" y CONSERVA su respaldo en el journal (reanudable)');
  ok(r5.descEstado==='cancelado' && r5.jDesc===false, 'Descartar marca terminal y BORRA el respaldo del journal (irreversible)');

  console.log('\n[pageerrors] '+(perr.length?perr.slice(0,4).join(' | '):'ninguno'));
  console.log('\n========== REV06 REGRESIÓN — '+PASS+' OK · '+FAIL+' FAIL ==========');
  await b.close(); srv.kill();
  process.exit(FAIL>0?1:0);
})().catch(e=>{ console.error(e); process.exit(2); });
