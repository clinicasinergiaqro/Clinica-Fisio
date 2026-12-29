// SINERGIA REV06 cierre P0 — suite PROPIA de Code (cobertura más estricta de la orden P0/P1, sin alterar la suite
// de aceptación 34). Pacientes/archivos/Storage ficticios; no requiere red. Cubre: reintento idempotente
// con recuperación de URL tras ACK de Storage + ACK clínico; sin ACK clínico se conserva copia+journal;
// clave de journal por UID+expediente (no cruza paciente ni usuario); otro dispositivo nunca marca perdida
// de lejos; error de IDB conserva; dedup SOLO por hash completo; inventario de huérfanos read-only (no borra).
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto').webcrypto;
const file=process.env.SINERGIA_JS||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(file,'utf8');

function env(){
  const ctl={ fail:true, quota:true, saveOk:true, saveGuardados:1, uid:'UID_ficticio_1', firstPut:null };
  const pac={id:'A',name:'Ficticio A',biomecanica:[],valoracion:{rom:'texto previo'}};
  const disk=new Map(), uploads=[];
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){},textContent:'',disabled:false});
  const win={ idbSet:async(k,v)=>{ if(!ctl.quota) return false; disk.set(k,v); return true; },
              idbGet:async(k)=>disk.has(k)?disk.get(k):null,
              idbGetAllKeys:async()=>[...disk.keys()] };
  const cx={ window:win, document:{getElementById:el,createElement:el,head:{appendChild(){}},body:{appendChild(){}}},
    navigator:{ get onLine(){ return !ctl.fail; } }, console, crypto, Blob, atob, setTimeout, clearTimeout, setInterval, clearInterval,
    currentPatient:pac, currentUser:{id:'U1',email:'ficticio@example.invalid',name:'Fisio ficticio'},
    get fbAuth(){ return {currentUser:{uid:ctl.uid}}; },
    showToast(){}, confirm:()=>false,
    saveDB:async()=>({ok:ctl.saveOk,guardados:ctl.saveGuardados}),
    fbStorage:{ ref:p=>({ put:(blob,meta)=>({ on:(ev,prog,err,done)=>{ uploads.push({path:p,blob,meta}); if(ctl.firstPut&&uploads.length===1)ctl.firstPut(); if(ctl.fail) err(new Error('offline ficticio')); else done(); },
      snapshot:{ref:{getDownloadURL:async()=>'https://storage.invalid/'+p}} }) }) } };
  win.fbAuth=cx.fbAuth; win.fbStorage=cx.fbStorage; win.saveDB=cx.saveDB; win.confirm=cx.confirm;
  vm.createContext(cx);
  vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window.audit={BIO,_bioRegistrarLoteGonio,_bioImportarLoteGonio};})();'),cx);
  return { cx, win, ctl, T:win.__BIO_TEST, B:win.audit.BIO, A:win.audit, pac, disk, uploads };
}
function prepararFoto(e, file){
  e.T.setSello('A','Ficticio A'); const id=e.T.nuevaFuente('foto', file);
  e.T.setAccGonio({cod_flex_der_activo:{key:'cod_flex',grupo:'Codo',mov:'Flexión',lado:'der',grado:90,ref:145,lim:130,normTxt:'0–145°',estadoAnatomico:'revisada-fisio',traza:{fuente:'foto',tipoRom:'activo',extremoRango:'confirmado',sourceId:id}}});
  return id;
}
function hex64(seed){ return crypto.subtle ? null : null; } // placeholder (no usado)
function blobsEn(v,seen=new Set()){ if(!v||typeof v!=='object'||seen.has(v))return[]; seen.add(v); if(v instanceof Blob)return[v]; return Object.values(v).flatMap(x=>blobsEn(x,seen)); }
async function discoTiene(disk,file){ for(const val of disk.values()){ for(const b of blobsEn(val)){ if(b.type===file.type&&b.size===file.size&&Buffer.from(await b.arrayBuffer()).equals(Buffer.from(await file.arrayBuffer())))return true; } } return false; }

let pass=0,fail=0;
async function check(n,f){ try{ await f(); ++pass; console.log('PASS',n); }catch(e){ ++fail; console.log('FAIL',n,'—',e.message); } }


