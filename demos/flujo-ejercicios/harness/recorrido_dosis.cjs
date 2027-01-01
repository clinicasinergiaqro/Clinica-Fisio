// PRUEBAS de los ATAJOS DE DOSIS SEPARADOS (series/frecuencia, UNA sola lógica) + GUARDADO PARCIAL,
// contra las funciones REALES de index.html en la réplica aislada (stub de Firebase). Cubre los 5
// puntos que pidió Carlos:
//   1) 6 favoritos en orden exacto · 2) frecuencia independiente + unificar "días alternos"
//   3) conservar personalizaciones (tempo/indicaciones) + confirmar antes de reemplazar algo ambiguo
//   4) misma lógica en las 4 superficies (tid: db-all-dosis / db-sh-dose / ej-dosis / per-fila)
//   5) guardado parcial: lo tecleado en filas pendientes sobrevive al reabrir y al reintento
// + RECORRIDO completo de 10 videos con indicaciones personalizadas, cambio de frecuencia y un video
//   fallido, comprobando que NADA se pierde.
// Correr: node demos/flujo-ejercicios/harness/recorrido_dosis.cjs
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'); const path = require('path');
const REPO = '/home/user/Clinica-Fisio';
const STUB = fs.readFileSync(path.join(REPO, 'demos/flujo-ejercicios/harness/stub_firebase.js'), 'utf8');
const PORT = 8097;

let PASS = 0, FAIL = 0;
function ok(cond, msg){ if(cond){ PASS++; console.log('  ✓ ' + msg); } else { FAIL++; console.log('  ✗ ' + msg); } }

