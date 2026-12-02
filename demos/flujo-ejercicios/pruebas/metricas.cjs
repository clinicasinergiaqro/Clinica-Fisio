#!/usr/bin/env node
/* Métricas ANTES/DESPUÉS del flujo de ejercicios + capturas (1/4/10) + grabación del recorrido.
   Maneja la réplica con interacciones REALES (clicks/typing) para contar pulsaciones, cambios de
   pantalla y espera bloqueada. La MISMA tarea en los dos modos: 10 videos, 6 comparten dosis
   (aplicar a seleccionados) y 4 llevan ajuste individual.

   SUBIDA SIMULADA: un temporizador en memoria con la MISMA velocidad en ambos modos
   (window.__SIM_UPLOAD_MS) -> la diferencia medida NO es velocidad de red, es el solapamiento
   (dosificar mientras sube) vs el bloqueo (esperar el lote). La velocidad real en Storage/celular
   queda PENDIENTE de un entorno autorizado; los temporizadores de la réplica no la demuestran.

   Salidas:
     - demos/flujo-ejercicios/METRICAS_antes_despues.md   (tabla durable, en la rama)
     - <scratchpad>/flujo_cap_{1,4,10}.png                (capturas moviles)
     - <scratchpad>/flujo_recorrido_10videos.webm         (grabacion del recorrido mejorado)

   Correr:  node demos/flujo-ejercicios/pruebas/metricas.cjs [scratchpadDir]
*/
'use strict';
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const HTML = 'file://' + path.resolve(__dirname, '..', 'flujo_ejercicios.html');
const OUT_MD = path.resolve(__dirname, '..', 'METRICAS_antes_despues.md');
const SCRATCH = process.argv[2] || path.resolve(__dirname, '..', '_out');
const SIM_MS = 2600;               // duracion simulada de subida por video (misma en ambos modos)
const VP = { width:390, height:844 };

function sleep(ms){ return new Promise(r=>setTimeout(r,ms)); }

async function ensureOpenApply(page){
  const open = await page.evaluate(()=>document.getElementById('applywrap').open);
  if(!open){ await page.click('#applywrap summary'); }
}
// Dosifica: 6 comparten dosis (a seleccionados), 4 individuales. Interacciones reales.
async function dosificar(page, ids){
  await ensureOpenApply(page);
  await page.click('#a-series'); await page.selectOption('#a-series','3');
  await page.click('#a-reps');   await page.type('#a-reps','12');
  await page.click('#a-frec');   await page.selectOption('#a-frec','diario');
  for(let i=0;i<6;i++){ await page.check('#sel-'+ids[i]); }
  await page.click('#btn-sel');                        // aplica la dosis compartida a los 6
  for(let i=6;i<10;i++){                               // 4 ajustes individuales
    const el = await page.$('#dc-'+ids[i]); if(el){ await el.scrollIntoViewIfNeeded(); }
    await page.click('#dc-'+ids[i]); await page.type('#dc-'+ids[i], 'indiv '+(i+1)+' - diario');
  }
}

async function correrModo(ctx, modo){
  const page = await ctx.newPage();
  await page.setViewportSize(VP);
  await page.addInitScript((ms)=>{ window.__SIM_UPLOAD_MS = ms; }, SIM_MS);
  await page.goto(HTML);
  const T = (fn, ...a) => page.evaluate(([f,args]) => window.__TEST[f].apply(null,args), [fn,a]);
  await T('reset'); await T('setMode', modo); await T('metricsReset');

  const t0 = Date.now();
  // "selecciono 10 de un jalon" = 1 toque en el boton de muestra
  await page.click('.samp button:nth-child(3)');       // "10 videos"
  const ids = await T('ids');

  let idleBlockedMs = 0, firstDosePosibleMs = 0;
  if(modo==='actual'){
    // no se puede dosificar hasta que termine el lote: espera bloqueada
    const tb = Date.now();
    while(await T('dosingBlocked')){ await sleep(60); if(Date.now()-tb>20000) break; }
    idleBlockedMs = Date.now()-tb;
    firstDosePosibleMs = Date.now()-t0;
    await dosificar(page, ids);
  } else {
    // mejorado: se dosifica de inmediato, mientras sube
    firstDosePosibleMs = Date.now()-t0;                 // ~0
    await dosificar(page, ids);
  }

  // esperar a que todas terminen de subir (para tener los 10 disponibles)
  const tu = Date.now();
  while(true){ const s = await T('state'); if(s.videos.every(v=>v.estado==='listo')) break; if(Date.now()-tu>20000) break; await sleep(60); }

  await page.click('#btn-save');                        // Guardar
  await page.click('.rev');                             // Revisar lo que recibira el paciente (pantalla)
  const pv = await T('patientView');
  const totalMs = Date.now()-t0;
  const m = await T('metrics');
  await page.close();

  return {
    modo,
    taps: m.taps, keys: m.keys, screens: m.screens, scroll: m.scroll,
    firstDoseMs: m.firstDoseMs, firstDosePosibleMs, idleBlockedMs, totalMs,
    disponibles: pv.disponibles.length,
    dosificarDuranteSubida: (modo==='mejorado')
  };
}

