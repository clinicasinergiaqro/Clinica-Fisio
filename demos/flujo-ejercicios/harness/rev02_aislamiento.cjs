// REV02 — AISLAMIENTO entre pacientes con transferencias TRASLAPADAS + recuperación REAL A→B→A +
// fallos SIMULTÁNEOS. Maneja las funciones REALES de index.html sobre la réplica aislada (stub).
//   AI1 Subidas de A en vuelo + cambio a B: el media de A NUNCA se adjunta a B.
//   AI2 Guardar en B materializa SOLO en B (guardia de paciente).
//   AI3 Volver a A y recuperar: sus 3 vuelven con su media ya subido → materializan en A.
//   AI4 Journals por paciente no se mezclan (ex_stage_A_* vs ex_stage_B_*).
//   AI5 Fallos SIMULTÁNEOS: varias filas en error a la vez → reintento de todas → todas ok.
// Correr: node demos/flujo-ejercicios/harness/rev02_aislamiento.cjs
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'); const path = require('path');
const REPO = '/home/user/Clinica-Fisio';
const STUB = fs.readFileSync(path.join(REPO, 'demos/flujo-ejercicios/harness/stub_firebase.js'), 'utf8');
const PORT = 8093;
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
  await page.addInitScript(()=>{ window.__STUB = { upload:{ stepMs:45, chunks:6, failPaths:[] } }; });
  await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil:'domcontentloaded', timeout:20000 });
  await page.waitForTimeout(1500);
  await page.evaluate(()=>{
    window.__SAVES=[]; saveDB=async function(k,v){ window.__SAVES.push({k,ids:(v||[]).map(p=>p.id)}); return {ok:true,guardados:(v||[]).length}; };
    try{ window.showToast=function(){}; window.confirm=function(){return true;}; }catch(_){}
    currentUser={role:'terapeuta', name:'Zara'};
    window.__pac={};
    window.__mkPac=function(pid){ var p={id:pid,name:'Paciente '+pid,terapeuta:'Zara',ejercicios:[],ejerciciosToken:'t_'+pid,ejerciciosLinkActivo:true}; window.__pac[pid]=p; return p; };
    // full seed: reinicia TODO (cola incluida). Úsalo SOLO al empezar un bloque nuevo.
    window.__full=function(pid){ var p=window.__mkPac(pid); currentPatient=p; patientsDB=[p]; window._dbRows=[]; window._dbMode='existente'; window._exCola=[]; window._exActivas=0; window._exCancel={}; return pid; };
    // soft switch: cambia de paciente SIN tocar la cola de subida en vuelo (simula "dejar la pantalla").
    window.__soft=function(pid){ var p=window.__pac[pid]||window.__mkPac(pid); currentPatient=p; if(patientsDB.indexOf(p)<0) patientsDB.push(p);
      // "salir" del dosificador de A: quitar overlay y volver a modo existente, SIN vaciar _exCola ni los
      // blobs (las subidas de A siguen vivas y su journal es durable).
      var o=document.getElementById('dosis-bloque-overlay'); if(o) o.remove(); window._dbMode='existente'; window._dbRows=[]; return pid; };
  });
  const mk=(n,tag)=> page.evaluate(({n,tag})=>{ window.__files=Array.from({length:n},(_,i)=>new File([new Uint8Array(400000)],(tag||'X')+(100+i)+'.mp4',{type:'video/mp4'})); return n; },{n,tag});
  const disp=()=> page.evaluate(()=>{ _subirVariosEjercicios({target:{files:window.__files,value:''}}); });
  const journal=(pid)=> page.evaluate(async(pid)=>{ var keys=await idbGetAllKeys(),pref='ex_stage_'+pid+'_',o=[]; for(var i=0;i<keys.length;i++){var k=keys[i]; if(String(k).indexOf(pref)!==0)continue; var rec=await idbGet(k); o.push({estado:rec&&rec.meta&&rec.meta.estado, media:!!(rec&&rec.meta&&rec.meta.media)});} return o; },pid);

  // ═══════════════════════ AI1–AI4 · transferencias traslapadas A→B + recuperación A→B→A
  console.log('\n[AI] Transferencias traslapadas: A subiendo → cambio a B → volver a A');
  await page.evaluate(()=>{ window.__STUB.upload={stepMs:140,chunks:8,failPaths:[]}; });   // lento: A sigue en vuelo al cambiar
  await page.evaluate(()=> window.__full('pA'));
  await mk(3,'A'); await disp();
  await page.waitForTimeout(90);
  let aEnVuelo = await page.evaluate(()=> (window._dbRows||[]).some(r=>r.estado==='subiendo'||r.estado==='encolado'));
  ok(aEnVuelo, 'A arranca con subidas en vuelo');
  // CAMBIO a B mientras A sube (soft switch: no toca la cola de A)
  await page.evaluate(()=> window.__soft('pB'));
  await page.evaluate(()=>{ window.__STUB.upload={stepMs:45,chunks:6,failPaths:[]}; });   // B sube rápido
  await mk(2,'B'); await disp();
  await page.waitForFunction(()=> (window._dbRows||[]).length===2 && (window._dbRows||[]).every(r=>r.estado==='ok'), null, {timeout:9000});
  // dosificar y GUARDAR B (guardia de paciente: solo B)
  await page.evaluate(()=>{ (window._dbRows||[]).forEach(function(r){ var c=document.getElementById('db-casa-'+r.nid); if(c) c.value='B 3×12'; }); _dbGuardarSubida(); });
  await page.waitForTimeout(150);
  let bState = await page.evaluate(()=>({ bEj:(window.__pac['pB'].ejercicios||[]).length, aEj:(window.__pac['pA'].ejercicios||[]).length }));
  ok(bState.bEj===2, 'B materializa SUS 2 ejercicios ('+bState.bEj+')');
  ok(bState.aEj===0, 'A NO recibió nada de B (aislamiento: A sigue en 0)');
  // esperar a que las subidas de A (en vuelo durante el cambio) terminen y persistan en el journal de A
  await page.waitForFunction(async()=>{ var keys=await idbGetAllKeys(); var a=keys.filter(k=>String(k).indexOf('ex_stage_pA_')===0); if(a.length<3) return false; for(var i=0;i<a.length;i++){ var r=await idbGet(a[i]); if(!(r&&r.meta&&r.meta.media)) return false; } return true; }, null, {timeout:9000});
  let jA = await journal('pA'), jB = await journal('pB');
  ok(jA.length===3 && jA.every(e=>e.media), 'el journal de A conserva sus 3 con media (subieron aunque B era el activo)');
  ok(jB.length===0, 'el journal de B quedó limpio tras materializar (no mezcla con A)');
  // VOLVER a A y recuperar (A→B→A real): sus 3 vuelven con media y materializan en A
  await page.evaluate(()=> window.__soft('pA'));
  await page.evaluate(()=> _exRecuperar('pA'));
  await page.waitForTimeout(200);
  let recA = await page.evaluate(()=>({ filas:(window._dbRows||[]).length, ok:(window._dbRows||[]).filter(r=>r.estado==='ok'&&r.media).length, overlay:!!document.getElementById('dosis-bloque-overlay') }));
  ok(recA.overlay && recA.filas===3 && recA.ok===3, 'volver a A recupera sus 3 (con media ya subido) — '+recA.ok+'/'+recA.filas);
  await page.evaluate(()=>{ (window._dbRows||[]).forEach(function(r){ var c=document.getElementById('db-casa-'+r.nid); if(c) c.value='A 3×10'; }); _dbGuardarSubida(); });
  await page.waitForTimeout(150);
  let aFin = await page.evaluate(()=>({ aEj:(window.__pac['pA'].ejercicios||[]).length, bEj:(window.__pac['pB'].ejercicios||[]).length }));
  ok(aFin.aEj===3, 'A materializa SUS 3 al recuperar ('+aFin.aEj+')');
  ok(aFin.bEj===2, 'B sigue intacto con sus 2 (no se tocó) — '+aFin.bEj);

  // ═══════════════════════ AI5 · fallos simultáneos → reintento de todas
  console.log('\n[AI5] Fallos SIMULTÁNEOS: varias en error → reintentar todas → todas ok');
  await page.evaluate(()=> window.__full('pC'));
  await page.evaluate(()=>{ window.__STUB.upload={stepMs:40,chunks:5,failPaths:['C10','C11','C12']}; });   // fallan 3
  await mk(3,'C'); await disp();
  await page.waitForFunction(()=> (window._dbRows||[]).filter(r=>r.estado==='error').length===3, null, {timeout:9000});
  let err3 = await page.evaluate(()=> (window._dbRows||[]).filter(r=>r.estado==='error').length);
  ok(err3===3, 'las 3 quedaron en ERROR simultáneo');
  await page.evaluate(()=>{ window.__STUB.upload={stepMs:40,chunks:5,failPaths:[]}; (window._dbRows||[]).forEach(function(r){ if(r.estado==='error') _dbReintentarFila(r.nid); }); });
  await page.waitForFunction(()=> (window._dbRows||[]).length===3 && (window._dbRows||[]).every(r=>r.estado==='ok'), null, {timeout:9000});
  let okC = await page.evaluate(()=> (window._dbRows||[]).filter(r=>r.estado==='ok'&&r.media).length);
  ok(okC===3, 'reintento de todas → las 3 suben ('+okC+')');

  console.log('\n==================================================');
  console.log('REV02 AISLAMIENTO: '+PASS+' ✓ · '+FAIL+' ✗   (pageerrors: '+perr.length+')');
  console.log('==================================================');
  if(perr.length) perr.slice(0,6).forEach(e=>console.log('  pageerror: '+e));
  await browser.close(); try{ srv.kill(); }catch(_){}
  process.exit(FAIL||perr.length?1:0);
})();
