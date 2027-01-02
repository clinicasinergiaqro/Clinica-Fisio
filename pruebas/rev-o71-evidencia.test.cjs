// O71 §5 — EVIDENCIA FOTOGRÁFICA: procedencia del trazo (arco NUNCA desde el grado).
//   node pruebas/rev-o71-evidencia.test.cjs [ruta al módulo]
// Verifica: (a) _bioAnotProcedencia decide anotada/rerender/sin-trazo correctamente y con compat hacia atrás;
//           (b) _bioReTrazarPuntos dibuja sólo con puntos reales;
//           (c) la ficha D declara "SIN ANOTACIÓN VERIFICABLE" cuando no hay trazo ni puntos (no inventa arco),
//               re-dibuja de los puntos guardados cuando sólo hay original, y distingue el ÁNGULO AUTOMÁTICO del
//               cuadro del valor corregido a mano.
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

// ── _bioAnotProcedencia ──────────────────────────────────────────────────────
chk('Procedencia: anotada explícita (anotada:true + url) → verificable',()=>{
  var r=A.anotProcedencia({anotada:true,url:'x',pxPts:null}); assert.equal(r.modo,'anotada'); assert.equal(r.verificable,true);
});
chk('Procedencia: datos VIEJOS (url sin flag anotada) → anotada (compat, no sin-trazo)',()=>{
  var r=A.anotProcedencia({url:'x'}); assert.equal(r.modo,'anotada'); assert.equal(r.verificable,true);
});
chk('Procedencia: mostrando el ORIGINAL + puntos guardados → rerender',()=>{
  var r=A.anotProcedencia({url:'x',anotada:true,pxPts:{P:{x:1,y:1},V:{x:2,y:2},C:{x:3,y:3}},dims:{w:100,h:200}}, true);
  assert.equal(r.modo,'rerender'); assert.equal(r.verificable,true);
});
chk('Procedencia: ORIGINAL sin puntos → sin-trazo (no se reconstruye desde el grado)',()=>{
  var r=A.anotProcedencia({url:'x',grado:120}, true); assert.equal(r.modo,'sin-trazo'); assert.equal(r.verificable,false);
});
chk('Procedencia: recuperada sin anotada y sin puntos (anotada:false) → sin-trazo',()=>{
  var r=A.anotProcedencia({anotada:false,url:'x',grado:120}); assert.equal(r.modo,'sin-trazo'); assert.equal(r.verificable,false);
});
chk('Procedencia: puntos MANUALES habilitan rerender del original',()=>{
  var r=A.anotProcedencia({url:'x',manual:{pxPts:{P:{x:1,y:1},V:{x:2,y:2},C:{x:3,y:3}}},dims:{w:100,h:200}}, true);
  assert.equal(r.modo,'rerender');
});
chk('Procedencia: dims inválidas con puntos → sin-trazo (no se dibuja sin escala real)',()=>{
  var r=A.anotProcedencia({url:'x',pxPts:{P:{x:1,y:1},V:{x:2,y:2},C:{x:3,y:3}},dims:{w:0,h:0}}, true);
  assert.equal(r.modo,'sin-trazo');
});

// ── _bioReTrazarPuntos ───────────────────────────────────────────────────────
chk('Re-trazo: con 3 puntos reales dibuja segmentos y 3 marcadores',()=>{
  const rec=ctxRec();
  var ok=A.reTrazarPuntos(rec.ctx,{P:{x:10,y:20},V:{x:30,y:40},C:{x:50,y:10}},{w:100,h:100},{x:0,y:0,dw:200,dh:200});
  assert.equal(ok,true); assert.ok(rec.strokes>=1,'trazó segmentos'); assert.ok(rec.arcs>=3,'3 marcadores');
});
chk('Re-trazo: sin puntos → no dibuja (false)',()=>{
  const rec=ctxRec(); assert.equal(A.reTrazarPuntos(rec.ctx,{P:{x:1,y:1}},{w:100,h:100},{x:0,y:0,dw:10,dh:10}),false);
});

// ── Ficha D (render) ─────────────────────────────────────────────────────────
chk('Ficha D anotada: NO marca "sin anotación verificable"',()=>{
  var t=ficha(sesGonio({anotada:true})).text; assert.doesNotMatch(t,/SIN ANOTACIÓN VERIFICABLE/i);
});
chk('Ficha D original sin puntos: DECLARA "SIN ANOTACIÓN VERIFICABLE"',()=>{
  var s=sesGonio({anotada:false,pxPts:null,dims:null});
  var t=ficha(s,0,{fuenteOriginal:true}).text; assert.match(t,/SIN ANOTACIÓN VERIFICABLE/i);
});
chk('Ficha D original + puntos: re-dibuja y NO declara ausencia',()=>{
  var s=sesGonio({}); var r=ficha(s,0,{fuenteOriginal:true});
  assert.doesNotMatch(r.text,/SIN ANOTACIÓN VERIFICABLE/i);
  assert.match(r.text,/re-dibujado de los puntos guardados/i);
  assert.ok(r.strokes>=1 && r.arcs>=3,'dibujó el trazo re-derivado');
});
chk('Ficha D distingue ángulo AUTOMÁTICO del cuadro del corregido a mano',()=>{
  var s=sesGonio({manual:true,grado:118,gradoAuto:132});
  // wrap() puede partir la línea en varios fillText; verifica ambos valores presentes y distintos.
  var t=ficha(s).text; assert.match(t,/Automático del cuadro 132°/); assert.match(t,/corregido a mano 118°/);
});
chk('Ficha D sin corrección manual: no inventa línea automático/corregido',()=>{
  var t=ficha(sesGonio({manual:false,grado:120,gradoAuto:120})).text;
  assert.doesNotMatch(t,/corregido a mano/);
});
chk('Ficha D: el arco NO se reconstruye desde el grado cuando no hay puntos (sin strokes de re-trazo)',()=>{
  var s=sesGonio({anotada:false,pxPts:null,dims:null}); var r=ficha(s,0,{fuenteOriginal:true});
  // puede haber strokes de marco/reglas, pero NO el re-trazo de 3 marcadores anatómicos
  assert.ok(r.arcs<3,'no dibujó 3 marcadores anatómicos inventados');
});

console.log({pass,fail}); process.exitCode=fail?1:0;
