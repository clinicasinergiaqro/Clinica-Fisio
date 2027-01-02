// REV03: regresiones independientes; usa solo fuentes ficticias, sin red.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto').webcrypto;
const source=fs.readFileSync(process.env.SINERGIA_JS||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');
function env(){
  const opened=[], sent=[], paths=[], toasts=[];
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){}});
  const win={SinergiaV4Bridge:{open(...a){opened.push(a);},send(m){sent.push(m);return true;}}};
  const pac={id:'A',name:'Ficticio A',biomecanica:[],valoracion:{rom:''}};
  const cx={window:win,document:{getElementById:el,createElement:el,head:{appendChild(){}},body:{appendChild(){}}},navigator:{},console,crypto,
    setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:(...m)=>toasts.push(m),confirm:()=>true,currentPatient:pac,
    saveDB:async()=>({ok:true,guardados:1}),
    fbStorage:{ref:p=>({put:()=>({on:(ev,prog,err,done)=>{paths.push(p);setTimeout(done,0);},snapshot:{ref:{getDownloadURL:async()=> 'https://storage.invalid/'+p}}})})}};
  vm.createContext(cx);
  vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window.audit={BIO,BIO_v4RevisarActual,BIO_v4Abrir,_v4Recibir,_v4ActualizarROM,_v4Guardar};})();'),cx);
  return {cx,win,T:win.__BIO_TEST,A:win.audit,opened,sent,paths,toasts,pac};
}
const rec=()=>({engine:'sinergia-fotogonio-4.1.0',selection:{movement:'elbow-flexion',side:'derecho',protocol:'2d-ejes-manuales'}, image:{width:400,height:400},calculation:{pointsPx:{A:{x:100,y:100},B:{x:200,y:100},C:{x:200,y:200}},degreeRaw:90,degreeDisplay:90},evidence:{manualReviewed:true,therapistConfirmation:true,planeConfirmed:true,maxConfirmed:true}});
const prep=(e)=>{e.T.setSello('A','Ficticio A');Object.assign(e.A.BIO,{modo:'estatico',_estaticoBase:{width:400,height:400,toDataURL:()=> 'data:image/jpeg;base64,YQ=='},_estaticoFuente:'video',_peakTSeg:1.5,_peakFrameId:42,_fuenteActual:{sourceId:'src_A',nombre:'ficticio.mp4'},accG:{sel:{key:'cod_flex',lado:'der',tipoRom:'activo'}}});};
let pass=0,fail=0;
async function check(name,fn){try{await fn();pass++;console.log('PASS',name);}catch(err){fail++;console.log('FAIL',name,'—',err.message);}}
(async()=>{
 await check('R03.01 archivos distintos con metadatos iguales no comparten sourceId; mismo objeto conserva ID',()=>{
   const e=env(),f1={name:'IMG_1.MOV',size:100},f2={name:f1.name,size:f1.size};
   const a=e.T.nuevaFuente('video',f1),b=e.T.nuevaFuente('video',f2);
   assert.notEqual(a,b);assert.equal(e.T.nuevaFuente('video',f1),a);
   assert.ok(!JSON.stringify(e.A.BIO._fuentesSesion).includes('_archivo'));
 });
 await check('R03.02 cabecera igual y tamaño igual pero contenido final distinto nunca deduplica',async()=>{
   const e=env(),prefix=new Uint8Array(2*1024*1024),a=new Blob([prefix,'AA']),b=new Blob([prefix,'BB']);
   const h1=await e.T.hashArchivo(a),h2=await e.T.hashArchivo(b);
   assert.equal(h1,h2,'fixture reproduce colisión de huella PARCIAL');
   e.pac.biomecanica=[{video:{url:'https://storage.invalid/otro',hash:h1}}];
   assert.equal(e.T.videoExistente(e.pac,h2),null);
 });
 await check('R03.03 subida asíncrona sella el MIME y sourceId del archivo inicial',async()=>{
   const e=env();let liberar;
   const ab=new Promise(resolve=>{liberar=resolve;});
   e.A.BIO.pendingVideo={file:{size:3,arrayBuffer:()=>ab},mime:'video/mp4',ext:'mp4',sourceId:'A'};
   const up=e.T.subirVideoSesion(e.pac,{fuente:'video'},null,'gonio');
   e.A.BIO.pendingVideo={file:new Blob(['otro']),mime:'video/quicktime',sourceId:'B'};
   liberar(new Uint8Array([1,2,3]).buffer);
   const r=await up;assert.equal(r.sourceId,'A');assert.equal(r.mime,'video/mp4');
 });
 await check('R03.04 cuadro abierto en A nunca se transfiere a V4 al cambiar expediente a B',async()=>{
   const e=env();prep(e);e.cx.currentPatient={id:'B',name:'B'};
   await e.A.BIO_v4RevisarActual();await Promise.resolve();await Promise.resolve();
   assert.equal(e.sent.length,0);assert.equal(e.opened.length,0);
 });
 await check('R03.05 apertura pendiente de V4 no envía cuadro a una apertura posterior',async()=>{
   const e=env();prep(e);const primera=e.A.BIO_v4RevisarActual();
   e.cx.currentPatient={id:'B',name:'B'};const segunda=e.A.BIO_v4Abrir();
   await Promise.all([primera,segunda]);await Promise.resolve();await Promise.resolve();
   assert.equal(e.sent.length,0);assert.equal(e.opened.length,1);
 });
 await check('R03.06 origen V4 vinculado por token y raster; rechaza el token ajeno',async()=>{
   const e=env();prep(e);await e.A.BIO_v4RevisarActual();await Promise.resolve();await Promise.resolve();
   const ap=e.A.BIO._v4Apertura;
   e.A._v4Recibir({...rec(),source:'video',transferId:'ajeno',_v4Nonce:ap.nonce});
   assert.equal((e.A.BIO._v4Cola||[]).length,0);
   e.A._v4Recibir({...rec(),source:'video',transferId:ap.nonce,_v4Nonce:ap.nonce,tipoRom:'activo'});
   assert.equal(e.A.BIO._v4Cola[0]._v4Origen.sourceId,'src_A');
   assert.equal(e.A.BIO._v4Cola[0]._v4Origen.frameId,42);
 });
 await check('R03.07 ROM V4 activo y pasivo no se sobrescriben ni borran históricos',()=>{
   const e=env();const a=e.A._v4ActualizarROM('Manual\nGoniometría revisada V4 [cod_flex:der] Histórico','cod_flex','der','90°','activo');
   const b=e.A._v4ActualizarROM(a,'cod_flex','der','110°','pasivo');
   assert.match(b,/\[cod_flex:der:activo\] 90°/);assert.match(b,/\[cod_flex:der:pasivo\] 110°/);assert.match(b,/Histórico/);assert.match(b,/Manual/);
 });
 await check('R03.08 guardado V4 registra tipo ROM en traza y valoración',async()=>{
   const e=env();e.A.BIO._v4Cola=[{...rec(),tipoRom:'pasivo',_v4PacienteId:'A',_v4PacienteNombre:'A'}];await e.A._v4Guardar();
   assert.equal(e.pac.biomecanica[0].medidas[0].traza.tipoRom,'pasivo');assert.match(e.pac.valoracion.rom,/\[cod_flex:der:pasivo\]/);
 });
 console.log('REV03: '+pass+' PASS / '+fail+' FAIL');process.exitCode=fail?1:0;
})();
