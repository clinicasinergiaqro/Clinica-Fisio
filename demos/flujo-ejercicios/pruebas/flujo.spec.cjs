#!/usr/bin/env node
/* Pruebas REPRODUCIBLES del flujo de ejercicios (SUBIDA SIMULADA, no Storage real).
   Manejan la réplica demos/flujo-ejercicios/flujo_ejercicios.html con Playwright a través de los
   hooks window.__TEST, en modo determinista (window.__TEST_MANUAL=true => la subida NO avanza sola;
   la prueba decide cuándo completa o falla cada archivo).

   Cubre lo que pidió la revisión (ChatGPT/Carlos), incluidas las 5 correcciones de la 2a ronda:
     1/4/8 videos · dosificar durante la subida · fallo individual · reintento ·
     recuperación de borrador (video real -> PENDIENTE, no "listo") · cambio de paciente (sin fuga) ·
     cambio de nota del mismo paciente · dos dosis independientes + copia expresa · destino != dosis ·
     vista del paciente (solo casa+activo+subido+con dosis) · campos estructurados que recomponen sin
     contradecir el texto · flush al cerrar/2o plano · casa-sin-dosis pendiente · Grabar != Galeria.

   Correr:  node demos/flujo-ejercicios/pruebas/flujo.spec.cjs
   Requiere el Chromium preinstalado (require('playwright') + chromium.launch()).

   LÍMITE HONESTO: prueba la LÓGICA del flujo con subida SIMULADA. NO prueba Firebase Storage real,
   compresión en servidor, ni iPhone/Android físico (teclado, cámara, memoria) — eso lo valida Carlos
   en vivo. Ver README.md. */
'use strict';
const path = require('path');
const { chromium } = require('playwright');

const HTML = 'file://' + path.resolve(__dirname, '..', 'flujo_ejercicios.html');
let fallos = 0, total = 0;
function check(cond, msg){ total++; if(cond){ console.log('  PASS - '+msg); } else { fallos++; console.log('  FAIL - '+msg); } }

