// SINERGIA REV06 — aceptación adicional, pacientes, archivos y Storage ficticios.
// Ejecutar primero sobre REV05; estas pruebas expresan contratos a implementar,
// no son errores inesperados de las 34 suites previo. No requieren red.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto').webcrypto;
const file=process.env.SINERGIA_JS||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(file,'utf8');
function env({fail=false,quota=true,answer=false,hold=false}={}){
 const pac={id:'A',name:'Ficticio A',biomecanica:[],valoracion:{rom:'texto previo'}}, disk=new Map(),uploads=[],questions=[];
 let started,release;const ready=new Promise(r=>started=r),gate=new Promise(r=>release=r);
 const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){},textContent:'',disabled:false});
 const win={idbSet:async(k,v)=>{if(!quota)return false;disk.set(k,v);return true;},idbGet:async(k)=>disk.get(k)||null,idbGetAllKeys:async()=>[...disk.keys()]};
 const cx={window:win,document:{getElementById:el,createElement:el,head:{appendChild(){}},body:{appendChild(){}}},navigator:{onLine:!fail},console,crypto,Blob,atob,setTimeout,clearTimeout,setInterval,clearInterval,
  currentPatient:pac,currentUser:{id:'U1',email:'ficticio@example.invalid',name:'Fisio ficticio'},fbAuth:{currentUser:{uid:'UID_ficticio_1'}},
  showToast(){},confirm:(m)=>{questions.push(String(m));return answer;},
  saveDB:async()=>({ok:true,guardados:1}),
  fbStorage:{ref:p=>({put:(blob,meta)=>({on:(ev,prog,err,done)=>{uploads.push({path:p,blob,meta});if(hold&&uploads.length===1){started();gate.then(done);}else if(fail)err(new Error('offline ficticio'));else done();},snapshot:{ref:{getDownloadURL:async()=> 'https://storage.invalid/'+p}}})})}};
 win.fbAuth=cx.fbAuth;win.fbStorage=cx.fbStorage;win.saveDB=cx.saveDB;win.confirm=cx.confirm;
 vm.createContext(cx);vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window.audit={BIO,_bioRegistrarLoteGonio};})();'),cx);
 return {cx,win,T:win.__BIO_TEST,B:win.audit.BIO,A:win.audit,pac,disk,uploads,questions,ready,release};
}
function prepare(e,file,tipo){
 e.T.setSello('A','Ficticio A');const id=e.T.nuevaFuente(tipo,file);
 e.T.setAccGonio({cod_flex_der_activo:{key:'cod_flex',grupo:'Codo',mov:'Flexión',lado:'der',grado:90,ref:145,lim:130,normTxt:'0–145°',estadoAnatomico:'revisada-fisio',traza:{fuente:tipo,tipoRom:'activo',extremoRango:'confirmado',sourceId:id}}});
 if(tipo==='video')e.B.pendingVideo={file,sourceId:id,mime:file.type,ext:'mp4'};
 return id;
}
function allBlobs(v,seen=new Set()){
 if(!v||typeof v!=='object'||seen.has(v))return [];seen.add(v);
 if(v instanceof Blob)return [v];
 return Object.values(v).flatMap(x=>allBlobs(x,seen));
}
async function localHas(e,file){for(const val of e.disk.values())for(const b of allBlobs(val)){if(b.type===file.type&&b.size===file.size&&Buffer.from(await b.arrayBuffer()).equals(Buffer.from(await file.arrayBuffer())))return true;}return false;}
let pass=0,fail=0;
async function check(n,f){try{await f();++pass;console.log('PASS',n);}catch(e){++fail;console.log('FAIL',n,'—',e.message);}}
(async()=>{
 await check('R06.01 FOTO en fallo Storage: estado pendiente y Blob crudo durable (o borrador recuperable sin finalizar)',async()=>{
  const e=env({fail:true,answer:false}), f=new Blob(['foto-sintetica-1'],{type:'image/heic'}), id=prepare(e,f,'foto');
  await e.T.guardarSesionGonio();
  assert.ok(await localHas(e,f),'No existe copia cruda durable en el almacenamiento simulado tras el fallo');
  const s=e.pac.biomecanica[0];
  if(s){const x=s.fuentes.find(x=>x.sourceId===id);assert.equal(x.estado,'pendiente-subida');assert.ok(!x.url);assert.equal(allBlobs(s).length,0,'Blob enviado al documento clínico');}
 });
 await check('R06.02 VIDEO en fallo Storage: estado pendiente y Blob crudo durable (o borrador recuperable sin finalizar)',async()=>{
  const e=env({fail:true,answer:false}),f=new Blob(['video-sintetico-2'],{type:'video/mp4'}),id=prepare(e,f,'video');
  await e.T.guardarSesionGonio();
  assert.ok(await localHas(e,f),'No existe copia cruda durable en el almacenamiento simulado tras el fallo');
  const s=e.pac.biomecanica[0];
  if(s){const x=s.fuentes.find(x=>x.sourceId===id);assert.equal(x.estado,'pendiente-subida');assert.ok(!x.url);assert.equal(allBlobs(s).length,0);}
 });
 await check('R06.03 Storage e IDB fallan: rechazo explícito impide cerrar una sesión con original irrecuperable',async()=>{
  const e=env({fail:true,quota:false,answer:false}),f=new Blob(['foto-sintetica-3'],{type:'image/jpeg'});prepare(e,f,'foto');
  await e.T.guardarSesionGonio();
  assert.equal(e.pac.biomecanica.length,0,'Guardó sesión aun cuando no había original durable y el profesional no autorizó perderlo');
  assert.equal(e.pac.valoracion.rom,'texto previo');
 });
 await check('R06.04 archivo nuevo durante subida: debe bloquearse o quedar recuperable, nunca aceptarse y desaparecer',async()=>{
  const e=env({hold:true,answer:true}),v=new Blob(['video-sintetico-4'],{type:'video/mp4'});prepare(e,v,'video');
  const saving=e.T.guardarSesionGonio();await e.ready;
  const nuevo=new Blob(['foto-importada-durante-subida'],{type:'image/jpeg'});
  const accepted=e.A._bioRegistrarLoteGonio([nuevo]);e.release();await saving;
  if(accepted.length===0)return;
  const retained=(e.B._fuentesSesion||[]).some(x=>x._archivo===nuevo)||(e.B.videoCola||[]).includes(nuevo)||await localHas(e,nuevo);
  assert.ok(retained,'El lote se aceptó durante subida y se descartó al finalizar la sesión');
 });
 console.log('REV06 aceptación: '+pass+' PASS / '+fail+' FAIL');process.exitCode=fail?1:0;
})();
