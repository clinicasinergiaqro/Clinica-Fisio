'use strict';
// Backend del CANDIDATO INTEGRADO. Solo Firebase Emulator (demo-sinergia-p1), fixtures sintéticos.
// El Admin SDK omite reglas → TODA autorización se resuelve en código con identity-gate, leyendo
// staff/paciente/episodio/grant/release SERVER-SIDE en la MISMA transacción de la escritura.
// No se despliega. No hay datos, dosis ni expedientes reales.
const {readFileSync}=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const {createServer}=require('node:http');
const gate=require('./identity-gate');
const {createExplicit}=require('./servicio-contexto-p1');
const PROJECT='demo-sinergia-p1';
function assertLocal(env=process.env){
 if(env.GCLOUD_PROJECT!==PROJECT||env.GOOGLE_CLOUD_PROJECT&&env.GOOGLE_CLOUD_PROJECT!==PROJECT||env.FIREBASE_CONFIG||env.GOOGLE_APPLICATION_CREDENTIALS||env.FIRESTORE_EMULATOR_HOST!=='127.0.0.1:8181'||env.FIREBASE_AUTH_EMULATOR_HOST!=='127.0.0.1:9199')throw Error('EMULATOR_ONLY');
}
const h=s=>createHash('sha256').update(JSON.stringify(s)).digest('hex');
const seq=n=>String(n).padStart(6,'0');
// Colecciones del modelo integrado (todas bajo el proyecto demo).
const C={staff:'p1cStaff',patients:'p1cPatients',episodes:'p1cEpisodes',actives:'p1cActives',grants:'p1cGrants',createGrants:'p1cCreateGrants',approvals:'p1cApprovals',ledger:'p1cLedger'};
function firestore(db,svc){
 const grantId=(uid,p,ep)=>h(['g',uid,p,ep]), cgId=(uid,p)=>h(['cg',uid,p]), apprId=r=>h(['a',r]);
 async function readStaff(tx,uid){const d=await tx.get(db.collection(C.staff).doc(uid));return d.exists?d.data():null;}
 async function readPatient(tx,id){const d=await tx.get(db.collection(C.patients).doc(h(['p',id])));return d.exists?d.data():null;}
 async function readEpisode(tx,tlk){const d=await tx.get(db.collection(C.episodes).doc(tlk));return d.exists?d.data():null;}
 async function readGrant(tx,uid,p,ep){const d=await tx.get(db.collection(C.grants).doc(grantId(uid,p,ep)));return d.exists?d.data():null;}
 async function readApproval(tx,routeId){const d=await tx.get(db.collection(C.approvals).doc(apprId(routeId)));return d.exists?d.data():null;}
 async function readLedger(tx,tlk){
  const head=db.collection(C.ledger).doc(tlk), evs=head.collection('events');
  const hh=await tx.get(head), q=await tx.get(evs.orderBy('__name__'));
  const rev=hh.exists?hh.data().revision:0;
  const docs=[...q.docs];
  if(hh.exists&&(!Number.isSafeInteger(rev)||rev<1||hh.data().schema!==svc.schema||!hh.data().identity||gate.timelineKey(hh.data().identity)!==tlk)||q.size!==rev||docs.some((d,i)=>d.id!==seq(i+1)||d.data()?.event?.revision!==i+1))throw Error('LEDGER_INTEGRITY');
  return {head,evs,rev,entries:docs.map(d=>d.data())};
 }
 return {
  async propose(uid,auth,request){
   const tlkSubject=s=>gate.timelineKey(s);
   return db.runTransaction(async tx=>{
    const staff=await readStaff(tx,uid), patient=request&&gate&&request.patientId?await readPatient(tx,request.patientId):null;
    let activeKey=null;try{activeKey=gate.activeKey(request);}catch(_){ }
    const cg=(await tx.get(db.collection(C.createGrants).doc(cgId(uid,request?.patientId)))).data()||null;
    const activeDoc=activeKey?await tx.get(db.collection(C.actives).doc(activeKey)):null;
    const existingActive={checked:true,id:activeDoc&&activeDoc.exists?activeDoc.data().id:null};
    const out=svc.propose({auth,staff,patient,createGrant:cg,request,existingActive});
    if(!out.ok)return {status:out.code==='IDENTITY'?400:out.code==='ACTIVE_EXISTS_OR_UNCHECKED'?409:403,body:out};
    const tlk=tlkSubject(out.subject);
    tx.create(db.collection(C.episodes).doc(tlk),out.episode);
    tx.set(db.collection(C.actives).doc(out.activeKey),{id:out.subject.episodeId});
    // side/routeId anexados SOLO para listar episodios del actor (/p1/episodes). resolveAccess
    // (grantOK) no los usa; la identidad canónica vive en el documento de episodio.
    tx.create(db.collection(C.grants).doc(grantId(uid,out.subject.patientId,out.subject.episodeId)),{...out.initialGrant,side:out.subject.side,routeId:out.subject.routeId});
    return {status:200,body:{ok:true,subject:out.subject,episode:out.episode}};
   });
  },
  // Lista los episodios del actor (sus grants activos) → continuidad entre consultas y dispositivos.
  async episodes(uid,auth){
   return db.runTransaction(async tx=>{
    const staff=await readStaff(tx,uid);
    if(!staff||staff.enabled!==true||staff.uid!==uid||auth.verified!==true||String(staff.email||'').trim().toLowerCase()!==String(auth.email||'').trim().toLowerCase()||!['supervisor','fisioterapeuta'].includes(staff.role))return {status:403,body:{ok:false,code:'ACCESS'}};
    const q=await tx.get(db.collection(C.grants).where('uid','==',uid).where('active','==',true));
    const out=[];
    for(const g of q.docs){const d=g.data();if(!d.side||!d.routeId||!d.episodeId)continue;const subject={patientId:d.patientId,episodeId:d.episodeId,side:d.side,routeId:d.routeId};let tlk;try{tlk=gate.timelineKey(subject);}catch(_){continue;}const ep=await readEpisode(tx,tlk),patient=await readPatient(tx,subject.patientId);const acl=svc.access({auth,staff,patient,episode:ep,grant:d,subject,action:'read'});if(acl.ok)out.push({subject,state:ep.state,mode:d.mode});}
    return {status:200,body:{ok:true,episodes:out}};
   });
  },
  async read(uid,auth,subject,pageOpts){
   let tlk;try{tlk=gate.timelineKey(subject);}catch(_){return {status:400,body:{ok:false,code:'KEY'}};}
   return db.runTransaction(async tx=>{
    const staff=await readStaff(tx,uid), patient=await readPatient(tx,subject.patientId), episode=await readEpisode(tx,tlk), grant=await readGrant(tx,uid,subject.patientId,subject.episodeId);
    const acl=svc.access({auth,staff,patient,episode,grant,subject,action:'read'});
    if(!acl.ok)return {status:acl.code==='IDENTITY'?400:403,body:acl};
    const release=await readApproval(tx,subject.routeId);
    const write=svc.routeApproval(subject.routeId,release)&&svc.access({auth,staff,patient,episode,grant,subject,action:'append',release}).ok;
    const {entries}=await readLedger(tx,tlk);
    const r=svc.readView(subject,entries,pageOpts);
    return {status:r.ok?200:422,body:r.ok?{ok:true,view:r.result,actor:acl.actor,episodeState:episode.state,permissions:{write:!!write,archive:grant.mode==='writer'&&episode.state==='open'}}:r};
   });
  },
  async append(uid,auth,command){
   const subject=command?.subject;let tlk;try{tlk=gate.timelineKey(subject);}catch(_){return {status:400,body:{ok:false,code:'KEY'}};}
   return db.runTransaction(async tx=>{
    const staff=await readStaff(tx,uid), patient=await readPatient(tx,subject.patientId), episode=await readEpisode(tx,tlk), grant=await readGrant(tx,uid,subject.patientId,subject.episodeId), release=await readApproval(tx,subject.routeId);
    const acl=svc.access({auth,staff,patient,episode,grant,subject,action:'append',release});
    if(!acl.ok)return {status:acl.code==='IDENTITY'?400:acl.code==='NOT_AUTHORIZED'?403:acl.code==='ARCHIVED'?409:403,body:acl};
    if(!svc.routeApproval(subject.routeId,release))return {status:403,body:{ok:false,code:'NOT_AUTHORIZED'}};
    // Authorization precedes any ledger access, inside the transaction.
    const {head,evs,rev,entries}=await readLedger(tx,tlk);
    const {entry,result}=svc.computeAppend(subject,entries,command,{actor:acl.actor,approval:{id:acl.approvalId,version:release.version}});
    if(!result.ok)return {status:['CONFLICT','DUPLICATE_CONFLICT'].includes(result.code)?409:422,body:result};
    if(entry){tx.create(evs.doc(seq(rev+1)),entry);if(rev>0)tx.update(head,{revision:rev+1});else tx.set(head,{revision:1,identity:subject,schema:svc.schema});}
    return {status:200,body:result};
   });
  },
  async archive(uid,auth,subject,confirm,note){
   if(confirm!==true||typeof note!=='string'||note.trim().length<8||note.length>600)return {status:400,body:{ok:false,code:'CONFIRM_REQUIRED'}};
   let tlk;try{tlk=gate.timelineKey(subject);}catch(_){return {status:400,body:{ok:false,code:'KEY'}};}
   return db.runTransaction(async tx=>{
    const staff=await readStaff(tx,uid), patient=await readPatient(tx,subject.patientId), episode=await readEpisode(tx,tlk), grant=await readGrant(tx,uid,subject.patientId,subject.episodeId);
    const acl=svc.access({auth,staff,patient,episode,grant,subject,action:'read'});
    if(!acl.ok)return {status:acl.code==='IDENTITY'?400:403,body:acl};
    if(grant?.mode!=='writer')return {status:403,body:{ok:false,code:'ACCESS'}};
    if(episode.state!=='open')return {status:409,body:{ok:false,code:'ARCHIVED'}};
    const ak=gate.activeKey(subject),activeRef=db.collection(C.actives).doc(ak),active=await tx.get(activeRef);
    if(!active.exists||active.data().id!==subject.episodeId)return {status:409,body:{ok:false,code:'ACTIVE_INTEGRITY'}};
    const {entries}=await readLedger(tx,tlk),v=svc.readView(subject,entries,{after:0,limit:1});
    if(!v.ok)return {status:422,body:v};
    // An administrative archive must not extinguish an unresolved safety alert.
    if(v.result.current?.status==='BLOQUEADO')return {status:409,body:{ok:false,code:'BLOCKED_ARCHIVE_REVIEW'}};
    tx.update(db.collection(C.episodes).doc(tlk),{state:'archived',version:episode.version+1,archivedBy:acl.actor.uid,archivedNote:note.trim(),archivedAt:new Date().toISOString()});
    tx.set(activeRef,{id:null});
    return {status:200,body:{ok:true,subject,state:'archived'}};
   });
  }
 };
}
const HOST='127.0.0.1',PORT=8273;
function makeHttp(api,verify){
 return createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store');res.setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('X-Content-Type-Options','nosniff');
  const reply=(s,b)=>{res.statusCode=s;res.end(JSON.stringify(b));};
  if(req.headers.host!==HOST+':'+PORT||req.headers.origin&&req.headers.origin!=='http://'+HOST+':'+PORT)return reply(403,{ok:false,code:'LOCAL_ONLY'});
  const routes=['/p1/propose','/p1/read','/p1/append','/p1/archive','/p1/episodes'];
  if(req.method!=='POST'||!routes.includes(req.url||''))return reply(404,{ok:false,code:'NOT_FOUND'});
  if(req.headers['content-type']!=='application/json')return reply(415,{ok:false,code:'CONTENT'});
  const tk=/^Bearer ([A-Za-z0-9_.-]{1,8192})$/.exec(req.headers.authorization||'');if(!tk)return reply(401,{ok:false,code:'AUTH'});
  let auth;try{const d=await verify(tk[1]);auth={uid:d.uid,email:d.email,verified:d.email_verified===true};if(!auth.uid)throw Error('AUTH');}catch(_){return reply(401,{ok:false,code:'AUTH'});}
  let bytes=0,chunks=[];try{
   for await(const chunk of req){bytes+=chunk.length;if(bytes>16384){req.destroy();return;}chunks.push(chunk);}
   const body=JSON.parse(Buffer.concat(chunks).toString('utf8'));
   let out;
   if(req.url==='/p1/propose')out=await api.propose(auth.uid,auth,body.request);
   else if(req.url==='/p1/read')out=await api.read(auth.uid,auth,body.subject,body.page||null);
   else if(req.url==='/p1/append')out=await api.append(auth.uid,auth,body.command);
   else if(req.url==='/p1/episodes')out=await api.episodes(auth.uid,auth);
   else out=await api.archive(auth.uid,auth,body.subject,body.confirm,body.note);
   return reply(out.status,out.body);
  }catch(_){return reply(503,{ok:false,code:'UNAVAILABLE'});}
 });
}
function build(){
 assertLocal();
 const dir=path.join(__dirname,'../p1-integracion');
 const M=require(path.join(dir,'motor-p1.js')),T=require(path.join(dir,'seguimiento-p1.js')),R=require(path.join(dir,'registro-p1.js'));
 const bytes=readFileSync(path.join(dir,'catalogo-p1.json'));if(createHash('sha256').update(bytes).digest('hex')!==M.CATALOG_SHA)throw Error('CATALOG_INTEGRITY');
 const {initializeApp,getApps}=require('firebase-admin/app'),{getAuth}=require('firebase-admin/auth'),{getFirestore}=require('firebase-admin/firestore');
 const app=getApps().length?getApps()[0]:initializeApp({projectId:PROJECT}),auth=getAuth(app),db=getFirestore(app);
 const svc=createExplicit({cat:JSON.parse(bytes),M,T,R,gate});
 return {db,auth,svc,api:firestore(db,svc)};
}
function start(){const {auth,api}=build();makeHttp(api,async t=>await auth.verifyIdToken(t,true)).listen(PORT,HOST,()=>console.log('emulador-integrado on http://'+HOST+':'+PORT));}
if(require.main===module)start();
module.exports={assertLocal,firestore,makeHttp,build,PROJECT,C,PORT,HOST};
