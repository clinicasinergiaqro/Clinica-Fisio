'use strict';
const A=require('node:assert/strict'),path=require('node:path');
const base=process.env.P1_BASE_DIR?path.resolve(process.env.P1_BASE_DIR):path.resolve(__dirname,'../p1-integracion');
const cat=require(path.join(base,'catalogo-p1.json')),M=require(path.join(base,'motor-p1.js')),T=require(path.join(base,'seguimiento-p1.js')),R=require(path.join(base,'registro-p1.js'));
const {createService,memoryStore,MAX}=require('./servicio-p1'),{assertLocal,makeHttp}=require('./emulador-p1');
let checks=0,seq=0;const eq=(a,b)=>{A.deepEqual(a,b);checks++},ok=x=>eq(x.ok,true),bad=(x,c)=>{eq(x.ok,false);if(c)eq(x.code,c)};
const writer='p1-demo-fisio-a',other='p1-demo-fisio-b',reader='p1-demo-lector';
const store=memoryStore(),newSvc=()=>createService({cat,M,T,R,store,clock:()=>new Date('2026-12-28T23:00:00Z').toISOString()});
let svc=newSvc();
const record={criteria:'consignado',response:'compatible',restrictions:'compatible',alarm:'no'};
const cmd=(k,kind,rev,extra={})=>({subject:k,eventId:'DEMO-EVT-'+(++seq),expectedRevision:rev,kind,...extra});
const add=(k,kind,rev,extra,who=writer)=>svc.append(who,cmd(k,kind,rev,extra));
const phase=(r,i)=>r.phases[i].id;
(async()=>{
 for(const r of cat.routes){
  const k={caseId:'DEMO-01',episodeId:'DEMO-EP-01',side:'derecha',routeId:r.id};
  const p=phase(r,0),n=phase(r,1),f={phaseId:p,fixture:'BASE'},next={phaseId:n,fixture:'BASE',priorFixture:'BASE',confirm:true};
  const initial=cmd(k,'registrar_fase',0,{...f,confirm:true});
  bad(await svc.read(other,k),'ACCESS');bad(await svc.read('invalid',k),'ACCESS');
  bad(await svc.append(reader,initial),'ACCESS');bad(await svc.append(other,initial),'ACCESS');bad(await svc.append(writer,{...initial,actor:writer}),'REQUEST');
  bad(await svc.append(writer,{...initial,draft:{}}),'REQUEST');bad(await svc.append(writer,{...initial,kind:'constructor'}),'REQUEST');bad(await svc.append(writer,{...initial,kind:'__proto__'}),'REQUEST');bad(await svc.append(writer,{...initial,fixture:'real patient'}),'REQUEST');
  ok(await svc.append(writer,initial));eq((await svc.append(writer,initial)).duplicate,true);
  bad(await svc.append(writer,{...initial,phaseId:n}),'DUPLICATE_CONFLICT');
  svc=newSvc();eq((await svc.read(reader,k)).current.phaseId,p);eq((await svc.read(reader,k)).revision,1);
  bad(await add(k,'cambiar_fase',1,next),'STALE_ASSESS');
  ok(await add(k,'reevaluar',1,{...f,record:{...record,criteria:'parcial'}}));
  bad(await add(k,'cambiar_fase',2,next),'REVIEW_FIRST');
  ok(await add(k,'reevaluar',2,{...f,record}));
  bad(await add(k,'cambiar_fase',3,{...next,priorFixture:'REVISADO'}),'STALE_ASSESS');
  bad(await add(k,'cambiar_fase',3,{...next,phaseId:phase(r,2)}),'NON_ADJACENT');
  bad(await add(k,'cambiar_fase',3,{...next,confirm:false}),'REQUEST');
  ok(await add(k,'cambiar_fase',3,next));svc=newSvc();eq((await svc.read(reader,k)).position,2);
  const f2={phaseId:n,fixture:'BASE'};
  ok(await add(k,'reevaluar',4,{...f2,record:{...record,alarm:'si'}}));eq((await svc.read(reader,k)).current.status,'BLOQUEADO');
  bad(await add(k,'reevaluar',5,{...f2,record}),'HELD');
  bad(await add(k,'revalorar_bloqueo',5,{...f2,confirm:true}),'REQUEST');
  bad(await add(k,'revalorar_bloqueo',5,{...f2,confirm:true,record:{...record,alarm:'no_evaluado'}}),'REQUEST');
  bad(await add(k,'revalorar_bloqueo',5,{...f2,confirm:true,record:{...record,restrictions:'incompatible'}}),'REQUEST');
  ok(await add(k,'revalorar_bloqueo',5,{...f2,confirm:true,record}));eq((await svc.read(reader,k)).current.assessment,null);
  ok(await add(k,'bloquear',6,{phaseId:n,reason:'RESTRICCIONES_CONFLICTIVAS'}));svc=newSvc();eq((await svc.read(reader,k)).current.status,'BLOQUEADO');
  for(const diff of [{side:'izquierda'},{episodeId:'DEMO-EP-02'},{caseId:'DEMO-03'}])eq((await svc.read(writer,{...k,...diff})).revision,0);
  const shared={...k,caseId:'DEMO-03'};ok(await add(shared,'registrar_fase',0,{...f,confirm:true}));
  const c1=cmd(shared,'reevaluar',1,{...f,record}),c2=cmd(shared,'reevaluar',1,{...f,record});
  const out=await Promise.all([svc.append(writer,c1),svc.append(other,c2)]);eq(out.filter(x=>x.ok).length,1);eq(out.filter(x=>x.code==='CONFLICT').length,1);
  bad(await add(shared,'cambiar_fase',2,next,other),'STALE_ASSESS'); // first writer won; second cannot reuse evaluation
  ok(await add(shared,'reevaluar',2,{...f,record},other));ok(await add(shared,'cambiar_fase',3,next,other));
  eq((await svc.read(reader,shared)).revision,4);
 }
 let k={caseId:'DEMO-02',episodeId:'DEMO-EP-02',side:'izquierda',routeId:cat.routes[0].id};
 const f={phaseId:phase(cat.routes[0],0),fixture:'BASE'};
 bad(await svc.read(reader,k),'ACCESS');bad(await svc.read(writer,k),'ACCESS');bad(await svc.read(other,{...k,caseId:'real-patient'}),'KEY');
 ok(await add(k,'registrar_fase',0,{...f,confirm:true},other));
 for(let i=1;i<MAX;i++)ok(await add(k,'reevaluar',i,{...f,record},other));
 bad(await add(k,'reevaluar',MAX,{...f,record},other),'DEMO_LIMIT');eq((await svc.read(other,k)).revision,MAX);
 // Corrupt ledger must fail closed, no state accepted.
 const tampered=createService({cat,M,T,R,store:{run:async(id,fn)=>fn({revision:1,entries:[]})}});
 await A.rejects(()=>tampered.read(other,k),/LEDGER_INTEGRITY/);checks++;
 // Tampering with an otherwise well-formed persisted entry must fail its deterministic replay.
 let captured;
 const captureStore={run:async(id,fn)=>{const out=fn({revision:0,entries:[]});captured=out.entry;return out.result;}};
 const cap=createService({cat,M,T,R,store:captureStore});
 ok(await cap.append(other,cmd(k,'registrar_fase',0,{...f,confirm:true})));
 captured.event.phaseId='malicious';
 const corrupt=createService({cat,M,T,R,store:{run:async(id,fn)=>fn({revision:1,entries:[captured]})}});
 await A.rejects(()=>corrupt.read(other,k),/LEDGER_INTEGRITY/);checks++;
 // No emulator fallback; no production environment.
 const env={GCLOUD_PROJECT:'demo-sinergia-p1',FIRESTORE_EMULATOR_HOST:'127.0.0.1:8181',FIREBASE_AUTH_EMULATOR_HOST:'127.0.0.1:9199'};
 assertLocal(env);checks++;
 for(const patch of [{GCLOUD_PROJECT:'clinicasinergia-ec2cf'},{FIRESTORE_EMULATOR_HOST:''},{FIREBASE_AUTH_EMULATOR_HOST:'localhost:9199'},{GOOGLE_APPLICATION_CREDENTIALS:'/tmp/key'},{FIREBASE_CONFIG:'{}'},{GOOGLE_CLOUD_PROJECT:'real'}]){A.throws(()=>assertLocal({...env,...patch}),/EMULATOR_ONLY/);checks++}
 // HTTP boundary with token-verification double ONLY, actual emulator authentication pending.
 const server=makeHttp(svc,async token=>token==='test.valid.token'?other:Promise.reject(Error('AUTH')));
 await new Promise(resolve=>server.listen(8271,'127.0.0.1',resolve));
 try{
  const request=(token,body,headers={})=>fetch('http://127.0.0.1:8271/p1/read',{method:'POST',headers:{'content-type':'application/json',...(token?{authorization:'Bearer '+token}:{}),...headers},body:JSON.stringify(body)});
  eq((await request(null,k)).status,401);eq((await request('bad',k)).status,401);eq((await request('test.valid.token',k,{origin:'null'})).status,403);eq((await request('test.valid.token',k,{origin:'https://example.com'})).status,403);
  const res=await request('test.valid.token',k);eq(res.status,200);eq(res.headers.get('cache-control'),'no-store');eq((await res.json()).revision,MAX);
 }finally{await new Promise(resolve=>server.close(resolve))}
 console.log(JSON.stringify({checks,routes:6,mode:'memory transactional double + loopback HTTP with auth double; NOT FIRESTORE EMULATOR',result:'PASS'},null,2));
})().catch(e=>{console.error(e);process.exitCode=1});
