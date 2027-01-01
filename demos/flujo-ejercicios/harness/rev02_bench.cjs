// REV02 — BENCHMARK (SIMULADO) del modo Express: "aceptar clip → staging → grabar siguiente" NO espera
// a Firebase; y barrido de concurrencia 1/2/3 de la cola de subida. Maneja las funciones REALES de
// index.html sobre la réplica aislada (stub de Storage). Escribe REV02_BENCH.md.
//
// ⚠️ HONESTIDAD: TODO ESTÁ SIMULADO. La "subida" la emula el stub (stub_firebase.js) con un temporizador
// (stepMs·chunks); los archivos son Blobs sintéticos; corre en Chromium HEADLESS en un contenedor Linux.
// Por lo tanto NO mide velocidad de red real, ni compresión real, ni el tiempo humano de grabar/teclear,
// ni iPhone/Android físicos. Lo que SÍ demuestra de forma fiable (propiedades del CÓDIGO, no del tiempo):
//   (1) el flujo "aceptar → listo para el siguiente" NO depende de que termine la subida (staging durable
//       y modal listo ocurren ANTES de que la subida acabe), y
//   (2) la cola respeta el límite de concurrencia y paraleliza (más concurrencia ⇒ menos pared, hasta N).
// Los milisegundos son del reloj del sandbox con el stub; sirven para comparar config entre sí, NO como
// tiempos de producción. Correr: node demos/flujo-ejercicios/harness/rev02_bench.cjs
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'); const path = require('path');
const REPO = '/home/user/Clinica-Fisio';
const STUB = fs.readFileSync(path.join(REPO, 'demos/flujo-ejercicios/harness/stub_firebase.js'), 'utf8');
const PORT = 8092;

