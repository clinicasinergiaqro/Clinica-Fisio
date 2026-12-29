// REV05 (Code): seguridad entre expedientes durante subidas asíncronas del goniómetro.
// Cierra los escenarios del doc 31: A→B→A, reapertura del MISMO paciente a mitad de
// subida, reanálisis tardío tras cierre, e importación/captura nueva durante una subida.
// Lógica en Node/VM con Storage simulado; sin red ni pacientes reales. Suite propia de
// Code (editable); complementa la verbatim pruebas/rev05-chatgpt-multimedia.test.cjs.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto').webcrypto;
const source=fs.readFileSync(process.env.SINERGIA_JS||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');

// fbStorage controlable: la PRIMERA subida se bloquea hasta release(); registra ruta+blob.
function storageControlable(){
  const uploads=[]; let release=null, started=null;
  const ready=new Promise(r=>started=r), gate=new Promise(r=>release=r);
  const ref=p=>({put:(blob,meta)=>({on:(ev,prog,err,done)=>{
      uploads.push({path:p,blob,meta});
      if(uploads.length===1){ started(); gate.then(done); } else done();
    },snapshot:{ref:{getDownloadURL:async()=> 'https://storage.invalid/'+p}}})});
  return {fbStorage:{ref},uploads,ready,release:()=>release()};
}
function envBase(extraFb){
  const toasts=[];
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){},textContent:'',disabled:false});
  const win={};
  const pac={id:'A',name:'Ficticio A',biomecanica:[],valoracion:{rom:''}};
  const fb=extraFb||{fbStorage:{ref:p=>({put:(blob,meta)=>({on:(ev,prog,err,done)=>{setTimeout(done,0);},snapshot:{ref:{getDownloadURL:async()=> 'https://storage.invalid/'+p}}})})},uploads:[]};
  const cx={window:win,document:{getElementById:el,createElement:el,head:{appendChild(){}},body:{appendChild(){}}},navigator:{},console,crypto,
    setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:(...m)=>toasts.push(m),confirm:()=>true,currentPatient:pac,
    saveDB:async()=>({ok:true,guardados:1}), fbStorage:fb.fbStorage};
  vm.createContext(cx);
  vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window.audit={BIO,_bioRegistrarLoteGonio:typeof _bioRegistrarLoteGonio==="function"?_bioRegistrarLoteGonio:null};})();'),cx);
  return {cx,win,T:win.__BIO_TEST,A:win.audit,toasts,pac,fb};
}
function medida(tipoRom,grado,sourceId){
  return {key:'cod_flex',grupo:'Codo',mov:'Flexión',lado:'der',grado,ref:145,lim:130,normTxt:'0–145°',estadoAnatomico:'revisada-fisio',
    traza:{fuente:'foto',tipoRom,extremoRango:'confirmado',sourceId}};
}
function conFrame(e){ // accG con un cuadro anotado (canvas) para que _subirImagenesGonio haga la 1ª subida bloqueante
  e.A.BIO.accG.imgs={cod_flex_der_activo:{canvas:{toBlob(cb){cb(new Blob(['cuadro'],{type:'image/jpeg'}));}},etq:'Codo',grado:90}};
}
let pass=0,fail=0;
async function check(name,fn){try{await fn();pass++;console.log('PASS',name);}catch(err){fail++;console.log('FAIL',name,'—',err.message);}}

