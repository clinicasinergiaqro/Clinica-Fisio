'use strict';
// No Admin SDK init until all emulator gates pass. Do not deploy.
const {readFileSync}=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const {createServer}=require('node:http');
const {createService}=require('./servicio-p1');
const PROJECT='demo-sinergia-p1';
function assertLocal(env=process.env){
 if(env.GCLOUD_PROJECT!==PROJECT||env.GOOGLE_CLOUD_PROJECT&&env.GOOGLE_CLOUD_PROJECT!==PROJECT||env.FIREBASE_CONFIG||env.GOOGLE_APPLICATION_CREDENTIALS||env.FIRESTORE_EMULATOR_HOST!=='127.0.0.1:8181'||env.FIREBASE_AUTH_EMULATOR_HOST!=='127.0.0.1:9199')throw Error('EMULATOR_ONLY');
}
// Admin SDK bypasses rules: authorization must be enforced in createService before any DB call.
function firestoreStore(db){return {run(id,fn){
 if(!/^[a-f0-9]{64}$/.test(id))throw Error('KEY');
 const head=db.collection('p1DemoTimelines').doc(id),events=head.collection('events');
 return db.runTransaction(async tx=>{
  const h=await tx.get(head), q=await tx.get(events.limit(51));
  const rev=h.exists?h.data().revision:0;
  const docs=[...q.docs].sort((a,b)=>a.id.localeCompare(b.id));
  if(h.exists&&(Object.keys(h.data()).length!==1||!Number.isInteger(rev)||rev<1||rev>50)||q.size!==rev||docs.some((d,i)=>d.id!==String(i+1).padStart(3,'0')||d.data()?.event?.revision!==i+1))throw Error('LEDGER_INTEGRITY');
  const out=fn({revision:rev,entries:docs.map(d=>d.data())});
  if(out.entry){tx.create(events.doc(String(rev+1).padStart(3,'0')),out.entry);if(h.exists)tx.update(head,{revision:rev+1});else tx.create(head,{revision:rev+1});}
  return out.result;
 });
}};}
const HOST='127.0.0.1',PORT=8271;
function makeHttp(service,verify){
 return createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store');res.setHeader('Content-Type','application/json; charset=utf-8');res.setHeader('X-Content-Type-Options','nosniff');
  const reply=(status,body)=>{res.statusCode=status;res.end(JSON.stringify(body));};
  if(req.headers.host!==HOST+':'+PORT||req.headers.origin&&req.headers.origin!=='http://'+HOST+':'+PORT)return reply(403,{ok:false,code:'LOCAL_ONLY'});
  if(req.method!=='POST'||!['/p1/read','/p1/append'].includes(req.url||''))return reply(404,{ok:false,code:'NOT_FOUND'});
  if(req.headers['content-type']!=='application/json')return reply(415,{ok:false,code:'CONTENT'});
  const token=/^Bearer ([A-Za-z0-9_.-]{1,8192})$/.exec(req.headers.authorization||'');if(!token)return reply(401,{ok:false,code:'AUTH'});
  let uid;try{uid=await verify(token[1]);if(typeof uid!=='string'||!uid)throw Error('AUTH');}catch(_){return reply(401,{ok:false,code:'AUTH'});}
  let bytes=0,chunks=[];try{
   for await(const chunk of req){bytes+=chunk.length;if(bytes>8192){req.destroy();return;}chunks.push(chunk);}
   const body=JSON.parse(Buffer.concat(chunks).toString('utf8'));
   const out=await (req.url==='/p1/read'?service.read(uid,body):service.append(uid,body));
   return reply(out.ok?200:out.code==='ACCESS'?403:['CONFLICT','DUPLICATE_CONFLICT','STALE_ASSESS'].includes(out.code)?409:422,out);
  }catch(_){return reply(503,{ok:false,code:'UNAVAILABLE'});}
 });
}
function start(){
 assertLocal();
 const dir=path.join(__dirname,'../p1-integracion');
 const M=require(path.join(dir,'motor-p1.js')),T=require(path.join(dir,'seguimiento-p1.js')),R=require(path.join(dir,'registro-p1.js'));
 const bytes=readFileSync(path.join(dir,'catalogo-p1.json'));if(createHash('sha256').update(bytes).digest('hex')!==M.CATALOG_SHA)throw Error('CATALOG_INTEGRITY');
 const {initializeApp}=require('firebase-admin/app'),{getAuth}=require('firebase-admin/auth'),{getFirestore}=require('firebase-admin/firestore');
 const app=initializeApp({projectId:PROJECT}),auth=getAuth(app),db=getFirestore(app);
 const service=createService({cat:JSON.parse(bytes),M,T,R,store:firestoreStore(db)});
 makeHttp(service,async token=>(await auth.verifyIdToken(token,true)).uid).listen(PORT,HOST);
}
if(require.main===module)start();
module.exports={assertLocal,firestoreStore,makeHttp};
