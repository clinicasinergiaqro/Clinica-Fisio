'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const MOD=process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(MOD,'utf8');
function env(){
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){},dataset:{},querySelectorAll:()=>[]});
  const cx={window:{},document:{getElementById:el,createElement:el,head:{appendChild(){}},body:{appendChild(){}},querySelectorAll:()=>[]},navigator:{},console,
    setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:()=>{},confirm:()=>true,Image:function(){}};
  cx.window.addEventListener=()=>{}; cx.window.location={href:'http://localhost/'};
  vm.createContext(cx); vm.runInContext(source,cx); return cx;
}
const cx=env(), A=cx.window.__BIO_TEST;
const pac={id:'A',name:'Paciente Ficticio',age:40,sexo:'F'};
let pass=0,fail=0;
function chk(name,fn){ try{ fn(); pass++; console.log('PASS',name); }catch(e){ fail++; console.log('FAIL',name,'—',e.message); } }

// Recorder de canvas 2D: registra fillText (texto) y strokes/fills (trazo).
function ctxRec(){
  const out={text:[],strokes:0,fills:0,arcs:0};
  const h={measureText:t=>({width:String(t).length*4}),fillText:(t)=>out.text.push(String(t)),stroke:()=>out.strokes++,fill:()=>out.fills++,arc:()=>out.arcs++};
  out.ctx=new Proxy(h,{get:(o,k)=>k in o?o[k]:()=>{}});
  return out;
}
// Sesión gonio con una imagen; opts sobre la imagen.
function sesGonio(imOpts){
  var im=Object.assign({ key:'cod_flex_der', rep:null, grupo:'Codo', mov:'Flexión', lado:'der', etq:'Codo Flexión Der',
    grado:120, gradoAuto:120, frameId:42, tSeg:5.1, sourceId:'src1', cuadro:'pico', cuadroExacto:true,
    url:'u/cod', urlOrig:'o/cod', estado:'sincronizada', anotada:true,
    pxPts:{P:{x:230,y:540},V:{x:300,y:420},C:{x:350,y:330}}, dims:{w:464,h:832} }, imOpts||{});
  return { id:'S1', tipo:'gonio', fuente:'camara', fecha:'2027-01-01', horaCreacion:'10:00', terapeuta:'Fisio',
    medidas:[{ key:'cod_flex_der', grupo:'Codo', mov:'Flexión', lado:'der', grado:im.grado, gradoAuto:im.gradoAuto,
      traza:{ metodo:'pose-2d', plano:'sagital', tipoRom:'activo', fuente:'camara', sourceId:'src1', pxPts:im.pxPts, dims:im.dims } }],
    imagenes:[im], observaciones:'' };
}
// Renderiza la ficha con un recorder y devuelve {text, strokes, arcs}.
function ficha(s, idx, opts){
  const rec=ctxRec(); cx.document.createElement=()=>({getContext:()=>rec.ctx, width:0, height:0});
  A.fichaCanvas(s, s.imagenes[idx||0], {naturalHeight:832,naturalWidth:464}, Object.assign({p:pac},opts||{}));
  return { text:rec.text.join(' | '), strokes:rec.strokes, arcs:rec.arcs };
}

const o={fuenteOriginal:true};
function rom(){
 const s=sesGonio({rep:1,grado:90,pxPts:{P:{x:230,y:540},V:{x:230,y:420},C:{x:340,y:420}}});
 s.tipo='rom';s.medidas[0].media=90;return s;
}
chk('Puntos fuera de imagen',()=>assert.equal(A.anotProcedencia(sesGonio({pxPts:{P:{x:-1,y:2},V:{x:4,y:5},C:{x:7,y:8}}}).imagenes[0],true).verificable,false));
chk('Puntos no finitos',()=>{let s=rom();s.imagenes[0].pxPts.V.y=NaN;assert.match(ficha(s,0,o).text,/SIN ANOTACIÓN/);});
chk('Segmento degenerado',()=>{let s=rom();s.imagenes[0].pxPts.V=s.imagenes[0].pxPts.P;assert.match(ficha(s,0,o).text,/SIN ANOTACIÓN/);});
chk('Proporción alterada',()=>{let s=rom();s.imagenes[0].dims.w=832;assert.match(ficha(s,0,o).text,/SIN ANOTACIÓN/);});
chk('ROM 2D coherente reproduce arco y tres marcadores',()=>assert.equal(ficha(rom(),0,o).arcs,4));
chk('Proyección distinta evita arco',()=>{let s=rom();s.imagenes[0].grado=120;assert.equal(ficha(s,0,o).arcs,3)});
chk('Sin puntos manuales no se reutilizan automáticos',()=>{let s=rom();s.imagenes[0].manual={val:90};assert.match(ficha(s,0,o).text,/SIN ANOTACIÓN/);assert.match(ficha(s).text,/sin puntos manuales/)});
chk('Manual incompatible bloquea el redibujo',()=>{let s=rom(),im=s.imagenes[0];im.grado=100;im.manual={pxPts:im.pxPts,val:100};assert.match(ficha(s,0,o).text,/SIN ANOTACIÓN/)});
async function prueba(cambio){
 const s=rom(),pedidos=[];cx.currentPatient={id:'A',biomecanica:[s]};
 cx.Image=class{ set src(v){pedidos.push(v);if(cambio)cx.currentPatient={id:'B'};this.onerror()} };
 await cx.window.BIO_gonioFicha(s.id,0);
 return pedidos;
}
(async()=>{
 const estable=await prueba(false),cambio=await prueba(true);
 chk('URL anotada rota intenta el original',()=>assert.deepEqual(estable,['u/cod','o/cod']));
 chk('Cambio de expediente frena segunda petición',()=>assert.deepEqual(cambio,['u/cod']));
 console.log({pass,fail});process.exitCode=fail?1:0;
})().catch(e=>{console.error(e);process.exitCode=1});

function registro(estado,frameId){
 const {recPdf,txt}=require('./fixture.cjs');
 const s=rom(),im=s.imagenes[0],log=[];
 im.rev={estado:'corregida'};im.manual={val:90};
 s.revision={estado:'revisada',conteo:{},reps:[{key:im.key,rep:1,estado,frameId,procedencia:'fisio'}]};
 A.construirPDFrom(s,pac,recPdf(log),[],{anexo:true});
 return txt(log);
}
chk('E detecta discrepancia de revisión',()=>assert.match(registro('aceptada',42),/discrepantes/));
chk('E no enlaza otro cuadro',()=>assert.match(registro('corregida',41),/Cuadro por verificar/));
chk('E permite revisión coherente',()=>assert.doesNotMatch(registro('corregida',42),/discrepantes|Cuadro por verificar/));
