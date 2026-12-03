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

// Punto 4: ¿la barra fija reduce esfuerzo? dosar 6 seleccionados por panel-abajo vs barra-fija.
async function medirSticky(ctx){
  const res={};
  for(const via of ['panel','sticky']){
    const page=await ctx.newPage(); await page.setViewportSize(VP);
    await page.addInitScript((ms)=>{ window.__SIM_UPLOAD_MS=ms; }, 400);
    await page.goto(HTML);
    const T=(fn,...a)=>page.evaluate(([f,args])=>window.__TEST[f].apply(null,args),[fn,a]);
    await T('reset'); await T('setMode','mejorado');
    await T('noSticky', via==='panel');                      // panel = linea base SIN la barra fija
    await page.click('.samp button:nth-child(3)');           // 10 de un jalón
    const ids=await T('ids');
    for(let i=0;i<6;i++) await page.check('#sel-'+ids[i]);    // selecciona 6 (arriba)
    await T('metricsReset');                                 // mide SOLO aplicar la dosis
    // AMBAS vías meten EXACTAMENTE la misma dosis (mismo texto, mismas teclas) -> solo cambia el scroll
    const DOSIS='3x12 - diario';
    if(via==='panel'){
      const s=await page.$('#applywrap summary'); await s.scrollIntoViewIfNeeded(); await page.click('#applywrap summary');
      await page.click('#a-libre'); await page.type('#a-libre', DOSIS);
      await page.click('#btn-sel');
    } else {
      await page.click('#selbar .sbin');                     // barra fija (sin bajar)
      await page.click('#sh-dose'); await page.type('#sh-dose', DOSIS);
      await page.click('button[onclick="_aplicarSel()"]');
    }
    const m=await T('metrics'); res[via]={taps:m.taps,keys:m.keys,scroll:m.scroll};
    await page.close();
  }
  return res;
}

