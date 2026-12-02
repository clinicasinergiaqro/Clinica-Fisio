#!/usr/bin/env node
/* Pruebas REPRODUCIBLES del flujo de ejercicios (SUBIDA SIMULADA, no Storage real).
   Manejan la réplica demos/flujo-ejercicios/flujo_ejercicios.html con Playmwright a través de los
   hooks window.__TEST, en modo determinista (window.__TEST_MANUAL=true => la subida NO avanza sola;
   la prueba decide cuándo completa o falla cada archivo).

   Cubre los escenarios que pidió la revisión (ChatGPT/Carlos):
     1/4/8 videos · dosificar durante la subida · fallo individual · reintento ·
     recuperación de borrador (con re-selección) · cambio de paciente ·
     cambio de nota del mismo paciente · dos dosis independientes + copia expresa ·
     destino != dosis · vista del paciente (solo casa+activo+subido; pendientes/fallidos aparte).

   Correr:  node demos/flujo-ejercicios/pruebas/flujo.spec.cjs
   Requiere el Chromium preinstalado (require('playwright') + chromium.launch()).

   LÍMITE HONESTO: esto prueba la LÓGICA del flujo con subida SIMULADA. NO prueba Firebase Storage
   real, compresión en servidor, ni el comportamiento en iPhone/Android físico (teclado, cámara,
   memoria) — eso lo valida Carlos en vivo. Ver README.md. */
'use strict';
const path = require('path');
const { chromium } = require('playwright');

const HTML = 'file://' + path.resolve(__dirname, '..', 'flujo_ejercicios.html');
let fallos = 0, total = 0;
function check(cond, msg){ total++; if(cond){ console.log('  PASS - '+msg); } else { fallos++; console.log('  FAIL - '+msg); } }

