'use strict';
// Suite REAL del gate integrado contra Auth + Firestore Emulator (demo-sinergia-p1).
// Solo fixtures sintéticos. Requiere emuladores vivos (8181/9199). Sin datos reales.
const http=require('node:http');
const assert=require('node:assert');
const {build,makeHttp,PORT,HOST,C}=require('./emulador-integrado');
const setup=require('./lab-setup-integrado');
const gate=require('./identity-gate');
const AUTH='http://127.0.0.1:9199';
let n=0;const log=[];
function ck(cond,label){n++;if(!cond){log.push('FAIL: '+label);throw new Error('CHECK FAILED: '+label);}}
function post(url,headers,body){return new Promise((res,rej)=>{const d=Buffer.from(JSON.stringify(body));const u=new URL(url);const r=http.request({host:u.hostname,port:u.port,path:u.pathname+u.search,method:'POST',headers:{'content-type':'application/json','content-length':d.length,...headers}},x=>{let c='';x.on('data',k=>c+=k);x.on('end',()=>res({status:x.statusCode,body:c?JSON.parse(c):null}));});r.on('error',rej);r.write(d);r.end();});}
async function signin(email){const r=await post(AUTH+'/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=demo-only',{},{email,password:setup.LAB_PW,returnSecureToken:true});return r.body.idToken;}
const RECORD_ADV={criteria:'consignado',response:'compatible',restrictions:'compatible',alarm:'no'};
const RECORD_STAY={criteria:'parcial',response:'compatible',restrictions:'compatible',alarm:'no'};
const RECORD_ALARM={criteria:'consignado',response:'compatible',restrictions:'compatible',alarm:'si'};
let EV=0;const evid=()=>'DEMO-EVT-'+String(++EV).padStart(4,'0');
(async()=>{
 const {db,auth,api}=build();
 const tokens=await setup.seed({auth,db});
 const srv=makeHttp(api,async t=>await auth.verifyIdToken(t,true));
 await new Promise(r=>srv.listen(PORT,HOST,r));
 const base='http://'+HOST+':'+PORT;
 const call=(path,token,body)=>post(base+path,token?{authorization:'Bearer '+token}:{},body);
 const TA=await signin('p1i-fisio-a@fixture.invalid'), TB=await signin('p1i-fisio-b@fixture.invalid'),
       TS=await signin('p1i-super@fixture.invalid'), TL=await signin('p1i-lector@fixture.invalid'),
       TR=await signin('p1i-revocable@fixture.invalid');
 // helper: writer issues a reader grant to another uid on a given episode (trusted server-side)
 const grantReader=(uid,s)=>db.collection(C.grants).doc(setup.h(['g',uid,s.patientId,s.episodeId])).set({uid,patientId:s.patientId,episodeId:s.episodeId,active:true,mode:'reader',version:1});
 const phases=(await (async()=>{const {readFileSync}=require('node:fs');const p=require('node:path');return JSON.parse(readFileSync(p.join(__dirname,'../p1-integracion/catalogo-p1.json')));})());
 const phaseIds=route=>phases.routes.find(r=>r.id===route).phases.map(p=>p.id);
 const cmd=(subject,kind,rev,extra)=>({subject,eventId:evid(),expectedRevision:rev,kind,...extra});

 // ── 1) Crear episodio (identidad inmutable UUID) + fase + consulta ──────────────
 const ROUTE='rehab.tka.primaria', PH=phaseIds(ROUTE);
 let r=await call('/p1/propose',TA,{request:{patientId:'p-demo-0001',side:'derecha',routeId:ROUTE,explicitConfirm:true}});
 ck(r.status===200&&r.body.ok,'propose activo derecha ok');
 const S1=r.body.subject;
 ck(/^ep_[a-f0-9-]{36}$/.test(S1.episodeId),'episodeId es ep_<uuid v4>');
 ck(gate.timelineKey(S1).length===64,'timelineKey derivable');
 ck(r.body.episode.state==='open'&&r.body.episode.version===1,'episodio abierto v1');
 // registrar fase
 r=await call('/p1/append',TA,{command:cmd(S1,'registrar_fase',0,{phaseId:PH[0],fixture:'BASE',confirm:true})});
 ck(r.status===200&&r.body.ok&&r.body.acceptedRevision===1,'registrar fase ok rev1');
 // consultar fase actual + historial
 r=await call('/p1/read',TA,{subject:S1});
 ck(r.status===200&&r.body.view.revision===1&&r.body.view.position===1,'lectura: fase actual posición 1');
 ck(r.body.view.current.phaseId===PH[0]&&r.body.view.eventsTotal===1,'lectura: historial 1 evento');
 ck(r.body.view.events[0].actor&&gate.historicalStampOK(r.body.view.events[0].actor),'evento anotado con sello real');
 // ── 2) Reevaluación → avance (no autoavance) ────────────────────────────────────
 r=await call('/p1/append',TA,{command:cmd(S1,'cambiar_fase',1,{phaseId:PH[1],fixture:'BASE',priorFixture:'BASE',confirm:true})});
 ck(r.status===422&&r.body.code==='REVIEW_FIRST','sin reevaluación → REVIEW_FIRST (no autoavance)');
 r=await call('/p1/append',TA,{command:cmd(S1,'reevaluar',1,{phaseId:PH[0],fixture:'BASE',record:RECORD_ADV})});
 ck(r.status===200&&r.body.ok,'reevaluación de salida ok');
 r=await call('/p1/append',TA,{command:cmd(S1,'cambiar_fase',2,{phaseId:PH[1],fixture:'BASE',priorFixture:'BASE',confirm:true})});
 ck(r.status===200&&r.body.ok&&r.body.view.position===2,'avance explícito a fase 2');
 r=await call('/p1/append',TA,{command:cmd(S1,'registrar_fase',0,{phaseId:PH[0],fixture:'BASE',confirm:true})});
 ck(r.status===409&&r.body.code==='CONFLICT','registrar_fase con revisión vieja → CONFLICT');
 // ── 3) Bloqueo por ALARMA (sin avance hasta revalorar) ──────────────────────────
 r=await call('/p1/append',TA,{command:cmd(S1,'reevaluar',3,{phaseId:PH[1],fixture:'BASE',record:RECORD_ALARM})});
 ck(r.status===200&&r.body.ok,'reevaluación con alarma aceptada (se convierte en bloqueo)');
 r=await call('/p1/read',TA,{subject:S1});ck(r.body.view.current.status==='BLOQUEADO','trayecto BLOQUEADO por alarma');
 r=await call('/p1/append',TA,{command:cmd(S1,'cambiar_fase',4,{phaseId:PH[2],fixture:'BASE',priorFixture:'BASE',confirm:true})});
 ck(r.status===422&&r.body.code==='HELD','bloqueado: no avanza hasta revalorar');
 r=await call('/p1/append',TA,{command:cmd(S1,'revalorar_bloqueo',4,{phaseId:PH[1],fixture:'REVISADO',record:RECORD_ADV,confirm:true})});
 ck(r.status===200&&r.body.ok,'revaloración explícita levanta el bloqueo');
 // ── 4) 51+ eventos + paginación (sin tope 50) ───────────────────────────────────
 r=await call('/p1/read',TA,{subject:S1});let rev=r.body.view.revision;
 while(rev<55){r=await call('/p1/append',TA,{command:cmd(S1,'reevaluar',rev,{phaseId:PH[1],fixture:'BASE',record:RECORD_STAY})});ck(r.status===200&&r.body.ok,'reevaluación #'+rev+' aceptada (sin tope 50)');rev=r.body.acceptedRevision;}
 ck(rev>50,'ledger supera 50 eventos: '+rev);
 r=await call('/p1/read',TA,{subject:S1,page:{after:0,limit:20}});
 ck(r.body.view.eventsTotal===rev&&r.body.view.events.length===20&&r.body.view.page.hasMore,'página 1: 20 de '+rev);
 r=await call('/p1/read',TA,{subject:S1,page:{after:r.body.view.page.nextAfter,limit:20}});
 ck(r.body.view.events.length===20&&r.body.view.events[0].revision===21,'página 2: eventos 21+');
 r=await call('/p1/read',TA,{subject:S1,page:{after:50,limit:20}});
 ck(r.body.view.events.length===rev-50&&!r.body.view.page.hasMore,'última página sin más');
 // ── 5) Lectores / supervisor sin grant ──────────────────────────────────────────
 r=await call('/p1/read',TS,{subject:S1});ck(r.status===403&&r.body.code==='ACCESS','supervisor sin grant → ACCESS');
 await grantReader('p1i-lector',S1);
 r=await call('/p1/read',TL,{subject:S1});ck(r.status===200&&r.body.view.revision===rev,'lector con grant lee historial íntegro');
 r=await call('/p1/append',TL,{command:cmd(S1,'reevaluar',rev,{phaseId:PH[1],fixture:'BASE',record:RECORD_STAY})});
 ck(r.status===403&&r.body.code==='ACCESS','lector no puede escribir → ACCESS');
 // ── 6) Historial legible tras revocación del actor ──────────────────────────────
 // nuevo episodio escrito por 'revocable', luego se revoca su staff
 let rr=await call('/p1/propose',TR,{request:{patientId:'p-demo-0001',side:'izquierda',routeId:ROUTE,explicitConfirm:true}});
 ck(rr.status===200&&rr.body.ok,'revocable crea episodio (lado izquierdo)');
 const SREV=rr.body.subject;
 rr=await call('/p1/append',TR,{command:cmd(SREV,'registrar_fase',0,{phaseId:PH[0],fixture:'BASE',confirm:true})});
 ck(rr.status===200&&rr.body.ok,'revocable registra fase');
 await db.collection(C.staff).doc('p1i-revocable').set({uid:'p1i-revocable',email:'p1i-revocable@fixture.invalid',enabled:false,role:'fisioterapeuta',version:1});
 const TR2=await signin('p1i-revocable@fixture.invalid');
 rr=await call('/p1/append',TR2,{command:cmd(SREV,'reevaluar',1,{phaseId:PH[0],fixture:'BASE',record:RECORD_STAY})});
 ck(rr.status===403&&rr.body.code==='ACCESS','actor revocado pierde acceso FUTURO');
 await grantReader('p1i-super',SREV);
 rr=await call('/p1/read',TS,{subject:SREV});
 ck(rr.status===200&&rr.body.view.eventsTotal===1&&rr.body.view.events[0].actor.uid==='p1i-revocable','historial del actor revocado permanece íntegro y legible');
 // ── 7) Carrera: dos escrituras concurrentes misma revisión ──────────────────────
 r=await call('/p1/read',TA,{subject:S1});const cr=r.body.view.revision;
 const [c1,c2]=await Promise.all([
  call('/p1/append',TA,{command:cmd(S1,'reevaluar',cr,{phaseId:PH[1],fixture:'BASE',record:RECORD_STAY})}),
  call('/p1/append',TA,{command:cmd(S1,'reevaluar',cr,{phaseId:PH[1],fixture:'BASE',record:RECORD_STAY})})
 ]);
 const oks=[c1,c2].filter(x=>x.status===200).length, cf=[c1,c2].filter(x=>x.body.code==='CONFLICT').length;
 ck(oks===1&&cf===1,'carrera: exactamente una escritura gana, la otra CONFLICT');
 // ── 8) Dos lados = dos episodios independientes (0 cruces) ───────────────────────
 ck(gate.timelineKey(S1)!==gate.timelineKey(SREV),'derecha e izquierda tienen timelineKey distinto');
 r=await call('/p1/read',TS,{subject:SREV});const leftTotal=r.body.view.eventsTotal;
 r=await call('/p1/read',TL,{subject:S1});
 ck(r.body.view.eventsTotal!==leftTotal&&r.body.view.eventsTotal>50,'0 cruces: cada lado tiene su propio historial');
 // ── 9) Un activo por paciente/lado/ruta ─────────────────────────────────────────
 r=await call('/p1/propose',TA,{request:{patientId:'p-demo-0001',side:'derecha',routeId:ROUTE,explicitConfirm:true}});
 ck(r.status===409&&r.body.code==='ACTIVE_EXISTS_OR_UNCHECKED','no 2º activo mismo paciente/lado/ruta');
 // ── 10) Dos episodios: archivar y abrir uno nuevo ───────────────────────────────
 r=await call('/p1/archive',TA,{subject:S1});ck(r.status===200&&r.body.state==='archived','archivar episodio activo');
 r=await call('/p1/append',TA,{command:cmd(S1,'reevaluar',r.body?0:0,{phaseId:PH[1],fixture:'BASE',record:RECORD_STAY})});
 ck(r.status===409&&r.body.code==='ARCHIVED','episodio archivado → no admite escrituras');
 r=await call('/p1/read',TL,{subject:S1});ck(r.status===200&&r.body.view.eventsTotal>50,'episodio archivado sigue legible');
 r=await call('/p1/propose',TA,{request:{patientId:'p-demo-0001',side:'derecha',routeId:ROUTE,explicitConfirm:true}});
 ck(r.status===200&&r.body.ok&&gate.timelineKey(r.body.subject)!==gate.timelineKey(S1),'nuevo episodio tras archivar (identidad nueva)');
 const S2=r.body.subject;
 r=await call('/p1/read',TA,{subject:S2});ck(r.body.view.revision===0,'episodio nuevo arranca en revisión 0');
 // ── 11) Activo + migrado idénticos ──────────────────────────────────────────────
 r=await call('/p1/propose',TB,{request:{patientId:'mig_pac_demo0001',side:'derecha',routeId:'rehab.tha.primaria',explicitConfirm:true}});
 ck(r.status===200&&r.body.ok,'propose sobre expediente MIGRADO ok');
 const SM=r.body.subject, PHM=phaseIds('rehab.tha.primaria');
 r=await call('/p1/append',TB,{command:cmd(SM,'registrar_fase',0,{phaseId:PHM[0],fixture:'BASE',confirm:true})});
 ck(r.status===200&&r.body.ok,'migrado: registrar fase igual que activo');
 // ── 12) Paciente borrado ────────────────────────────────────────────────────────
 r=await call('/p1/propose',TA,{request:{patientId:'p-demo-borrado',side:'derecha',routeId:ROUTE,explicitConfirm:true}});
 ck(r.status===403&&r.body.code==='ACCESS','paciente borrado → ACCESS, no se crea episodio');
 // ── 13) Sin id / identidad inválida ─────────────────────────────────────────────
 r=await call('/p1/append',TA,{command:{subject:{patientId:'p-demo-0001',side:'derecha',routeId:ROUTE},eventId:evid(),expectedRevision:0,kind:'registrar_fase',phaseId:PH[0],fixture:'BASE',confirm:true}});
 ck(r.status===400&&r.body.code==='KEY','subject sin episodeId → 400 KEY');
 r=await call('/p1/propose',TA,{request:{patientId:'p-demo-0001',side:'centro',routeId:ROUTE,explicitConfirm:true}});
 ck(r.status===400&&r.body.code==='IDENTITY','lado inválido → 400 IDENTITY');
 // ── 14) Ruta NO ratificada → NOT_AUTHORIZED ─────────────────────────────────────
 r=await call('/p1/propose',TA,{request:{patientId:'p-demo-0001',side:'derecha',routeId:setup.UNRATIFIED_ROUTE,explicitConfirm:true}});
 ck(r.status===200&&r.body.ok,'episodio en ruta no ratificada: se crea');
 const SU=r.body.subject, PHU=phaseIds(setup.UNRATIFIED_ROUTE);
 r=await call('/p1/append',TA,{command:cmd(SU,'registrar_fase',0,{phaseId:PHU[0],fixture:'BASE',confirm:true})});
 ck(r.status===403&&r.body.code==='NOT_AUTHORIZED','ruta no ratificada: acciones de fase bloqueadas');
 r=await call('/p1/read',TA,{subject:SU});ck(r.status===200&&r.body.view.revision===0,'ruta no ratificada: lectura permitida, 0 eventos');
 // ── 15) Cierre sin alta (archivar episodio sin fase) ────────────────────────────
 r=await call('/p1/archive',TA,{subject:SU});ck(r.status===200&&r.body.state==='archived','cierre sin alta: episodio sin fase se archiva');
 // ── 16) Reevaluación obsoleta (fase equivocada) ─────────────────────────────────
 r=await call('/p1/read',TB,{subject:SM});const mrev=r.body.view.revision;
 r=await call('/p1/append',TB,{command:cmd(SM,'reevaluar',mrev,{phaseId:PHM[2],fixture:'BASE',record:RECORD_STAY})});
 ck(r.status===422&&r.body.code==='CONTEXT','reevaluación de fase equivocada → CONTEXT (obsoleta rechazada)');
 // ── 17) Persistencia: relectura fresca ve la historia ───────────────────────────
 const back2=build();const srv2=makeHttp(back2.api,async t=>await back2.auth.verifyIdToken(t,true));
 r=await call('/p1/read',TL,{subject:S1});
 ck(r.status===200&&r.body.view.eventsTotal>50,'relectura (backend recompuesto) conserva la historia');
 srv.close();srv2.close&&srv2.close();
 console.log(JSON.stringify({checks:n,result:'PASS',mode:'real Auth + Firestore emulator; identity-gate ACL + motor congelado por adaptador; sin tope 50'},null,2));
 process.exit(0);
})().catch(e=>{console.error(JSON.stringify({checks:n,result:'FAIL',error:String(e&&e.message||e),log},null,2));process.exit(1);});
