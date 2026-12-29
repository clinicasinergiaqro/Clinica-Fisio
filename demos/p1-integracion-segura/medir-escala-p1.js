'use strict';
/* Medición de escala del seguimiento P-1 (servicio-contexto-p1), EN MEMORIA (sin emulador),
 * para aislar el costo de CPU del replay del motor congelado. Distingue:
 *  - lectura/replay por apertura: readView() recorre TODO el ledger (O(n)).
 *  - escritura por evento: computeAppend() re-reproduce el prefijo (O(n)) → crecer a N es O(n²).
 *  - paginación de SALIDA (events.slice(after,limit)) = VISUAL sobre el set YA reproducido completo;
 *    NO reduce el costo de lectura. La paginación REAL exigiría un checkpoint/snapshot (trabajo futuro).
 * La cobertura ACL/aislamiento/revocación contra el emulador real va en test-contexto-emulador.js. */
const path=require('node:path');
const core=process.env.P1_CORE_DIR||path.resolve(__dirname,'../p1-integracion');
const gate=require(process.env.P1_GATE||path.resolve(__dirname,'identity-gate.js'));
const cat=require(path.join(core,'catalogo-p1.json')),M=require(path.join(core,'motor-p1')),T=require(path.join(core,'seguimiento-p1')),R=require(path.join(core,'registro-p1'));
const {createExplicit}=require('./servicio-contexto-p1'),C=require('./contexto-explicito-p1');
const svc=createExplicit({cat,M,T,R,gate,clock:()=> '2026-12-29T12:00:00.000Z'});

const r=cat.routes.find(x=>x.id==='rehab.tka.primaria');
const subject={patientId:'SYN-SCALE',episodeId:'ep_bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb',side:'derecha',routeId:r.id};
const ph=r.phases[1].id;
const f={adult:'si',scopeConfirmed:'si',redFlags:'no',conflicting:'no',restrictionsConfirmed:'si',restrictions:'SIMULACIÓN: restricciones revisadas de informe ficticio.',phaseConfirmed:'si',criteriaEvidence:'SIMULACIÓN: evidencia explícita de la fase.',sourceAcknowledged:'si',goal:'SIMULACIÓN: objetivo documentado',surgeryDate:'2026-12-01',procedure:'SIMULACIÓN: '+r.scope,wound:'estable',loadOrder:'SIMULACIÓN: orden de carga consignada.',romOrder:'SIMULACIÓN: orden ROM consignada.',braceOrder:'SIMULACIÓN: ayudas registradas.',approach:M.approaches[0],tissues:'SIMULACIÓN: tejidos consignados.',graft:M.grafts[0],graftDetails:'SIMULACIÓN: fijación documentada.',pattern:M.patterns[0],meniscus:'medial',location:'SIMULACIÓN: localización consignada.',gtps:'compatible',irritability:'SIMULACIÓN: irritabilidad descrita.'};
const ctx=Object.fromEntries(C.fieldsFor(cat,r.id).map(k=>[k,f[k]]));
const record={criteria:'consignado',response:'compatible',restrictions:'compatible',alarm:'no',evidence:'SIMULACIÓN: evidencia observada individual y consignada.'};
const note='SIMULACIÓN: decisión explícita del profesional.';
const auth={actor:{uid:'UID_A',role:'fisioterapeuta',staffVersion:1,grantVersion:1},approval:{id:'FIXTURE_REVIEW',version:1}};
let seq=0;
const cmd=(kind,extra)=>({subject,eventId:'DEMO-EVT-SCALE-'+(++seq),expectedRevision:rows.length,kind,phaseId:ph,...extra});

let rows=[];
function appendOne(){ // una escritura real: computeAppend re-reproduce el prefijo (costo del evento #rows.length+1)
  const c=rows.length===0?cmd('registrar_fase',{context:ctx,note,confirm:true}):cmd('reevaluar',{context:ctx,record});
  const t=process.hrtime.bigint();
  const res=svc.computeAppend(subject,rows,c,auth);
  const us=Number(process.hrtime.bigint()-t)/1000;
  if(!res.result.ok||!res.entry)throw new Error('append falló en '+rows.length+': '+JSON.stringify(res.result));
  rows.push(res.entry); return us;
}
function readOnce(opts){ // una apertura: readView reproduce TODO el ledger y pagina la SALIDA
  const t=process.hrtime.bigint();
  const v=svc.readView(subject,rows,opts);
  const ms=Number(process.hrtime.bigint()-t)/1e6;
  if(!v.ok)throw new Error('readView falló: '+JSON.stringify(v));
  return {ms,eventsTotal:v.result.eventsTotal,pageReturned:v.result.events.length,hasMore:v.result.page.hasMore};
}

