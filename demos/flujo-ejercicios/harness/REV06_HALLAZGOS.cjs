// REV06 — REPRODUCCIÓN de los 7 hallazgos de ChatGPT (§3 de la orden), contra las funciones REALES de
// index.html en la réplica aislada (stub de Firebase, IndexedDB real del navegador). Sirve de:
//   (a) evidencia ANTES del fix (corrido sobre origin/main → confirma los hallazgos), y
//   (b) prueba de regresión DESPUÉS del fix (corrido sobre la rama REV06 → los que eran bug pasan a OK,
//       y H1/H2/H4 —comportamiento correcto/observaciones— se mantienen).
// El modo lo fija la variable EXPECT: 'bug' (reproducción en producción) o 'fixed' (tras REV06).
//   EXPECT=bug   node demos/flujo-ejercicios/harness/REV06_HALLAZGOS.cjs
//   EXPECT=fixed node demos/flujo-ejercicios/harness/REV06_HALLAZGOS.cjs
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'); const path = require('path');
const REPO = '/home/user/Clinica-Fisio';
const STUB = fs.readFileSync(path.join(REPO, 'demos/flujo-ejercicios/harness/stub_firebase.js'), 'utf8');
const PORT = 8092;
const EXPECT = (process.env.EXPECT || 'bug').toLowerCase();  // 'bug' | 'fixed'

let PASS = 0, FAIL = 0;
function ok(cond, msg){ if(cond){ PASS++; console.log('  ✓ ' + msg); } else { FAIL++; console.log('  ✗ ' + msg); } }

