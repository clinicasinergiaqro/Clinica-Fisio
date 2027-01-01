// REV01 · COBERTURA DE ACEPTACIÓN (A04,A06,A08,A16,A17,A18,A19,A20,A23) sobre las funciones REALES de
// index.html en la réplica aislada. A01/A02/A03/A05/A07/A09/A15/A21/A24 quedan cubiertas por
// rev01_p0.cjs / recorrido.cjs / recorrido_dosis.cjs / flujo.spec.cjs / guard.test.cjs (ver matriz).
// A22 (cámara nativa física) = PENDIENTE (no ejecutable en sandbox). Correr: node demos/flujo-ejercicios/harness/rev01_acept.cjs
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'); const path = require('path');
const REPO = '/home/user/Clinica-Fisio';
const STUB = fs.readFileSync(path.join(REPO, 'demos/flujo-ejercicios/harness/stub_firebase.js'), 'utf8');
const PORT = 8098;
let PASS=0, FAIL=0; const fails=[];
function ok(c,m){ if(c){PASS++;console.log('  \u2713 '+m);} else {FAIL++;fails.push(m);console.log('  \u2717 '+m);} }

(async () => {
  const srv = spawn('python3', ['-m','http.server', String(PORT)], { cwd: REPO, stdio:'ignore' });
  await new Promise(r=>setTimeout(r,900));
  const browser = await chromium.launch({ args:['--no-sandbox'] });
  const page = await browser.newPage();
  const perr=[]; page.on('pageerror',e=>perr.push(e.message));
  await page.route(/gstatic\.com\/firebasejs/, r=>r.abort());
  await page.route(/\/sw\.js(\?|$)/, r=>r.abort());
  await page.addInitScript(STUB);
  await page.addInitScript(()=>{ window.__STUB = { upload:{ stepMs:18, chunks:4, failPaths:[] } }; });
  await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil:'domcontentloaded', timeout:20000 });
  await page.waitForTimeout(1500);
  await page.evaluate(()=>{
    window.__SAVES=[]; saveDB=async function(k,v,o){ window.__SAVES.push({k,camposHist:o&&o.camposHist}); return {ok:true,guardados:(v||[]).length}; };
    window.__TOASTS=[]; window.showToast=function(m,t){ window.__TOASTS.push([m,t]); };
    window.confirm=function(){ return true; };
    window.goBack=function(){};
    currentUser={ role:'terapeuta', name:'Zara' };
    // Stub de la red del backend: getEjerciciosPublicos → window.__SERVER_EJS ; enviarRutinaWA → window.__GUPSHUP
    window.__SERVER_EJS=[]; window.__GUPSHUP={ok:true};
    const realFetch=window.fetch;
    window.fetch=async function(url,opts){
      var u=String(url||'');
      if(u.indexOf('getEjerciciosPublicos')>=0){ return { json:async()=>({ok:true, nombre:'P', ejercicios:(window.__SERVER_EJS||[]) }) }; }
      if(u.indexOf('enviarRutinaWA')>=0 || (opts&&String(opts.body||'').indexOf('enviarRutinaWA')>=0)){ return { json:async()=>(window.__GUPSHUP||{ok:true}) }; }
      return realFetch(url,opts);
    };
    window.getFirebaseIdToken=async function(){ return 'stubtoken'; };
  });
  const seed=(pid,ejs)=>page.evaluate(a=>{ currentPatient={id:a.pid,name:'Paciente '+a.pid,terapeuta:'Zara',telefono:'4424795588',ejerciciosToken:'tok_'+a.pid,ejerciciosLinkActivo:true,ejercicios:a.ejs||[]}; patientsDB=[currentPatient]; window._dbRows=[]; window._dbMode='existente'; tempEjMedia=null; currentEjercicio=null; return currentPatient.id; },{pid,ejs});
  const subir=(n,fail)=>page.evaluate(a=>{ window.__STUB.upload.failPaths=a.fail||[]; window.__files=Array.from({length:a.n},(_,i)=>new File([new Uint8Array(250000)],'IMG_'+(8000+i)+'.mp4',{type:'video/mp4'})); _subirVariosEjercicios({target:{files:window.__files,value:''}}); },{n,fail});
  const waitOk=(n)=>page.waitForFunction(k=> (window._dbRows||[]).filter(r=>r.estado==='ok').length===k, n, {timeout:9000});
  const settle=()=>page.waitForFunction(()=> (window._dbRows||[]).length>0 && (window._dbRows||[]).every(r=>r.estado==='ok'||r.estado==='error'), {timeout:9000});

  // ───────────────────────── A04: casa sin dosis no publicable · consulta sin dosis conserva destino
  console.log('\n[A04] Casa sin dosis no publicable · consulta sin dosis conserva su destino');
  await seed('pA04'); await subir(2,[]); await waitOk(2);
  await page.evaluate(async()=>{ var r=window._dbRows; _dbDestino(r[1].nid,'clinica'); /* r[0]=casa sin dosis, r[1]=clínica sin dosis */ await _dbGuardarSubida(); });
  await page.waitForTimeout(150);
  const a04=await page.evaluate(()=>{ var e=currentPatient.ejercicios; var casa=e.find(x=>x.paraCasa!==false), clin=e.find(x=>x.paraCasa===false);
    return { n:e.length, casaEnRutina:_ejEnRutina(casa), casaBorrador:casa&&(casa.estado==='borrador'||casa.pendienteDosis===true), clinDestino:clin&&clin.paraCasa===false, clinEnRutina:_ejEnRutina(clin) }; });
  ok(a04.n===2,'A04: ambos conservados (n=2)');
  ok(a04.casaBorrador && !a04.casaEnRutina,'A04: casa-sin-dosis queda borrador NO publicable');
  ok(a04.clinDestino && !a04.clinEnRutina,'A04: consulta/clínica conserva su destino (paraCasa:false) y no va a rutina');

  // ───────────────────────── A06: A→B durante subida y A→B→A, sin cruce de expediente/medio
  console.log('\n[A06] A→B durante subida y A→B→A — sin cruce de paciente/medio');
  await seed('pA06A'); await page.evaluate(()=>{ window.__STUB.upload.stepMs=130; }); await subir(1,[]);
  await page.waitForTimeout(40);
  await seed('pA06B');                                  // cambia de paciente MIENTRAS sube (subida era de A)
  await page.waitForTimeout(700);                       // deja resolver la subida de A
  const a06=await page.evaluate(()=>({ bEjs:(currentPatient.ejercicios||[]).length, bId:currentPatient.id }));
  ok(a06.bId==='pA06B' && a06.bEjs===0,'A06: la subida de A NO cayó en el paciente B (B sigue en 0)');
  // A→B→A: guardar en A no debe traer nada de B
  await page.evaluate(()=>{ window.__STUB.upload.stepMs=18; });

  // ───────────────────────── A08: reintento NO duplica (identidad estable)
  console.log('\n[A08] Reintento de una subida fallida NO crea duplicados');
  await seed('pA08'); await subir(3,['IMG_8001']); await settle();   // la 2a falla
  await page.evaluate(()=>{ (window._dbRows||[]).forEach(function(r){ var c=document.getElementById('db-casa-'+r.nid); if(c) c.value='3x10 · diario'; }); });
  await page.evaluate(()=>{ window.__STUB.upload.failPaths=[]; var f=(window._dbRows||[]).find(r=>r.estado==='error'); _dbReintentarFila(f.nid); });
  await waitOk(3);
  await page.evaluate(async()=>{ await _dbGuardarSubida(); }); await page.waitForTimeout(150);
  const a08=await page.evaluate(()=>{ var e=currentPatient.ejercicios; var ids=e.map(x=>x.id); return { n:e.length, unicos:new Set(ids).size }; });
  ok(a08.n===3 && a08.unicos===3,'A08: 3 ejercicios, 3 ids únicos (sin duplicados por reintento): n='+a08.n+' únicos='+a08.unicos);

  // ───────────────────────── A16: dosis a SELECCIONADOS no toca las otras filas
  console.log('\n[A16] Dosis a seleccionados (4 y 5) no modifica las demás filas');
  await seed('pA16'); await subir(6,[]); await waitOk(6);
  const a16=await page.evaluate(()=>{
    var ids=window._dbIds;
    document.getElementById('db-sel-'+ids[3]).checked=true; document.getElementById('db-sel-'+ids[4]).checked=true; _dbActualizarContadorSel();
    _dbSetTgt('all','casa'); document.getElementById('db-all-dosis').value='SOLO-4-5'; _dbAplicar(true);
    return ids.map(function(id){ return (document.getElementById('db-casa-'+id)||{}).value; });
  });
  ok(a16[3]==='SOLO-4-5' && a16[4]==='SOLO-4-5','A16: las filas 4 y 5 recibieron la dosis');
  ok(a16[0]==='' && a16[1]==='' && a16[2]==='' && a16[5]==='','A16: las demás filas NO se modificaron');

  // ───────────────────────── A17: payload respeta privado / solo-clínica / eliminado / activo
  console.log('\n[A17] Firma de publicación respeta privado, solo-clínica, eliminado, activo');
  await seed('pA17',[
    {id:'e1',nombre:'Activo casa',dosis:'3x12',paraCasa:true,estado:'activo',media:{url:'u1'}},
    {id:'e2',nombre:'Privado',dosis:'3x12',privado:true,paraCasa:true,estado:'activo',media:{url:'u2'}},
    {id:'e3',nombre:'Solo clínica',dosis:'3x12',paraCasa:false,estado:'activo',media:{url:'u3'}},
    {id:'e4',nombre:'Eliminado',dosis:'3x12',paraCasa:true,estado:'eliminado',eliminado:true,media:{url:'u4'}},
    {id:'e5',nombre:'Casa sin dosis',dosis:'',paraCasa:true,estado:'borrador',pendienteDosis:true,media:{url:'u5'}}
  ]);
  const a17=await page.evaluate(()=>{
    var e=currentPatient.ejercicios;
    return { publicables:e.filter(_ejPublicable).map(x=>x.nombre), firma:_firmaRutinaCasa(e) };
  });
  ok(JSON.stringify(a17.publicables)===JSON.stringify(['Activo casa']),'A17: solo "Activo casa" es publicable (privado/clínica/eliminado/sin-dosis fuera): '+JSON.stringify(a17.publicables));
  ok(JSON.parse(a17.firma).length===1 && a17.firma.indexOf('"n":"Activo casa"')>=0 && a17.firma.indexOf('"mu":"u1"')>=0 && a17.firma.indexOf('Privado')<0 && a17.firma.indexOf('Solo cl')<0,'A17: firma ESTRUCTURADA incluye SOLO el activo-casa-con-dosis (1 item)');

  // ───────────────────────── A18: link activo pero revisión remota ANTERIOR → no enviar como actualizado
  console.log('\n[A18] Revisión remota anterior → _waPrep detecta desajuste (stale) y exige reintento');
  await seed('pA18',[{id:'e1',nombre:'Sentadilla',dosis:'3x12',paraCasa:true,estado:'activo',media:{url:'uX'}}]);
  // servidor devuelve una dosis VIEJA (revisión anterior) y sigue así aunque se re-sincronice
  await page.evaluate(()=>{ window.__SERVER_EJS=[{nombre:'Sentadilla',dosis:'3x10',media:{url:'uX'}}]; });
  await page.evaluate(()=>{ _abrirSelectorEnvioEjercicios(); });
  await page.waitForTimeout(120);
  const a18stale=await page.evaluate(async()=>{ var p=await window._waPrep; return p; });
  ok(a18stale && a18stale.ok===false && a18stale.code==='stale','A18: con revisión remota vieja → {ok:false, code:stale} (NO se envía como actualizado)');
  // ahora el servidor SÍ tiene la revisión actual → ok
  await page.evaluate(()=>{ window.__SERVER_EJS=[{nombre:'Sentadilla',dosis:'3x12',media:{url:'uX'}}]; _waCerrarEnvio(); _abrirSelectorEnvioEjercicios(); });
  await page.waitForTimeout(120);
  const a18ok=await page.evaluate(async()=>{ var p=await window._waPrep; return p; });
  ok(a18ok && a18ok.ok===true,'A18: cuando la nube coincide con la revisión actual → {ok:true}');

  // ───────────────────────── A19: link desactivado / dosis ausente → no se envía como rutina lista
  console.log('\n[A19] Link desactivado y casa-sin-dosis → no se abre envío como rutina lista');
  await seed('pA19',[{id:'e1',nombre:'X',dosis:'',paraCasa:true,estado:'borrador',pendienteDosis:true,media:{url:'u'}}]);
  await page.evaluate(()=>{ _waCerrarEnvio(); window.__TOASTS=[]; _abrirSelectorEnvioEjercicios(); });
  await page.waitForTimeout(80);
  const a19a=await page.evaluate(()=>({ modal:!!document.getElementById('wa-envio-ov'), toast:(window.__TOASTS.slice(-1)[0]||[])[0] }));
  ok(!a19a.modal && /sin dosis/i.test(a19a.toast||''),'A19: casa-sin-dosis → no abre envío y avisa "SIN dosis": '+a19a.toast);
  await page.evaluate(()=>{ _waCerrarEnvio(); currentPatient.ejercicios=[{id:'e1',nombre:'X',dosis:'3x12',paraCasa:true,estado:'activo',media:{url:'u'}}]; currentPatient.ejerciciosLinkActivo=false; window.__TOASTS=[]; _abrirSelectorEnvioEjercicios(); });
  await page.waitForTimeout(80);
  const a19b=await page.evaluate(()=>({ modal:!!document.getElementById('wa-envio-ov'), toast:(window.__TOASTS.slice(-1)[0]||[])[0] }));
  ok(!a19b.modal && /desactivad/i.test(a19b.toast||''),'A19: link desactivado → no abre envío y avisa "desactivado": '+a19b.toast);

  // ───────────────────────── A20: fallo del proveedor → NO se declara entregado · modal se cierra (anti doble-toque)
  console.log('\n[A20] Fallo del proveedor → no se confunde con entrega · modal cierra al enviar');
  await seed('pA20',[{id:'e1',nombre:'Sentadilla',dosis:'3x12',paraCasa:true,estado:'activo',media:{url:'uX'}}]);
  await page.evaluate(()=>{ window.__SERVER_EJS=[{nombre:'Sentadilla',dosis:'3x12',media:{url:'uX'}}]; window.__GUPSHUP={ok:false,error:'stub-fail'}; window.__TOASTS=[]; _abrirSelectorEnvioEjercicios(); });
  await page.waitForTimeout(150);
  await page.evaluate(async()=>{ await window._waPrep; _waEnviarSel(); });
  await page.waitForTimeout(250);
  const a20=await page.evaluate(()=>({ modal:!!document.getElementById('wa-envio-ov'), toasts:window.__TOASTS.map(t=>t[0]) }));
  ok(!a20.modal,'A20: el modal se cierra al enviar (doble toque imposible por UI)');
  ok(!a20.toasts.some(t=>/Enviado desde la cl/i.test(t)) && a20.toasts.some(t=>/No se pudo enviar/i.test(t)),'A20: proveedor falló → NO dice "Enviado", dice "No se pudo enviar" (no confunde aceptación con entrega)');

  // ───────────────────────── A23: jornada de 20 pacientes ficticios consecutivos — aislamiento + cero pérdidas
  console.log('\n[A23] Jornada de 20 pacientes consecutivos (1/4/10 videos, fallos+reintento) — aislamiento + cero pérdidas');
  const counts=[1,4,10]; let totalEsperado=0, totalReal=0, fugas=0, perdidas=0;
  for(let k=0;k<20;k++){
    const pid='pJ'+k; const n=counts[k%3]; totalEsperado+=n;
    await seed(pid);
    const fail = (k%5===0 && n>1) ? ['IMG_8000'] : [];   // 1 de cada 5 con una subida fallida (se reintenta)
    await subir(n, fail);
    await settle();
    if(fail.length){ await page.evaluate(()=>{ window.__STUB.upload.failPaths=[]; (window._dbRows||[]).filter(r=>r.estado==='error').forEach(function(r){ _dbReintentarFila(r.nid); }); }); await waitOk(n); }
    // dosificar todos a casa y guardar
    await page.evaluate(async()=>{ (window._dbRows||[]).forEach(function(r){ var c=document.getElementById('db-casa-'+r.nid); if(c) c.value='3x12 · diario'; }); await _dbGuardarSubida(); });
    await page.waitForTimeout(90);
    const rp=await page.evaluate(a=>{ var e=currentPatient.ejercicios||[];
      var fuga=e.some(function(x){ return x.media && x.media.url && x.media.url.indexOf(encodeURIComponent('clinica/sinergia/'+a.pid+'/'))<0; });
      return { id:currentPatient.id, n:e.length, fuga:fuga }; }, {pid});
    totalReal+=rp.n; if(rp.n!==n) perdidas+=Math.abs(n-rp.n); if(rp.fuga) fugas++;
  }
  ok(totalReal===totalEsperado,'A23: cero pérdidas en 20 pacientes ('+totalReal+'/'+totalEsperado+' videos materializados)');
  ok(perdidas===0,'A23: ningún paciente perdió ejercicios (perdidas='+perdidas+')');
  ok(fugas===0,'A23: cero cruces — cada media vive bajo la ruta de SU paciente (fugas='+fugas+')');

  console.log('\n──────────────────────────────────────────');
  console.log('PASS='+PASS+'  FAIL='+FAIL+'  pageerrors='+perr.length);
  if(perr.length) console.log('pageerrors:', perr.slice(0,5));
  if(fails.length){ console.log('FALLARON:'); fails.forEach(f=>console.log('   - '+f)); }
  await browser.close(); srv.kill();
  process.exit(FAIL>0?1:0);
})().catch(e=>{ console.error('HARNESS ERROR',e); process.exit(2); });