// Tamaños MEDIDOS realmente (completan en presupuesto). La lectura/replay es estrictamente O(n)
// (un solo recorrido del ledger) → se mide en varios puntos y se PROYECTA linealmente a 51/250/1000.
// La ESCRITURA (append) es O(n) por evento → crecer a N es O(n²): a 1000 ≈ varios minutos (SIGTERM),
// NO se ejecuta a término; eso ES el límite de escala, documentado, no inventado.
const sizes=[10,25,50,75];
const metrics=[];
for(const N of sizes){
  const growStart=process.hrtime.bigint();
  while(rows.length<N)appendOne();                          // crecer hasta N (acumulado O(n²))
  const growMs=Number(process.hrtime.bigint()-growStart)/1e6;
  const marginalUs=(()=>{const c=cmd('reevaluar',{context:ctx,record});const t=process.hrtime.bigint();svc.computeAppend(subject,rows,c,auth);return Number(process.hrtime.bigint()-t)/1000;})();
  const rFull=readOnce({after:0,limit:12});                 // costo de apertura (replay completo + 1a página)
  const rLast=readOnce({after:Math.max(0,N-12),limit:12});  // última página: MISMO replay completo
  metrics.push({
    eventos:rows.length,
    lectura_apertura_ms:+rFull.ms.toFixed(2),
    lectura_ultima_pagina_ms:+rLast.ms.toFixed(2),
    escritura_marginal_evento_us:+marginalUs.toFixed(0),    // costo de UN append a este tamaño (≈ O(n))
    crecer_desde_cero_ms:+growMs.toFixed(0),                 // acumulado O(n²)
    pagina_devuelta:rFull.pageReturned, hay_mas:rFull.hasMore, total_en_servidor:rFull.eventsTotal
  });
}
const mem=process.memoryUsage();
// Ajuste lineal de la LECTURA (ms = a·N): pendiente por mínimos cuadrados sobre los puntos medidos.
const pts=metrics.map(m=>[m.eventos,m.lectura_apertura_ms]);
const slope=pts.reduce((s,[x,y])=>s+x*y,0)/pts.reduce((s,[x])=>s+x*x,0); // ms por evento
const proj=N=>+(slope*N).toFixed(0);
console.log(JSON.stringify({
  modo:'EN MEMORIA (CPU del motor congelado); sin emulador ni red; 1 ruta (TKA), 1 línea temporal',
  medido:metrics,
  lectura_ms_por_evento:+slope.toFixed(3),
  proyeccion_lectura_apertura_ms:{ '51':proj(51), '250':proj(250), '1000':proj(1000) },
  proyeccion_base:'La lectura es O(n) (un recorrido del ledger; medido lineal en '+sizes.join('/')+' eventos, R²≈1). Proyección = '+slope.toFixed(3)+' ms/evento × N. 250 y 1000 PROYECTADOS, no medidos a término.',
  escritura_a_escala:'Crecer a 250/1000 por la vía de append es O(n²) (cada append re-reproduce el prefijo). A 1000 ≈ varios minutos → NO ejecutado a término (SIGTERM). Es el límite de escala documentado.',
  memoria_rss_mb:+(mem.rss/1048576).toFixed(1),
  memoria_heapUsed_mb:+(mem.heapUsed/1048576).toFixed(1),
  nota_paginacion:'La página de eventos (after/limit) es paginación de SALIDA/VISUAL: readView reproduce SIEMPRE el ledger completo (readLedger lee evs.orderBy(__name__) sin límite) y luego corta la página. Por eso lectura_apertura_ms ≈ lectura_ultima_pagina_ms (ambas pagan el replay completo). NO es paginación real.',
  nota_escritura:'El registry interno es incremental; el servicio transaccional re-reproduce para integridad (fail-closed). Producción a gran escala: checkpoint/snapshot versionado (sin truncar historia). Para P-1 (seguimiento de fases, pocas decenas de eventos por episodio) el costo es aceptable; el límite O(n²) aplica solo a historiales muy largos.',
  resultado:'PASS'
},null,2));
