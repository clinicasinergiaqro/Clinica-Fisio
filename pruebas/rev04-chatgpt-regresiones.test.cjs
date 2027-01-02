// REV04: regresiones independientes de conservación y presentación; sin red ni pacientes reales.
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
  vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window.audit={BIO,tarjetaGonioHTML,_gonioImgsParaPdf,BIO_construirPDF_gonio};})();'),cx);
  return {cx,win,T:win.__BIO_TEST,A:win.audit,opened,sent,paths,toasts,pac};
}

function medida(tipoRom, grado, sourceId, key='cod_flex', grupo='Codo'){
 return {key,grupo,mov:'Flexión',lado:'der',grado,ref:145,lim:130,normTxt:'0–145°',estadoAnatomico:'revisada-fisio',
 traza:{fuente:'video',tipoRom,extremoRango:'confirmado',sourceId}};
}
function fakePdf(texts){
 return function(){
  return new Proxy({internal:{pageSize:{getWidth:()=>612,getHeight:()=>792}},text:(v)=>texts.push(Array.isArray(v)?v.join(' '):String(v)),splitTextToSize:(v)=>[v]}, {get:(o,k)=>k in o?o[k]:(()=>{})});
 };
}
let pass=0,fail=0;
async function check(name,fn){try{await fn();pass++;console.log('PASS',name);}catch(err){fail++;console.log('FAIL',name,'—',err.message);}}
(async()=>{
 await check('R04.01 tarjeta conserva activo y pasivo simultáneos',()=>{
   const e=env(),s={id:'S',medidas:[medida('activo',90,'a'),medida('pasivo',120,'b')],fecha:'2026-12-28',terapeuta:'Fisio'};
   const html=e.A.tarjetaGonioHTML(s);
   assert.match(html,/90°/);assert.match(html,/120°/);assert.match(html,/ROM activo/i);assert.match(html,/ROM pasivo/i);
 });
 await check('R04.02 PDF conserva activo y pasivo simultáneos con etiquetas individuales',()=>{
   const e=env(),s={id:'S',medidas:[medida('activo',90,'a'),medida('pasivo',120,'b')],fecha:'2026-12-28',terapeuta:'Fisio'};
   const texts=[];e.A.BIO_construirPDF_gonio(s,e.pac,fakePdf(texts),[]);
   const t=texts.join('\n');assert.match(t,/90°/);assert.match(t,/120°/);assert.match(t,/activo/i);assert.match(t,/pasivo/i);
 });
 await check('R04.03 tres videos realmente seleccionados y medidos conservan los tres originales',async()=>{
   const e=env(),B=e.A.BIO;
   const f1=new Blob(['primero'],{type:'video/mp4'}),f2=new Blob(['segundo'],{type:'video/mp4'}),f3=new Blob(['tercero'],{type:'video/mp4'});
   const id1=e.T.nuevaFuente('video',f1),id2=e.T.nuevaFuente('video',f2),id3=e.T.nuevaFuente('video',f3);
   e.T.setSello('A','Ficticio A');
   e.T.setAccGonio({cod_flex_der_activo:medida('activo',90,id1),cod_flex_der_pasivo:medida('pasivo',120,id2),rod_flex_der_activo:medida('activo',95,id3,'rod_flex','Rodilla')});
   B.pendingVideo={file:f3,mime:'video/mp4',ext:'mp4',sourceId:id3};
   await e.T.guardarSesionGonio();
   const s=e.pac.biomecanica[0];assert.ok(s);
   const by=new Map(s.fuentes.map(f=>[f.sourceId,f]));
   for(const id of [id1,id2,id3]){assert.equal(by.get(id).estado,'sincronizada','fuente '+id+' no conservada');assert.ok(by.get(id).url);}
   assert.equal(e.paths.length,3);
 });
 await check('R04.04 reporte completo de siete evidencias no trunca la séptima silenciosamente',async()=>{
   const e=env();
   e.cx.fetch=async()=>({ok:true,blob:async()=>new Blob(['ficticio'])});
   e.cx.FileReader=class{readAsDataURL(){this.result='data:image/jpeg;base64,YQ==';this.onload();}};
   e.cx.Image=class{set src(v){this.naturalWidth=20;this.naturalHeight=20;this.onload();}};
   const ims=Array.from({length:7},(_,i)=>({url:'https://storage.invalid/img'+i,etq:'evidencia '+(i+1),grado:90}));
   const r=await e.A._gonioImgsParaPdf({imagenes:ims});
   assert.equal(r.length,7);
 });
 console.log('REV04: '+pass+' PASS / '+fail+' FAIL');process.exitCode=fail?1:0;
})();