(async () => {
  const srv = spawn('python3', ['-m','http.server', String(PORT)], { cwd: REPO, stdio:'ignore' });
  await new Promise(r=>setTimeout(r,900));
  const browser = await chromium.launch({ args:['--no-sandbox'] });
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const perr = [];
  page.on('pageerror', e=> perr.push(e.message));
  await page.route(/gstatic\.com\/firebasejs/, r=>r.abort());
  await page.route(/\/sw\.js(\?|$)/, r=>r.abort());
  await page.addInitScript(STUB);
  await page.addInitScript(()=>{ window.__STUB = { upload:{ stepMs:5000, chunks:8, failPaths:[] } }; }); // subida lenta: no termina durante el test
  await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil:'domcontentloaded', timeout:20000 });
  await page.waitForTimeout(1500);

  // Semilla mínima: paciente activo + terapeuta + saveDB instrumentado + showToast espía.
  await page.evaluate(()=>{
    window.__TOASTS = []; window.__SAVE_T = [];
    try{ window.showToast = function(m,t){ window.__TOASTS.push({m:String(m||''), t:t||'', ts:Date.now()}); }; }catch(_){}
    saveDB = async function(k,v,opts){
      // saveDB tarda (ACK NO inmediato) para poder medir verde-antes-de-ACK.
      await new Promise(r=>setTimeout(r, 120));
      window.__SAVE_T.push(Date.now());
      if(window.__FORCE_SAVE_FAIL) return {ok:false};
      return { ok:true, guardados:(v||[]).length };
    };
    currentUser = { role:'terapeuta', name:'Zara' };
    currentPatient = { id:'pREV06', name:'Paciente Prueba', terapeuta:'Zara', ejercicios:[] };
    patientsDB = [currentPatient];
    window._exMaxConc = 2; // explícito
  });
  // helper: construir una lista de File (n videos + m fotos) y un ev sintético
  async function capturar(nv, nf){
    await page.evaluate(({nv,nf})=>{
      var files=[];
      for(var i=0;i<nv;i++){ files.push(new File([new Blob([new Uint8Array(2000)])], 'vid'+i+'.mp4', {type:'video/mp4'})); }
      for(var j=0;j<nf;j++){ files.push(new File([new Blob([new Uint8Array(1500)])], 'foto'+j+'.jpg', {type:'image/jpeg'})); }
      var ev={ target:{ files:files, value:'x' } };
      window.__cap = _subirVariosEjercicios(ev);   // async
    }, {nv,nf});
    await page.waitForTimeout(700);
  }

  // ═══════════════════════════════════ H1 ═══════════════════════════════════
  console.log('\n[H1] Lote mixto 3 videos + 2 fotos → 5 filas, 2 subiendo, 3 en cola (concurrencia 2)');
  await capturar(3,2);
  const h1 = await page.evaluate(()=>{
    var rows=(window._dbRows||[]);
    var c={subiendo:0,encolado:0,ok:0,error:0,otro:0};
    rows.forEach(function(r){ if(c[r.estado]!=null) c[r.estado]++; else c.otro++; });
    return { n:rows.length, c:c };
  });
  ok(h1.n===5, '5 filas creadas (tres videos + dos fotos): '+h1.n);
  ok(h1.c.subiendo===2, '2 subidas simultáneas (concurrencia 2): '+h1.c.subiendo);
  ok(h1.c.encolado===3, '3 en cola esperando turno: '+h1.c.encolado);

  // ═══════════════════════════════════ H2 ═══════════════════════════════════
  console.log('\n[H2] Dosificación grupal e individual funcional');
  const h2 = await page.evaluate(()=>{
    var ids=(window._dbIds||[]).slice(0,5);
    // individual: escribir en una fila y leerla
    var f0=document.getElementById('db-casa-'+ids[0]); if(f0) f0.value='3×12 · diario';
    var leidoInd=_dbLeerFila(ids[0]).dCasa;
    // grupal: aplicar a todos
    var ad=document.getElementById('db-all-dosis'); if(ad) ad.value='4×10';
    window._dbTgt={all:'casa'}; _dbSetTgt('all','casa'); _dbAplicar(false);
    var todos=ids.every(function(id){ var c=document.getElementById('db-casa-'+id); return c && c.value==='4×10'; });
    return { leidoInd:leidoInd, grupalTodos:todos };
  });
  ok(h2.leidoInd==='3×12 · diario', 'edición individual de una fila funciona: '+h2.leidoInd);
  ok(h2.grupalTodos===true, 'dosificación grupal "a todos" escribe casa en las 5 filas');

  // ═══════════════════════════════════ H3 ═══════════════════════════════════
  console.log('\n[H3] _dbRowHTML NO contiene atajos individuales (series/reps) — gap a corregir');
  const h3 = await page.evaluate(()=>{
    var r={ nid:'rX', nombre:'x', estado:'subiendo', media:null, dCasa:'', dHoy:'', indic:'', destino:'casa' };
    var html=_dbRowHTML(r,'');
    // atajo individual = un chip que invoque _dbPonerVol/_dbPonerFrec sobre el campo db-casa de ESA fila
    var tieneChips=/_dbPonerVol\(|_dbPonerFrec\(|_dbPickerDosisHTML/.test(html);
    var chipClase=(html.match(/chip-quick/g)||[]).length;
    return { tieneChips:tieneChips, chipClase:chipClase, len:html.length };
  });
  if(EXPECT==='bug'){
    ok(h3.tieneChips===false, 'CONFIRMADO: la fila no trae atajos de dosis (hay que escribir a mano) — chips='+h3.chipClase);
  } else {
    ok(h3.tieneChips===true, 'CORREGIDO: la fila ahora trae atajos de dosis individuales — chips='+h3.chipClase);
  }

  // ═══════════════════════════════════ H4 ═══════════════════════════════════
  console.log('\n[H4] Panel grupal DESPUÉS de las tarjetas (modo subida) — observación de diseño');
  const h4 = await page.evaluate(()=>{
    var ov=document.getElementById('dosis-bloque-overlay'); var html=ov?ov.innerHTML:'';
    var iRows=html.indexOf('id="db-rows"');
    var iGrupo=html.indexOf('id="db-all-dosis"');
    var enDetails=/<details[^>]*>[\s\S]*id="db-all-dosis"/.test(html);
    return { iRows:iRows, iGrupo:iGrupo, despues:(iGrupo>iRows), enDetails:enDetails };
  });
  ok(h4.iRows>=0 && h4.iGrupo>=0, 'overlay abierto con filas y panel grupal presentes');
  ok(h4.despues===true, 'el panel grupal aparece DESPUÉS de las tarjetas (ejercicio activo primero)');
  ok(h4.enDetails===true, 'el panel grupal va colapsado en <details> (no estorba el flujo rápido)');

  // cerrar overlay para aislar H5..H7
  await page.evaluate(()=>{ try{ _dbCerrar(true); }catch(_){} window._dbRows=[]; window._dbMode='existente'; });

  // ═══════════════════════════════════ H5 ═══════════════════════════════════
  console.log('\n[H5] _subirVariosEjercicios con video OFFLINE: ¿rechaza antes del respaldo IndexedDB?');
  await page.evaluate(async ()=>{
    // limpiar journal previo
    try{ var ks=await idbGetAllKeys(); for(var i=0;i<ks.length;i++){ if(String(ks[i]).indexOf('ex_stage_')===0){ var db=await initIDB(); var tx=db.transaction('media','readwrite'); tx.objectStore('media').delete(ks[i]); } } }catch(_){}
    window.__TOASTS=[];
  });
  await ctx.setOffline(true);
  await page.evaluate(()=>{ window.__rowsAntes=(window._dbRows||[]).length; });
  await capturar(1,0); // 1 video, offline
  const h5 = await page.evaluate(async ()=>{
    var rows=(window._dbRows||[]).length;
    var ks=[]; try{ ks=(await idbGetAllKeys()).filter(function(k){return String(k).indexOf('ex_stage_')===0;}); }catch(_){}
    var toastSin=window.__TOASTS.some(function(t){ return /sin conexi/i.test(t.m); });
    var estados=(window._dbRows||[]).map(function(r){return r.estado;});
    return { rows:rows, journaled:ks.length, toastSin:toastSin, estados:estados };
  });
  await ctx.setOffline(false);
  if(EXPECT==='bug'){
    ok(h5.journaled===0 && h5.rows===0 && h5.toastSin, 'CONFIRMADO: offline rechaza el video ANTES de respaldarlo (0 filas, 0 journal, toast "sin conexión")');
  } else {
    ok(h5.journaled>=1 && h5.rows>=1, 'CORREGIDO: offline ACEPTA el video, lo respalda en journal ('+h5.journaled+') y lo encola ('+h5.rows+' fila[s])');
    ok(h5.estados.some(function(e){return /offline|encolado|pend/i.test(e);}), 'la fila offline queda en estado de espera de conexión: '+h5.estados.join(','));
  }

  // ═══════════════════════════════════ H6 ═══════════════════════════════════
  console.log('\n[H6] _dbGuardarTodos (modo subida): ¿avanza a la siguiente captura sin confirmar persistencia?');
  const h6 = await page.evaluate(async ()=>{
    // preparar 1 fila en modo subida
    window._dbMode='subida';
    window._dbRows=[{ nid:'h6a', opId:'h6a', nombre:'H6', estado:'subiendo', file:new File([new Blob([new Uint8Array(500)])],'h6.mp4',{type:'video/mp4'}), media:null, dCasa:'3×12', dHoy:'', indic:'', destino:'casa', ter:'Zara', pid:'pREV06', idx:0 }];
    _abrirDosisBloque(null,{modo:'subida'});
    // journal que NUNCA confirma (simula cuota/fallo durable)
    var journalResuelto=false;
    var origPut=window._exJournalPut;
    window._exJournalPut=function(r){ return new Promise(function(res){ window.__h6res=function(){journalResuelto=true;res(false);}; }); };
    var avanzo=false; var origOtro=window._exGrabarOtro;
    window._exGrabarOtro=function(){ avanzo=true; };
    var ret=_dbGuardarTodos();
    // dar microticks
    await new Promise(r=>setTimeout(r,60));
    var avanzoSinConfirmar=(avanzo && !journalResuelto);
    // restaurar
    window._exJournalPut=origPut; window._exGrabarOtro=origOtro;
    try{ _dbCerrar(true); }catch(_){}
    window._dbRows=[]; window._dbMode='existente';
    return { avanzo:avanzo, journalResuelto:journalResuelto, avanzoSinConfirmar:avanzoSinConfirmar, esPromise:(ret&&typeof ret.then==='function') };
  });
  if(EXPECT==='bug'){
    ok(h6.avanzoSinConfirmar===true, 'CONFIRMADO: abre la siguiente captura SIN esperar la confirmación del journal (fire-and-forget)');
  } else {
    ok(h6.avanzo===false, 'CORREGIDO: NO avanza mientras el journal no confirme (===true) la persistencia de las últimas dosis');
  }

  // ═══════════════════════════════════ H7 ═══════════════════════════════════
  console.log('\n[H7] _dbGuardarSubida: ¿anuncia "guardado" (verde) ANTES del ACK de saveDB?');
  const h7 = await page.evaluate(async ()=>{
    window.__TOASTS=[]; window.__SAVE_T=[];
    if(!currentPatient.ejercicios) currentPatient.ejercicios=[];
    window._dbMode='subida';
    window._dbRows=[{ nid:'h7a', opId:'h7a', nombre:'H7', estado:'ok', file:null, media:{url:'https://stub.local/o/x?alt=media',type:'video/mp4',name:'h7.mp4'}, dCasa:'3×12', dHoy:'', indic:'', destino:'casa', ter:'Zara', pid:'pREV06', idx:0 }];
    window._dbIds=['h7a'];
    var p=_dbGuardarSubida();
    // capturar el instante del primer toast de "guardado" (verde) vs el ACK de saveDB
    var tGuardado=null;
    var iv=setInterval(function(){ if(tGuardado==null){ var g=window.__TOASTS.find(function(t){ return t.t==='success' && /guardad/i.test(t.m); }); if(g) tGuardado=g.ts; } }, 5);
    await p; clearInterval(iv);
    var tAck=window.__SAVE_T[0]||null;
    var toasts=window.__TOASTS.map(function(t){return {m:t.m.slice(0,40),t:t.t,ts:t.ts};});
    try{ _dbCerrar(true); }catch(_){}
    window._dbRows=[]; window._dbMode='existente';
    return { tGuardado:tGuardado, tAck:tAck, verdePrematuro:(tGuardado!=null && tAck!=null && tGuardado < tAck), toasts:toasts };
  });
  if(EXPECT==='bug'){
    ok(h7.verdePrematuro===true, 'CONFIRMADO: el toast verde "guardado" se emite ANTES del ACK de saveDB (verde prematuro)');
  } else {
    ok(h7.verdePrematuro===false, 'CORREGIDO: el verde "sincronizado en expediente" solo tras el ACK de saveDB');
    ok(h7.toasts.some(function(t){ return /respald|sincroniz|subiend|guardando/i.test(t.m); }), 'antes del ACK hay un estado NEUTRO (respaldado/sincronizando), no verde prematuro');
  }

  console.log('\n[pageerrors] '+(perr.length? perr.join(' | ') : 'ninguno'));
  console.log('\n========== REV06 HALLAZGOS ('+EXPECT.toUpperCase()+') — '+PASS+' OK · '+FAIL+' FAIL ==========');
  await browser.close(); srv.kill();
  process.exit(FAIL>0?1:0);
})().catch(e=>{ console.error(e); process.exit(2); });
