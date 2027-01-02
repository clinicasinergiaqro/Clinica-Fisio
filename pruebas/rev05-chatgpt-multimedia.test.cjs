// REV05: regresiones independientes de conservación y presentación; sin red ni pacientes reales.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto').webcrypto;
const source=fs.readFileSync(process.env.SINERGIA_JS||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');
function env(){
  const opened=[], sent=[], paths=[], toasts=[], uploads=[];
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){}});
  const win={SinergiaV4Bridge:{open(...a){opened.push(a);},send(m){sent.push(m);return true;}}};
  const pac={id:'A',name:'Ficticio A',biomecanica:[],valoracion:{rom:''}};
  const cx={window:win,document:{getElementById:el,createElement:el,head:{appendChild(){}},body:{appendChild(){}}},navigator:{},console,crypto,
    setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:(...m)=>toasts.push(m),confirm:()=>true,currentPatient:pac,
    saveDB:async()=>({ok:true,guardados:1}),
    fbStorage:{ref:p=>({put:(blob,meta)=>({on:(ev,prog,err,done)=>{paths.push(p);uploads.push({path:p,blob,meta});setTimeout(done,0);},snapshot:{ref:{getDownloadURL:async()=> 'https://storage.invalid/'+p}}})})}};
  vm.createContext(cx);
  vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window.audit={BIO,tarjetaGonioHTML,_gonioImgsParaPdf,BIO_construirPDF_gonio,BIO_construirPDF_comparativo,BIO_gonioDescargarImagen,_bioRegistrarLoteGonio:typeof _bioRegistrarLoteGonio==="function"?_bioRegistrarLoteGonio:null,_cmpParesEvidencia:typeof _cmpParesEvidencia==="function"?_cmpParesEvidencia:null};})();'),cx);
  return {cx,win,T:win.__BIO_TEST,A:win.audit,opened,sent,paths,toasts,pac,uploads};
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
 await check('R05.01 foto original se conserva byte-por-byte, MIME correcto, sin serializar Blob',async()=>{
  const e=env(), b=new Blob(['original-ficticio-HEIC'],{type:'image/heic'});
  const id=e.T.nuevaFuente('foto',b);e.T.setSello('A','Ficticio A');
  const m=medida('activo',90,id);m.traza.fuente='foto';e.T.setAccGonio({cod_flex_der_activo:m});
  await e.T.guardarSesionGonio();const f=e.pac.biomecanica[0].fuentes[0];
  assert.equal(f.estado,'sincronizada');assert.equal(f.mime,'image/heic');assert.ok(f.url);assert.equal(e.uploads.length,1);
  assert.equal(e.uploads[0].blob,b);assert.equal(e.uploads[0].meta.contentType,'image/heic');assert.ok(!JSON.stringify(f).includes('original-ficticio-HEIC'));
 });
 await check('R05.02 lote se registra entero antes de análisis; dos fotos y un video sin medir se conservan',async()=>{
  const e=env();e.T.setSello('A','Ficticio A');
  const files=[new Blob(['a'],{type:'image/jpeg'}),new Blob(['b'],{type:'image/png'}),new Blob(['c'],{type:'video/mp4'})];
  assert.equal(typeof e.A._bioRegistrarLoteGonio,'function');
  assert.equal(e.A._bioRegistrarLoteGonio(files).length,3);
  const ids=e.A.BIO._fuentesSesion.map(f=>f.sourceId);
  const m=medida('activo',90,ids[0]);m.traza.fuente='foto';e.T.setAccGonio({cod_flex_der_activo:m});
  await e.T.guardarSesionGonio();const fs=e.pac.biomecanica[0].fuentes;
  assert.equal(fs.length,3);assert.ok(fs.every(x=>x.estado==='sincronizada'&&x.url));assert.equal(e.uploads.length,3);
 });
 await check('R05.03 expediente permite abrir todos los originales y muestra fallos por archivo',()=>{
  const e=env(), html=e.A.tarjetaGonioHTML({id:'S',medidas:[],fuente:'mixta',
   video:{url:'https://storage.invalid/uno'},fuentes:[
   {tipo:'video',nombre:'video uno',estado:'sincronizada',url:'https://storage.invalid/uno'},
   {tipo:'video',nombre:'video dos',estado:'sincronizada',url:'https://storage.invalid/dos'},
   {tipo:'foto',nombre:'foto tres',estado:'sincronizada',url:'https://storage.invalid/tres'},
   {tipo:'foto',nombre:'foto perdida',estado:'error-subida'}]});
  for(const n of ['video uno','video dos','foto tres','foto perdida','https://storage.invalid/dos','https://storage.invalid/tres','No se pudo subir el original'])assert.ok(html.includes(n),n);
 });
 await check('R05.04 anexo PDF declara evidencia cuya subida sigue pendiente y no tiene URL', async()=>{
  const e=env();const out=await e.A._gonioImgsParaPdf({imagenes:[{key:'cod_flex_der_activo',etq:'Codo',grado:90,estadoAnot:'pendiente-subida'}]});
  assert.equal(out.length,1);assert.equal(out[0].ok,false);assert.match(out[0].motivo,/pendiente/);
 });
 await check('R05.05 comparativo HTML y PDF conservan las cuatro medidas activo/pasivo, sin sobreescritura',()=>{
  const e=env(),A={tipo:'goniometria',medidas:[medida('activo',90,'a'),medida('pasivo',120,'a')]},B={tipo:'goniometria',medidas:[medida('activo',95,'b'),medida('pasivo',125,'b')]};
  const html=e.T.cmpTablaHTML(A,B),texts=[];
  e.A.BIO_construirPDF_comparativo(A,B,e.pac,fakePdf(texts),[]);
  for(const t of [html,texts.join(' ')])for(const angle of [90,95,120,125])assert.ok(t.includes(angle+'°'),'Falta '+angle);
 });
 await check('R05.06 evidencias comparativas se alinean por identidad clínica y nunca por orden de captura',()=>{
  const e=env();assert.equal(typeof e.A._cmpParesEvidencia,'function');
  const a={key:'cod_flex_der_activo',etq:'codo'},b={key:'rod_flex_der_pasivo',etq:'rodilla'},c={key:'cad_flex_der_activo',etq:'cadera'};
  const r=e.A._cmpParesEvidencia([a,b],[b,c,a]);assert.equal(r.length,3);assert.equal(r[0].despues.etq,'codo');assert.equal(r[1].despues.etq,'rodilla');assert.equal(r[2].antes,null);
 });
 await check('R05.07 cambiar de apertura durante subida de cuadro no importa los archivos de B ni modifica ROM A/B', async()=>{
  const e=env();e.T.setSello('A','Ficticio A');e.T.setAccGonio({cod_flex_der_activo:medida('activo',90,'a')});
  e.A.BIO.accG.imgs={cod_flex_der_activo:{canvas:{toBlob(cb){cb(new Blob(['cuadro A'],{type:'image/jpeg'}));}},etq:'A',grado:90}};
  let release,started;const ready=new Promise(r=>started=r),wait=new Promise(r=>release=r);
  const uploads=[];e.cx.fbStorage.ref=path=>({put:(blob)=>({on:(ev,pr,err,done)=>{uploads.push({path,blob}); if(uploads.length===1){started();wait.then(done);}else done();},snapshot:{ref:{getDownloadURL:async()=> 'https://storage.invalid/'+path}}})});
  const saving=e.T.guardarSesionGonio();await ready;
  const B={id:'B',name:'Ficticio B',biomecanica:[],valoracion:{rom:'B manual'}};e.cx.currentPatient=B;e.T.setSello('B','Ficticio B');
  e.T.setAccGonio({cod_flex_der_activo:medida('activo',50,'b')});e.A.BIO._fuentesSesion=[];
  const secret=new Blob(['archivo B'],{type:'video/mp4'});const id=e.T.nuevaFuente('video',secret);e.A.BIO.pendingVideo={file:secret,sourceId:id,mime:'video/mp4'};
  release();await saving;
  assert.ok(!uploads.some(x=>x.blob===secret),'Archivo B enviado bajo ruta A');assert.equal(e.pac.valoracion.rom,'');assert.equal(e.pac.biomecanica.length,0);assert.equal(B.biomecanica.length,0);assert.equal(B.valoracion.rom,'B manual');
 });
 await check('R05.08 exportación del cuadro limpio no sustituye por anotada si falta la variante',async()=>{
  const e=env();e.pac.biomecanica=[{id:'S',imagenes:[{url:'https://storage.invalid/anotada'}]}];let n=0;
  e.cx.fetch=async()=>{n++;throw Error('falsa');};await e.A.BIO_gonioDescargarImagen('S',0,'orig');assert.equal(n,0);
 });
 await check('R05.09 PDF resumen disponible como acción de la tarjeta',()=>{
  const e=env();assert.equal(typeof e.win.BIO_pdfResumen,'function');assert.match(e.A.tarjetaGonioHTML({id:'S',medidas:[]}),/PDF resumen/);
 });
 console.log('REV05: '+pass+' PASS / '+fail+' FAIL');process.exitCode=fail?1:0;
})();
