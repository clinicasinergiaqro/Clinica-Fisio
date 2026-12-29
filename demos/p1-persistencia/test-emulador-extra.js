'use strict';
// Suite ADICIONAL contra el emulador real (Auth + Firestore), exigida por REV.03:
// ledger corrupto/huérfano/incompleto + replay exacto; create/delete directo denegado;
// idempotencia (mismo id distinto payload) ; CAS obsoleto; malformado/método/content-type;
// límite 50 sin desbloquear; aislamiento ruta/caso/episodio/lado. Solo fixtures sintéticos.
const A=require('node:assert/strict'),{createHash,randomUUID}=require('node:crypto'),{spawn}=require('node:child_process'),path=require('node:path');
const {assertLocal}=require('./emulador-p1');assertLocal();
const PROJECT='demo-sinergia-p1',authHOST='127.0.0.1:9199';
const {initializeApp,deleteApp}=require('firebase-admin/app'),{getAuth}=require('firebase-admin/auth'),{getFirestore}=require('firebase-admin/firestore');
const app=initializeApp({projectId:PROJECT},'extra-'+randomUUID()),auth=getAuth(app),db=getFirestore(app);
const base=path.resolve(__dirname,'../p1-integracion'),cat=require(path.join(base,'catalogo-p1.json'));
const SCHEMA='sinergia-p1.persistencia-emulador.1';
const subjKeys=['caseId','episodeId','side','routeId'];
const docId=k=>createHash('sha256').update(JSON.stringify([SCHEMA,...subjKeys.map(x=>k[x])])).digest('hex');
const PW='demo-fijo-'+'x9Q2';            // contraseña de laboratorio, solo emulador, nunca real
let checks=0,seq=0,child=null;
const ck=(cond,m)=>{A.ok(cond,m);checks++};
const eq=(a,b,m)=>{A.deepEqual(a,b,m);checks++};
const wait=ms=>new Promise(r=>setTimeout(r,ms));

async function ensureUser(uid){
 const email=uid+'@fixture.invalid';
 try{await auth.createUser({uid,email,password:PW});}catch(_){ await auth.updateUser(uid,{email,password:PW,disabled:false}); }
 const resp=await fetch('http://'+authHOST+'/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=demo-only',
   {method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email,password:PW,returnSecureToken:true})});
 A.equal(resp.status,200,'signin '+uid);return (await resp.json()).idToken;
}
async function start(){
 child=spawn(process.execPath,[path.join(__dirname,'emulador-p1.js')],{env:process.env,stdio:['ignore','ignore','inherit']});
 for(let i=0;i<100;i++){ if(child.exitCode!==null)throw Error('server exit');
  try{const r=await fetch('http://127.0.0.1:8271/p1/read',{method:'POST',headers:{'content-type':'application/json'},body:'{}'});if(r.status===401)return;}catch{}
  await wait(100);} throw Error('server not ready');
}
async function stop(){if(child){const p=child;child=null;if(p.exitCode===null){const done=new Promise(r=>p.once('exit',r));p.kill();await done;}}}
async function call(op,token,body,extraHeaders,raw){
 const headers={'content-type':'application/json',...(token?{authorization:'Bearer '+token}:{}),...(extraHeaders||{})};
 const r=await fetch('http://127.0.0.1:8271/p1/'+op,{method:'POST',headers,body:raw!==undefined?raw:JSON.stringify(body)});
 let j=null;try{j=await r.json();}catch(_){}
 return {status:r.status,body:j};
}
const cmd=(k,kind,rev,extra)=>({subject:k,eventId:'DEMO-EVT-EX-'+(++seq),expectedRevision:rev,kind,...extra});
const rec=o=>({criteria:'consignado',response:'compatible',restrictions:'compatible',alarm:'no',...o});

