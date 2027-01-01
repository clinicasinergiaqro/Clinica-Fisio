'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const MOD=process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(MOD,'utf8');
function env(){
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){},dataset:{},querySelectorAll:()=>[]});
  const cx={window:{},document:{getElementById:el,createElement:el,head:{appendChild(){}},body:{appendChild(){}},querySelectorAll:()=>[]},navigator:{},console,
    setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:()=>{},confirm:()=>true,Image:function(){}};   // SIN prompt → fail-closed
  cx.window.addEventListener=()=>{}; cx.window.location={href:'http://localhost/'};
  vm.createContext(cx); vm.runInContext(source,cx); return cx;
}
function recPdf(log){
  return function(){
    const o={ internal:{pageSize:{getWidth:()=>595.28,getHeight:()=>841.89},pages:[0,1]},
      setTextColor:(r,g,b)=>log.push({op:'color',rgb:[r,g,b]}),
      text:(v)=>log.push({op:'text',s:Array.isArray(v)?v.join(' '):String(v)}),
      splitTextToSize:(v)=>Array.isArray(v)?v:[String(v)], getTextWidth:(v)=>String(v).length*5,
      addImage:(du)=>{ if(du==='BAD') throw new Error('bad image'); log.push({op:'img',du}); },
      addPage:()=>{ o.internal.pages.push(1); log.push({op:'page'}); },
      setPage:()=>{}, getNumberOfPages:()=>o.internal.pages.length-1,
      setProperties:()=>{}, addFileToVFS:()=>{}, addFont:()=>{}, getFontList:()=>({SinergiaInter:1}), setFont:()=>{}, setFontSize:()=>{},
      setFillColor:()=>{}, setDrawColor:()=>{}, setLineWidth:()=>{}, roundedRect:()=>{}, rect:()=>{}, line:()=>{}, circle:()=>{}, output:()=>'' };
    return new Proxy(o,{get:(t,k)=>k in t?t[k]:(()=>{})});
  };
}
const txt=log=>log.filter(e=>e.op==='text').map(e=>e.s).join('\n');
function med(key,grupo,mov,lado,media,reps,de,confiable,extra){
  return Object.assign({key,grupo,mov,lado,media,mejor:media+3,reps,de,rango:media,min:media-5,max:media+3,confiable,visPct:60,muestras:40,
    traza:{algoVersion:'bio-2d-test',metodo:'pose-2d',plano:'frontal',planoConfirmado:false,tipoRom:'activo',fuente:'video',sourceId:'src1',tipoValor:'media-de-maximos',nRep:reps,evidencia:reps}},extra||{});
}
function img(key,lado,rep,grado,t,i,opts){ return Object.assign({key,rep,grupo:'Hombro',mov:'Abducción',lado,etq:key+' rep '+rep,grado,gradoAuto:grado,frameId:i,tSeg:t,sourceId:'src1',cuadro:'pico-rep',cuadroExacto:true,url:'u/'+key+'_'+rep,urlOrig:'o/'+key+'_'+rep,estado:'sincronizada',
  pxPts:{P:{x:230,y:540},V:{x:300,y:420},C:{x:350,y:330}},dims:{w:464,h:832}},opts||{}); }
