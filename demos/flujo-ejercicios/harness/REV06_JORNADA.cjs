// REV06 §7 — JORNADA SIMULADA de 20 pacientes consecutivos × 5 ejercicios, contra las funciones REALES de
// index.html (stub de Firebase, IndexedDB real; subida SIMULADA). Por paciente: capturar 5 (mezcla video/
// foto), dosis grupal + 1 excepción individual + 1 "solo clínica", materializar y enviar. Con cortes de
// conexión (paciente 7), y cancelar+reintentar (paciente 12). Verifica al final: cada paciente tiene EXACTA-
// mente sus 5, 0 pérdidas, 0 duplicados, 0 cruces entre pacientes. + §6 benchmark de concurrencia 1/2/3.
//   node demos/flujo-ejercicios/harness/REV06_JORNADA.cjs
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs=require('fs'),path=require('path');
const REPO='/home/user/Clinica-Fisio';
const STUB=fs.readFileSync(path.join(REPO,'demos/flujo-ejercicios/harness/stub_firebase.js'),'utf8');
const PORT=8089;
let PASS=0,FAIL=0;
function ok(c,m){ if(c){PASS++;console.log('  ✓ '+m);} else {FAIL++;console.log('  ✗ '+m);} }

(async()=>{
  const srv=spawn('python3',['-m','http.server',String(PORT)],{cwd:REPO,stdio:'ignore'});
  await new Promise(r=>setTimeout(r,900));
  const b=await chromium.launch({args:['--no-sandbox']}); const ctx=await b.newContext(); const p=await ctx.newPage();
  const perr=[]; p.on('pageerror',e=>perr.push(e.message));
  await p.route(/gstatic\.com\/firebasejs/,r=>r.abort()); await p.route(/\/sw\.js(\?|$)/,r=>r.abort());
  await p.addInitScript(STUB);
  await p.addInitScript(()=>{ window.__STUB={upload:{stepMs:12,chunks:3,failPaths:[]}}; });
  await p.goto(`http://localhost:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:20000});
  await p.waitForTimeout(1500);
  await p.evaluate(()=>{
    try{ showToast=function(){}; }catch(_){}
    window.__DB={};  // id→paciente
    saveDB=async function(k,v,o){ (v||[]).forEach(function(pt){ window.__DB[pt.id]=JSON.parse(JSON.stringify(pt)); }); return {ok:true,guardados:(v||[]).length}; };
    currentUser={role:'terapeuta',name:'Zara'};
    window.__pacientes=[]; for(var i=1;i<=20;i++){ window.__pacientes.push({id:'p'+String(i).padStart(2,'0'),name:'Pac '+i,terapeuta:'Zara',ejercicios:[]}); }
    patientsDB=window.__pacientes.slice();
    window._exMaxConc=2;
  });
  async function waitOkAll(timeout=15000){ const t0=Date.now(); while(Date.now()-t0<timeout){ const d=await p.evaluate(()=>{ var r=(window._dbRows||[]); return r.length>0 && r.every(function(x){return x.estado==='ok'||x.estado==='error'||x.estado==='cancelado';}); }); if(d) return true; await p.waitForTimeout(120);} return false; }

  console.log('\n[§7] Jornada de 20 pacientes × 5 ejercicios');
  for(let i=0;i<20;i++){
    const pid='p'+String(i+1).padStart(2,'0');
    await p.evaluate((pid)=>{ currentPatient=window.__pacientes.find(function(x){return x.id===pid;}); window._dbRows=[]; window._dbMode='existente'; }, pid);
    // paciente 7 (índice 6): captura OFFLINE → journal → reconecta → reanuda
    const offline=(i===6);
    if(offline) await ctx.setOffline(true);
    await p.evaluate(()=>{ var files=[]; for(var k=0;k<3;k++) files.push(new File([new Blob([new Uint8Array(1500)])],'v'+k+'.mp4',{type:'video/mp4'})); for(var j=0;j<2;j++) files.push(new File([new Blob([new Uint8Array(1200)])],'f'+j+'.jpg',{type:'image/jpeg'})); window.__cap=_subirVariosEjercicios({target:{files:files,value:'x'}}); });
    await p.waitForTimeout(300);
    if(offline){
      const offCount=await p.evaluate(()=>(window._dbRows||[]).filter(function(r){return r.estado==='offline';}).length);
      ok(offCount===5, 'paciente 7: 5 capturas OFFLINE respaldadas y en espera de conexión: '+offCount);
      await ctx.setOffline(false);
      await p.evaluate(()=>{ _exReanudarOffline(); });
      await p.waitForTimeout(300);
    }
    // paciente 12 (índice 11): cancelar 1 y reintentar
    if(i===11){
      await p.waitForTimeout(800);
      await p.evaluate(()=>{ var nid=(window._dbRows||[])[0].nid; _exCancelarFila(nid); });
      await p.waitForTimeout(200);
      await p.evaluate(()=>{ var nid=(window._dbRows||[])[0].nid; _dbReintentarFila(nid); });
    }
    ok(await waitOkAll(20000), 'paciente '+(i+1)+': 5 subidas completan');
    // dosis: grupal a todos + excepción individual en la fila 0 + solo-clínica en la última
    await p.evaluate((i)=>{
      var ids=(window._dbIds||[]);
      var ad=document.getElementById('db-all-dosis'); if(ad) ad.value='3×12';
      window._dbTgt={all:'casa'}; _dbSetTgt('all','casa'); _dbAplicar(false);
      var c0=document.getElementById('db-casa-'+ids[0]); if(c0) c0.value='EXC-'+(i+1);   // excepción individual
      _dbDestino(ids[ids.length-1],'clinica');                                           // solo clínica
    }, i);
    await p.evaluate(()=>{ window._exFinalizando=false; return _dbGuardarSubida(); });
    await p.waitForTimeout(250);
  }

  console.log('\n[§7] Verificación final de la jornada');
  const fin=await p.evaluate(()=>{
    var db=window.__DB; var ids=Object.keys(db);
    var cada5=true, rutina4=true, dupl=0, cruce=0, exc=true;
    var vistos={};
    ids.forEach(function(pid){
      var ej=(db[pid].ejercicios||[]);
      if(ej.length!==5) cada5=false;
      var r=ej.filter(function(e){ return (e.estado==='activo'||!e.estado) && e.paraCasa!==false; });
      if(r.length!==4) rutina4=false;
      // excepción individual presente
      if(!ej.some(function(e){ return /^EXC-/.test(e.dosis||''); })) exc=false;
      // duplicados por id dentro del paciente
      var seen={}; ej.forEach(function(e){ if(seen[e.id]) dupl++; seen[e.id]=1; });
      // cruce: un id de ejercicio que aparezca en DOS pacientes
      ej.forEach(function(e){ if(vistos[e.id] && vistos[e.id]!==pid) cruce++; vistos[e.id]=pid; });
    });
    var conteos={}; ids.forEach(function(pid){ conteos[pid]=(db[pid].ejercicios||[]).length; });
    var malos=ids.filter(function(pid){ return (db[pid].ejercicios||[]).length!==5; }).map(function(pid){ return pid+':'+(db[pid].ejercicios||[]).length; });
    return { nPac:ids.length, cada5:cada5, rutina4:rutina4, dupl:dupl, cruce:cruce, exc:exc, malos:malos };
  });
  console.log('  [diag] pacientes con ≠5:', fin.malos.join(', ')||'ninguno');
  ok(fin.nPac===20, '20 pacientes persistidos: '+fin.nPac);
  ok(fin.cada5===true, 'cada paciente tiene EXACTAMENTE sus 5 ejercicios (0 pérdidas)');
  ok(fin.rutina4===true, 'cada rutina enviable tiene 4 (excluye el "solo clínica")');
  ok(fin.exc===true, 'la excepción de dosis individual se conserva en cada paciente');
  ok(fin.dupl===0, '0 ejercicios duplicados: '+fin.dupl);
  ok(fin.cruce===0, '0 cruces de ejercicios entre pacientes: '+fin.cruce);

  // ───────────────────────── §6 BENCHMARK de CONCURRENCIA (SIMULADO) ─────────────────────────
  console.log('\n[§6] Benchmark de concurrencia 1/2/3 (subida SIMULADA — relativo, NO tiempo de red real)');
  const bench={};
  for(const conc of [1,2,3]){
    const t=await p.evaluate(async (conc)=>{
      window._exMaxConc=conc;
      currentPatient=window.__pacientes[0]; currentPatient.ejercicios=[]; window._dbRows=[]; window._dbMode='existente';
      window.__STUB.upload={stepMs:20,chunks:4,failPaths:[]};
      var files=[]; for(var k=0;k<6;k++) files.push(new File([new Blob([new Uint8Array(2000)])],'b'+k+'.mp4',{type:'video/mp4'}));
      var t0=performance.now();
      _subirVariosEjercicios({target:{files:files,value:'x'}});
      await new Promise(function(res){ var iv=setInterval(function(){ var r=(window._dbRows||[]); if(r.length===6 && r.every(function(x){return x.estado==='ok';})){ clearInterval(iv); res(); } }, 20); });
      return Math.round(performance.now()-t0);
    }, conc);
    bench['conc'+conc]=t;
    console.log('  · concurrencia '+conc+': 6 videos simulados en '+t+' ms');
  }
  ok(bench.conc2<=bench.conc1, 'concurrencia 2 no es más lenta que 1 (paralelismo efectivo): '+bench.conc2+'≤'+bench.conc1+'ms');
  fs.writeFileSync('/tmp/claude-0/s/175082554979/scratchpad/rev06_bench.json', JSON.stringify(bench,null,2));

  console.log('\n[pageerrors] '+(perr.length?perr.slice(0,4).join(' | '):'ninguno'));
  console.log('\n========== REV06 JORNADA+BENCH — '+PASS+' OK · '+FAIL+' FAIL ==========');
  await b.close(); srv.kill();
  process.exit(FAIL>0?1:0);
})().catch(e=>{ console.error(e); process.exit(2); });