async function capturas(ctx, scratch){
  const page = await ctx.newPage(); await page.setViewportSize(VP);
  await page.addInitScript((ms)=>{ window.__SIM_UPLOAD_MS = ms; }, SIM_MS);
  await page.goto(HTML);
  const T = (fn, ...a) => page.evaluate(([f,args]) => window.__TEST[f].apply(null,args), [fn,a]);
  for(const n of [1,4,10]){
    await T('reset'); await T('setMode','mejorado'); await T('addSamples', n);
    // dosifica un par para que la captura muestre tarjetas con dosis
    const ids = await T('ids');
    if(ids[0]) await T('setDose', ids[0], 'casa', '3x12 - diario');
    if(ids[1]) await T('setDose', ids[1], 'casa', '45 seg x 3 - diario');
    await sleep(500);
    const f = path.join(scratch, 'flujo_cap_'+n+'.png');
    await page.screenshot({ path:f, fullPage:true });
    console.log('  captura: '+f);
  }
  await page.close();
}

async function grabarRecorrido(browser, scratch){
  // contexto con grabacion de video; recorrido mejorado con subida visible (mas lenta)
  const ctx = await browser.newContext({ viewport:VP, recordVideo:{ dir:scratch, size:VP } });
  const page = await ctx.newPage();
  await page.addInitScript(()=>{ window.__SIM_UPLOAD_MS = 5200; });   // mas lento para que se vea la subida
  await page.goto(HTML);
  const T = (fn, ...a) => page.evaluate(([f,args]) => window.__TEST[f].apply(null,args), [fn,a]);
  await T('reset'); await T('setMode','mejorado'); await T('metricsReset');
  await page.click('.samp button:nth-child(3)');       // 10 de un jalon
  await sleep(700);
  const ids = await T('ids');
  await dosificar(page, ids);                           // dosifica MIENTRAS suben
  // esperar a que terminen de subir (visible)
  const tu=Date.now(); while(true){ const s=await T('state'); if(s.videos.every(v=>v.estado==='listo')) break; if(Date.now()-tu>15000) break; await sleep(120); }
  await sleep(500);
  await page.click('#btn-save'); await sleep(500);
  await page.click('.rev'); await sleep(1600);          // vista del paciente
  await page.close();
  await ctx.close();                                    // finaliza el .webm
  // renombrar el video
  const files = fs.readdirSync(scratch).filter(f=>f.endsWith('.webm'));
  files.sort((a,b)=>fs.statSync(path.join(scratch,b)).mtimeMs - fs.statSync(path.join(scratch,a)).mtimeMs);
  if(files[0]){ const dest = path.join(scratch,'flujo_recorrido_10videos.webm'); try{ fs.renameSync(path.join(scratch,files[0]), dest); }catch(_){}; console.log('  video: '+dest); return dest; }
  return null;
}

function fmt(ms){ return ms==null?'-':(ms<1000?ms+' ms':(ms/1000).toFixed(1)+' s'); }

