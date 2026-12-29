'use strict';
const A=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{createHash}=require('node:crypto');
const G=require('./identity-gate'),{firestore,C}=require('./emulador-contexto-p1'),{boundary,publicPath}=require('./gateway-cierre-p1');
let n=0;const eq=(a,b)=>{A.deepEqual(a,b);n++}, h=s=>createHash('sha256').update(JSON.stringify(s)).digest('hex');
const uid='UID_A',auth={uid,email:'a@fixture.invalid',verified:true},staff={uid,email:auth.email,enabled:true,role:'fisioterapeuta',version:1};
const subject=(p,ep)=>({patientId:p,episodeId:ep,side:'derecha',routeId:'rehab.tka.primaria'});
const a=subject('SYN-A','ep_aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'),b=subject('SYN-B','ep_bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb');
const ep=k=>({schema:G.S,identity:k,state:'open',version:1});
const grant=k=>({uid,patientId:k.patientId,episodeId:k.episodeId,active:true,mode:'writer',version:1,side:k.side,routeId:k.routeId});
const rows=new Map(),reads=[];
const set=(c,id,v)=>rows.set(c+'/'+id,v);
set(C.staff,uid,staff);
for(const k of [a,b]){set(C.patients,h(['p',k.patientId]),{id:k.patientId,exists:true,deleted:k===b});set(C.episodes,G.timelineKey(k),ep(k));set(C.grants,h(['g',uid,k.patientId,k.episodeId]),grant(k));}
function coll(p,filters=[]){return {p,filters,where(key,op,val){return coll(p,[...filters,[key,val]])},orderBy(){return coll(p,filters)},doc(id){return {p:p+'/'+id,isDoc:true,collection(c){return coll(p+'/'+id+'/'+c)}}}}}
const db={collection:coll,runTransaction:async fn=>fn({get:async ref=>{
 reads.push(ref.p);
 if(ref.isDoc){const v=rows.get(ref.p);return {exists:!!v,data:()=>v}}
 const docs=[...rows.entries()].filter(([k,v])=>k.startsWith(ref.p+'/')&&k.slice(ref.p.length+1).indexOf('/')===-1&&ref.filters.every(([f,x])=>v[f]===x)).map(([k,v])=>({id:k.split('/').at(-1),data:()=>v}));
 return {docs,size:docs.length};
},create(){throw Error('unexpected write')},update(){throw Error('unexpected write')},set(){throw Error('unexpected write')}})};
const service={access:G.resolveAccess,routeApproval:()=>false,schema:'sinergia-p1.contexto-explicito.1',readView:()=>({ok:true,result:{revision:0,current:null}})};
const api=firestore(db,service);
(async()=>{
 const list=await api.episodes(uid,auth);eq(list.status,200);eq(list.body.episodes.map(x=>x.subject.patientId),['SYN-A']);
 eq((await api.episodes(uid,{...auth,verified:false})).status,403);
 eq((await api.episodes(uid,{...auth,email:'mismatch@fixture.invalid'})).status,403);
 reads.length=0;eq((await api.append(uid,auth,{subject:b})).status,403);eq(reads.some(x=>x.startsWith(C.ledger)),false);
 reads.length=0;eq((await api.append(uid,auth,{subject:a})).status,403);eq(reads.some(x=>x.startsWith(C.ledger)),false);
 eq((await api.read(uid,auth,b)).status,403);
 const r=await api.read(uid,auth,a);eq(r.status,200);eq(r.body.permissions,{write:false,archive:true});eq(r.body.episodeState,'open');
 eq((await api.archive(uid,auth,a,false,'')).status,400);
 set(C.actives,G.activeKey(a),{id:b.episodeId});eq((await api.archive(uid,auth,a,true,'SIMULACIÓN: archivar episodio')).body.code,'ACTIVE_INTEGRITY');
 const req=(headers={},method='POST')=>({method,headers:{host:'127.0.0.1:8362','content-type':'application/json',...headers}});
 eq(boundary(req()).ok,true);eq(boundary(req({host:'other.invalid'})).status,403);eq(boundary(req({origin:'null'})).status,403);eq(boundary(req({origin:'https://evil.invalid'})).status,403);eq(boundary(req({'sec-fetch-site':'cross-site'})).status,403);eq(boundary(req({'content-type':'text/plain'})).status,415);
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'p1-boundary-'));try{fs.writeFileSync(path.join(tmp,'index.html'),'fixture');fs.mkdirSync(path.join(tmp,'.git'));fs.writeFileSync(path.join(tmp,'.git','config'),'fixture');fs.writeFileSync(path.join(tmp,'privado.json'),'fixture');fs.symlinkSync('/etc/hosts',path.join(tmp,'protocolos.json'));
 eq(publicPath(tmp,'/'),path.join(tmp,'index.html'));eq(publicPath(tmp,'/index.html?v=1'),path.join(tmp,'index.html'));for(const url of ['/.git/config','/privado.json','/%2e%2e/index.html','/protocolos.json','/%ZZ','/config/firestore.rules','/ratificacion/Fases_36_CONTROL_RATIFICACION.csv'])eq(publicPath(tmp,url),null);
 }finally{fs.rmSync(tmp,{recursive:true,force:true})}
 console.log(JSON.stringify({checks:n,result:'PASS',mode:'actual backend functions with transaction double, static gateway path and header tests; no real emulator'},null,2));
})().catch(e=>{console.error(e);process.exitCode=1});
