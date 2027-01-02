// O76 BLOQUE 3 — AUDITORÍA MATEMÁTICA: las TRANSFORMACIONES DE VISUALIZACIÓN no alteran la geometría clínica.
// Prueba con ángulos CONOCIDOS que aspecto, espejo (cámara frontal), rotación, escala (zoom), recorte
// (crop) y traslación dejan el ángulo clínico invariante — y que los puntos degenerados NO producen un
// número falso. Cubre el motor 2D de ROM de brazos (_ang2D, corrección de aspecto H1), el motor gráfico
// del goniómetro (_GX.geom, arco firmado) y el motor V4 (SINERGIA_CORE).
// Diferencial antes/después: incluye el caso "sin corrección de aspecto" (AR=1 en retrato) que SÍ deforma,
// demostrando que la corrección H1 es lo que hace invariante el ángulo.
// Sin red, sin pacientes, sin MediaPipe.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const MOD=process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(MOD,'utf8');
const V4=require(path.join(__dirname,'..','biomecanica-v4','geometry.js'));

function env(){
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){},contains:()=>false},appendChild(){},remove(){},addEventListener(){},querySelector:()=>null,dataset:{},getContext:()=>({}),toDataURL:()=>'data:,'});
  const cx={window:{},document:{getElementById:()=>null,createElement:el,head:{appendChild(){}},body:{appendChild(){}},querySelector:()=>null},navigator:{},console,
    setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:()=>{},confirm:()=>true,
    URL:{createObjectURL:()=>'blob:x',revokeObjectURL(){}}, Date, Math, JSON, Promise, Object, Array, Number, String, isFinite, Infinity, NaN };
  vm.createContext(cx); vm.runInContext(source,cx); return cx;
}
let pass=0,fail=0;
function chk(name,fn){ try{ fn(); pass++; console.log('PASS',name); }catch(e){ fail++; console.log('FAIL',name,'—',e.message); } }
const near=(a,b,eps)=>Math.abs(a-b)<=(eps==null?1e-6:eps);
// ángulo interior isótropo (px) de A-V-C, referencia de verdad
function interiorPx(A,V,C){ const v1x=A.x-V.x,v1y=A.y-V.y,v2x=C.x-V.x,v2y=C.y-V.y;
  let c=(v1x*v2x+v1y*v2y)/(Math.hypot(v1x,v1y)*Math.hypot(v2x,v2y)); c=Math.max(-1,Math.min(1,c));
  return Math.acos(c)*180/Math.PI; }
// transformaciones de puntos
const scale=(p,s)=>({x:p.x*s,y:p.y*s,visibility:p.visibility});
const trans=(p,tx,ty)=>({x:p.x+tx,y:p.y+ty,visibility:p.visibility});
const rot=(p,th)=>({x:p.x*Math.cos(th)-p.y*Math.sin(th), y:p.x*Math.sin(th)+p.y*Math.cos(th), visibility:p.visibility});
const mirX=(p)=>({x:-p.x,y:p.y,visibility:p.visibility});

const cx=env(), A=cx.window.__BIO_TEST||{}, GFX=cx.window.__BIO_GFX||{};

// ───────────────────── MOTOR 2D de ROM de brazos (_ang2D + corrección de aspecto H1) ─────────────────────
// Escena física (px isótropos): codo a 112.6° (no redondo, para cazar deformaciones). Punto distal en diagonal.
const Apx={x:300,y:200}, Vpx={x:300,y:600}, Cpx={x:620,y:760};
const truePx = interiorPx(Apx,Vpx,Cpx);

chk('_ang2D con corrección de aspecto: el ángulo clínico es INVARIANTE al shape del cuadro (cuadrado/retrato/paisaje)',()=>{
  [[900,900],[600,1200],[1200,600],[1080,1920]].forEach(([w,h])=>{
    const n=p=>({x:p.x/w,y:p.y/h});
    A.setAspect(w,h);
    const got=A.ang2D(n(Apx),n(Vpx),n(Cpx));
    assert.ok(near(got,truePx,1e-4), 'cuadro '+w+'x'+h+' → '+got.toFixed(4)+'° vs verdad '+truePx.toFixed(4)+'°');
  });
  A.setAspect(1,1);
});

chk('[DIF antes/después] SIN corrección de aspecto (AR=1) en retrato el ángulo SÍ se deforma (justifica H1)',()=>{
  const w=600,h=1200, n=p=>({x:p.x/w,y:p.y/h});
  A.setAspect(1,1);                                  // "antes": no corrige aspecto
  const malo=A.ang2D(n(Apx),n(Vpx),n(Cpx));
  assert.ok(Math.abs(malo-truePx)>3, 'sin corrección se desvía >3°: '+malo.toFixed(2)+'° vs '+truePx.toFixed(2)+'°');
  A.setAspect(w,h);                                  // "después": corrige
  const bueno=A.ang2D(n(Apx),n(Vpx),n(Cpx));
  assert.ok(near(bueno,truePx,1e-4), 'con corrección recupera la verdad');
  A.setAspect(1,1);
});

chk('_ang2D espejo (cámara frontal): el ángulo interior es invariante a voltear X',()=>{
  const w=1080,h=1920, n=p=>({x:p.x/w,y:p.y/h});
  A.setAspect(w,h);
  const base=A.ang2D(n(Apx),n(Vpx),n(Cpx));
  const flip=p=>({x:1-p.x,y:p.y});
  const esp=A.ang2D(flip(n(Apx)),flip(n(Vpx)),flip(n(Cpx)));
  assert.ok(near(base,esp,1e-6),'espejo X deja el ángulo: '+base.toFixed(4)+' vs '+esp.toFixed(4));
  A.setAspect(1,1);
});