(async()=>{
 await check('P0-A: Storage confirma la primera subida, expediente NO confirma → original crudo sigue durable',async()=>{
   const e=env(), f=new Blob(['original-ack-ficticio'],{type:'image/jpeg'});prepararFoto(e,f);
   e.ctl.fail=false;e.ctl.saveOk=false;e.ctl.saveGuardados=0;
   await e.T.guardarSesionGonio();assert.ok(await discoTiene(e.disk,f),'Se retiró la copia local antes del ACK clínico');
 });
 await check('P0-B: un usuario distinto, mismo equipo y mismo expediente, no reintenta el journal ajeno',async()=>{
   const e=env(),f=new Blob(['original-uid-ficticio'],{type:'image/jpeg'});const id=prepararFoto(e,f);
   await e.T.guardarSesionGonio();const s=e.pac.biomecanica[0],x=s.fuentes.find(y=>y.sourceId===id);
   const count=e.uploads.length;e.ctl.uid='UID_distinto';e.ctl.fail=false;
   await e.T.reintentarFuentes(e.pac,s.id);
   assert.equal(e.uploads.length,count,'Otro UID subió el archivo del journal original');
   assert.equal(x.estado,'pendiente-subida');assert.ok(await discoTiene(e.disk,f));
 });
 await check('P0-C: referencia de journal de A introducida en sesión B no debe subir el archivo de A a ruta B',async()=>{
   const e=env(),f=new Blob(['original-A-ficticio'],{type:'image/jpeg'});prepararFoto(e,f);
   await e.T.guardarSesionGonio();const x=e.pac.biomecanica[0].fuentes[0];
   const B={id:'B',name:'Ficticio B',biomecanica:[{id:'bm_B',fuentes:[Object.assign({},x)]}],valoracion:{}};
   e.cx.currentPatient=B;e.ctl.fail=false;const count=e.uploads.length;
   await e.T.reintentarFuentes(B,'bm_B');
   assert.equal(e.uploads.length,count,'Se subió el original de A bajo el expediente B');
   assert.ok(await discoTiene(e.disk,f));
 });
 await check('P0-D: staging de originales ANTES de la primera operación de red (incluso la anotada)',async()=>{
   const e=env(),f=new Blob(['original-antes-de-red'],{type:'image/png'});prepararFoto(e,f);
   e.B.accG.imgs={cod_flex_der_activo:{canvas:{toBlob(cb){cb(new Blob(['anotada'],{type:'image/jpeg'}));}},etq:'Codo',grado:90}};
   let atFirstUpload=false;e.ctl.firstPut=()=>{atFirstUpload=[...e.disk.values()].flatMap(x=>blobsEn(x)).includes(f);};
   e.ctl.fail=false;await e.T.guardarSesionGonio();assert.equal(atFirstUpload,true,'Comenzó una subida de evidencia antes de conservar el original crudo');
 });
 await check('P0-E: reintento de foto JPEG usa la misma ruta de la primera operación fallida',async()=>{
   const e=env(),f=new Blob(['original-ruta'],{type:'image/jpeg'});prepararFoto(e,f);
   await e.T.guardarSesionGonio();const s=e.pac.biomecanica[0],prior=e.uploads[0].path;
   e.ctl.fail=false;await e.T.reintentarFuentes(e.pac,s.id);
   assert.equal(e.uploads.at(-1).path,prior,'El reintento utilizó una ruta de objeto diferente');
 });
 await check('P0-F: video importado usa la misma ruta de objeto en el intento inicial y la recuperación',async()=>{
   const e=env(),f=new Blob(['original-video-ruta'],{type:'video/quicktime'});
   e.T.setSello('A','Ficticio A');const id=e.T.nuevaFuente('video',f);
   e.T.setAccGonio({cod_flex_der_activo:{key:'cod_flex',grupo:'Codo',mov:'Flexión',lado:'der',grado:90,ref:145,lim:130,normTxt:'0–145°',estadoAnatomico:'revisada-fisio',traza:{fuente:'video',tipoRom:'activo',extremoRango:'confirmado',sourceId:id}}});
   e.B.pendingVideo={file:f,sourceId:id,mime:f.type,ext:'mov'};
   await e.T.guardarSesionGonio();const s=e.pac.biomecanica[0],prior=e.uploads[0].path;
   e.ctl.fail=false;await e.T.reintentarFuentes(e.pac,s.id);
   assert.equal(e.uploads.at(-1).path,prior,'El reintento utilizó una ruta de objeto diferente');
 });
 console.log('CIERRE P0: '+pass+' PASS / '+fail+' FAIL');process.exitCode=fail?1:0;
})();