(async () => {
  const srv = spawn('python3', ['-m','http.server', String(PORT)], { cwd: REPO, stdio:'ignore' });
  await new Promise(r=>setTimeout(r,900));
  const browser = await chromium.launch({ args:['--no-sandbox'] });
  const page = await browser.newPage();
  const perr = [];
  page.on('pageerror', e=> perr.push(e.message));
  await page.route(/gstatic\.com\/firebasejs/, r=>r.abort());
  await page.route(/\/sw\.js(\?|$)/, r=>r.abort());
  await page.addInitScript(STUB);
  await page.addInitScript(()=>{ window.__STUB = { upload:{ stepMs:45, chunks:5, failPaths:[] } }; });
  await page.goto(`http://localhost:${PORT}/index.html`, { waitUntil:'domcontentloaded', timeout:20000 });
  await page.waitForTimeout(1500);

  await page.evaluate(()=>{
    window.__SAVES = [];
    saveDB = async function(k,v,opts){ window.__SAVES.push({k, camposHist:opts&&opts.camposHist}); if(window.__FORCE_SAVE_FAIL) return {ok:false}; return { ok:true, guardados:(v||[]).length }; };
    try{ window.showToast = function(){}; }catch(_){}
    currentUser = { role:'terapeuta', name:'Zara' };
  });

  // ===================================================== 1) FAVORITOS + FRECUENCIA UNIFICADA
  console.log('\n[1] 6 favoritos en orden + frecuencia unificada');
  const consts = await page.evaluate(()=>({
    vol: _DB_DOSIS_VOL.slice(),
    frec: _DB_DOSIS_FREC.slice(),
    esFrecLegacy: window._dbEsFrec('días alternos'),
    esFrecUnif: window._dbEsFrec('un día sí, un día no')
  }));
  ok(JSON.stringify(consts.vol)===JSON.stringify(['3×12','3×12–15','3×10','3×15','4×12','4×10']), '6 favoritos en el orden exacto: '+consts.vol.join(' · '));
  ok(consts.frec.indexOf('días alternos')<0, '"días alternos" YA NO está como opción (unificado)');
  ok(consts.frec.indexOf('un día sí, un día no')>=0, '"un día sí, un día no" es la opción única');
  ok(consts.esFrecLegacy===true, '"días alternos" legado se sigue RECONOCIENDO como frecuencia (dosis viejas)');
  ok(consts.esFrecUnif===true, '"un día sí, un día no" se reconoce como frecuencia');

  // ===================================================== 2) MISMA LÓGICA EN 4 SUPERFICIES (tid)
  console.log('\n[2] Una sola lógica en las 4 superficies (por id de campo destino)');
  const multi = await page.evaluate(()=>{
    var out={};
    ['db-all-dosis','db-sh-dose','ej-dosis','db-casa-FILA1'].forEach(function(tid){
      var el=document.createElement('input'); el.id=tid; document.body.appendChild(el);
      el.value=''; window._dbPonerVol('3×12', tid); window._dbPonerFrec('diario', tid);
      out[tid]=el.value; document.body.removeChild(el);
    });
    return out;
  });
  ok(multi['db-all-dosis']==='3×12 · diario', 'subida (db-all-dosis): '+multi['db-all-dosis']);
  ok(multi['db-sh-dose']==='3×12 · diario', 'barra fija (db-sh-dose): '+multi['db-sh-dose']);
  ok(multi['ej-dosis']==='3×12 · diario', 'edición individual (ej-dosis): '+multi['ej-dosis']);
  ok(multi['db-casa-FILA1']==='3×12 · diario', 'por fila (db-casa-*): '+multi['db-casa-FILA1']);

  // ===================================================== 3) FRECUENCIA INDEPENDIENTE
  console.log('\n[3] Frecuencia independiente de las series');
  const indep = await page.evaluate(()=>{
    var el=document.createElement('input'); el.id='t3'; document.body.appendChild(el); var o=[];
    el.value=''; window._dbPonerVol('3×10','t3');                 o.push(el.value); // 3×10
    window._dbPonerFrec('diario','t3');                           o.push(el.value); // 3×10 · diario
    window._dbPonerVol('4×12','t3');                              o.push(el.value); // 4×12 · diario (series cambia, FREC se conserva)
    window._dbPonerFrec('un día sí, un día no','t3');             o.push(el.value); // 4×12 · un día sí, un día no (freq cambia, SERIES se conserva)
    window._dbPonerFrec('diario','t3');                           o.push(el.value); // 4×12 · diario (reemplaza freq, no apila)
    document.body.removeChild(el); return o;
  });
  ok(indep[2]==='4×12 · diario', 'cambiar SERIES conserva la frecuencia: '+indep[2]);
  ok(indep[3]==='4×12 · un día sí, un día no', 'cambiar FRECUENCIA conserva las series: '+indep[3]);
  ok(indep[4]==='4×12 · diario', 'otra frecuencia la REEMPLAZA (no apila): '+indep[4]);

  // ===================================================== 4) CONSERVAR PERSONALIZACIONES (tempo/indic)
  console.log('\n[4] Conservar texto libre (tempo / indicaciones) al componer');
  const cons = await page.evaluate(()=>{
    var el=document.createElement('input'); el.id='t4'; document.body.appendChild(el); var o={};
    el.value='3×15 · tempo 3-3 · diario'; window._dbPonerVol('4×12','t4');            o.volKeepTempo=el.value;
    el.value='3×15 · tempo 3-3 · diario'; window._dbPonerFrec('2 veces al día','t4');  o.frecKeepTempo=el.value;
    el.value='3×15 · mantén la última 10 s'; window._dbPonerFrec('diario','t4');       o.frecAppend=el.value;
    document.body.removeChild(el); return o;
  });
  ok(cons.volKeepTempo==='4×12 · tempo 3-3 · diario', 'cambiar series NO borra tempo ni frecuencia: '+cons.volKeepTempo);
  ok(cons.frecKeepTempo==='3×15 · tempo 3-3 · 2 veces al día', 'cambiar frecuencia NO borra tempo ni series: '+cons.frecKeepTempo);
  ok(cons.frecAppend==='3×15 · mantén la última 10 s · diario', 'frecuencia se añade conservando la indicación libre: '+cons.frecAppend);

  // ===================================================== 5) DOSIS AMBIGUA → CONFIRMAR ANTES DE REEMPLAZAR
  console.log('\n[5] Dosis manual ambigua: conservar y pedir confirmación');
  const amb = await page.evaluate(()=>{
    var el=document.createElement('input'); el.id='t5'; document.body.appendChild(el); var o={};
    // confirm=false → NO se toca (conserva el contenido)
    window.confirm=function(){ return false; };
    el.value='3×15 y mantén la última 10 s'; window._dbPonerVol('4×12','t5');  o.cancelado=el.value;
    // confirm=true → reemplaza SOLO el token de series, conserva el resto del texto libre
    window.confirm=function(){ return true; };
    el.value='3×15 y mantén la última 10 s'; window._dbPonerVol('4×12','t5');  o.aceptado=el.value;
    // HSR (prescripción completa) sobre campo con texto → confirma; con cancelar conserva
    window.confirm=function(){ return false; };
    el.value='3×15 · diario'; window._dbPonerFull('HSR 3×15 (15RM) · tempo 3-3 · 3×/sem','t5'); o.hsrCancel=el.value;
    window.confirm=function(){ return true; };
    el.value='3×15 · diario'; window._dbPonerFull('HSR 3×15 (15RM) · tempo 3-3 · 3×/sem','t5'); o.hsrOk=el.value;
    document.body.removeChild(el); return o;
  });
  ok(amb.cancelado==='3×15 y mantén la última 10 s', 'Cancelar: la dosis manual queda INTACTA: '+amb.cancelado);
  ok(amb.aceptado==='4×12 y mantén la última 10 s', 'Aceptar: cambia solo las series, conserva "y mantén la última 10 s": '+amb.aceptado);
  ok(amb.hsrCancel==='3×15 · diario', 'HSR cancelado: no reemplaza');
  ok(amb.hsrOk==='HSR 3×15 (15RM) · tempo 3-3 · 3×/sem', 'HSR aceptado: aplica la prescripción completa');

  // ===================================================== 6) RECORRIDO 10 VIDEOS + GUARDADO PARCIAL
  console.log('\n[6] Recorrido 10 videos: indicaciones personalizadas + cambio de frecuencia + 1 fallido → nada se pierde');
  await page.evaluate(()=>{
    currentPatient = { id:'pW', name:'Paciente W', terapeuta:'Zara', ejercicios:[] };
    patientsDB=[currentPatient]; window._dbRows=[]; window._dbMode='existente';
    window.confirm=function(){ return true; };
    window.__STUB.upload.failPaths = ['IMG_7905'];   // un video falla
    window.__files = Array.from({length:10}, (_,i)=> new File([new Uint8Array(400000)], 'IMG_'+(7900+i)+'.mp4', {type:'video/mp4'}));
    _subirVariosEjercicios({ target:{ files: window.__files, value:'' } });
  });
  await page.waitForTimeout(80);
  const abreInstante = await page.evaluate(()=>({ overlay:!!document.getElementById('dosis-bloque-overlay'), filas:document.querySelectorAll('input[id^="db-nombre-"]').length, ejs:(currentPatient.ejercicios||[]).length }));
  ok(abreInstante.overlay && abreInstante.filas===10, 'el dosificador abre al instante con las 10 filas mientras suben');
  ok(abreInstante.ejs===0, 'currentPatient.ejercicios intacto (0) hasta «Guardar»');
  // esperar a que terminen las subidas (9 ok + 1 error)
  await page.waitForFunction(()=> (window._dbRows||[]).length===10 && (window._dbRows||[]).filter(r=>r.estado==='ok').length===9 && (window._dbRows||[]).filter(r=>r.estado==='error').length===1, { timeout:8000 });
  // Row A (OK, casa): dosis por el PANEL (compose + aplicar a seleccionado) con CAMBIO DE FRECUENCIA + indicaciones
  const rowA = await page.evaluate(()=>{
    var ok=(window._dbRows||[]).filter(r=>r.estado==='ok'); var A=ok[0];
    document.getElementById('db-sel-'+A.nid).checked=true; _dbActualizarContadorSel();
    _dbSetTgt('all','casa');
    window._dbPonerVol('3×12','db-all-dosis'); window._dbPonerFrec('diario','db-all-dosis'); window._dbPonerFrec('un día sí, un día no','db-all-dosis'); // cambio de frecuencia
    document.getElementById('db-all-indic').value='Control lento en la bajada';
    _dbAplicar(true);
    document.getElementById('db-nombre-'+A.nid).value='Sentadilla asistida';
    return { nid:A.nid, casa:document.getElementById('db-casa-'+A.nid).value, indic:document.getElementById('db-indic-'+A.nid).value };
  });
  ok(rowA.casa==='3×12 · un día sí, un día no', 'Row A: dosis por el panel con cambio de frecuencia → '+rowA.casa);
  ok(rowA.indic==='Control lento en la bajada', 'Row A: indicación personalizada aplicada');
  // Row F (el FALLIDO): teclear nombre + dosis (compose) + indicaciones + destino clínica ANTES de guardar
  const errnidBefore = await page.evaluate(()=>{
    var F=(window._dbRows||[]).find(r=>r.estado==='error');
    document.getElementById('db-nombre-'+F.nid).value='Puente de glúteo';
    window._dbPonerVol('3×10','db-casa-'+F.nid); window._dbPonerFrec('diario','db-casa-'+F.nid);
    document.getElementById('db-hoy-'+F.nid).value='3×10 · en consulta';
    document.getElementById('db-indic-'+F.nid).value='Sin dolor, rango cómodo';
    _dbDestino(F.nid,'clinica');
    return F.nid;
  });
  // GUARDAR → materializa 9, deja 1 pendiente, reabre con la pendiente
  await page.evaluate(async()=>{ await _dbGuardarSubida(); });   // [REV04] _dbGuardarTodos(subida)=grabar siguiente; materializa _dbGuardarSubida
  await page.waitForTimeout(250);
  const trasParcial = await page.evaluate((errnid)=>{
    var e=(currentPatient.ejercicios||[]);
    return {
      ejs:e.length,
      reabierto:!!document.getElementById('dosis-bloque-overlay'),
      filasAhora:document.querySelectorAll('input[id^="db-nombre-"]').length,
      // valores de la fila pendiente DESPUÉS del reabrir (deben sobrevivir)
      nombre:(document.getElementById('db-nombre-'+errnid)||{}).value,
      casa:(document.getElementById('db-casa-'+errnid)||{}).value,
      hoy:(document.getElementById('db-hoy-'+errnid)||{}).value,
      indic:(document.getElementById('db-indic-'+errnid)||{}).value,
      destino:(document.getElementById('db-dest-'+errnid)||{}).value,
      camposHist:(window.__SAVES[window.__SAVES.length-1]||{}).camposHist
    };
  }, errnidBefore);
  ok(trasParcial.ejs===9, 'guardado PARCIAL: 9 materializados, 1 pendiente');
  ok(trasParcial.reabierto && trasParcial.filasAhora===1, 'reabre el dosificador SOLO con la fila pendiente');
  ok(trasParcial.nombre==='Puente de glúteo', 'la fila pendiente CONSERVA el nombre tecleado tras el guardado parcial');
  ok(trasParcial.casa==='3×10 · diario', 'conserva la dosis de casa (con cambio de frecuencia): '+trasParcial.casa);
  ok(trasParcial.hoy==='3×10 · en consulta', 'conserva la dosis de HOY');
  ok(trasParcial.indic==='Sin dolor, rango cómodo', 'conserva las indicaciones personalizadas');
  ok(trasParcial.destino==='clinica', 'conserva el destino (Solo clínica)');
  ok(JSON.stringify(trasParcial.camposHist)===JSON.stringify(['ejercicios']), 'guarda con camposHist=[ejercicios]');
  // REINTENTAR el fallido (ahora sin failPaths) → sube → Guardar de nuevo → 10 total, nada perdido
  await page.evaluate((errnid)=>{ window.__STUB.upload.failPaths=[]; _dbReintentarFila(errnid); }, errnidBefore);
  await page.waitForFunction(()=> (window._dbRows||[]).length>0 && window._dbRows[0].estado==='ok', { timeout:8000 });
  await page.evaluate(async()=>{ await _dbGuardarSubida(); });   // [REV04] _dbGuardarTodos(subida)=grabar siguiente; materializa _dbGuardarSubida
  await page.waitForTimeout(250);
  const fin = await page.evaluate((errnid)=>{
    var e=(currentPatient.ejercicios||[]);
    var F=e.find(x=>x.id===errnid);
    var rutina=(typeof _ejEnRutina==='function')? e.filter(x=>_ejEnRutina(x)) : e.filter(x=>x.estado==='activo'&&x.privado!==true&&x.paraCasa!==false);
    return {
      total:e.length,
      F: F?{nombre:F.nombre, dosis:F.dosis, dosisHoy:F.dosisHoy, indic:F.indicaciones, paraCasa:F.paraCasa}:null,
      rutinaN:rutina.length,
      rutinaTieneF:rutina.some(x=>x.id===errnid),
      pendientes:e.filter(x=> x.pendienteDosis===true || x.estado==='borrador').length,
      fugaHoy:rutina.some(x=> String(x.dosis||'').indexOf('en consulta')>=0)
    };
  }, errnidBefore);
  ok(fin.total===10, 'tras reintento + guardar: los 10 ejercicios están (nada se perdió): '+fin.total);
  ok(fin.F && fin.F.nombre==='Puente de glúteo' && fin.F.dosis==='3×10 · diario' && fin.F.dosisHoy==='3×10 · en consulta' && fin.F.indic==='Sin dolor, rango cómodo', 'el video que falló conserva TODO lo tecleado: '+JSON.stringify(fin.F));
  ok(fin.F && fin.F.paraCasa===false, 'y su destino clínica (paraCasa:false)');
  // [REV01 P0-02] Antes este recorrido dejaba los 8 casa SIN dosis como publicables (rutinaN===9) → ESE
  // era el defecto P0-02. Ahora casa-sin-dosis → borrador NO publicable: en la rutina queda solo el casa
  // CON dosis (Row A). Aserción CORREGIDA (no relajada) + reforzada con el conteo de pendientes.
  ok(fin.rutinaN===1 && !fin.rutinaTieneF, 'la rutina del paciente = solo casa CON dosis (1); excluye Solo clínica: '+fin.rutinaN);
  ok(fin.pendientes===8, 'los 8 casa SIN dosis quedan pendientes (borrador, NO publicables): '+fin.pendientes);
  ok(!fin.fugaHoy, 'la dosis de HOY nunca se envía al paciente (solo e.dosis = casa)');

  // ===================================================== 7) PLANTILLA HSR REAL: cambiar frecuencia reemplaza 3×/sem
  console.log('\n[7] Plantilla HSR real: cambiar la frecuencia REEMPLAZA 3×/sem (una sola frecuencia, resto intacto)');
  const hsr = await page.evaluate(()=>{
    var el=document.createElement('input'); el.id='t7'; document.body.appendChild(el); var o={};
    o.tpl=_DB_DOSIS_HSR[0];                       // "HSR 3×15 (15RM) · tempo 3-3 · 3×/sem"
    o.abbr=window._dbEsFrec('3×/sem');            // la abreviatura debe reconocerse como frecuencia
    window.confirm=function(){ return true; };
    el.value=''; window._dbPonerFull(o.tpl,'t7'); // aplica la plantilla HSR completa
    window._dbPonerFrec('un día sí, un día no','t7'); o.cambiada=el.value;
    window._dbPonerFrec('diario','t7');                o.otraVez=el.value;
    document.body.removeChild(el); return o;
  });
  ok(hsr.tpl==='HSR 3×15 (15RM) · tempo 3-3 · 3×/sem', 'plantilla HSR trae "3×/sem" como frecuencia: '+hsr.tpl);
  ok(hsr.abbr===true, 'reconoce "3×/sem" como frecuencia (abreviatura de los atajos/dosis existentes)');
  ok(hsr.cambiada==='HSR 3×15 (15RM) · tempo 3-3 · un día sí, un día no', 'HSR: cambiar frecuencia REEMPLAZA 3×/sem conservando serie+RM+tempo: '+hsr.cambiada);
  ok(hsr.cambiada.split(' · ').length===3, 'queda UNA sola frecuencia (3 segmentos, no se apiló una 2ª): '+hsr.cambiada.split(' · ').length);
  ok(hsr.cambiada.indexOf('/sem')<0, 'el "3×/sem" viejo ya NO está');
  ok(hsr.otraVez==='HSR 3×15 (15RM) · tempo 3-3 · diario' && hsr.otraVez.split(' · ').length===3, 'cambiarla otra vez sigue dejando UNA frecuencia: '+hsr.otraVez);

  // ===================================================== 8) FRECUENCIA MANUAL AMBIGUA → conservar + confirmar
  console.log('\n[8] Frecuencia escrita a mano (ambigua): conservar el texto y pedir confirmación');
  const ambF = await page.evaluate(()=>{
    var el=document.createElement('input'); el.id='t8'; document.body.appendChild(el); var o={};
    window.confirm=function(){ return false; };  // cancelar → intacto
    el.value='3×15 todos los días, descansa domingo'; window._dbPonerFrec('diario','t8'); o.cancel=el.value;
    window.confirm=function(){ return true; };    // aceptar → reemplaza SOLO la frecuencia embebida
    el.value='3×15 todos los días, descansa domingo'; window._dbPonerFrec('diario','t8'); o.ok=el.value;
    // abreviatura (2/día) ACOMPAÑADA de indicación → NO es frecuencia completa → confirma, no borra la indicación
    o.abbrSola=window._dbEsFrec('2/día');            // abreviatura SOLA sí es frecuencia completa
    o.abbrConInd=window._dbEsFrec('2/día, descansa domingo'); // con indicación NO
    window.confirm=function(){ return false; };
    el.value='3×12 · 2/día, descansa domingo'; window._dbPonerFrec('diario','t8'); o.abbrCancel=el.value;
    window.confirm=function(){ return true; };
    el.value='3×12 · 2/día, descansa domingo'; window._dbPonerFrec('diario','t8'); o.abbrOk=el.value;
    el.value='3×12 · 2/día'; window._dbPonerFrec('diario','t8'); o.bare=el.value; // abreviatura sola → reemplazo directo
    document.body.removeChild(el); return o;
  });
  ok(ambF.cancel==='3×15 todos los días, descansa domingo', 'Cancelar: deja la frecuencia manual INTACTA');
  ok(ambF.ok==='3×15 diario, descansa domingo', 'Aceptar: reemplaza "todos los días" por "diario", conserva el resto: '+ambF.ok);
  ok(ambF.abbrSola===true, '"2/día" sola (todo el segmento) SÍ es frecuencia completa');
  ok(ambF.abbrConInd===false, '"2/día, descansa domingo" NO es frecuencia completa (lleva indicación)');
  ok(ambF.abbrCancel==='3×12 · 2/día, descansa domingo', 'abreviatura + indicación · Cancelar: conserva TODO (no borra "descansa domingo")');
  ok(ambF.abbrOk==='3×12 · diario, descansa domingo', 'abreviatura + indicación · Aceptar: cambia SOLO la frecuencia, conserva la indicación: '+ambF.abbrOk);
  ok(ambF.bare==='3×12 · diario', 'abreviatura SOLA se reemplaza directo (sin confirmar): '+ambF.bare);

  ok(perr.length===0, 'sin errores de página (pageerrors='+perr.length+(perr.length?': '+perr.join(' | '):'')+')');
  console.log('\n==================================================');
  console.log('RESULTADO: ' + PASS + ' ✓  ·  ' + FAIL + ' ✗   (pageerrors: ' + perr.length + ')');
  console.log('==================================================');
  await browser.close(); srv.kill();
  process.exit(FAIL ? 1 : 0);
})().catch(e=>{ console.error('FATAL', e); process.exit(2); });
