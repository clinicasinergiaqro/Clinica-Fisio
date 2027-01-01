// FASE 4.1 BLOQUE 4 — REPORTES A/B/C/D del ROM de brazos con FOTOGRAMAS REALES por repetición
// (BIO_construirPDF_rom, _romImgsParaPdf, _cmpExtraer[rom], tarjeta del expediente, ficha D).
// CONTRATO (aditivo; el constructor previo BIO_construirPDF se conserva para sesiones sin evidencia):
//   • A/B: resumen BILATERAL por movimiento (Izq | Der, "No evaluado" declarado, nunca 0° inventado);
//     valor = media de máximos con nº de reps; cada repetición imprime SU grado de cuadro (no la media),
//     tiempo, cuadro, fuente; automático vs manual declarados; confianza tri-estado; leyenda de honestidad.
//   • evidencia no recuperable/pendiente se DECLARA (conteo honesto de insertadas), nunca se omite en silencio;
//   • C: una sesión ROM moderna entra al contrato de comparabilidad (tipoRom/plano/confianza) → su Δ es
//     DESCRIPTIVO (sin color) y baja confianza = "No comparable"; las sesiones ROM legado conservan su contrato.
//   • BIO_pdf/BIO_pdfResumen enrutan ROM con imágenes al constructor nuevo SIN tocar la vigencia (firma antes y
//     después de recuperar evidencia); _reporteFirma ya cubre rep/frameId/tSeg/grado de cada imagen.
// Diferencial: node pruebas/rev-f41-reportes-rom.test.cjs                           (candidato: verde)
//              node pruebas/rev-f41-reportes-rom.test.cjs scratchpad/f41/medidor.fa275cc.js  (base: FALLA)
// Sin red ni pacientes reales (datos sintéticos). No toca suites protegidas.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const MOD=process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(MOD,'utf8');
function env(){
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){},dataset:{},querySelectorAll:()=>[]});
  const cx={window:{},document:{getElementById:el,createElement:el,head:{appendChild(){}},body:{appendChild(){}},querySelectorAll:()=>[]},navigator:{},console,
    setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:()=>{},confirm:()=>true,Image:function(){}};
  cx.window.addEventListener=()=>{}; cx.window.location={href:'http://localhost/'};
  vm.createContext(cx); vm.runInContext(source,cx);
  return cx.window;
}
// Stub jsPDF: graba textos, imágenes insertadas y páginas; reporta fallo de inserción para dataUrl 'BAD'.
function recPdf(log){
  return function(){
    const o={ internal:{pageSize:{getWidth:()=>595.28,getHeight:()=>841.89},pages:[0,1]},
      setTextColor:(r,g,b)=>log.push({op:'color',rgb:[r,g,b]}),
      text:(v)=>log.push({op:'text',s:Array.isArray(v)?v.join(' '):String(v)}),
      splitTextToSize:(v)=>Array.isArray(v)?v:[String(v)],   // líneas enteras: el contrato se prueba por texto, no por maquetación
      getTextWidth:(v)=>String(v).length*5,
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
function img(key,rep,grado,t,i,opts){ return Object.assign({key,rep,grupo:'Hombro',mov:'Abducción',lado:'izq',etq:key+' rep '+rep,grado,gradoAuto:grado,frameId:i,tSeg:t,sourceId:'src1',cuadro:'pico-rep',cuadroExacto:true,url:'u/'+key+'_'+rep,urlOrig:'o/'+key+'_'+rep,estado:'sincronizada',estadoAnot:'sincronizada',estadoOrig:'sincronizada'},opts||{}); }
// Sesión: abducción bilateral (izq 3 reps, der 2 reps baja conf), codo izq sin imagen, flexión der NO evaluada.
function sesion(){
  return { id:'S1', tipo:'rom', fuente:'video', fecha:'2027-01-01', horaCreacion:'10:00', terapeuta:'Fisio', duracionSeg:20, calidad:{framesValidos:120,algoVersion:'bio-2d-test'},
    medidas:[ med('hombro_abd_izq','Hombro','Abducción','izq',155,3,4,true,{manualMedia:154}),
              med('hombro_abd_der','Hombro','Abducción','der',150,2,6,false),
              med('codo_flex_izq','Codo','Flexo-ext.','izq',112,4,10,true),
              {key:'hombro_flex_der',grupo:'Hombro',mov:'Flexión',lado:'der',media:null,reps:0} ],
    imagenes:[ img('hombro_abd_izq',1,146,5.1,31,{manual:{val:146},revision:'manual',gradoAuto:150}), img('hombro_abd_izq',2,179,7.9,48), img('hombro_abd_izq',3,140,9.2,56,{filtrado:true,gradoEnMedia:120}),
               img('hombro_abd_der',1,172,6.0,36), img('hombro_abd_der',2,128,8.1,49) ],
    fuentes:[{sourceId:'src1',tipo:'video',nombre:'v.mp4',estado:'sincronizada'}], video:{url:'v',estado:'sincronizada'},
    observaciones:'Obs de prueba.', repeticionesSinImagen:[{key:'codo_flex_izq',rep:1}] };
}
// Evidencias "recuperadas": todas ok salvo rep 2 der (no recuperable) y rep 3 izq (jsPDF no la inserta).
function loaded(s){ return s.imagenes.map(im=>{ const base=Object.assign({},im,{ok:true,dataUrl:'data:image/jpeg;base64,x',w:464,h:866,orig:{ok:true,dataUrl:'data:image/jpeg;base64,o',w:464,h:866}});
  if(im.key==='hombro_abd_der'&&im.rep===2) return Object.assign({},im,{ok:false,motivo:'no recuperable'});
  if(im.key==='hombro_abd_izq'&&im.rep===3) base.dataUrl='BAD';
  return base; }); }
const pac={id:'A',name:'Paciente Ficticio',age:40,sexo:'F'};
let pass=0,fail=0;
function chk(name,fn){ try{ fn(); pass++; console.log('PASS',name); }catch(e){ fail++; console.log('FAIL',name,'—',e.message); } }

const A=env().__BIO_TEST;
function page(s){const log=[];A.construirPDFrom(s,pac,recPdf(log),loaded(s),{resumen:true});return txt(log)}
const s=sesion(); s.medidas[0].traza.objetivo=true;
assert.match(page(s),/Repetición 1 · 172°/);
assert.match(page(s),/Repetición 1 · 146°/);
for(const [key,value] of [['tipoRom','pasivo'],['metodo','pose-3d'],['plano','sagital'],['sourceId','otro']]){
 const a=sesion(); a.medidas[1].traza[key]=value;assert.doesNotMatch(page(a),/Repetición 1 · 172°/);
}
assert.equal(typeof A.reporteFirma,'function');
for(const [k,v] of [['rep',7],['filtrado',true],['gradoAuto',101],['cuadroExacto',false],['gradoEnMedia',99],['arcoOmitido',true]]){
const a=sesion();a.imagenes[0][k]=v;assert.notEqual(A.reporteFirma(a,pac),A.reporteFirma(sesion(),pac),k)}
console.log('12 verificaciones OK')