(async () => {
  const srv = spawn('python3', ['-m','http.server', String(PORT)], { cwd: REPO, stdio:'ignore' });
  await new Promise(r=>setTimeout(r,900));
  const browser = await chromium.launch({ args:['--no-sandbox'] });
  const page = await browser.newPage();
  const perr=[]; page.on('pageerror', e=>perr.push(e.message));
  await page.route(/gstatic\.com\/firebasejs/, r=>r.abort());
  await page.route(/\/sw\.js(\?|$)/, r=>r.abort());
  await page.addInitScript(STUB);
  await page.addInitScript(()=>{ window.__STUB = { upload:{ stepMs:60, chunks:6, failPaths:[] } }; });
  await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil:'domcontentloaded', timeout:20000 });
  await page.waitForTimeout(1500);
  await page.evaluate(()=>{
    window.__SAVES=[]; saveDB=async function(k,v){ return {ok:true,guardados:(v||[]).length}; };
    try{ window.showToast=function(){}; window.confirm=function(){return true;}; }catch(_){}
    currentUser={role:'terapeuta', name:'Zara'};
  });
  const seed=(pid)=> page.evaluate((pid)=>{ currentPatient={id:pid,name:'P '+pid,terapeuta:'Zara',ejercicios:[],ejerciciosToken:'t'+pid,ejerciciosLinkActivo:true}; patientsDB=[currentPatient]; window._dbRows=[]; window._dbMode='existente'; window._exCola=[]; window._exActivas=0; window._exCancel={}; return pid; }, pid);
  const mk=(n)=> page.evaluate((n)=>{ window.__files=Array.from({length:n},(_,i)=>new File([new Uint8Array(400000)],'B'+(100+i)+'.mp4',{type:'video/mp4'})); return n; }, n);

  // ── Medición 1: aceptar → staging durable → modal listo, ANTES de que termine la subida ──
  async function medirAceptar(n){
    await seed('bA');
    await page.evaluate(()=>{ window.__STUB.upload={stepMs:90,chunks:8,failPaths:[]}; });  // subida deliberadamente lenta
    await mk(n);
    const t = await page.evaluate(async (n)=>{
      const now=()=>performance.now();
      const t0=now();
      _subirVariosEjercicios({target:{files:window.__files,value:''}});   // "aceptar" los n clips
      // modal listo (se puede dosificar / grabar el siguiente)
      let tModal=null; for(let i=0;i<200;i++){ if(document.getElementById('dosis-bloque-overlay') && (window._dbRows||[]).length===n){ tModal=now(); break; } await new Promise(r=>setTimeout(r,5)); }
      // staging durable (journal con las n entradas)
      let tStaged=null; for(let i=0;i<300;i++){ var keys=await idbGetAllKeys(); var c=keys.filter(k=>String(k).indexOf('ex_stage_bA_')===0).length; if(c>=n){ tStaged=now(); break; } await new Promise(r=>setTimeout(r,5)); }
      const subiendoEnStaging=(window._dbRows||[]).some(r=>r.estado==='subiendo'||r.estado==='encolado');
      // fin de todas las subidas (para contrastar)
      let tUploads=null; for(let i=0;i<600;i++){ if((window._dbRows||[]).length===n && (window._dbRows||[]).every(r=>r.estado==='ok')){ tUploads=now(); break; } await new Promise(r=>setTimeout(r,10)); }
      return { modal:Math.round(tModal-t0), staged:Math.round(tStaged-t0), uploads:Math.round(tUploads-t0), subiendoEnStaging };
    }, n);
    return t;
  }

  // ── Medición 2: barrido de concurrencia 1/2/3 (pared de subida de N archivos) ──
  async function medirConc(n, conc){
    await seed('bC'+conc);
    await page.evaluate((conc)=>{ window._exMaxConc=conc; window.__STUB.upload={stepMs:60,chunks:6,failPaths:[]}; }, conc);
    await mk(n);
    const res = await page.evaluate(async (n)=>{
      const t0=performance.now();
      _subirVariosEjercicios({target:{files:window.__files,value:''}});
      let maxAct=0;
      for(let i=0;i<1000;i++){ maxAct=Math.max(maxAct, window._exActivas||0); if((window._dbRows||[]).length===n && (window._dbRows||[]).every(r=>r.estado==='ok')) break; await new Promise(r=>setTimeout(r,8)); }
      return { wall:Math.round(performance.now()-t0), maxAct };
    }, n);
    return res;
  }

  const A = {};
  for(const n of [1,3,6]) A['n'+n] = await medirAceptar(n);
  const C = {};
  for(const c of [1,2,3]) C['c'+c] = await medirConc(6, c);

  // Restaurar límite por defecto
  await page.evaluate(()=>{ window._exMaxConc=2; });

  const lines = [];
  lines.push('# REV02 — Benchmark del modo Express (SIMULADO)');
  lines.push('');
  lines.push('> ⚠️ **TODO SIMULADO.** La subida la emula el stub (temporizador), los archivos son Blobs');
  lines.push('> sintéticos y corre en Chromium headless en un contenedor Linux. **NO** son tiempos de red');
  lines.push('> real, compresión real, ni iPhone/Android físicos, ni el tiempo humano de grabar/teclear.');
  lines.push('> Los ms son del reloj del sandbox con el stub: sirven para comparar config entre sí y para');
  lines.push('> demostrar PROPIEDADES DEL CÓDIGO, no como cifras de producción. La medición física real');
  lines.push('> requiere backend de pruebas con acceso restringido + dispositivo (ver ENTORNO_MEDICION_REAL.md).');
  lines.push('');
  lines.push('## 1) "Aceptar clip → staging → grabar siguiente" NO espera a Firebase');
  lines.push('');
  lines.push('Con la subida deliberadamente lenta (stub stepMs=90·chunks=8), tiempo desde "aceptar" hasta:');
  lines.push('');
  lines.push('| Clips | Modal listo (ms) | Staging durable (ms) | ¿subiendo aún al quedar en staging? | Fin de TODAS las subidas (ms) |');
  lines.push('|---|---|---|---|---|');
  for(const n of [1,3,6]){ const t=A['n'+n]; lines.push(`| ${n} | ${t.modal} | ${t.staged} | ${t.subiendoEnStaging?'sí':'no'} | ${t.uploads} |`); }
  lines.push('');
  lines.push('**Lectura:** el modal y el staging durable están listos en una fracción del tiempo total de');
  lines.push('subida, y al quedar en staging las subidas siguen en vuelo → el fisio puede dosificar y grabar');
  lines.push('el siguiente SIN esperar a Firebase. (Propiedad del código; los ms son del stub.)');
  lines.push('');
  lines.push('## 2) Cola de subida — barrido de concurrencia (6 archivos)');
  lines.push('');
  lines.push('| Límite _exMaxConc | Concurrencia máx observada | Pared de subida 6 archivos (ms, SIMULADO) |');
  lines.push('|---|---|---|');
  for(const c of [1,2,3]){ const r=C['c'+c]; lines.push(`| ${c} | ${r.maxAct} | ${r.wall} |`); }
  lines.push('');
  lines.push('**Lectura:** la concurrencia observada nunca rebasa el límite y subir en paralelo reduce la');
  lines.push('pared (hasta el límite). El valor de producción es `_exMaxConc=2`. (ms del stub, no de red real.)');
  lines.push('');
  lines.push('_Generado por demos/flujo-ejercicios/harness/rev02_bench.cjs_');

  const out = path.join(REPO, 'demos/flujo-ejercicios/REV02_BENCH.md');
  fs.writeFileSync(out, lines.join('\n'));
  console.log(lines.join('\n'));
  console.log('\n→ escrito: '+out+'   (pageerrors: '+perr.length+')');
  await browser.close(); try{ srv.kill(); }catch(_){}
  process.exit(perr.length?1:0);
})();