function loaded(s){ return s.imagenes.map(im=>Object.assign({},im,{ok:true,dataUrl:'data:image/jpeg;base64,'+im.key+im.rep,w:464,h:866,orig:{ok:true,dataUrl:'data:image/jpeg;base64,o'+im.key+im.rep,w:464,h:866}})); }
function sesion(){
  const s={ id:'S1', tipo:'rom', fuente:'video', fecha:'2027-01-01', horaCreacion:'10:00', fechaHoraISO:'2027-01-01T10:00:00Z', terapeuta:'Fisio Registrado', duracionSeg:20, calidad:{framesValidos:120,algoVersion:'bio-2d-test'},
    medidas:[ med('hombro_abd_izq','Hombro','Abducción','Izq',155,3,4,true,{traza:{metodo:'pose-2d',plano:'frontal',planoConfirmado:false,tipoRom:'activo',fuente:'video',sourceId:'src1',objetivo:true}}),
              med('hombro_abd_der','Hombro','Abducción','Der',150,3,6,true,{traza:{metodo:'pose-2d',plano:'frontal',planoConfirmado:false,tipoRom:'activo',fuente:'video',sourceId:'src1',objetivo:true}}),
              med('codo_flex_izq','Codo','Flexión','Izq',112,2,10,true) ],
    imagenes:[ img('hombro_abd_izq','izq',1,146,5.1,31,{manual:{val:146},revision:'manual',gradoAuto:150}), img('hombro_abd_izq','izq',2,179,7.9,48), img('hombro_abd_izq','izq',3,135,9.2,56),
               img('hombro_abd_der','der',1,172,6.0,36), img('hombro_abd_der','der',2,128,8.1,49), img('hombro_abd_der','der',3,166,9.9,60),
               img('codo_flex_izq','izq',1,112,12.0,80), img('codo_flex_izq','izq',2,115,14.0,92) ],
    fuentes:[{sourceId:'src1',tipo:'video',nombre:'v.mp4',estado:'sincronizada'}], video:{url:'v',estado:'sincronizada'}, observaciones:'Obs de prueba.' };
  const rv=(estado,extra)=>Object.assign({estado,procedencia:'fisio',por:'Fisio Registrado'},extra||{});
  s.imagenes[0].rev=rv('corregida'); s.imagenes[1].rev=rv('aceptada'); s.imagenes[2].rev=rv('excluida',{motivo:'manos a la nuca'});
  s.imagenes[3].rev=rv('reclasificada',{hacia:'hombro_flex_der',motivo:'sube al frente'}); s.imagenes[4].rev=rv('aceptada',{motivo:'verificado',confirmacionIndividual:true,bajaConfianza:true}); s.imagenes[5].rev=rv('aceptada');
  s.imagenes[6].rev={estado:'pendiente',procedencia:'auto',sugerencia:'revisar'}; s.imagenes[7].rev={estado:'pendiente',procedencia:'auto',sugerencia:'revisar'};
  s.medidas[0].revision={estado:'revisada',nPendientes:0}; s.medidas[0].revisada={media:163,de:17,n:2,reps:[1,2],mejor:179,estado:'revisada'};
  s.medidas[1].revision={estado:'revisada',nPendientes:0}; s.medidas[1].revisada={media:147,de:19,n:2,reps:[2,3],mejor:166,estado:'revisada'};
  s.medidas[2].revision={estado:'pendiente',nPendientes:2}; s.medidas[2].revisada=null;
  s.revision={estado:'pendiente',conteo:{pendiente:2,aceptada:3,excluida:1,reclasificada:1,corregida:1},reps:[
    {key:'hombro_abd_izq',rep:3,tSeg:9.2,estado:'excluida',motivo:'manos a la nuca',procedencia:'fisio',por:'Fisio Registrado',en:'2027-01-01T10:00:00Z'},
    {key:'hombro_abd_der',rep:2,tSeg:8.1,estado:'aceptada',motivo:'verificado',procedencia:'fisio',por:'Fisio Registrado',confirmacionIndividual:true,bajaConfianza:true,en:'2027-01-01T10:00:00Z'}],segmentos:[]};
  return s;
}
const pac={id:'A',name:'Paciente Ficticio',age:40,sexo:'F'};
let pass=0,fail=0; function chk(name,fn){ try{ fn(); pass++; console.log('PASS',name); }catch(e){ fail++; console.log('FAIL',name,'—',e.message); } }
const cx=env(), W=cx.window, A=W.__BIO_TEST;
const A_=(s,o)=>{ const log=[]; A.construirPDFrom(s,pac,recPdf(log),loaded(s),o||{}); return {log,t:txt(log)}; };
const demo='INFORME DE DEMOSTRACIÓN';
function sample(){return {...sesion(),demo:true}}
for(let resumen of [true,false])chk(resumen?'A marca demo':'B marca demo',()=>{
 const log=A_(sample(),{resumen}).log;
 assert.equal(log.filter(x=>x.s===demo).length,1+log.filter(x=>x.op==='page').length);
 assert.ok(!A_(sesion(),{resumen}).t.includes(demo));
});
function comp(a,b){
 const log=[],Pdf=recPdf(log);
 function Record(){const d=new Pdf();d.setFillColor=(...rgb)=>log.push({rgb});return d}
 A.construirPDFcomparativo(a,b,pac,Record,[],{}); return log;
}
chk('C hereda demo de la primera sesión',()=>assert.ok(txt(comp(sample(),sesion())).includes(demo)));
chk('C hereda demo de la segunda sesión',()=>assert.ok(txt(comp(sesion(),sample())).includes(demo)));
chk('C indeterminado sin señal verde',()=>{
 const log=comp(sesion(),sesion());assert.ok(txt(log).includes('Comparabilidad no determinada'));
 assert.ok(!log.some(e=>String(e.rgb)==='23,109,112')); assert.ok(txt(log).includes('DIFERENCIA DESCRIPTIVA'));
});
chk('D marca demo',()=>{
 const s=sample(),out=[];const ctx=new Proxy({measureText:t=>({width:t.length*4}),fillText:t=>out.push(t)},{get:(o,k)=>k in o?o[k]:()=>{}});
 cx.document.createElement=()=>({getContext:()=>ctx});
 A.fichaCanvas(s,s.imagenes[1],{naturalHeight:832,naturalWidth:464},{p:pac});
 assert.ok(out.includes(demo));
});
chk('Separar caché demo y clínica',()=>assert.notEqual(A.reporteFirma(sample(),pac),A.reporteFirma(sesion(),pac)));
chk('Preview con persistencia simulada',()=>{W.__SIM={nota(){}};try{assert.ok(A_(sesion(),{}).t.includes(demo))}finally{delete W.__SIM}});
console.log({pass,fail});process.exitCode=fail?1:0;
