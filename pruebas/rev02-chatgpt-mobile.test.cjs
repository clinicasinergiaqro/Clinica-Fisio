// Auditoría independiente REV02: pruebas de regresión sobre código REAL.
// Pacientes, píxeles, Storage e IndexedDB ficticios; no toca producción ni red.
// Ejecutar: node pruebas/rev02-chatgpt-mobile.test.cjs
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(process.env.SINERGIA_JS||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');
function env({failOriginal=false,ack=true}={}){
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){}});
  const idb=new Map(), toasts=[],uploads=[], writes=[];
  const win={SinergiaV4Bridge:{open(){}},idbSet:async(k,v)=>{idb.set(k,v);return true;},idbGet:async(k)=>idb.get(k)};
  const cx={window:win,document:{getElementById:el,createElement:el,head:{appendChild(){}},body:{appendChild(){}}},navigator:{},console,
    setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:(...m)=>toasts.push(m), currentPatient:{id:'A',name:'Ficticio A',biomecanica:[]},
    saveDB:async(...a)=>{writes.push(a);return {ok:ack,guardados:ack?1:0};},
    fbStorage:{ref:(p)=>({put:()=>({on:(ev,prog,err,done)=>{uploads.push(p);setTimeout(()=>failOriginal&&p.endsWith('_orig.jpg')?err(new Error('original offline')):done(),0);},snapshot:{ref:{getDownloadURL:async()=> 'https://storage.invalid/'+p}}})})}
  };
  vm.createContext(cx);
  vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window.audit={BIO,BIO_v4Abrir,_v4Recibir,_v4ComprobarRegistro,_gonioSelKey};})();'),cx);
  return {cx,win,T:win.__BIO_TEST,A:win.audit,idb,toasts,uploads,writes};
}
const data='data:image/jpeg;base64,YQ==';
const cv={toBlob(cb){cb(new Blob(['jpg'],{type:'image/jpeg'}));},toDataURL(){return data;}};
const rec=(engine='sinergia-fotogonio-4.1.0',plane=true)=>({engine,selection:{movement:'elbow-flexion',side:'derecho',protocol:'2d-ejes-manuales'}, image:{width:400,height:400},calculation:{pointsPx:{A:{x:100,y:100},B:{x:200,y:100},C:{x:200,y:200}},degreeRaw:90,degreeDisplay:90},evidence:{manualReviewed:true,therapistConfirmation:true,planeConfirmed:plane,maxConfirmed:true}});
function pending(e,original=false){
  e.idb.set('annotated',data);if(original)e.idb.set('original',data);
  const im={key:'cod_flex_der',estado:'pendiente-subida',idbKey:'annotated',...(original?{idbKeyOrig:'original'}:{})};
  e.cx.currentPatient.biomecanica=[{id:'S',imagenes:[im],evidenciaEstado:'pendiente-subida'}];
  return im;
}
let pass=0,fail=0;
async function check(name,fn){try{await fn();pass++;console.log('PASS',name);}catch(err){fail++;console.log('FAIL',name,'—',err.message);}}
(async()=>{
 await check('M01 V4 abierto en A no puede sellar una captura de A a nombre de B', async()=>{
   const e=env();e.A.BIO_v4Abrir(); await Promise.resolve(); await Promise.resolve();
   e.cx.currentPatient={id:'B',name:'Ficticio B',biomecanica:[]};
   e.A._v4Recibir(rec());
   assert.ok(!(e.A.BIO._v4Cola||[]).some(r=>r._v4PacienteId==='B'),'captura abierta en A encolada para B');
 });
 await check('M02 motor desconocido 1.0 no pasa como medición nueva sin plano',()=>{
   const e=env();assert.equal(e.A._v4ComprobarRegistro(rec('sinergia-fotogonio-1.0',false)).ok,false);
 });
 await check('M03 si solo sube la anotada, original debe quedar pendiente o error explícito',async()=>{
   const e=env({failOriginal:true});const r=await e.T.subirImagenesGonio({id:'A'},{imgs:{k:{canvas:cv,orig:cv,key:'k'}}},null);
   assert.ok(r.length);assert.ok(r[0].url);
   assert.notEqual(r[0].estado,'sincronizada','la original falló sin conservarse ni declararse');
 });
 await check('M04 reintento parcial no puede eliminar la copia original que falló',async()=>{
   const e=env({failOriginal:true});const im=pending(e,true);await e.T.evidenciaReintentar('S');
   assert.equal(e.idb.get('original'),data,'IDB original vaciado tras fallo');
   assert.notEqual(im.estado,'sincronizada');
 });
 await check('M05 si saveDB no confirma, no borrar única copia local ni anunciar sincronización',async()=>{
   const e=env({ack:false});pending(e);await e.T.evidenciaReintentar('S');
   assert.equal(e.idb.get('annotated'),data,'única copia local vaciada antes del ack clínico');
   assert.ok(!e.toasts.some(m=>/sincronizada/.test(m[0])&&m[1]==='success'));
 });
 await check('M06 dos reintentos simultáneos no suben la misma evidencia dos veces',async()=>{
   const e=env();pending(e);await Promise.all([e.T.evidenciaReintentar('S'),e.T.evidenciaReintentar('S')]);
   assert.equal(e.uploads.length,1);
 });
 await check('M07 una sesión parcialmente sin imagen no puede declararse totalmente sincronizada',()=>{
   const e=env();assert.notEqual(e.T.evidenciaEstado({imagenes:[{estado:'sincronizada'}],sinImagenAutorizada:true}),'sincronizada');
 });
 await check('M08 ROM activo y pasivo de mismo movimiento/lado permanecen independientes',()=>{
   const e=env();const m={key:'cod_flex',grupo:'Codo',mov:'Flexión',lado:'der',grado:90,traza:{tipoRom:'activo'}};
   const a=e.T.gonioActualizarROMGranular('Texto manual',[m],'2026-12-28');
   const b=e.T.gonioActualizarROMGranular(a,[{...m,grado:110,traza:{tipoRom:'pasivo'}}],'2026-12-28');
   assert.match(b,/ROM activo/);assert.match(b,/ROM pasivo/);assert.match(b,/Texto manual/);
 });
 await check('M09 el acumulador distingue ROM activo y pasivo',()=>{
   const e=env();const g={sel:{key:'cod_flex',lado:'der',tipoRom:'activo'}}, a=e.A._gonioSelKey(g);g.sel.tipoRom='pasivo';assert.notEqual(e.A._gonioSelKey(g),a);
 });
 console.log('REV02: '+pass+' PASS / '+fail+' FAIL');
 process.exitCode=fail?1:0;
})();
