'use strict';
// Run only inside an empty, dedicated demo emulator. No production access or cleanup.
const A=require('node:assert/strict'),{randomUUID}=require('node:crypto'),{spawn}=require('node:child_process'),path=require('node:path');
const {assertLocal}=require('./emulador-p1');assertLocal();
const PROJECT='demo-sinergia-p1',authHOST='127.0.0.1:9199',fireHOST='127.0.0.1:8181';
const {initializeApp,deleteApp}=require('firebase-admin/app'),{getAuth}=require('firebase-admin/auth'),{getFirestore}=require('firebase-admin/firestore');
const app=initializeApp({projectId:PROJECT}),auth=getAuth(app),db=getFirestore(app);
const base=path.resolve(__dirname,'../p1-integracion'),cat=require(path.join(base,'catalogo-p1.json'));
let checks=0,seq=0,child=null;
const eq=(a,b)=>{A.deepEqual(a,b);checks++};
async function account(uid){
 const email=uid+'@fixture.invalid',password='Demo-'+randomUUID();
 await auth.createUser({uid,email,password}); // fails on reuse; no changes to previous run
 const resp=await fetch('http://'+authHOST+'/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=demo-only',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email,password,returnSecureToken:true})});
 A.equal(resp.status,200);const data=await resp.json();A.ok(data.idToken);return data.idToken;
}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function start(){
 child=spawn(process.execPath,[path.join(__dirname,'emulador-p1.js')],{env:process.env,stdio:['ignore','ignore','inherit']});
 for(let i=0;i<100;i++){
  if(child.exitCode!==null)throw Error('server exit');
  try{const resp=await fetch('http://127.0.0.1:8271/p1/read',{method:'POST',headers:{'content-type':'application/json'},body:'{}'});if(resp.status===401)return;}catch{}
  await wait(100);
 }throw Error('server not ready');
}
async function stop(){if(child){const p=child;child=null;if(p.exitCode===null){const done=new Promise(r=>p.once('exit',r));p.kill();await done;}}}
async function call(op,token,body,headers={}){
 const r=await fetch('http://127.0.0.1:8271/p1/'+op,{method:'POST',headers:{'content-type':'application/json',...(token?{authorization:'Bearer '+token}:{}),...headers},body:JSON.stringify(body)});
 return {status:r.status,body:await r.json()};
}
const cmd=(k,kind,rev,extra)=>({subject:k,eventId:'DEMO-EVT-EMU-'+(++seq),expectedRevision:rev,kind,...extra});
const record={criteria:'consignado',response:'compatible',restrictions:'compatible',alarm:'no'};
(async()=>{
 try{
  A.equal((await db.collection('p1DemoTimelines').limit(1).get()).empty,true,'Require fresh emulator');
  const writer=await account('p1-demo-fisio-a'),other=await account('p1-demo-fisio-b'),reader=await account('p1-demo-lector'),unknown=await account('p1-demo-intruso');
  await start();
  for(const r of cat.routes){
   const k={caseId:'DEMO-03',episodeId:'DEMO-EP-01',side:'derecha',routeId:r.id};
   const f={phaseId:r.phases[0].id,fixture:'BASE'},next={phaseId:r.phases[1].id,fixture:'BASE',priorFixture:'BASE',confirm:true};
   eq((await call('read',null,k)).status,401);eq((await call('read','forged.token.test',k)).status,401);eq((await call('read',unknown,k)).status,403);
   eq((await call('read',writer,k,{origin:'null'})).status,403);
   const a=cmd(k,'registrar_fase',0,{...f,confirm:true});
   eq((await call('append',reader,a)).status,403);eq((await call('append',writer,{...a,actor:'FISIO-DEMO-02'})).status,422);
   eq((await call('append',writer,a)).status,200);eq((await call('append',writer,a)).body.duplicate,true);
   eq((await call('append',writer,cmd(k,'cambiar_fase',1,next))).status,409);
   const b=cmd(k,'reevaluar',1,{...f,record}),c=cmd(k,'reevaluar',1,{...f,record});
   const concurrent=await Promise.all([call('append',writer,b),call('append',other,c)]);
   eq(concurrent.map(x=>x.status).sort(),[200,409]);
   const winner=concurrent[0].status===200?writer:other,loser=winner===writer?other:writer;
   eq((await call('append',loser,cmd(k,'cambiar_fase',2,next))).status,409);
   eq((await call('append',winner,cmd(k,'cambiar_fase',2,next))).status,200);
   eq((await call('append',winner,cmd(k,'reevaluar',3,{phaseId:next.phaseId,fixture:'BASE',record:{...record,alarm:'si'}}))).status,200);
   eq((await call('read',reader,k)).body.current.status,'BLOQUEADO');
   eq((await call('append',winner,cmd(k,'revalorar_bloqueo',4,{phaseId:next.phaseId,fixture:'BASE',confirm:true,record:{...record,alarm:'no_evaluado'}}))).status,422);
   eq((await call('read',reader,{...k,episodeId:'DEMO-EP-02'})).body.revision,0);
   eq((await call('read',reader,{...k,side:'izquierda'})).body.revision,0);
   eq((await call('read',other,{...k,caseId:'DEMO-01'})).status,403);
  }
  const docs=await db.collection('p1DemoTimelines').get();eq(docs.size,6);
  for(const d of docs.docs){eq(d.data().revision,4);eq((await d.ref.collection('events').get()).size,4);}
  // Verify direct client access is denied even on existing record, and attempted write is denied.
  const url='http://'+fireHOST+'/v1/projects/'+PROJECT+'/databases/(default)/documents/p1DemoTimelines/'+docs.docs[0].id;
  for(const token of [null,writer,reader]){
   const headers={'content-type':'application/json',...(token?{authorization:'Bearer '+token}:{})};
   eq((await fetch(url,{headers})).status,403);
   eq((await fetch(url,{method:'PATCH',headers,body:JSON.stringify({fields:{revision:{integerValue:'999'}}})})).status,403);
  }
  await stop();await start();
  for(const r of cat.routes){const k={caseId:'DEMO-03',episodeId:'DEMO-EP-01',side:'derecha',routeId:r.id};const v=await call('read',reader,k);eq(v.body.revision,4);eq(v.body.current.status,'BLOQUEADO');}
  await auth.updateUser('p1-demo-intruso',{disabled:true});
  eq((await call('read',unknown,{caseId:'DEMO-03',episodeId:'DEMO-EP-01',side:'derecha',routeId:cat.routes[0].id})).status,401);
  console.log(JSON.stringify({checks,routes:6,result:'PASS',mode:'real auth + Firestore emulator, HTTP process restarted'},null,2));
 }finally{await stop();await db.terminate();await deleteApp(app);}
})().catch(e=>{console.error(e);process.exitCode=1});
