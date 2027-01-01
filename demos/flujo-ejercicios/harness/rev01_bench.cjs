// REV01 · BENCHMARK DE INTERACTIVIDAD (HONESTO, SIMULADO). Mide con performance.now() dentro del
// navegador (réplica aislada, stub de subida) los tiempos de INTERFAZ del flujo de dosificación:
//   T2 = seleccionar archivos → dosificador ABIERTO e interactivo (dosificable) mientras suben.
//   T4 = «Guardar todos» → cerrado / siguiente captura disponible.
//   t_allok = seleccionar → TODAS las subidas simuladas OK (referencia; NO es transferencia física).
// NO es Firebase físico: la subida la simula el stub (stepMs/chunks). T1 (abrir cámara), T5 (URL de
// Storage), T6 (ACK clínico) y T7 (proveedor WhatsApp) requieren hardware/servicios reales → PENDIENTE.
// Los cambios REV01 son de CORRECCIÓN/seguridad, no de rendimiento: esto confirma que el flujo sigue
// NO-BLOQUEANTE tras los fixes. Emite REV01_03_BENCHMARK.csv. Correr: node .../rev01_bench.cjs
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'); const path = require('path');
const REPO='/home/user/Clinica-Fisio';
const STUB=fs.readFileSync(path.join(REPO,'demos/flujo-ejercicios/harness/stub_firebase.js'),'utf8');
const PORT=8099;
const OUT=path.join(REPO,'demos/flujo-ejercicios/REV01_03_BENCHMARK.csv');

(async()=>{
  const srv=spawn('python3',['-m','http.server',String(PORT)],{cwd:REPO,stdio:'ignore'});
  await new Promise(r=>setTimeout(r,900));
  const browser=await chromium.launch({args:['--no-sandbox']});
  const page=await browser.newPage();
  await page.route(/gstatic\.com\/firebasejs/,r=>r.abort());
  await page.route(/\/sw\.js(\?|$)/,r=>r.abort());
  await page.addInitScript(STUB);
  await page.addInitScript(()=>{ window.__STUB={upload:{stepMs:25,chunks:6,failPaths:[]}}; });
  await page.goto(`http://localhost:${PORT}/index.html`,{waitUntil:'domcontentloaded',timeout:20000});
  await page.waitForTimeout(1500);
  await page.evaluate(()=>{ saveDB=async function(k,v){ return {ok:true,guardados:(v||[]).length}; }; window.showToast=function(){}; window.confirm=function(){return true;}; window.goBack=function(){}; currentUser={role:'terapeuta',name:'Zara'}; });

  const rows=[['entorno','red','clip','tamano_MB','duracion_s','n_videos','concurrencia','base_candidato','metrica','valor_ms','estado']];
  const env='Chromium headless (sandbox) · stub de subida', red='SIMULADA (stub stepMs=25,chunks=6)', clip='sintético 0.25MB/mp4', tam='0.25', dur='n/a';
  async function corrida(n){
    await page.evaluate((n)=>{
      currentPatient={id:'pB'+n,name:'PB',terapeuta:'Zara',ejercicios:[]}; patientsDB=[currentPatient];
      window._dbRows=[]; window._dbMode='existente';
      window.__files=Array.from({length:n},(_,i)=>new File([new Uint8Array(250000)],'IMG_'+(9000+i)+'.mp4',{type:'video/mp4'}));
      window.__t0=performance.now();
      _subirVariosEjercicios({target:{files:window.__files,value:''}});
    },n);
    // T2: dosificador abierto con filas dosificables
    await page.waitForFunction(()=> document.getElementById('dosis-bloque-overlay') && document.querySelectorAll('input[id^="db-casa-"]').length>0,{timeout:9000});
    const T2=await page.evaluate(()=> Math.round(performance.now()-window.__t0));
    // t_allok: todas las subidas simuladas OK
    await page.waitForFunction(k=> (window._dbRows||[]).filter(r=>r.estado==='ok').length===k, n,{timeout:12000});
    const tAll=await page.evaluate(()=> Math.round(performance.now()-window.__t0));
    // T4: dosificar todas (casa) + Guardar → siguiente disponible (overlay cerrado o reabierto sin pendientes)
    const T4=await page.evaluate(()=>{
      (window._dbRows||[]).forEach(function(r){ var c=document.getElementById('db-casa-'+r.nid); if(c) c.value='3x12 · diario'; });
      var t=performance.now(); _dbGuardarTodos();
      return Math.round(performance.now()-t);
    });
    await page.waitForTimeout(120);
    return {T2,tAll,T4};
  }
  for(const n of [1,4,10]){
    const m=await corrida(n);
    rows.push([env,red,clip,tam,dur,n,'todas en paralelo (sin cola)','candidato','T2_interactivo_tras_seleccionar',m.T2,'SIMULADO']);
    rows.push([env,red,clip,tam,dur,n,'todas en paralelo (sin cola)','candidato','T4_guardar_a_siguiente',m.T4,'SIMULADO']);
    rows.push([env,red,clip,tam,dur,n,'todas en paralelo (sin cola)','candidato','t_todas_subidas_OK_(stub,no_fisico)',m.tAll,'SIMULADO']);
    console.log('n='+n+'  T2(interactivo)='+m.T2+'ms  T4(guardar→siguiente)='+m.T4+'ms  t_allok(stub)='+m.tAll+'ms');
  }
  // filas PENDIENTE físicas (no medidas)
  [['T1_abrir_camara_o_selector'],['T5_inicio_subida_a_URL_Storage'],['T6_ACK_persistencia_clinica'],['T7_envio_proveedor_WhatsApp']].forEach(function(x){
    rows.push(['dispositivo/servicio físico','real','clip real','n/d','n/d','n/d','n/d','—',x[0],'','PENDIENTE (requiere hardware/servicio real)']);
  });
  fs.writeFileSync(OUT, rows.map(r=>r.join(',')).join('\n')+'\n');
  console.log('\nCSV → '+OUT);
  console.log('NOTA: T2/T4/t_allok son SIMULADOS (stub). El dosificador es interactivo ANTES de que terminen las subidas (no bloqueante). T1/T5/T6/T7 = PENDIENTE físico.');
  await browser.close(); srv.kill(); process.exit(0);
})().catch(e=>{ console.error('BENCH ERROR',e); process.exit(2); });
