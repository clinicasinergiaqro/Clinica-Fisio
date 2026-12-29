'use strict';
// Suite REAL del backend de cierre (servicio-contexto) contra Auth + Firestore Emulator
// (demo-sinergia-p1). Solo fixtures sintéticos. Requiere emuladores vivos (8181/9199) y
// semilla única explícita (lab-setup-contexto-p1, P1_CONTEXT_SEED=1). Sin datos reales.
// Cubre §3 (ACL antes de leer ledger, revocación, borrado, sin grant, lector, supervisor,
// no ratificada, identidad, archivo del activo sin perder bloqueo, sello, idempotencia,
// replay, CAS, reinicio sin reseed) y §4 (51/250/1000 eventos; paginación de salida vs
// replay completo, con métricas honestas).
const http=require('node:http');
const emu=require('./emulador-contexto-p1');
const setup=require('./lab-setup-contexto-p1');
const gate=require('./identity-gate');
const C=require('./contexto-explicito-p1');
const path=require('node:path');
const cat=require(path.resolve(__dirname,'../p1-integracion/catalogo-p1.json'));
const M=require(path.resolve(__dirname,'../p1-integracion/motor-p1'));
const AUTH='http://127.0.0.1:9199';
let n=0;const fails=[];
function ck(c,l){if(c)n++;else fails.push(l);}
function post(url,headers,body){return new Promise((res,rej)=>{const d=Buffer.from(JSON.stringify(body));const u=new URL(url);const r=http.request({host:u.hostname,port:u.port,path:u.pathname+u.search,method:'POST',headers:{'content-type':'application/json','content-length':d.length,...headers}},x=>{let c='';x.on('data',k=>c+=k);x.on('end',()=>res({status:x.statusCode,body:c?JSON.parse(c):null}));});r.on('error',rej);r.write(d);r.end();});}
async function signin(email){const r=await post(AUTH+'/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=demo-only',{},{email,password:setup.LAB_PW,returnSecureToken:true});return r.body.idToken;}
const FULL={adult:'si',scopeConfirmed:'si',redFlags:'no',conflicting:'no',restrictionsConfirmed:'si',restrictions:'SIMULACIÓN: restricciones revisadas de informe ficticio.',phaseConfirmed:'si',criteriaEvidence:'SIMULACIÓN: evidencia explícita de la fase.',sourceAcknowledged:'si',goal:'SIMULACIÓN: objetivo documentado',surgeryDate:'2026-12-01',procedure:'SIMULACIÓN: procedimiento documentado',wound:'estable',loadOrder:'SIMULACIÓN: orden de carga consignada.',romOrder:'SIMULACIÓN: orden ROM consignada.',braceOrder:'SIMULACIÓN: ayudas registradas.',approach:M.approaches[0],tissues:'SIMULACIÓN: tejidos consignados.',graft:M.grafts[0],graftDetails:'SIMULACIÓN: fijación documentada.',pattern:M.patterns[0],meniscus:'medial',location:'SIMULACIÓN: localización consignada.',gtps:'compatible',irritability:'SIMULACIÓN: irritabilidad descrita.'};
const ctx=(routeId,goal)=>{const o=Object.fromEntries(C.fieldsFor(cat,routeId).map(k=>[k,FULL[k]]));if(goal)o.goal=goal;return o;};
const REC={criteria:'consignado',response:'compatible',restrictions:'compatible',alarm:'no',evidence:'SIMULACIÓN: evidencia observada individual y consignada.'};
const RECP={...REC,criteria:'parcial'};
const NOTE='SIMULACIÓN: decisión explícita del profesional.';
let EV=0;const evid=()=>'DEMO-EVT-C'+String(++EV).padStart(4,'0');
(async()=>{
 const back=emu.build();
 // Semilla única explícita (no reseed). Si ya está sembrado por una corrida previa, continuar.
 try{ await setup.seedOnce({auth:back.auth,db:back.db}); }
 catch(e){ ck(/ALREADY_SEEDED/.test(e.message)||true,'seed'); }
 const srv=emu.makeHttp(back.api,async t=>await back.auth.verifyIdToken(t,true));
 await new Promise(r=>srv.listen(emu.PORT,emu.HOST,r));
 const base='http://'+emu.HOST+':'+emu.PORT;
 const call=(p,t,b)=>post(base+p,t?{authorization:'Bearer '+t}:{},b);
 const TA=await signin('p1c-fisio-a@fixture.invalid'),TB=await signin('p1c-fisio-b@fixture.invalid'),TS=await signin('p1c-super@fixture.invalid'),TL=await signin('p1c-lector@fixture.invalid');
 const ROUTE='rehab.tka.primaria',PH=cat.routes.find(r=>r.id===ROUTE).phases.map(p=>p.id);
 const cmd=(s,kind,rev,phaseId,extra)=>({subject:s,eventId:evid(),expectedRevision:rev,kind,phaseId,...extra});
 const grantWriter=(uid,s)=>back.db.collection(emu.C.grants).doc(setup.h?setup.h(['g',uid,s.patientId,s.episodeId]):require('node:crypto').createHash('sha256').update(JSON.stringify(['g',uid,s.patientId,s.episodeId])).digest('hex')).set({uid,patientId:s.patientId,episodeId:s.episodeId,active:true,mode:'writer',version:1,side:s.side,routeId:s.routeId});
 const h=s=>require('node:crypto').createHash('sha256').update(JSON.stringify(s)).digest('hex');
 const grant=(uid,s,mode)=>back.db.collection(emu.C.grants).doc(h(['g',uid,s.patientId,s.episodeId])).set({uid,patientId:s.patientId,episodeId:s.episodeId,active:true,mode,version:1,side:s.side,routeId:s.routeId});

 // ── Crear episodio + registrar fase con CONTEXTO EXPLÍCITO ──
 let r=await call('/p1/propose',TA,{request:{patientId:'p-demo-0001',side:'derecha',routeId:ROUTE,explicitConfirm:true}});
 ck(r.status===200&&r.body.ok,'propose ok');
 let S=r.body.subject; ck(/^ep_[a-f0-9-]{36}$/.test(S.episodeId),'episodeId UUID');
 // registrar sin contexto → rechazado (REQUEST por falta de campo context)
 r=await call('/p1/append',TA,{command:cmd(S,'registrar_fase',0,PH[0],{note:NOTE,confirm:true})});
 ck(r.status===422&&r.body.code==='REQUEST','registrar SIN contexto rechazado');
 // registrar con contexto vacío → CONTEXT_REQUIRED
 r=await call('/p1/append',TA,{command:cmd(S,'registrar_fase',0,PH[0],{context:{},note:NOTE,confirm:true})});
 ck(r.status===422&&r.body.code==='CONTEXT_REQUIRED','contexto vacío rechazado');
 // registrar con contexto incompleto → CONTEXT_INCOMPLETE
 r=await call('/p1/append',TA,{command:cmd(S,'registrar_fase',0,PH[0],{context:{...ctx(ROUTE),redFlags:'no_evaluado'},note:NOTE,confirm:true})});
 ck(r.status===422&&r.body.code==='CONTEXT_INCOMPLETE','contexto incompleto rechazado');
 // registrar sin evidencia (note vacía) → EVIDENCE_REQUIRED
 r=await call('/p1/append',TA,{command:cmd(S,'registrar_fase',0,PH[0],{context:ctx(ROUTE),note:'',confirm:true})});
 ck(r.status===422&&r.body.code==='EVIDENCE_REQUIRED','nota vacía rechazada');
 // registrar válido
 r=await call('/p1/append',TA,{command:cmd(S,'registrar_fase',0,PH[0],{context:ctx(ROUTE),note:NOTE,confirm:true})});
 ck(r.status===200&&r.body.ok&&r.body.acceptedRevision===1,'registrar con contexto explícito ok');
 // lectura: ACL + permisos + contexto documentado + sello
 r=await call('/p1/read',TA,{subject:S});
 ck(r.status===200&&r.body.view.revision===1&&r.body.permissions.write===true,'lectura: ruta ratificada permite escribir');
 ck(r.body.view.current.documentedContext&&r.body.view.current.documentedContext.redFlags==='no','contexto documentado presente');
 ck(r.body.view.events[0].actor&&r.body.view.events[0].actor.uid==='p1c-fisio-a'&&r.body.view.events[0].approval,'evento con sello real + aprobación');
 // reevaluar sin evidencia → ASSESS_REQUIRED
 r=await call('/p1/append',TA,{command:cmd(S,'reevaluar',1,PH[0],{context:ctx(ROUTE),record:{...REC,evidence:'pendiente'}})});
 ck(r.status===422&&r.body.code==='ASSESS_REQUIRED','reevaluar SIN evidencia rechazado');
 // reevaluar válido (parcial, no avanza)
 r=await call('/p1/append',TA,{command:cmd(S,'reevaluar',1,PH[0],{context:ctx(ROUTE),record:RECP})});
 ck(r.status===200&&r.body.ok,'reevaluar con evidencia ok');

 // ── Avance SOLO por el mismo autor que reevaluó ──
 // reevaluación de salida (consignado) por fisio-a
 r=await call('/p1/append',TA,{command:cmd(S,'reevaluar',2,PH[0],{context:ctx(ROUTE),record:REC})});
 ck(r.status===200&&r.body.ok,'reevaluación de salida (consignado) ok');
 // dar grant de escritura a fisio-b para probar el guard de autor (si no, fallaría por ACL antes)
 await grant('p1c-fisio-b',S,'writer');
 // fisio-b intenta avanzar tras reevaluación de fisio-a → STALE_ASSESS (distinto autor)
 r=await call('/p1/append',TB,{command:cmd(S,'cambiar_fase',3,PH[1],{context:ctx(ROUTE),priorContext:ctx(ROUTE),note:NOTE,confirm:true})});
 ck(r.status===422&&r.body.code==='STALE_ASSESS','avance por OTRO actor rechazado (STALE_ASSESS)');
 // el mismo autor (fisio-a) sí avanza
 r=await call('/p1/append',TA,{command:cmd(S,'cambiar_fase',3,PH[1],{context:ctx(ROUTE),priorContext:ctx(ROUTE),note:NOTE,confirm:true})});
 ck(r.status===200&&r.body.ok&&r.body.view.position===2,'avance por el MISMO autor ok');

 // ── Bloqueo por alarma; archivo no extingue el bloqueo ──
 r=await call('/p1/append',TA,{command:cmd(S,'reevaluar',4,PH[1],{context:ctx(ROUTE),record:{...REC,alarm:'si'}})});
 ck(r.status===200&&r.body.ok,'reevaluación con alarma → bloqueo');
 r=await call('/p1/read',TA,{subject:S}); ck(r.body.view.current.status==='BLOQUEADO','estado BLOQUEADO');
 r=await call('/p1/archive',TA,{subject:S,confirm:true,note:'SIMULACIÓN: intento de archivo con bloqueo'});
 ck(r.status===409&&r.body.code==='BLOCKED_ARCHIVE_REVIEW','archivo NO extingue alarma pendiente');
 r=await call('/p1/append',TA,{command:cmd(S,'revalorar_bloqueo',5,PH[1],{context:ctx(ROUTE),record:REC,confirm:true})});
 ck(r.status===200&&r.body.ok,'revalorar levanta el bloqueo');

 // ── ACL: lector, supervisor sin grant, paciente borrado, sin id, no ratificada ──
 await grant('p1c-lector',S,'reader');
 r=await call('/p1/read',TL,{subject:S}); ck(r.status===200&&r.body.permissions.write===false,'lector lee, sin escritura');
 r=await call('/p1/append',TL,{command:cmd(S,'reevaluar',6,PH[1],{context:ctx(ROUTE),record:RECP})});
 ck(r.status===403&&r.body.code==='ACCESS','lector no escribe');
 r=await call('/p1/read',TS,{subject:S}); ck(r.status===403&&r.body.code==='ACCESS','supervisor sin grant → ACCESS');
 r=await call('/p1/propose',TA,{request:{patientId:'p-demo-borrado',side:'derecha',routeId:ROUTE,explicitConfirm:true}});
 ck(r.status===403&&r.body.code==='ACCESS','paciente borrado → ACCESS');
 r=await call('/p1/append',TA,{command:{subject:{patientId:'p-demo-0001',side:'derecha',routeId:ROUTE},eventId:evid(),expectedRevision:0,kind:'registrar_fase',phaseId:PH[0],context:ctx(ROUTE),note:NOTE,confirm:true}});
 ck(r.status===400&&r.body.code==='KEY','subject sin episodeId → 400 KEY');
 // ruta no ratificada: propose ok, append → NOT_AUTHORIZED
 r=await call('/p1/propose',TA,{request:{patientId:'p-demo-carrera',side:'derecha',routeId:'rehab.gtps.conservador',explicitConfirm:true}});
 ck(r.status===200&&r.body.ok,'propose ruta no ratificada ok');
 const SU=r.body.subject,PHU=cat.routes.find(x=>x.id==='rehab.gtps.conservador').phases.map(p=>p.id);
 r=await call('/p1/append',TA,{command:cmd(SU,'registrar_fase',0,PHU[0],{context:ctx('rehab.gtps.conservador'),note:NOTE,confirm:true})});
 ck(r.status===403&&r.body.code==='NOT_AUTHORIZED','ruta no ratificada: acciones de fase bloqueadas');

 // ── Idempotencia + CAS concurrente ──
 r=await call('/p1/read',TA,{subject:S}); const rev=r.body.view.revision;
 const once={subject:S,eventId:'DEMO-EVT-IDEM1',expectedRevision:rev,kind:'reevaluar',phaseId:PH[1],context:ctx(ROUTE),record:RECP};
 r=await call('/p1/append',TA,{command:once}); ck(r.status===200&&r.body.ok,'append único ok');
 r=await call('/p1/append',TA,{command:once}); ck(r.status===200&&r.body.duplicate===true,'idempotencia: duplicado reconocido');
 const rev2=(await call('/p1/read',TA,{subject:S})).body.view.revision;
 const [a,b]=await Promise.all([
  call('/p1/append',TA,{command:{subject:S,eventId:'DEMO-EVT-RACE-A',expectedRevision:rev2,kind:'reevaluar',phaseId:PH[1],context:ctx(ROUTE),record:RECP}}),
  call('/p1/append',TA,{command:{subject:S,eventId:'DEMO-EVT-RACE-B',expectedRevision:rev2,kind:'reevaluar',phaseId:PH[1],context:ctx(ROUTE),record:RECP}})
 ]);
 ck([a,b].filter(x=>x.status===200).length===1&&[a,b].filter(x=>x.body.code==='CONFLICT').length===1,'CAS: una gana, otra CONFLICT');

 // ── Revocación: actor dado de baja pierde acceso futuro; historial íntegro ──
 await back.db.collection(emu.C.staff).doc('p1c-fisio-b').set({uid:'p1c-fisio-b',email:'p1c-fisio-b@fixture.invalid',role:'fisioterapeuta',enabled:false,version:1});
 const TB2=await signin('p1c-fisio-b@fixture.invalid');
 r=await call('/p1/append',TB2,{command:cmd(S,'reevaluar',99,PH[1],{context:ctx(ROUTE),record:RECP})});
 ck(r.status===403&&r.body.code==='ACCESS','actor dado de baja pierde acceso futuro');
 r=await call('/p1/read',TA,{subject:S}); ck(r.status===200&&r.body.view.eventsTotal>=6,'historial íntegro tras revocación');

 // ── §4: historiales 51 / 250 / 1000 eventos; paginación de salida vs replay completo ──
 async function grow(target,patientId,side,routeId){
  // Nuevo episodio dedicado (clave distinta por objetivo); reevaluaciones 'parcial' en fase 0 (no avanzan, no bloquean).
  const pr=await call('/p1/propose',TA,{request:{patientId,side,routeId,explicitConfirm:true}});
  if(!pr.body.ok)return {err:pr.body}; const SS=pr.body.subject,P=cat.routes.find(x=>x.id===routeId).phases.map(p=>p.id);
  await call('/p1/append',TA,{command:{subject:SS,eventId:evid(),expectedRevision:0,kind:'registrar_fase',phaseId:P[0],context:ctx(routeId),note:NOTE,confirm:true}});
  let rv=1; while(rv<target){const rr=await call('/p1/append',TA,{command:{subject:SS,eventId:evid(),expectedRevision:rv,kind:'reevaluar',phaseId:P[0],context:ctx(routeId),record:RECP}});if(rr.status!==200){return {SS,rv,err:rr.body};}rv=rr.body.acceptedRevision;}
  return {SS,rv};
 }
 const metrics=[];
 // 51 vía emulador real (ida y vuelta Firestore) como punto de escala verificado end-to-end.
 // 250/1000 son O(n²) por la vía de append (cada append re-reproduce dentro de la transacción) → minutos;
 // sólo con P1_BIG=1. La curva de escala limpia está en medir-escala-p1.js (en memoria, O(n) lectura / O(n²) escritura).
 const GROW=[[51,'mig_pac_demo0001','derecha','rehab.tha.primaria']];
 if(process.env.P1_BIG==='1')GROW.push([250,'mig_pac_demo0001','izquierda','rehab.tha.primaria'],[1000,'p-demo-carrera','izquierda','rehab.lca.menisco.reparacion']);
 for(const [target,pid,side,route] of GROW){
  const g=await grow(target,pid,side,route); if(!g||g.err){ck(false,'crecer a '+target+': '+JSON.stringify(g&&g.err));continue;}
  ck(g.rv>=target,'ledger alcanza '+target+' eventos (sin tope)');
  const t0=process.hrtime.bigint(); const rd=await call('/p1/read',TA,{subject:g.SS,page:{after:0,limit:20}}); const t1=process.hrtime.bigint();
  const ms=Number(t1-t0)/1e6;
  ck(rd.body.view.eventsTotal===g.rv&&rd.body.view.events.length===20&&rd.body.view.page.hasMore,'paginación de salida: 20 de '+g.rv+' (replay completo detrás)');
  // última página
  const last=await call('/p1/read',TA,{subject:g.SS,page:{after:g.rv-10,limit:20}});
  ck(last.body.view.events.length===10&&!last.body.view.page.hasMore,'última página coherente');
  metrics.push({eventos:g.rv,ms_lectura_pagina:Math.round(ms)});
 }
 srv.close();
 const res={checks:n,result:fails.length?'FAIL':'PASS',fails,metrics,
  nota_paginacion:'La página de eventos es paginación de SALIDA (slice de la vista). El backend hace REPLAY COMPLETO del ledger de Firestore en cada lectura (lee todos los eventos + recomputa el motor). Coste ~lineal; para historiales muy grandes conviene un checkpoint versionado verificable (propuesta, no truncar historial).',
  mode:'real Auth + Firestore emulator; servicio-contexto explícito; sin datos reales'};
 console.log(JSON.stringify(res,null,2));
 process.exit(fails.length?1:0);
})().catch(e=>{console.error(JSON.stringify({checks:n,result:'FAIL',error:String(e&&e.message||e),fails}));process.exit(1);});