(async()=>{
 await check('S1 A→B→A: el guardado en vuelo de A no escribe a A ni a B al cambiar de apertura, y una reapertura limpia de A SÍ guarda solo en A',async()=>{
  const ctrl=storageControlable(), e=envBase(ctrl);
  e.T.setSello('A','Ficticio A'); e.T.setAccGonio({cod_flex_der_activo:medida('activo',90,'a')}); conFrame(e);
  const saving=e.T.guardarSesionGonio(); await ctrl.ready;        // bloqueado en la 1ª subida (cuadro A)
  const B={id:'B',name:'Ficticio B',biomecanica:[],valoracion:{rom:'B manual'}};
  e.cx.currentPatient=B; e.T.setSello('B','Ficticio B'); e.T.setAccGonio({cod_flex_der_activo:medida('activo',50,'b')});
  const secret=new Blob(['archivo B'],{type:'video/mp4'}); const sid=e.T.nuevaFuente('video',secret); e.A.BIO.pendingVideo={file:secret,sourceId:sid,mime:'video/mp4'};
  ctrl.release(); await saving;
  assert.ok(!ctrl.uploads.some(x=>x.blob===secret),'subió el archivo de B bajo ruta de A');
  assert.equal(e.pac.biomecanica.length,0,'escribió sesión en A tras cambio de apertura');
  assert.equal(B.biomecanica.length,0,'escribió sesión en B');
  assert.equal(B.valoracion.rom,'B manual','tocó el ROM de B');
  assert.equal(e.pac.valoracion.rom,'','tocó el ROM de A');
  // Reapertura LIMPIA de A: vuelve el paciente y el sello a A; guarda una medida nueva sin arrastrar nada de B.
  e.cx.currentPatient=e.pac; e.T.setSello('A','Ficticio A'); e.T.setAccGonio({cod_flex_der_activo:medida('activo',100,'a2')});
  await e.T.guardarSesionGonio();
  assert.equal(e.pac.biomecanica.length,1,'la reapertura de A no guardó exactamente una sesión');
  assert.equal(B.biomecanica.length,0,'la reapertura de A contaminó a B');
 });
 await check('S2 reapertura del MISMO paciente a mitad de subida: el guardado viejo aborta (no duplica)',async()=>{
  const ctrl=storageControlable(), e=envBase(ctrl);
  e.T.setSello('A','Ficticio A'); e.T.setAccGonio({cod_flex_der_activo:medida('activo',90,'a')}); conFrame(e);
  const saving=e.T.guardarSesionGonio(); await ctrl.ready;
  // Mismo paciente A, pero NUEVA apertura (sello nuevo + accG nueva): el instrumento se reabrió.
  e.T.setSello('A','Ficticio A'); e.T.setAccGonio({cod_flex_der_activo:medida('activo',70,'a2')});
  ctrl.release(); await saving;
  assert.equal(e.pac.biomecanica.length,0,'el guardado de la apertura vieja escribió pese a la reapertura');
 });
 await check('S3 reanálisis tardío tras cierre del medidor: el guardado en vuelo no persiste nada',async()=>{
  const ctrl=storageControlable(), e=envBase(ctrl);
  e.T.setSello('A','Ficticio A'); e.T.setAccGonio({cod_flex_der_activo:medida('activo',90,'a')}); conFrame(e);
  const saving=e.T.guardarSesionGonio(); await ctrl.ready;
  e.T.setSello(null);                                 // se cerró el medidor / se limpió el sello
  ctrl.release(); await saving;
  assert.equal(e.pac.biomecanica.length,0,'persistió una sesión pese al cierre del medidor');
 });
 await check('S4 importación nueva DURANTE la subida: la sesión en vuelo congela sus fuentes y no absorbe lo importado después del await',async()=>{
  const ctrl=storageControlable(), e=envBase(ctrl);
  e.T.setSello('A','Ficticio A');
  const v=new Blob(['video a'],{type:'video/mp4'}); const sidV=e.T.nuevaFuente('video',v);
  e.T.setAccGonio({cod_flex_der_activo:medida('activo',90,sidV)}); conFrame(e); e.A.BIO.pendingVideo={file:v,sourceId:sidV,mime:'video/mp4'};
  const saving=e.T.guardarSesionGonio(); await ctrl.ready;
  // El fisio importa DOS fotos nuevas mientras la subida está en curso (se registran como fuentes vivas).
  const nuevas=[new Blob(['foto x'],{type:'image/jpeg'}),new Blob(['foto y'],{type:'image/png'})];
  assert.equal(e.A._bioRegistrarLoteGonio(nuevas).length,2,'no registró el lote importado durante la subida');
  ctrl.release(); await saving;
  const ses=e.pac.biomecanica[0];
  assert.ok(ses,'no guardó la sesión en vuelo');
  // Invariante de seguridad: la sesión congeló sus fuentes ANTES del primer await → guarda SOLO el
  // video original, nunca las 2 fotos importadas después. La sesión no se corrompe con lo importado tarde.
  const sids=(ses.fuentes||[]).map(f=>f.sourceId);
  assert.ok(sids.includes(sidV),'perdió la fuente original de la sesión');
  assert.equal(ses.fuentes.length,1,'la sesión en vuelo absorbió fuentes importadas después del await');
  // Y el lote importado NO se subió bajo esta sesión (sus blobs no viajaron en esta subida).
  assert.ok(!ctrl.uploads.some(u=>u.blob===nuevas[0]||u.blob===nuevas[1]),'una foto importada tarde se subió en la sesión en vuelo');
 });
 console.log('REV05-seguridad: '+pass+' PASS / '+fail+' FAIL'); process.exitCode=fail?1:0;
})();