(async () => {
  try{ fs.mkdirSync(SCRATCH, { recursive:true }); }catch(_){}
  const browser = await chromium.launch({ args:['--no-sandbox'] });
  const ctx = await browser.newContext();

  console.log('\n[MÉTRICAS] tarea = 10 videos, 6 comparten dosis + 4 individuales (subida SIMULADA '+SIM_MS+' ms/video)');
  const actual = await correrModo(ctx, 'actual');
  const mejor  = await correrModo(ctx, 'mejorado');
  console.log('  actual  :', JSON.stringify(actual));
  console.log('  mejorado:', JSON.stringify(mejor));

  console.log('\n[CAPTURAS] 1 / 4 / 10 ejercicios (390px)');
  await capturas(ctx, SCRATCH);
  await ctx.close();

  console.log('\n[GRABACIÓN] recorrido mejorado con 10 videos');
  const video = await grabarRecorrido(browser, SCRATCH);

  await browser.close();

  // ---- tabla markdown durable ----
  const md = [
'# Flujo de ejercicios — métricas antes / después (10 videos)',
'',
'**Tarea idéntica en ambos modos:** seleccionar 10 videos de un jalón, verlos, dosificar (6 comparten',
'una dosis aplicada a seleccionados, 4 con ajuste individual) y dejar la rutina lista para enviar.',
'',
'> **SUBIDA SIMULADA.** La "subida" es un temporizador en memoria con la **misma** velocidad en los dos',
'> modos (`'+SIM_MS+' ms/video`). Por eso lo medido **no** es velocidad de red: es el efecto de **poder**',
'> **dosificar mientras sube** (mejorado) frente a **esperar el lote** (actual). La velocidad real en',
'> **Firebase Storage** y en **iPhone/Android físico** queda **PENDIENTE** de un entorno autorizado de',
'> pruebas con videos ficticios — los temporizadores de la réplica no la demuestran.',
'',
'| Métrica | Flujo ACTUAL | Flujo MEJORADO |',
'|---|---|---|',
'| ¿Se puede dosificar mientras sube? | **No** (el dosificador se abre al terminar el lote) | **Sí** (las tarjetas entran al instante) |',
'| Tiempo hasta poder empezar a dosificar | '+fmt(actual.firstDosePosibleMs)+' (tras el lote) | '+fmt(mejor.firstDosePosibleMs)+' (inmediato) |',
'| Espera BLOQUEADA sin poder avanzar | **'+fmt(actual.idleBlockedMs)+'** | **0 ms** |',
'| Pulsaciones (clicks en controles) | '+actual.taps+' | '+mejor.taps+' |',
'| Teclas escritas (dosis/nombres) | '+actual.keys+' | '+mejor.keys+' |',
'| Cambios de pantalla | '+actual.screens+' | '+mejor.screens+' |',
'| Desplazamientos (scroll) | '+actual.scroll+' | '+mejor.scroll+' |',
'| Tiempo total (simulado) | '+fmt(actual.totalMs)+' | '+fmt(mejor.totalMs)+' |',
'| Ejercicios disponibles para el paciente al final | '+actual.disponibles+' / 10 | '+mejor.disponibles+' / 10 |',
'',
'**Lectura honesta de los números**',
'- La subida y la dosificación **se solapan** en el mejorado, así que el **tiempo total no se suma**: lo',
'  que el flujo mejorado ahorra = la **espera bloqueada** (≈ la duración del lote, sea cual sea la red).',
'- El **tiempo total** absoluto depende de la **velocidad real de subida**, que aquí es simulada → tómese',
'  como ilustrativo; la medición real queda **pendiente** (ver recuadro).',
'- Pulsaciones/teclas/pantallas se miden con interacciones reales sobre la réplica (listeners de',
'  `click`/`keydown`), misma secuencia de tarea en ambos modos.',
'',
'## Pendiente de medir EN VIVO (no es testeable headless)',
'- Velocidad real de subida de 10 videos (tamaño/duración/MB reales) en **Wi-Fi** y **datos móviles**,',
'  con compresión en servidor, en un **entorno autorizado** con videos ficticios/no identificables.',
'- Teclado físico, cámara (Grabar), memoria y reanudación en **iPhone/Android**.',
'',
'_Generado por `demos/flujo-ejercicios/pruebas/metricas.cjs` — subida simulada, no Storage real._',
''
  ].join('\n');
  fs.writeFileSync(OUT_MD, md);
  console.log('\n  tabla: '+OUT_MD);
  console.log('\n==================================================');
  console.log('OK métricas + capturas'+(video?' + video':'')+'.  Tabla en '+path.relative(process.cwd(),OUT_MD));
  console.log('==================================================');
})().catch(e => { console.error('ERROR fatal en metricas:', e); process.exit(2); });
