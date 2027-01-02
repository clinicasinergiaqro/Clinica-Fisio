// O76 BLOQUE 9 — prototipo EXPERIMENTAL de marcadores físicos (color HSV). Pruebas puras (sin DOM/red):
// ImageData sintético con 3 marcadores, centroides, ángulo y robustez (oclusión, confusión, iluminación,
// escala). El módulo está DESACTIVADO por defecto (ENABLED=false) y NO se le atribuye precisión.
'use strict';
const path=require('node:path'),assert=require('node:assert/strict');
const M=require(path.join(__dirname,'..','biomecanica-v4','experimental','marcadores.js'));

// ImageData sintético (fondo gris para no activar ningún color).
function lienzo(W,H){ const d=new Uint8ClampedArray(W*H*4);
  for(let i=0;i<W*H;i++){ d[i*4]=130; d[i*4+1]=130; d[i*4+2]=130; d[i*4+3]=255; }
  return { width:W, height:H, data:d }; }
function blob(img,cx,cy,r,rgb){ const W=img.width,H=img.height,d=img.data;
  for(let y=Math.max(0,cy-r);y<=Math.min(H-1,cy+r);y++) for(let x=Math.max(0,cx-r);x<=Math.min(W-1,cx+r);x++)
    if((x-cx)*(x-cx)+(y-cy)*(y-cy)<=r*r){ const i=(y*W+x)*4; d[i]=rgb[0]; d[i+1]=rgb[1]; d[i+2]=rgb[2]; } }
const ROJO=[230,20,20], VERDE=[20,210,20], AZUL=[20,20,230], TENUE_ROJO=[120,15,15];
const specs={ A:{name:'A',hMin:350,hMax:10}, V:{name:'V',hMin:90,hMax:150}, C:{name:'C',hMin:210,hMax:270} };

let pass=0,fail=0;
function chk(n,f){ try{ f(); pass++; console.log('PASS',n); }catch(e){ fail++; console.log('FAIL',n,'—',e.message); } }

chk('módulo EXPERIMENTAL desactivado por defecto (ENABLED=false)',()=>{ assert.equal(M.ENABLED,false); });

chk('rgb2hsv / hueEn: clasifica rojo (env.), verde y azul; el rojo envuelve 350→10',()=>{
  assert.ok(M.hueEn(M.rgb2hsv(230,20,20).h,350,10),'rojo'); assert.ok(M.hueEn(M.rgb2hsv(20,210,20).h,90,150),'verde');
  assert.ok(M.hueEn(M.rgb2hsv(20,20,230).h,210,270),'azul'); assert.ok(!M.hueEn(M.rgb2hsv(20,210,20).h,210,270),'verde no es azul');
});

chk('3 marcadores → centroides y ángulo ~90° (A arriba, V vértice, C a la derecha)',()=>{
  const img=lienzo(400,400); blob(img,100,100,14,ROJO); blob(img,100,300,14,VERDE); blob(img,300,300,14,AZUL);
  const r=M.anguloDesdeMarcadores(img,specs);
  assert.ok(r.ok,'mide: '+(r.reason||''));
  assert.ok(Math.abs(r.V.x-100)<2 && Math.abs(r.V.y-300)<2,'centroide del vértice');
  assert.ok(Math.abs(r.interiorDeg-90)<2,'ángulo ~90°: '+r.interiorDeg.toFixed(2));
});

chk('oclusión: si falta un marcador → MARKER_LOST (no inventa número)',()=>{
  const img=lienzo(400,400); blob(img,100,100,14,ROJO); blob(img,100,300,14,VERDE);   // sin azul
  const r=M.anguloDesdeMarcadores(img,specs);
  assert.equal(r.ok,false); assert.equal(r.reason,'MARKER_LOST'); assert.ok(r.faltan.indexOf('C')>=0);
});

chk('confusión / degenerado: dos centroides demasiado juntos → no mide',()=>{
  const img=lienzo(400,400); blob(img,100,300,10,ROJO); blob(img,120,300,10,VERDE); blob(img,300,300,14,AZUL);
  const r=M.anguloDesdeMarcadores(img,specs,{minSegPx:60});   // separación real (~<60px) < umbral → degenerado
  assert.equal(r.ok,false); assert.equal(r.reason,'DEGENERATE');
});

chk('iluminación: un marcador más oscuro PERO mismo tono sigue detectándose (robustez HSV)',()=>{
  const img=lienzo(400,400); blob(img,100,100,14,TENUE_ROJO); blob(img,100,300,14,VERDE); blob(img,300,300,14,AZUL);
  const r=M.anguloDesdeMarcadores(img,specs);
  assert.ok(r.ok,'tono estable bajo iluminación baja: '+(r.reason||''));
});

chk('escala: blob por debajo del área mínima → MARKER_LOST (no ruido)',()=>{
  const img=lienzo(400,400); blob(img,100,100,2,ROJO); blob(img,100,300,14,VERDE); blob(img,300,300,14,AZUL);
  const r=M.anguloDesdeMarcadores(img,specs,{minAreaFrac:0.001});
  assert.equal(r.ok,false); assert.equal(r.reason,'MARKER_LOST');
});

chk('tracker temporal: marca perdido y recuperado al reaparecer',()=>{
  const t=M.crearTracker(specs);
  const conTodos=lienzo(400,400); blob(conTodos,100,100,14,ROJO); blob(conTodos,100,300,14,VERDE); blob(conTodos,300,300,14,AZUL);
  const sinA=lienzo(400,400); blob(sinA,100,300,14,VERDE); blob(sinA,300,300,14,AZUL);
  let s=t.paso(conTodos); assert.equal(s.A.found,true);
  s=t.paso(sinA); assert.equal(s.A.found,false); assert.equal(s.A.estado,'perdido'); assert.ok(s.A.ultimo,'conserva último conocido');
  s=t.paso(conTodos); assert.equal(s.A.estado,'recuperado');
});

chk('ArUco: sin detector → DETECTOR_REQUIRED; pose sin calibración → CALIBRATION_REQUIRED',()=>{
  assert.equal(M.detectAruco(lienzo(10,10),null).reason,'DETECTOR_REQUIRED');
  assert.equal(M.detectAruco(lienzo(10,10),()=>[],{pose:true}).reason,'CALIBRATION_REQUIRED');
  const ok=M.detectAruco(lienzo(10,10),()=>[{id:7}]); assert.ok(ok.ok && ok.markers.length===1 && ok.pose===false && ok.validado===false);
});

console.log('\nO76-B9 · marcadores (experimental): '+pass+' PASS / '+fail+' FAIL');
process.exit(fail?1:0);