chk('_ang2D / _seg2D degenerado: puntos casi encimados NO se usan como ángulo (guarda 0.03)',()=>{
  A.setAspect(1,1);
  assert.ok(A.seg2D({x:0.5,y:0.5},{x:0.505,y:0.505})<0.03, 'segmento corto detectado');
  assert.ok(A.seg2D({x:0.2,y:0.2},{x:0.6,y:0.6})>=0.03, 'segmento normal pasa');
});

// ───────────────────── MOTOR GRÁFICO del goniómetro (_GX.geom, arco firmado atan2) ─────────────────────
// Goniómetro: A=eje proximal, V=centro articular, C=eje distal; degrees=|sweep| (desviación de la recta).
const gA={x:400,y:150}, gV={x:400,y:550}, gC={x:690,y:720};
chk('_GX.geom invariante a ESCALA (zoom), TRASLACIÓN (pan) y ROTACIÓN; espejo conserva la magnitud',()=>{
  const g0=GFX.geom(gA,gV,gC,'straight'); assert.ok(g0.ok,'mide');
  const z=s=>GFX.geom(scale(gA,s),scale(gV,s),scale(gC,s),'straight');
  [0.37,1,2.5,8].forEach(s=>assert.ok(near(z(s).degrees,g0.degrees,1e-6),'zoom '+s+'×'));
  const t=GFX.geom(trans(gA,-377,912),trans(gV,-377,912),trans(gC,-377,912),'straight');
  assert.ok(near(t.degrees,g0.degrees,1e-6),'traslación');
  [0.3,1.2,-2.1].forEach(th=>{ const r=GFX.geom(rot(gA,th),rot(gV,th),rot(gC,th),'straight');
    assert.ok(near(r.degrees,g0.degrees,1e-6),'rotación '+th+' rad'); });
  const m=GFX.geom(mirX(gA),mirX(gV),mirX(gC),'straight');
  assert.ok(near(m.degrees,g0.degrees,1e-6),'espejo conserva |grados|');
  assert.ok(near(m.sweep,-g0.sweep,1e-6),'espejo invierte el signo del barrido (no la magnitud)');
});
chk('_GX.geom CROP = traslación + escala uniforme → mismo grado (recorte anatómico no cambia la clínica)',()=>{
  const g0=GFX.geom(gA,gV,gC,'straight');
  // recorte a una caja y reescalado al canvas: restar origen del crop y escalar por el zoom del canvas
  const ox=350,oy=120,s=1.8; const crop=p=>({x:(p.x-ox)*s,y:(p.y-oy)*s});
  const gc=GFX.geom(crop(gA),crop(gV),crop(gC),'straight');
  assert.ok(near(gc.degrees,g0.degrees,1e-6),'crop+zoom uniforme conserva grados');
});
chk('_GX.geom degenerado → ok:false (no inventa número)',()=>{
  assert.equal(GFX.geom(gA,gV,{x:400.5,y:550.5},'straight').ok,false,'distal encimado al vértice');
  assert.equal(GFX.geom({x:1,y:1},{x:1,y:1},{x:2,y:2},'straight').ok,false,'proximal nulo');
});
chk('convenciones: recta → 0° de barrido / 180° interior; 90° de flexión → 90° y 90°',()=>{
  const recta=GFX.geom({x:0,y:0},{x:0,y:100},{x:0,y:200},'straight');
  assert.ok(near(recta.degrees,0,1e-6) && near(recta.interiorDeg,180,1e-6),'recta');
  const noventa=GFX.geom({x:0,y:0},{x:0,y:100},{x:100,y:100},'straight');
  assert.ok(near(noventa.degrees,90,1e-6) && near(noventa.interiorDeg,90,1e-6),'90°');
});

// ───────────────────── MOTOR V4 (SINERGIA_CORE.angles) ─────────────────────
const vA={x:120,y:90}, vB={x:120,y:390}, vC={x:360,y:470};
chk('V4 angles invariante a escala/traslación/rotación; espejo conserva la magnitud',()=>{
  const r0=V4.angles({A:vA,B:vB,C:vC}); assert.ok(r0.ok,'mide');
  const e=(r)=>r.angle;
  assert.ok(near(e(V4.angles({A:scale(vA,3),B:scale(vB,3),C:scale(vC,3)})),e(r0),1e-6),'escala');
  assert.ok(near(e(V4.angles({A:trans(vA,55,-88),B:trans(vB,55,-88),C:trans(vC,55,-88)})),e(r0),1e-6),'traslación');
  assert.ok(near(e(V4.angles({A:rot(vA,0.8),B:rot(vB,0.8),C:rot(vC,0.8)})),e(r0),1e-6),'rotación');
  assert.ok(near(e(V4.angles({A:mirX(vA),B:mirX(vB),C:mirX(vC)})),e(r0),1e-6),'espejo magnitud');
});
chk('V4 angles degenerado → DEGENERATE_SEGMENT (no número)',()=>{
  const r=V4.angles({A:vA,B:vB,C:{x:120,y:390}});   // C coincide con B (segmento distal nulo)
  assert.equal(r.ok,false); assert.equal(r.reason,'DEGENERATE_SEGMENT');
});
chk('V4 proposeFromDetector rechaza cuadro de tamaño distinto a la imagen (no re-escala en silencio)',()=>{
  const pose=Array.from({length:33},()=>({x:0.5,y:0.5,visibility:1}));
  const r=V4.proposeFromDetector({pose33:pose,dims:{w:640,h:360}},{image:{width:1280,height:720},side:'der',movement:'elbow-flexion'});
  assert.equal(r.ok,false); assert.equal(r.reason,'FRAME_DIMENSION_MISMATCH');
});

console.log('\nO76-B3 · auditoría matemática: '+pass+' PASS / '+fail+' FAIL');
process.exit(fail?1:0);
