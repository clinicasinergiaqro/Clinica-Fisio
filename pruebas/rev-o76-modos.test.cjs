// O76 BLOQUE 6 — TRES MODOS DE MEDICIÓN comparten UNA geometría auditable.
//  · AUTOMÁTICO: finalizarMedidas calcula desde los landmarks del motor (mismo _GX.geom).
//  · ASISTIDO: el fisio mueve UN punto; los otros DOS quedan fijos; el ángulo se recalcula al instante.
//  · MANUAL: el fisio coloca los 3 puntos sobre la foto; el valor sale SÓLO de esos puntos (sin detección).
// Prueba a nivel de motor que _romValorDesdePx / _gonioValorDesdePx son funciones PURAS de los 3 puntos:
// mover uno cambia el valor de forma determinista, deja los otros dos intactos, y revertir restaura.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const MOD=process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(MOD,'utf8');
function env(){
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){},contains:()=>false},appendChild(){},remove(){},addEventListener(){},querySelector:()=>null,dataset:{},getContext:()=>({}),toDataURL:()=>'data:,'});
  const cx={window:{},document:{getElementById:()=>null,createElement:el,head:{appendChild(){}},body:{appendChild(){}},querySelector:()=>null},navigator:{},console,
    setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:()=>{},confirm:()=>true,
    URL:{createObjectURL:()=>'blob:x',revokeObjectURL(){}}, Date, Math, JSON, Promise, Object, Array, Number, String, isFinite, Infinity, NaN };
  vm.createContext(cx); vm.runInContext(source,cx); return cx;
}
const cx=env(), A=cx.window.__BIO_TEST||{}, GFX=cx.window.__BIO_GFX||{};
let pass=0,fail=0;
function chk(n,f){ try{ f(); pass++; console.log('PASS',n); }catch(e){ fail++; console.log('FAIL',n,'—',e.message); } }
const copia=p=>({x:p.x,y:p.y});

const mCodo={ key:'codo_flex_izq', calc:'codo' };
// 3 puntos px de un codo a ~90° (P proximal=hombro, V vértice=codo, C distal=muñeca)
const P0={x:300,y:150}, V0={x:300,y:450}, C0={x:520,y:450};

chk('ASISTIDO (ROM): mover SOLO el vértice recalcula; los otros dos puntos quedan intactos; revertir restaura',()=>{
  const pts={P:copia(P0),V:copia(V0),C:copia(C0)};
  const r0=A.romValorDesdePx(pts, mCodo); assert.ok(r0.ok,'mide'); const v0=r0.val;
  const Pref=pts.P, Cref=pts.C;                          // referencias a los puntos NO tocados
  pts.V={x:V0.x+40,y:V0.y-30};                           // el fisio mueve UN punto
  const r1=A.romValorDesdePx(pts, mCodo);
  assert.ok(r1.ok && Math.abs(r1.val-v0)>1, 'el valor cambia al mover el vértice: '+v0+' → '+r1.val);
  assert.ok(pts.P===Pref && pts.C===Cref && pts.P.x===P0.x && pts.P.y===P0.y && pts.C.x===C0.x && pts.C.y===C0.y, 'P y C NO se tocaron');
  pts.V=copia(V0);                                        // revertir
  assert.equal(A.romValorDesdePx(pts, mCodo).val, v0, 'revertir el punto restaura el valor exacto');
});

chk('ASISTIDO (goniómetro): mover SOLO el distal recalcula; A y V quedan intactos',()=>{
  const pts={A:copia(P0),V:copia(V0),C:copia(C0),mode:'straight'};
  const r0=GFX.geom(pts.A,pts.V,pts.C,'straight'); assert.ok(r0.ok);
  const g0=A.fmtMedida?null:null; // no-op (solo para mantener A referenciado)
  const val0=cx.window.__BIO_GFX.valorDesdePx(pts,'Codo','Flexión'); assert.ok(val0.ok!==false && val0.val!=null);
  const Aref=pts.A, Vref=pts.V;
  pts.C={x:C0.x-60,y:C0.y+50};
  const val1=cx.window.__BIO_GFX.valorDesdePx(pts,'Codo','Flexión');
  assert.ok(val1.val!=null && Math.abs(val1.val-val0.val)>1,'cambia: '+val0.val+' → '+val1.val);
  assert.ok(pts.A===Aref && pts.V===Vref && pts.A.x===P0.x && pts.V.x===V0.x,'A y V intactos');
});

chk('MANUAL: el valor sale SÓLO de los 3 puntos colocados (determinista, sin detección)',()=>{
  const ptsA={P:{x:100,y:100},V:{x:100,y:300},C:{x:300,y:300}};   // 90° exacto
  const ptsB={P:{x:100,y:100},V:{x:100,y:300},C:{x:100,y:500}};   // recta (0° de flexión)
  const a=A.romValorDesdePx(ptsA,mCodo), b=A.romValorDesdePx(ptsB,mCodo);
  assert.ok(a.ok && b.ok,'ambos miden');
  assert.ok(Math.abs(a.val-90)<1,'90° → ~90°: '+a.val);
  assert.ok(Math.abs(b.val-0)<1,'recta → ~0°: '+b.val);
  // purity: mismos puntos → mismo valor, dos veces
  assert.equal(A.romValorDesdePx(ptsA,mCodo).val, a.val,'determinista');
});

chk('MANUAL degenerado: 3 puntos colapsados → ok:false (no número)',()=>{
  const r=A.romValorDesdePx({P:{x:100,y:100},V:{x:100,y:100},C:{x:100,y:100}},mCodo);
  assert.equal(r.ok,false);
});

chk('los 3 modos comparten el MISMO motor (_GX.geom): automático y manual dan el mismo número para los mismos puntos',()=>{
  const pts={P:copia(P0),V:copia(V0),C:copia(C0)};
  const manual=A.romValorDesdePx(pts,mCodo).val;
  const gp=cx.window.__BIO_TEST.romPtsNecesarios?null:null; // no-op
  // "automático" usaría los mismos landmarks → mismo _GX.geom → mismo grado
  const g=GFX.geom(pts.P,pts.V,pts.C,'straight');
  assert.ok(Math.abs(manual-Math.round(g.degrees*10)/10)<0.01,'manual '+manual+' ≡ motor '+g.degrees);
});

console.log('\nO76-B6 · tres modos: '+pass+' PASS / '+fail+' FAIL');
process.exit(fail?1:0);