(async () => {
  const browser = await chromium.launch({ args:['--no-sandbox'] });
  const ctx = await browser.newContext();
  // modo determinista ANTES de cargar la página (y en cada recarga)
  await ctx.addInitScript(() => { window.__TEST_MANUAL = true; });
  const page = await ctx.newPage();
  page.on('pageerror', e => { fallos++; console.log('  FAIL - pageerror: '+e.message); });
  await page.goto(HTML);
  const T = (fn, ...a) => page.evaluate(([f,args]) => window.__TEST[f].apply(null,args), [fn,a]);

  // ---------- SC1: 1 video, dosificar MIENTRAS sube ----------
  console.log('\n[SC1] 1 video - dosificar durante la subida');
  await T('reset'); await T('addSamples',1);
  let ids = await T('ids'); const id1 = ids[0];
  let st = await T('state');
  check(st.videos.length===1 && st.videos[0].estado==='subiendo', 'el video entra y queda "subiendo" (no espera)');
  await T('setDose', id1, 'casa', '3x15 - diario');      // dosifica mientras sube
  check((await T('getDose', id1, 'casa'))==='3x15 - diario', 'se puede dosificar con la subida en curso');
  let pv = await T('patientView');
  check(pv.disponibles.length===0 && pv.pendientes.length===1, 'aun subiendo => NO disponible para el paciente, aparece como pendiente');
  await T('completeUpload', id1);
  check((await T('getDose', id1, 'casa'))==='3x15 - diario', 'la dosis se conserva al completar la subida');
  pv = await T('patientView');
  check(pv.disponibles.length===1, 'ya subido => disponible en la vista del paciente');

  // ---------- SC4: dos dosis INDEPENDIENTES + copia expresa ----------
  console.log('\n[SC4] dos dosis independientes (casa / hoy) + copia expresa');
  await T('reset'); await T('addSamples',1); ids = await T('ids'); const id4 = ids[0];
  await T('setDose', id4, 'casa', 'CASA 3x12');
  await T('setDose', id4, 'hoy', 'HOY 2x20 con 5kg');
  check((await T('getDose',id4,'casa'))==='CASA 3x12' && (await T('getDose',id4,'hoy'))==='HOY 2x20 con 5kg', 'ambas dosis coexisten distintas');
  await T('setDose', id4, 'casa', 'CASA cambiada');
  check((await T('getDose',id4,'hoy'))==='HOY 2x20 con 5kg', 'cambiar CASA no modifica HOY');
  await T('copyDose', id4, 'casa2hoy');   // accion EXPRESA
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
  console.log('\n[SC3] 8 videos - dosificar durante la subida; la vista del paciente excluye los no terminados');
  await T('reset'); await T('addSamples',8); ids = await T('ids');
  for (const id of ids) await T('setDose', id, 'casa', 'dosis '+id.slice(-3));
  // completa solo 5, deja 2 subiendo y 1 en error
  for (let i=0;i<5;i++) await T('completeUpload', ids[i]);
  await T('failUpload', ids[7]);
  pv = await T('patientView');
  check(pv.disponibles.length===5, 'solo los 5 subidos (casa) aparecen disponibles');
  check(pv.pendientes.length===2, 'los 2 que siguen subiendo aparecen como pendientes, NO disponibles');
  check(pv.fallidos.length===1, 'el que fallo aparece como fallido, NO disponible');
  check(pv.disponibles.every(v=>v.estado==='listo'), 'ningun video sin terminar se presenta como disponible');

  // ---------- SC8: cambio de NOTA del mismo paciente (guardia #3) ----------
  console.log('\n[SC8] cambiar de nota del MISMO paciente: la subida en vuelo NO se marca en la nota nueva');
  await T('reset'); await T('addSamples',1); ids = await T('ids'); const id8 = ids[0];
  let n0 = await T('curNote');                 // nota #1
  await T('newNote');                          // cerro y abrio OTRA nota del mismo paciente
  let n1 = await T('curNote');                 // nota #2
  await T('completeUpload', id8);              // la subida termina AHORA (ya en nota #2)
  let bind = await T('noteOf', id8);
  check(n1.noteId!==n0.noteId && n1.patient===n0.patient, 'se cambio de nota pero mismo paciente');
  check(bind.noteId===n0.noteId, 'el video quedo atado a la NOTA original (#'+n0.noteId+'), no a la actual (#'+n1.noteId+')');

  // ---------- SC7: cambio de PACIENTE ----------
  console.log('\n[SC7] cambio de paciente: el video queda con su paciente original');
  await T('reset'); await T('addSamples',1); ids = await T('ids'); const id7 = ids[0];
  let p0 = await T('curNote');
  await T('newPatient');
  let p1 = await T('curNote');
  await T('completeUpload', id7);
  let bind7 = await T('noteOf', id7);
  check(p1.patient!==p0.patient, 'se cambio de paciente');
  check(bind7.patient===p0.patient, 'el video sigue atado al paciente original ('+p0.patient+'), no al nuevo ('+p1.patient+')');

  // ---------- SC6: recuperacion de borrador (conserva dosis, marca re-seleccion del video real) ----------
  console.log('\n[SC6] recuperar borrador: conserva las 2 dosis e identifica que video re-seleccionar');
  await T('reset');
  // un video REAL (no de muestra) para ejercitar la re-seleccion
  await page.evaluate(() => {
    const f = new File([new Blob([new Uint8Array(2048)])], 'clip.mp4', {type:'video/mp4'});
    window.addFiles([f]);
  });
  ids = await T('ids'); const id6 = ids[0];
  await T('setDose', id6, 'casa', 'CASA borrador'); await T('setDose', id6, 'hoy', 'HOY borrador');
  await T('completeUpload', id6);
  await T('saveDraft');
  check(await T('hasDraft'), 'el borrador queda guardado');
  await page.reload();                         // simula cerrar/abrir la app (window nuevo, localStorage persiste)
  await T('recoverDraft');
  const dCasa = await T('getDose', id6, 'casa'), dHoy = await T('getDose', id6, 'hoy');
  check(dCasa==='CASA borrador' && dHoy==='HOY borrador', 'tras recuperar, las DOS dosis se conservan');
  let full = await page.evaluate((id)=>{ var v=window.__TEST.state().videos.find(x=>x.id===id)||window.__TEST.state().videos[0]; return v?{reel:v._reelegir, nombre:v.nombre}:null; }, id6);
  check(full && full.reel===true, 'el video real queda marcado para RE-SELECCIONAR (su blob no sobrevive, la dosis si)');

  // ---------- cierre ----------
  await browser.close();
  console.log('\n==================================================');
  console.log('flujo.spec (subida SIMULADA): '+(total-fallos)+'/'+total+' checks OK'+(fallos?('  ·  '+fallos+' FALLOS'):''));
  console.log('==================================================');
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error('ERROR fatal en la prueba:', e); process.exit(2); });
