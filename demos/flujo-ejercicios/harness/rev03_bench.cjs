// REV03 §6/§12 — Benchmark con métricas T1–T7, separando claramente SIMULADO / NAVEGADOR / FÍSICO-PENDIENTE.
// Maneja las funciones REALES de index.html sobre la réplica aislada (stub de Storage). Escribe REV03_03_BENCH.csv.
//
// ⚠️ HONESTIDAD (REV03 §6): NO se presentan tiempos del stub como resultados físicos reales. La "subida"
// la emula un temporizador (stepMs·chunks); archivos sintéticos; Chromium headless en Linux. Por tanto:
//   - NAVEGADOR (real del código): T2 (aceptar→dosificador interactivo) y T4 (poder grabar el siguiente) —
//     NO dependen de la red; son propiedades del flujo Express y sus ms son fiables como cota superior.
//   - SIMULADO (stub): T5 (subida→URL), T6 (confirmación local+servidor) y la pared por concurrencia —
//     los ms son del temporizador, sirven para COMPARAR configuraciones, NO como velocidad real.
//   - FÍSICO-PENDIENTE: T1 (tocar grabar→cámara), T3 (tiempo humano de dosificar), T7 (aceptación/entrega
//     de WhatsApp) — requieren cámara nativa, persona y Gupshup/dispositivo. Ver REV03_05_CHECKLIST_FISICO.md.
// Correr: node demos/flujo-ejercicios/harness/rev03_bench.cjs
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'); const path = require('path');
const REPO = '/home/user/Clinica-Fisio';
const STUB = fs.readFileSync(path.join(REPO, 'demos/flujo-ejercicios/harness/stub_firebase.js'), 'utf8');
const PORT = 8089;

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
  await page.evaluate(()=>{ window.__SAVES=[]; saveDB=async function(k,v){ window.__SAVES.push(1); return {ok:true,guardados:(v||[]).length}; }; try{window.showToast=function(){};window.confirm=function(){return true;};}catch(_){}; currentUser={role:'terapeuta',name:'Zara'}; });
  const seed=(pid)=> page.evaluate((pid)=>{ currentPatient={id:pid,name:'P '+pid,terapeuta:'Zara',ejercicios:[],ejerciciosToken:'t'+pid,ejerciciosLinkActivo:true}; patientsDB=[currentPatient]; window._dbRows=[]; window._dbMode='existente'; window._exCola=[]; window._exActivas=0; window._exCancel={}; return pid; }, pid);
  const mk=(n)=> page.evaluate((n)=>{ window.__files=Array.from({length:n},(_,i)=>new File([new Uint8Array(350000)],'B'+i+'.mp4',{type:'video/mp4'})); return n; }, n);

  // T2 (aceptar→dosificador interactivo) + T4 (poder grabar siguiente) + T5 (subida→URL) + T6 (confirmación)
  async function medir(n){
    await seed('b'+n);
    await page.evaluate(()=>{ window.__STUB.upload={stepMs:80,chunks:8,failPaths:[]}; });
    await mk(n);
    return await page.evaluate(async (n)=>{
      const now=()=>performance.now(); const t0=now();
      _subirVariosEjercicios({target:{files:window.__files,value:''}});   // "aceptar" los clips
      let t2=null; for(let i=0;i<300;i++){ if(document.getElementById('dosis-bloque-overlay')&&document.getElementById('db-casa-'+(window._dbRows||[])[0].nid)){ t2=now(); break; } await new Promise(r=>setTimeout(r,4)); }
      // T4: "grabar siguiente" disponible = el botón existe y el modal sigue en modo subida (no espera subida)
      let t4=null; for(let i=0;i<300;i++){ var b=[...document.querySelectorAll('#dosis-bloque-overlay button')].some(x=>/Grabar \/ subir otro/.test(x.textContent)); if(b && window._dbMode==='subida'){ t4=now(); break; } await new Promise(r=>setTimeout(r,4)); }
      const subiendoAunEnT4=(window._dbRows||[]).some(r=>r.estado==='subiendo'||r.estado==='encolado');
      let t5=null; for(let i=0;i<800;i++){ if((window._dbRows||[]).length===n && (window._dbRows||[]).every(r=>r.estado==='ok'&&r.media&&r.media.url)){ t5=now(); break; } await new Promise(r=>setTimeout(r,8)); }
      // T6: confirmación local + servidor (materializar + saveDB)
      (window._dbRows||[]).forEach(function(r){ var c=document.getElementById('db-casa-'+r.nid); if(c) c.value='3×12 · diario'; });
      const t6a=now(); await _dbGuardarSubida(); const t6=now()-t6a;
      return { t2:Math.round(t2-t0), t4:Math.round(t4-t0), subiendoAunEnT4, t5:Math.round(t5-t0), t6:Math.round(t6) };
    }, n);
  }
  async function conc(n, c){
    await seed('c'+c+'_'+n);
    await page.evaluate((c)=>{ window._exMaxConc=c; window.__STUB.upload={stepMs:60,chunks:6,failPaths:[]}; }, c);
    await mk(n);
    return await page.evaluate(async (n)=>{ const t0=performance.now(); _subirVariosEjercicios({target:{files:window.__files,value:''}}); let mx=0; for(let i=0;i<1500;i++){ mx=Math.max(mx,window._exActivas||0); if((window._dbRows||[]).length===n && (window._dbRows||[]).every(r=>r.estado==='ok')) break; await new Promise(r=>setTimeout(r,8)); } return { wall:Math.round(performance.now()-t0), maxAct:mx }; }, n);
  }

  const M={}; for(const n of [1,4,10]) M['n'+n]=await medir(n);
  const C={}; for(const c of [1,2,3]) C['c'+c]=await conc(6,c);
  await page.evaluate(()=>{ window._exMaxConc=2; });

  const rows=[['Metrica','Escenario','Valor','Unidad','Tipo','Nota']];
  rows.push(['T1 tocar grabar → cámara disponible','iPhone/iPad/Android','','ms','FISICO-PENDIENTE','cámara nativa; no medible en sandbox']);
  [['1','n1'],['4','n4'],['10','n10']].forEach(([lbl,k])=>{
    rows.push(['T2 aceptar video → dosificador interactivo',lbl+' clip(s)',M[k].t2,'ms','NAVEGADOR','propiedad del flujo; no depende de red']);
  });
  rows.push(['T3 tiempo humano de dosificar','—','','ms','FISICO-PENDIENTE','depende del terapeuta; recorrido con persona']);
  [['1','n1'],['4','n4'],['10','n10']].forEach(([lbl,k])=>{
    rows.push(['T4 poder grabar el siguiente',lbl+' clip(s) · ¿subida en curso?='+(M[k].subiendoAunEnT4?'sí':'no'),M[k].t4,'ms','NAVEGADOR','no espera a que termine la subida']);
  });
  [['1','n1'],['4','n4'],['10','n10']].forEach(([lbl,k])=>{
    rows.push(['T5 subida terminada + URL disponible',lbl+' clip(s)',M[k].t5,'ms','SIMULADO','ms del stub; NO velocidad real']);
  });
  [['1','n1'],['4','n4'],['10','n10']].forEach(([lbl,k])=>{
    rows.push(['T6 confirmación local + servidor',lbl+' clip(s)',M[k].t6,'ms','SIMULADO','materializar + saveDB stub']);
  });
  rows.push(['T7 aceptación/entrega WhatsApp','Gupshup','','ms','FISICO-PENDIENTE','envío real; no medible en sandbox']);
  [['1','c1'],['2','c2'],['3','c3']].forEach(([lbl,k])=>{
    rows.push(['Pared de subida 6 archivos (concurrencia '+lbl+')','maxAct='+C[k].maxAct,C[k].wall,'ms','SIMULADO','ms del stub; concurrencia ≤ límite']);
  });
  const csv=rows.map(r=>r.map(c=>String(c)).join(',')).join('\n');
  const out=path.join(REPO,'demos/flujo-ejercicios/REV03_03_BENCH.csv');
  fs.writeFileSync(out, csv);
  console.log(csv);
  console.log('\n→ escrito: '+out+'   (pageerrors: '+perr.length+')');
  await browser.close(); try{ srv.kill(); }catch(_){}
  process.exit(perr.length?1:0);
})();