(async()=>{
 try{
  const A_=await ensureUser('p1-demo-fisio-a'),B_=await ensureUser('p1-demo-fisio-b'),L_=await ensureUser('p1-demo-lector'),OTRO=await ensureUser('p1-demo-otro-ext');
  await start();
  const route=cat.routes[0], p0=route.phases[0].id, p1=route.phases[1].id;

  // ---------- 1) LEDGER: corrupto / huérfano / incompleto + REPLAY EXACTO ----------
  const kC={caseId:'DEMO-01',episodeId:'DEMO-EP-02',side:'izquierda',routeId:route.id}; // sujeto virgen de fisio-a
  eq((await call('append',A_,cmd(kC,'registrar_fase',0,{phaseId:p0,fixture:'BASE',confirm:true}))).status,200,'seed rev1');
  const head=db.collection('p1DemoTimelines').doc(docId(kC)), events=head.collection('events');
  const okView=(await call('read',A_,kC)).body;                      // replay sano
  eq(okView.revision,1,'replay sano rev1');
  // (a) INCOMPLETO: head dice 2 pero hay 1 evento
  await head.update({revision:2});
  eq((await call('read',A_,kC)).status,503,'incompleto -> integridad');
  await head.update({revision:1});
  eq((await call('read',A_,kC)).body.revision,1,'restaurado replay exacto');
  // (b) CABECERA con campo extra (no exactamente {revision})
  await head.update({revision:1,manipulado:true});
  eq((await call('read',A_,kC)).status,503,'cabecera no exacta -> integridad');
  await head.set({revision:1});
  eq((await call('read',A_,kC)).body.revision,1,'cabecera restaurada');
  // (c) HUÉRFANO: evento 002 sin que la cabecera lo cuente
  const ev1=(await events.doc('001').get()).data();
  await events.doc('002').set({...ev1,event:{...ev1.event,revision:2}});
  eq((await call('read',A_,kC)).status,503,'evento huérfano -> integridad');
  await events.doc('002').delete();
  eq((await call('read',A_,kC)).body.revision,1,'huérfano removido, replay exacto');
  // (d) CONTENIDO corrupto: alterar el evento almacenado para que el replay del motor no cuadre
  await events.doc('001').update({event:{...ev1.event,revision:7}});
  eq((await call('read',A_,kC)).status,503,'event.revision alterado -> integridad');
  await events.doc('001').set(ev1);
  eq((await call('read',A_,kC)).body.revision,1,'contenido restaurado, replay exacto idéntico');
  eq((await call('read',A_,kC)).body,okView,'replay determinista byte a byte');

  // ---------- 2) Acceso directo a Firestore: create y delete denegados por reglas ----------
  const fireHOST='127.0.0.1:8181', pfx='http://'+fireHOST+'/v1/projects/'+PROJECT+'/databases/(default)/documents/';
  for(const token of [null,A_,L_]){
   const h={'content-type':'application/json',...(token?{authorization:'Bearer '+token}:{})};
   // create (POST a colección)
   eq((await fetch(pfx+'p1DemoTimelines?documentId=intruso-'+(++seq),{method:'POST',headers:h,body:JSON.stringify({fields:{revision:{integerValue:'1'}}})})).status,403,'create directo denegado');
   // delete (DELETE a doc existente)
   eq((await fetch(pfx+'p1DemoTimelines/'+docId(kC),{method:'DELETE',headers:h})).status,403,'delete directo denegado');
   // read existente
   eq((await fetch(pfx+'p1DemoTimelines/'+docId(kC),{headers:h})).status,403,'read directo denegado');
  }
  // el ledger sobrevive intacto al intento directo
  eq((await call('read',A_,kC)).body.revision,1,'ledger intacto tras intentos directos');

  // ---------- 3) Idempotencia: mismo eventId distinto payload -> DUPLICATE_CONFLICT ----------
  const kD={caseId:'DEMO-01',episodeId:'DEMO-EP-03',side:'derecha',routeId:route.id};
  const first=cmd(kD,'registrar_fase',0,{phaseId:p0,fixture:'BASE',confirm:true});
  eq((await call('append',A_,first)).status,200,'idem base');
  eq((await call('append',A_,first)).body.duplicate,true,'mismo id mismo payload -> duplicate');
  const diff={...first,phaseId:p1};                    // mismo eventId, payload distinto
  eq((await call('append',A_,diff)).status,409,'mismo id distinto payload -> 409');
  eq((await call('append',A_,diff)).body.code,'DUPLICATE_CONFLICT','codigo DUPLICATE_CONFLICT');
  const otherUid={...first};                           // mismo id, otro uid autorizado del caso
  eq((await call('append',B_,otherUid)).status,403,'otro uid sin el caso -> 403 (DEMO-01 no es de fisio-b)');

  // ---------- 4) CAS obsoleto explícito ----------
  eq((await call('append',A_,cmd(kD,'reevaluar',1,{phaseId:p0,fixture:'BASE',record:rec()}))).status,200,'avanza a rev2');
  eq((await call('append',A_,cmd(kD,'reevaluar',1,{phaseId:p0,fixture:'BASE',record:rec({criteria:'parcial'})}))).status,409,'CAS obsoleto rev1 -> 409');
  eq((await call('append',A_,cmd(kD,'reevaluar',1,{phaseId:p0,fixture:'BASE',record:rec()}))).body.code,'CONFLICT','codigo CONFLICT');

  // ---------- 5) Malformado / método / content-type / sin token / origen ----------
  eq((await call('append',A_,undefined,{},'{ no json')).status,503,'cuerpo no JSON -> 503');
  eq((await call('append',A_,{subject:kD},{'content-type':'text/plain'})).status,415,'content-type inválido -> 415');
  eq((await call('read',null,kD)).status,401,'sin token -> 401');
  eq((await call('read','a.b.c',kD)).status,401,'token forjado -> 401');
  eq((await call('read',A_,kD,{origin:'http://malicioso.example'})).status,403,'origen externo -> 403');
  // método y ruta
  const mGet=await fetch('http://127.0.0.1:8271/p1/read',{method:'GET'});eq(mGet.status,404,'GET -> 404');
  const bad=await fetch('http://127.0.0.1:8271/p1/otra',{method:'POST',headers:{'content-type':'application/json'},body:'{}'});eq(bad.status,404,'ruta desconocida -> 404');

  // ---------- 6) Límite 50 (solo laboratorio) sin desbloquear ni autoavance ----------
  const kL={caseId:'DEMO-01',episodeId:'DEMO-EP-01',side:'izquierda',routeId:route.id};
  eq((await call('append',A_,cmd(kL,'registrar_fase',0,{phaseId:p0,fixture:'BASE',confirm:true}))).status,200,'limite: registrar');
  let rev=1;
  for(;rev<50;rev++){
   const r=await call('append',A_,cmd(kL,'reevaluar',rev,{phaseId:p0,fixture:'BASE',record:rec({criteria:rev%2?'parcial':'consignado'})}));
   if(r.status!==200){ck(false,'limite append '+rev+' status '+r.status+' '+JSON.stringify(r.body));break;}
  }
  const atCap=(await call('read',A_,kL)).body; eq(atCap.revision,50,'limite alcanza 50');
  const over=await call('append',A_,cmd(kL,'reevaluar',50,{phaseId:p0,fixture:'BASE',record:rec()}));
  eq(over.status,422,'evento 51 -> 422'); eq(over.body.code,'DEMO_LIMIT','codigo DEMO_LIMIT');
  const afterCap=(await call('read',A_,kL)).body;
  eq(afterCap.revision,50,'sigue en 50 tras exceder');
  ck(afterCap.current && afterCap.current.phaseId===p0,'fase NO autoavanzó al exceder el límite');

  // ---------- 7) Aislamiento ruta/caso/episodio/lado (sujetos independientes) ----------
  const r2=cat.routes[1];
  eq((await call('read',A_,{...kD,routeId:r2.id})).body.revision,0,'otra ruta: ledger independiente');
  eq((await call('read',A_,{...kD,episodeId:'DEMO-EP-02'})).body.revision,0,'otro episodio: independiente');
  eq((await call('read',A_,{...kD,side:'izquierda'})).body.revision,0,'otro lado: independiente');
  eq((await call('read',L_,{...kD})).status,200,'lector autorizado en su caso lee');
  eq((await call('read',B_,{...kD})).status,403,'fisio-b no accede a caso DEMO-01');
  eq((await call('read',OTRO,kD)).status,403,'uid sin rol -> 403');
  // kD quedó en rev2; su ledger no fue tocado por los otros sujetos
  eq((await call('read',A_,kD)).body.revision,2,'kD intacto, sin cruces');

  console.log(JSON.stringify({checks,routes:6,result:'PASS',mode:'real emulator — ledger integrity, direct-deny, idempotency, CAS, malformed, limit-50, isolation'},null,2));
 }finally{ await stop(); await db.terminate(); await deleteApp(app); }
})().catch(e=>{console.error(e);process.exitCode=1});
