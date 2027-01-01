// REV04 §(c) — Benchmark con T4 medido como INTERACCIÓN COMPLETA (no "el botón existe").
// Maneja las funciones REALES de index.html sobre la réplica aislada (stub de Storage). Escribe REV04_03_BENCH.csv.
//
// ⚠️ HONESTIDAD: NO se presentan tiempos del stub como velocidad física real. La "subida" la emula un
// temporizador (stepMs·chunks); archivos sintéticos; Chromium headless en Linux. Clasificación:
//   - NAVEGADOR (propiedad real del código, NO depende de red): T2 (aceptar→dosificador interactivo) y
//     T4-FULL (ciclo completo «Guardar y grabar siguiente»: journaleado durable + siguiente captura lista).
//   - SIMULADO (stub): T5 (subida→URL), T6 (materializar+saveDB), pared por concurrencia — COMPARAR configs,
//     NO velocidad real.
//   - FÍSICO-PENDIENTE: T1 (tocar grabar→cámara), T3 (tiempo humano de dosificar), T7 (entrega WhatsApp).
// Correr: node demos/flujo-ejercicios/harness/rev04_bench.cjs
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'); const path = require('path');
const REPO = '/home/user/Clinica-Fisio';
const STUB = fs.readFileSync(path.join(REPO, 'demos/flujo-ejercicios/harness/stub_firebase.js'), 'utf8');
const PORT = 8091;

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
  const mk=(n,tag)=> page.evaluate(({n,tag})=>{ window.__files=Array.from({length:n},(_,i)=>new File([new Uint8Array(350000)],(tag||'B')+i+'.mp4',{type:'video/mp4'})); return n; }, {n,tag});

  // T2 (aceptar→dosificador interactivo) + T4-FULL (ciclo «Guardar y grabar siguiente») + T5 + T6
  async function medir(n){
    await seed('b'+n);
    await page.evaluate(()=>{ window.__STUB.upload={stepMs:80,chunks:8,failPaths:[]}; });
    await mk(n,'B'+n+'_');
    return await page.evaluate(async (n)=>{
      const now=()=>performance.now(); const t0=now();
      _subirVariosEjercicios({target:{files:window.__files,value:''}});   // "aceptar" los clips
      // T2: dosificador interactivo (overlay + campo de dosis de la 1a fila)
      let t2=null; for(let i=0;i<400;i++){ if(document.getElementById('dosis-bloque-overlay')&&(window._dbRows||[])[0]&&document.getElementById('db-casa-'+window._dbRows[0].nid)){ t2=now(); break; } await new Promise(r=>setTimeout(r,4)); }
      // teclear dosis en TODAS (el terapeuta dosifica mientras suben)
      (window._dbRows||[]).forEach(function(r){ var c=document.getElementById('db-casa-'+r.nid); if(c) c.value='3×12 · diario'; });
      const nidsBatch=(window._dbRows||[]).map(r=>r.nid);
      const subiendoAntes=(window._dbRows||[]).some(r=>r.estado==='subiendo'||r.estado==='encolado');
      // ── T4-FULL: INTERACCIÓN COMPLETA «Guardar y grabar siguiente» ──
      // Se invoca el MISMO botón real (R04-02: _dbGuardarTodos en modo subida) y se mide hasta que (a) la
      // SIGUIENTE captura está lista (#ex-pick) Y (b) TODAS las filas del lote quedaron JOURNALEADAS durable
      // en IndexedDB. NO se espera a que termine la subida (eso es lo que se quiere demostrar).
      const tg0=now();
      _dbGuardarTodos();
      let t4=null, journaled=false, pickReady=false;
      for(let i=0;i<500;i++){
        pickReady=!!document.getElementById('ex-pick');
        if(pickReady){
          // confirmar journal durable de CADA fila del lote
          try{
            var keys=await idbGetAllKeys(); var pref='ex_stage_'+currentPatient.id+'_';
            var have=keys.filter(function(k){ return String(k).indexOf(pref)===0; });
            journaled = nidsBatch.every(function(nid){ return have.some(function(k){ return String(k).indexOf(nid)>=0; }); });
          }catch(_){ journaled=false; }
          if(journaled){ t4=now(); break; }
        }
        await new Promise(r=>setTimeout(r,4));
      }
      const subiendoEnT4=(window._dbRows||[]).some(r=>r.estado==='subiendo'||r.estado==='encolado');
      // cerrar el picker para seguir midiendo
      var pk=document.getElementById('ex-pick'); if(pk) pk.remove();
      // T5: subida simulada terminada (URL disponible) para TODO el lote
      let t5=null; for(let i=0;i<1200;i++){ if((window._dbRows||[]).length===n && (window._dbRows||[]).every(r=>r.estado==='ok'&&r.media&&r.media.url)){ t5=now(); break; } await new Promise(r=>setTimeout(r,8)); }
      // T6: confirmación local + servidor (materializar + saveDB) vía «Finalizar y enviar»
      const t6a=now(); await _dbGuardarSubida(); const t6=now()-t6a;
      const materializados=(currentPatient.ejercicios||[]).length;
      return { t2:Math.round(t2-t0), t4full:Math.round(t4-tg0), journaled, pickReady, subiendoAntes, subiendoEnT4, t5:(t5!=null?Math.round(t5-t0):null), t6:Math.round(t6), materializados };
    }, n);
  }
  async function conc(n, c){
    await seed('c'+c+'_'+n);
    await page.evaluate((c)=>{ window._exMaxConc=c; window.__STUB.upload={stepMs:60,chunks:6,failPaths:[]}; }, c);
    await mk(n,'C'+c+'_');
    return await page.evaluate(async (n)=>{ const t0=performance.now(); _subirVariosEjercicios({target:{files:window.__files,value:''}}); let mx=0; for(let i=0;i<2000;i++){ mx=Math.max(mx,window._exActivas||0); if((window._dbRows||[]).length===n && (window._dbRows||[]).every(r=>r.estado==='ok')) break; await new Promise(r=>setTimeout(r,8)); } return { wall:Math.round(performance.now()-t0), maxAct:mx }; }, n);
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
  // ── T4-FULL: interacción completa del botón «Guardar y grabar siguiente» ──
  [['1','n1'],['4','n4'],['10','n10']].forEach(([lbl,k])=>{
    rows.push(['T4-FULL «Guardar y grabar siguiente» (ciclo completo: journal durable + siguiente captura lista)',
      lbl+' clip(s) · journaleado='+(M[k].journaled?'sí':'NO')+' · subida aún en curso='+(M[k].subiendoEnT4?'sí':'no'),
      M[k].t4full,'ms','NAVEGADOR','mide la ACCIÓN REAL _dbGuardarTodos(subida): conserva la intención en IndexedDB y abre la siguiente captura SIN esperar a Storage']);
  });
  [['1','n1'],['4','n4'],['10','n10']].forEach(([lbl,k])=>{
    rows.push(['T5 subida terminada + URL disponible',lbl+' clip(s)',(M[k].t5==null?'(no terminó en ventana)':M[k].t5),'ms','SIMULADO','ms del stub; NO velocidad real']);
  });
  [['1','n1'],['4','n4'],['10','n10']].forEach(([lbl,k])=>{
    rows.push(['T6 confirmación local + servidor (Finalizar y enviar)',lbl+' clip(s) · materializados='+M[k].materializados,M[k].t6,'ms','SIMULADO','materializar + saveDB stub']);
  });
  rows.push(['T7 aceptación/entrega WhatsApp','Gupshup','','ms','FISICO-PENDIENTE','envío real; no medible en sandbox']);
  [['1','c1'],['2','c2'],['3','c3']].forEach(([lbl,k])=>{
    rows.push(['Pared de subida 6 archivos (concurrencia '+lbl+')','maxAct='+C[k].maxAct,C[k].wall,'ms','SIMULADO','ms del stub; concurrencia ≤ límite']);
  });
  const csv=rows.map(r=>r.map(c=>String(c)).join(',')).join('\n');
  const out=path.join(REPO,'demos/flujo-ejercicios/REV04_03_BENCH.csv');
  fs.writeFileSync(out, csv);
  console.log(csv);
  console.log('\n→ escrito: '+out+'   (pageerrors: '+perr.length+')');
  console.log('T4-FULL journaleado en los 3 escenarios:', ['n1','n4','n10'].map(k=>M[k].journaled).join('/'));
  await browser.close(); try{ srv.kill(); }catch(_){}
  process.exit((M.n1.journaled&&M.n4.journaled&&M.n10.journaled&&M.n10.materializados===10)?0:1);
})().catch(e=>{ console.error('FATAL', e); process.exit(2); });