async function grabarRecorrido(browser, scratch){
  // contexto con grabacion de video; recorrido mejorado con subida visible (mas lenta)
  const ctx = await browser.newContext({ viewport:VP, recordVideo:{ dir:scratch, size:VP } });
  const page = await ctx.newPage();
  await page.addInitScript(()=>{ window.__SIM_UPLOAD_MS = 5200; });   // mas lento para que se vea la subida
  await page.goto(HTML);
  const T = (fn, ...a) => page.evaluate(([f,args]) => window.__TEST[f].apply(null,args), [fn,a]);
  await T('reset'); await T('setMode','mejorado');
  // 1) UN video REAL (grabado con MediaRecorder en el navegador) para mostrar reproduccion real
  const realOk = await page.evaluate(async () => {
    try{
      const c=document.createElement('canvas'); c.width=320;c.height=240; const x=c.getContext('2d');
      if(!c.captureStream || typeof MediaRecorder==='undefined') return false;
      const stream=c.captureStream(15);
      let mime='video/webm'; try{ if(!MediaRecorder.isTypeSupported(mime)) mime=''; }catch(_){ mime=''; }
      const rec = mime ? new MediaRecorder(stream,{mimeType:mime}) : new MediaRecorder(stream);
      const chunks=[]; rec.ondataavailable=e=>{ if(e.data&&e.data.size) chunks.push(e.data); };
      const done=new Promise(r=>rec.onstop=r);
      rec.start();
      for(let i=0;i<40;i++){ const h=(i*9)%360; x.fillStyle='hsl('+h+',55%,42%)'; x.fillRect(0,0,320,240); x.fillStyle='#fff'; x.font='26px sans-serif'; x.fillText('Ejercicio demo',55,120); x.fillText(i+'/40',135,162); await new Promise(r=>setTimeout(r,40)); }
      rec.stop(); await done;
      if(!chunks.length) return false;
      const file=new File([new Blob(chunks,{type:mime||'video/webm'})],'demo_ejercicio.webm',{type:mime||'video/webm'});
      window.addFiles([file]); return true;
    }catch(e){ return false; }
  });
  if(!realOk){ await page.evaluate(()=>{ const f=new File([new Blob([new Uint8Array(8192)])],'demo_ejercicio.mp4',{type:'video/mp4'}); window.addFiles([f]); }); }
  await sleep(600);
  let ids = await T('ids');
  // 2) reproducir el video local (tocar la miniatura) — play / pausa / revisar mientras sube
  await page.click('#row-'+ids[0]+' .thumb'); await sleep(2600);
  try{ await page.click('#overlay .ovh .x'); }catch(_){}
  await sleep(500);
  // 3) completar 10 (1 real + 9 muestras) y dosificar MIENTRAS suben
  await T('addSamples', 9);
  await sleep(600);
  ids = await T('ids');
  // 3a) dosis compartida a 6 via BARRA FIJA (sin bajar la lista)
  for(let i=0;i<6;i++) await page.check('#sel-'+ids[i]);
  await sleep(300);
  await page.click('#selbar .sbin'); await sleep(400);
  await page.click('#sh-dose'); await page.type('#sh-dose','3x12 - diario', {delay:20});
  await page.click('button[onclick="_aplicarSel()"]'); await sleep(600);
  // 3b) 4 individuales
  for(let i=6;i<10;i++){ const el=await page.$('#dc-'+ids[i]); if(el){ await el.scrollIntoViewIfNeeded(); await el.click(); await el.type('indiv '+(i+1)+' - diario',{delay:12}); } }
  await sleep(500);
  // esperar a que terminen de subir (visible)
  const tu=Date.now(); while(true){ const s=await T('state'); if(s.videos.every(v=>v.estado==='listo')) break; if(Date.now()-tu>16000) break; await sleep(150); }
  await sleep(500);
  await page.click('#btn-save'); await sleep(600);
  await page.click('.rev'); await sleep(1800);          // vista del paciente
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

  console.log('\n[PUNTO 4] esfuerzo: panel-abajo vs barra-fija (dosar 6 seleccionados)');
  const sticky = await medirSticky(ctx);
  console.log('  sticky  :', JSON.stringify(sticky));

  console.log('\n[CAPTURAS] 1 / 4 / 10 ejercicios (390px)');
  await capturas(ctx, SCRATCH);
  await ctx.close();

  console.log('\n[GRABACIÓN] recorrido mejorado con 10 videos');
  const video = await grabarRecorrido(browser, SCRATCH);

  await browser.close();

  // ---- tabla markdown durable ----
  const md = [
'# Flujo de ejercicios — métricas (10 videos)',
'',
'> **⚠️ QUÉ ES ESTA COMPARACIÓN (honesto).** Las dos columnas de abajo son **DOS MODOS DE LA MISMA**',
'> **réplica demo** (`demos/flujo-ejercicios/flujo_ejercicios.html`), NO el flujo de producción ni tiempo',
'> **humano real**. El modo **"ACTUAL (demo)"** imita el comportamiento de hoy (el dosificador se abre al',
'> terminar el lote); el **"MEJORADO (demo)"** es el flujo nuevo. La **subida es SIMULADA** (un',
'> temporizador en memoria, `'+SIM_MS+' ms/video`, idéntico en ambos) → lo medido **no es velocidad de red**:',
'> es el efecto de **dosificar mientras sube** vs **esperar el lote**. La medición en la **app real con**',
'> **Storage de pruebas** queda **PENDIENTE** (ver el apartado final con lo exacto que falta).',
'',
'> **🤖 TODAS las cifras de interacción de abajo son AUTOMÁTICAS** — las produce Playwright manejando la',
'> réplica de forma **determinista** (listeners reales de `click`/`keydown`), con la **misma secuencia de',
'> tarea** en ambos modos. **NO son tiempo humano.** La **medición por una persona** (cronómetro, en un',
'> dispositivo real) es una entrega **aparte y pendiente** — ver "Medición por persona (pendiente)".',
'',
'**Tarea idéntica en ambos modos:** seleccionar 10 videos de un jalón, verlos, dosificar (6 comparten',
'una dosis aplicada a seleccionados, 4 con ajuste individual) y dejar la rutina lista para enviar.',
'',
'| Métrica | Réplica demo · modo ACTUAL (simulado) | Réplica demo · modo MEJORADO (simulado) |',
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
'  como ilustrativo; la medición real queda **pendiente** (ver el apartado final).',
'- Pulsaciones/teclas/pantallas se miden con interacciones reales sobre la réplica (listeners de',
'  `click`/`keydown`), misma secuencia de tarea en ambos modos.',
'',
'## Punto 4 — dosificar a seleccionados SIN recorrer toda la lista (esfuerzo)',
'Misma tarea: seleccionar 6 de arriba y aplicarles una dosis compartida, por dos vías. Mide solo el',
'esfuerzo de **aplicar la dosis a los seleccionados** (se reinicia el contador tras seleccionar).',
'',
'| Vía | Pulsaciones | Teclas | Desplazamientos (scroll) |',
'|---|---|---|---|',
'| Panel de abajo (hay que bajar por los 10 y volver) | '+sticky.panel.taps+' | '+sticky.panel.keys+' | **'+sticky.panel.scroll+'** |',
'| Barra fija "Dosificar seleccionados" (desde arriba) | '+sticky.sticky.taps+' | '+sticky.sticky.keys+' | **'+sticky.sticky.scroll+'** |',
'',
'→ Ambas vías escriben **EXACTAMENTE la misma dosis** (`3x12 - diario`, mismas teclas: panel '+sticky.panel.keys+' = barra '+sticky.sticky.keys+'). Las **pulsaciones y teclas son idénticas**; la única diferencia es el **scroll** (barra fija '+sticky.sticky.scroll+' vs panel '+sticky.panel.scroll+'): el ahorro real es **no tener que bajar por los 10 y regresar**.',
'',
'## Medición por persona (pendiente)',
'Las cifras de arriba son **automáticas** (Playwright). Lo que **una persona** siente —tiempo de reloj,',
'fluidez, equivocaciones, teclado del celular— **no** está medido aquí y es una entrega **aparte**: se hace',
'con un **cronómetro en un dispositivo físico** (iPhone y Android, Wi-Fi y datos) sobre la **app real** con',
'el **Storage de pruebas** del apartado siguiente. No se simula: lo corre Carlos o un fisio en su equipo.',
'',
'## 🔴 PENDIENTE — medición en una réplica de la APP REAL con Storage de pruebas',
'Esta tabla **no** representa aún el flujo de producción ni tiempo humano. Para medir de verdad hace falta,',
'y queda PENDIENTE porque **no está disponible en este entorno (sandbox)**:',
'- Hacen falta **LAS DOS cosas, no una** (un celular **no** sustituye al backend de pruebas):',
'  1. Un **proyecto/bucket de Firebase de PRUEBAS** con **acceso RESTRINGIDO** (un usuario/token de prueba',
'     autorizado) — **NO** el bucket de producción y **NO** reglas abiertas. Mide subida/procesamiento reales.',
'  2. Un **dispositivo físico** (iPhone **y** Android) que suba contra ese Storage de pruebas, para',
'     comprobar **Wi-Fi** y **datos móviles** de verdad (teclado, cámara, memoria, reanudación).',
'- **Videos ficticios REPRODUCIBLES** documentados: ver `videos_ficticios/` (tamaño MB, duración, resolución',
'  de cada uno; generador `gen.sh` para re-crearlos idénticos).',
'- Entonces medir, con la misma tarea (6 comunes + 4 individuales): **subida/procesamiento**, **dosificación**,',
'  **espera bloqueada** y **tiempo total hasta tener los 10 ejercicios disponibles con la dosis correcta**,',
'  en **Wi-Fi** y en **datos móviles**, anotando **dispositivo** y **conexión**.',
'- El detalle de este entorno (qué entrega Carlos, con acceso restringido) está en',
'  `ENTORNO_MEDICION_REAL.md`.',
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