(async () => {
  const browser = await chromium.launch({ args:['--no-sandbox'] });
  const ctx = await browser.newContext();
  await ctx.addInitScript(() => { window.__TEST_MANUAL = true; });   // determinista, antes de cargar
  const page = await ctx.newPage();
  page.on('pageerror', e => { fallos++; console.log('  FAIL - pageerror: '+e.message); });
  await page.goto(HTML);
  const T = (fn, ...a) => page.evaluate(([f,args]) => window.__TEST[f].apply(null,args), [fn,a]);

  // ---------- SC1: 1 video, dosificar MIENTRAS sube ----------
  console.log('\n[SC1] 1 video - dosificar durante la subida');
  await T('reset'); await T('addSamples',1);
  let ids = await T('ids'); const id1 = ids[0];
  let st = await T('state');
  check(st.videos.length===1 && st.videos[0].estado==='subiendo', 'el video entra y queda "subiendo" (no espera el lote)');
  await T('setDose', id1, 'casa', '3x15 - diario');
  check((await T('getDose', id1, 'casa'))==='3x15 - diario', 'se puede dosificar con la subida en curso');
  let pv = await T('patientView');
  check(pv.disponibles.length===0 && pv.subiendo.length===1, 'aun subiendo => NO disponible; aparece como pendiente (subiendo)');
  await T('completeUpload', id1);
  check((await T('getDose', id1, 'casa'))==='3x15 - diario', 'la dosis se conserva al completar la subida');
  pv = await T('patientView');
  check(pv.disponibles.length===1, 'ya subido + con dosis => disponible en la vista del paciente');

  // ---------- SC4: dos dosis INDEPENDIENTES + copia expresa ----------
  console.log('\n[SC4] dos dosis independientes (casa / hoy) + copia expresa');
  await T('reset'); await T('addSamples',1); ids = await T('ids'); const id4 = ids[0];
  await T('setDose', id4, 'casa', 'CASA 3x12');
  await T('setDose', id4, 'hoy', 'HOY 2x20 con 5kg');
  check((await T('getDose',id4,'casa'))==='CASA 3x12' && (await T('getDose',id4,'hoy'))==='HOY 2x20 con 5kg', 'ambas dosis coexisten distintas');
  await T('setDose', id4, 'casa', 'CASA cambiada');
  check((await T('getDose',id4,'hoy'))==='HOY 2x20 con 5kg', 'cambiar CASA no modifica HOY');
  await T('copyDose', id4, 'casa2hoy');
  check((await T('getDose',id4,'hoy'))==='CASA cambiada', 'copia expresa casa->hoy funciona');
  await T('setDose', id4, 'casa', 'CASA otra vez');
  check((await T('getDose',id4,'hoy'))==='CASA cambiada', 'tras copiar, cambiar CASA NO vuelve a tocar HOY (copia = snapshot, no vinculo)');

  // ---------- SC5: destino != dosis ----------
  console.log('\n[SC5] el destino (casa/biblioteca/clinica) no sustituye ni altera las dosis');
  await T('reset'); await T('addSamples',1); ids = await T('ids'); const id5 = ids[0];
  await T('setDose', id5, 'casa', 'D-CASA'); await T('setDose', id5, 'hoy', 'D-HOY');
  await T('setDestino', id5, 'bib');
  check((await T('getDose',id5,'casa'))==='D-CASA' && (await T('getDose',id5,'hoy'))==='D-HOY', 'cambiar el destino no toca ninguna dosis');
  await T('completeUpload', id5);
  pv = await T('patientView');
  check(pv.disponibles.length===0 && pv.fuera.length===1, 'destino "biblioteca" => NO se envia al paciente (aunque este subido)');

  // ---------- SC2: 4 videos, fallo individual + reintento ----------
  console.log('\n[SC2] 4 videos - fallo individual conserva la dosis + reintento');
  await T('reset'); await T('addSamples',4); ids = await T('ids');
  await T('setDose', ids[1], 'casa', 'no se pierde');
  await T('failUpload', ids[1]);
  let s2 = (await T('state')).videos.find(v=>v.id===ids[1]);
  check(s2.estado==='error', 'el video 2 queda en error');
  check((await T('getDose', ids[1], 'casa'))==='no se pierde', 'al fallar, la dosis tecleada se conserva');
  await T('retry', ids[1]); await T('completeUpload', ids[1]);
  s2 = (await T('state')).videos.find(v=>v.id===ids[1]);
  check(s2.estado==='listo' && (await T('getDose', ids[1],'casa'))==='no se pierde', 'reintento -> listo y la dosis sigue ahi');

  // ---------- SC3: 8 videos, dosificar durante subidas, vista excluye no-terminados ----------
  console.log('\n[SC3] 8 videos - la vista del paciente excluye los no terminados');
  await T('reset'); await T('addSamples',8); ids = await T('ids');
  for (const id of ids) await T('setDose', id, 'casa', 'dosis '+id.slice(-3));
  for (let i=0;i<5;i++) await T('completeUpload', ids[i]);
  await T('failUpload', ids[7]);
  pv = await T('patientView');
  check(pv.disponibles.length===5, 'solo los 5 subidos (casa) con dosis aparecen disponibles');
  check(pv.subiendo.length===2, 'los 2 que siguen subiendo aparecen como pendientes, NO disponibles');
  check(pv.fallidos.length===1, 'el que fallo aparece como fallido, NO disponible');
  check(pv.disponibles.every(v=>v.estado==='listo'), 'ningun video sin terminar se presenta como disponible');

  // ---------- SC8: cambio de NOTA del mismo paciente (guardia #3) ----------
  console.log('\n[SC8] cambiar de nota del MISMO paciente: la subida en vuelo NO se marca en la nota nueva');
  await T('reset'); await T('addSamples',1); ids = await T('ids'); const id8 = ids[0];
  let n0 = await T('curNote');
  await T('newNote');
  let n1 = await T('curNote');
  await T('completeUpload', id8);
  let bind = await T('noteOf', id8);
  check(n1.noteId!==n0.noteId && n1.patient===n0.patient, 'se cambio de nota pero mismo paciente');
  check(bind.noteId===n0.noteId, 'el video quedo atado a la NOTA original (#'+n0.noteId+'), no a la actual (#'+n1.noteId+')');

  // ---------- SC7: cambio de PACIENTE (bug #1: sin fuga) ----------
  console.log('\n[SC7] cambio de paciente: sin fuga de ejercicios al nuevo destinatario');
  await T('reset'); await T('addSamples',2); ids = await T('ids');
  await T('setDose', ids[0], 'casa', 'A'); await T('setDose', ids[1], 'casa', 'B');
  await T('completeUpload', ids[0]); await T('completeUpload', ids[1]);
  let pMa = (await T('patientView')).disponibles.length;
  let pid0 = (await T('curNote')).patient;
  check(pMa===2, 'Maria tiene 2 disponibles');
  await T('setPatient','p-juan','Juan Perez','JP');
  pv = await T('patientView');
  check(pv.disponibles.length===0 && pv.subiendo.length===0 && pv.fallidos.length===0 && pv.fuera.length===0,
    'al cambiar a Juan, su vista NO arrastra los ejercicios de Maria (bug #1 corregido)');
  await T('setPatient', pid0, 'Maria Garcia','MG');
  check((await T('patientView')).disponibles.length===2, 'al volver a Maria, sus 2 ejercicios siguen ahi (estado por paciente)');

  // ---------- SC-P2: video recuperado SIN archivo => PENDIENTE y fuera del envio (bug #2) ----------
  console.log('\n[SC-P2] video recuperado sin archivo: PENDIENTE, excluido del envio; reintentar no lo hace disponible');
  await T('reset'); await T('addSamples',1); ids = await T('ids'); const idp2 = ids[0];
  await T('setDose', idp2, 'casa', 'dosis p2'); await T('completeUpload', idp2);
  check((await T('patientView')).disponibles.length===1, 'antes de perder el archivo: disponible');
  await T('reelegirMissing', idp2);   // simula el blob perdido tras cerrar/abrir
  let sp2 = (await T('state')).videos.find(v=>v.id===idp2);
  check(sp2.estado==='pendiente' && sp2.reelegir===true, 'sin archivo valido queda PENDIENTE y marcado para re-seleccionar (no "listo")');
  pv = await T('patientView');
  check(pv.disponibles.length===0 && pv.fallidos.length===1, 'excluido de disponibles; aparece en pendientes/fallidos');
  await T('retry', idp2);   // reintentar sin archivo NO debe declararlo disponible
  sp2 = (await T('state')).videos.find(v=>v.id===idp2);
  check(sp2.estado==='pendiente' && (await T('patientView')).disponibles.length===0, 'reintentar sin el archivo NO lo vuelve disponible (sigue pendiente)');
  check((await T('getDose', idp2,'casa'))==='dosis p2', 'la dosis se conserva mientras falta el video');

  // ---------- SC-P3: NO borrar personalizaciones (punto 2) ----------
  console.log('\n[SC-P3] los campos NO borran lo escrito a mano en silencio');
  await T('reset'); await T('addSamples',1);
  await T('applyStructured', '3','12',null,null);
  check((await T('applyLibre'))==='3 x 12 - diario', 'los campos arman el texto ("3 x 12 - diario")');
  // caso A: cola manual AÑADIDA a la base de los campos -> cambiar series actualiza EN SU LUGAR y conserva la cola
  await T('setApplyLibre', '3 x 12 - diario; mantener la ultima 10 segundos');
  await T('applyStructured', '4','12',null,null);
  check((await T('applyLibre'))==='4 x 12 - diario; mantener la ultima 10 segundos', 'cambiar series actualiza la parte de campos y CONSERVA "; mantener la ultima 10 segundos"');
  check(!(await T('recomposeWarn')), 'caso A: no hace falta aviso (se ubico la parte vieja)');
  // caso B: dosis 100% a mano (no contiene la base) -> los campos NO la pisan; avisan
  await T('reset'); await T('addSamples',1);
  await T('applyStructured', '3','12',null,null);
  await T('setApplyLibre', '3x12 diario; mantener la ultima 10 segundos');
  await T('applyStructured', '5','15',null,null);
  check((await T('applyLibre'))==='3x12 diario; mantener la ultima 10 segundos', 'caso B: la dosis escrita a mano NO se borra al cambiar los campos');
  check(await T('recomposeWarn'), 'caso B: se avisa que lo escrito a mano se conservo');
  await T('rehacer');
  check((await T('applyLibre'))==='5 x 15 - diario' && !(await T('recomposeWarn')), 'Rehacer reemplaza A PROPOSITO con los campos (decision del fisio)');

  // ---------- SC-C1: reproduccion real del video local (punto 1) ----------
  console.log('\n[SC-C1] reproduccion real del video local mientras sube');
  await T('reset');
  await page.evaluate(() => { const f=new File([new Blob([new Uint8Array(4096)])],'clip.mp4',{type:'video/mp4'}); window.addFiles([f]); });
  ids = await T('ids'); const idc1 = ids[0];
  check(await T('verVideoTieneReproductor', idc1), 'un video REAL abre un reproductor <video> con play/pausa, aunque siga subiendo');
  check(await T('cerrarVideo'), 'cerrar el reproductor libera el overlay sin error');
  await T('addSamples',1); const idm = (await T('ids')).slice(-1)[0];
  check(!(await T('verVideoTieneReproductor', idm)), 'una muestra sin archivo real NO finge reproductor (muestra el poster)');
  await T('cerrarVideo');

  // ---------- SC-C3: guardar/enviar/cerrar respetan el fallo (punto 3) ----------
  console.log('\n[SC-C3] guardar/enviar/cerrar respetan el fallo de almacenamiento');
  await T('reset'); await T('addSamples',1); ids = await T('ids'); const idc3 = ids[0];
  await T('completeUpload', idc3); await T('setDose', idc3, 'casa', '3x10 - diario');
  await T('forcePersistFail', true);
  check((await T('guardarRet'))===false, 'guardar() devuelve false cuando el almacenamiento falla (no finge)');
  check((await T('state')).guardado===false, 'el estado queda SIN guardar tras el fallo');
  check((await T('enviarRet'))===false, 'enviar() NO manda "Link enviado" si el guardado fallo');
  check((await T('cerrarGuardandoRet'))===false, '"Guardar y cerrar" NO cierra el editor si el guardado fallo (conserva la edicion)');
  check((await T('getDose', idc3, 'casa'))==='3x10 - diario', 'la edicion se conserva tras el fallo');
  await T('forcePersistFail', false);
  check((await T('guardarRet'))===true, 'sin fallo, guardar() confirma');
  check((await T('enviarRet'))===true, 'sin fallo, enviar() SI manda');

  // ---------- SC-C4: dosis a seleccionados desde la barra fija (punto 4) ----------
  console.log('\n[SC-C4] dosis a seleccionados desde la barra fija, sin bajar la lista');
  await T('reset'); await T('addSamples',10); ids = await T('ids');
  check(!(await T('selbarVisible')), 'sin seleccion no hay barra fija');
  for(let i=0;i<6;i++) await T('select', ids[i], true);
  check(await T('selbarVisible'), 'con >=1 seleccionado aparece la barra fija "Dosificar seleccionados"');
  check(await T('selSheetAplicar','3x12 - diario','casa'), 'la hoja compacta aplica a los seleccionados');
  let dosed = 0; for(let i=0;i<6;i++){ if((await T('getDose',ids[i],'casa'))==='3x12 - diario') dosed++; }
  check(dosed===6, 'los 6 seleccionados quedaron dosificados sin abrir sus tarjetas');
  check((await T('getDose',ids[6],'casa'))==='', 'los no seleccionados NO se tocaron');

  // ---------- SC-P4: flush al cerrar/2o plano protege la ultima edicion (bug #4) ----------
  console.log('\n[SC-P4] la ultima edicion se protege al cerrar/2o plano, sin depender del debounce');
  await T('reset'); await T('addSamples',1); ids = await T('ids'); const idp4 = ids[0];
  await T('completeUpload', idp4);
  await T('setDose', idp4, 'casa', 'ULTIMA EDICION');   // dispara debounce 600ms (no esperamos)
  await T('flush');                                      // flush inmediato (visibilitychange/pagehide)
  check(await T('hasDraft'), 'flush guardo el borrador de inmediato');
  await page.reload(); await T('recoverDraft');
  check((await T('getDose', idp4,'casa'))==='ULTIMA EDICION', 'tras recuperar, la ultima edicion esta (protegida sin esperar 600ms)');

  // ---------- SC-P5: casa sin dosis => pendiente de completar antes del envio (bug #5) ----------
  console.log('\n[SC-P5] casa sin dosis queda PENDIENTE de completar y fuera del envio; estados activo/pausado/completado');
  await T('reset'); await T('addSamples',1); ids = await T('ids'); const idp5 = ids[0];
  await T('completeUpload', idp5);   // listo, destino casa, SIN dosis
  pv = await T('patientView');
  check(pv.disponibles.length===0 && pv.sinDosis.length===1, 'casa+subido pero SIN dosis => no disponible, queda en "falta dosis"');
  await T('setDose', idp5, 'casa', '3x10 - diario');
  check((await T('patientView')).disponibles.length===1, 'al poner la dosis, pasa a disponible');
  await T('setEstado', idp5, 'pausado');
  pv = await T('patientView');
  check(pv.disponibles.length===0 && pv.fuera.length===1, 'pausado => fuera del envio (se conserva el estado)');
  await T('setEstado', idp5, 'completado');
  check((await T('patientView')).fuera.length===1, 'completado => tambien fuera del envio');
  await T('setEstado', idp5, 'activo');
  check((await T('patientView')).disponibles.length===1, 'activo => vuelve a disponible');

  // ---------- SC-P6: Grabar != Galeria (abren selectores distintos en el flujo mejorado) ----------
  console.log('\n[SC-P6] Grabar y Galeria abren selectores DISTINTOS (ya no el mismo)');
  await T('reset');
  const camHasCapture = await page.getAttribute('#file-cam','capture');
  const multiHasMultiple = await page.evaluate(()=>document.getElementById('file-multi').hasAttribute('multiple'));
  const galNoCapture = await page.evaluate(()=>!document.getElementById('file-gal').hasAttribute('capture'));
  check(camHasCapture==='environment', 'Grabar usa un input con capture="environment" (camara)');
  check(multiHasMultiple===true, 'Seleccionar varios usa un input multiple (galeria)');
  check(galNoCapture===true, 'Galeria (1) usa un input de galeria sin capture');
  await T('setMode','mejorado');
  const clickedMej = await page.evaluate(()=>{ window.__clk=[]; ['file-cam','file-gal','file-multi'].forEach(function(id){ document.getElementById(id).click=function(){window.__clk.push(id);}; }); grabar(); galeria(); varios(); return window.__clk; });
  check(JSON.stringify(clickedMej)===JSON.stringify(['file-cam','file-gal','file-multi']), 'en MEJORADO: Grabar->camara, Galeria->galeria 1, Varios->galeria multiple (3 selectores distintos)');

  // ---------- SC6: recuperacion de borrador (conserva dosis, marca re-seleccion del video real) ----------
  console.log('\n[SC6] recuperar borrador: conserva las 2 dosis e identifica el video a re-seleccionar');
  await T('reset');
  await page.evaluate(() => {
    const f = new File([new Blob([new Uint8Array(2048)])], 'clip.mp4', {type:'video/mp4'});
    window.addFiles([f]);
  });
  ids = await T('ids'); const id6 = ids[0];
  await T('setDose', id6, 'casa', 'CASA borrador'); await T('setDose', id6, 'hoy', 'HOY borrador');
  await T('completeUpload', id6);
  await T('saveDraft');
  check(await T('hasDraft'), 'el borrador queda guardado');
  await page.reload();
  await T('recoverDraft');
  const dCasa = await T('getDose', id6, 'casa'), dHoy = await T('getDose', id6, 'hoy');
  check(dCasa==='CASA borrador' && dHoy==='HOY borrador', 'tras recuperar, las DOS dosis se conservan');
  let full = await page.evaluate((id)=>{ var v=window.__TEST.state().videos.find(x=>x.id===id)||window.__TEST.state().videos[0]; return v?{reel:v.reelegir, estado:v.estado}:null; }, id6);
  check(full && full.reel===true && full.estado==='pendiente', 'el video real queda PENDIENTE y marcado para RE-SELECCIONAR (su blob no sobrevive, la dosis si)');
  check((await T('patientView')).disponibles.length===0, 'un video por re-seleccionar NO figura como disponible para enviar');

  // ---------- cierre ----------
  await browser.close();
  console.log('\n==================================================');
  console.log('flujo.spec (subida SIMULADA): '+(total-fallos)+'/'+total+' checks OK'+(fallos?('  ·  '+fallos+' FALLOS'):''));
  console.log('==================================================');
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error('ERROR fatal en la prueba:', e); process.exit(2); });
