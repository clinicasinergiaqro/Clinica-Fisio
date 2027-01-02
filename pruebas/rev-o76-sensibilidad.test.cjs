// O76 BLOQUE 14 — SENSIBILIDAD GEOMÉTRICA: desplaza CADA referencia 1% del ancho de la imagen recortada
// en 360 direcciones y reporta la variación del ángulo por ARTICULACIÓN y MÉTODO (motor). Reproducible y
// determinista. Emite la matriz a scratchpad/o76/sensibilidad.json (entregable 05_MATRIZ_EXACTITUD).
// No es una prueba de defecto: cuantifica cuánto cambia el número clínico ante un error de 1% en un punto,
// y verifica hechos geométricos (el vértice es el punto más sensible; el segmento corto de la muñeca es más
// sensible que el codo). NO inventa precisión clínica (eso exige validación física, ver B8/protocolo).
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
const cx=env(), GFX=cx.window.__BIO_GFX||{};
const W=1000, STEP=W*0.01;   // 1% del ancho de la imagen recortada = 10 px
const N=360;

// Configuraciones representativas (px en cuadro 1000×1000). A=proximal, V=centro articular, C=distal.
const CFG=[
  { joint:'Codo (flexión)',        A:{x:300,y:200}, V:{x:300,y:600}, C:{x:620,y:760} },
  { joint:'Rodilla (flexión)',     A:{x:500,y:200}, V:{x:500,y:600}, C:{x:600,y:980} },
  { joint:'Hombro (abducción)',    A:{x:300,y:400}, V:{x:300,y:700}, C:{x:600,y:700} },
  { joint:'Muñeca (flex, seg.corto)', A:{x:300,y:300}, V:{x:300,y:560}, C:{x:372,y:632} },
  { joint:'Tobillo (modo ankle)',  A:{x:500,y:300}, V:{x:500,y:600}, C:{x:660,y:612}, mode:'ankle' },
];
// Dos "métodos"/motores sobre los MISMOS puntos (auto/asistido/manual comparten motor):
//   gonio = _GX.geom (goniómetro/manual V3) ; v4 = SINERGIA_CORE.angles (motor V4).
function degGonio(A,V,C,mode){ const g=GFX.geom(A,V,C,mode||'straight'); return g.ok?g.degrees:null; }
function degV4(A,V,C){ const r=V4.angles({A:A,B:V,C:C}); return r.ok?r.angle:null; }

function sensar(cfg, deg){
  const base={A:cfg.A,V:cfg.V,C:cfg.C};
  const d0=deg(base.A,base.V,base.C,cfg.mode);
  const out={};
  ['A','V','C'].forEach(k=>{
    let mx=0, sum=0, n=0;
    for(let i=0;i<N;i++){ const th=i*Math.PI/180;
      const p={x:base[k].x+Math.cos(th)*STEP, y:base[k].y+Math.sin(th)*STEP};
      const pts={A:base.A,V:base.V,C:base.C}; pts[k]=p;
      const d=deg(pts.A,pts.V,pts.C,cfg.mode);
      if(d==null) continue;
      const dd=Math.abs(d-d0); if(dd>mx) mx=dd; sum+=dd; n++;
    }
    out[k]={ maxDeg:Math.round(mx*100)/100, meanDeg:Math.round(sum/Math.max(1,n)*100)/100 };
  });
  return { angulo0:Math.round(d0*100)/100, porPunto:out, maxPunto:Math.round(Math.max(out.A.maxDeg,out.V.maxDeg,out.C.maxDeg)*100)/100 };
}

const matriz={ descripcion:'Variación del ángulo (°) al desplazar 1% del ancho (='+STEP+'px en 1000) cada punto en 360 direcciones', paso_px:STEP, direcciones:N, articulaciones:[] };
let pass=0, fail=0;
function chk(n,f){ try{ f(); pass++; console.log('PASS',n); }catch(e){ fail++; console.log('FAIL',n,'—',e.message); } }

CFG.forEach(cfg=>{
  const gonio=sensar(cfg, degGonio), v4=sensar(cfg, degV4);
  matriz.articulaciones.push({ articulacion:cfg.joint, modo:cfg.mode||'straight', gonio, v4 });
  console.log('• '+cfg.joint+' (gonio '+gonio.angulo0+'°): maxΔ A='+gonio.porPunto.A.maxDeg+' V='+gonio.porPunto.V.maxDeg+' C='+gonio.porPunto.C.maxDeg);
});

chk('la matriz cubre las 5 articulaciones con los 2 motores y valores finitos',()=>{
  assert.equal(matriz.articulaciones.length,5);
  matriz.articulaciones.forEach(a=>{ ['gonio','v4'].forEach(m=>{ ['A','V','C'].forEach(k=>{
    assert.ok(Number.isFinite(a[m].porPunto[k].maxDeg) && Number.isFinite(a[m].porPunto[k].meanDeg), a.articulacion+' '+m+' '+k); }); }); });
});
chk('el VÉRTICE (centro articular) es el punto más sensible en cada articulación (mueve ambos segmentos)',()=>{
  matriz.articulaciones.forEach(a=>{ const p=a.gonio.porPunto;
    assert.ok(p.V.maxDeg>=p.A.maxDeg-0.01 && p.V.maxDeg>=p.C.maxDeg-0.01, a.articulacion+' vértice V='+p.V.maxDeg+' A='+p.A.maxDeg+' C='+p.C.maxDeg); });
});
chk('el segmento CORTO de la muñeca la hace más sensible a 1% que el codo (justifica el aviso de segmento corto)',()=>{
  const mun=matriz.articulaciones.find(a=>a.articulacion.indexOf('Muñeca')>=0).gonio.maxPunto;
  const codo=matriz.articulaciones.find(a=>a.articulacion.indexOf('Codo')>=0).gonio.maxPunto;
  assert.ok(mun>codo, 'muñeca '+mun+'° > codo '+codo+'°');
});
chk('ambos motores dan sensibilidad equivalente sobre los mismos puntos (±0.5°)',()=>{
  matriz.articulaciones.forEach(a=>{ ['A','V','C'].forEach(k=>{
    assert.ok(Math.abs(a.gonio.porPunto[k].maxDeg-a.v4.porPunto[k].maxDeg)<0.5, a.articulacion+' '+k+' gonio '+a.gonio.porPunto[k].maxDeg+' vs v4 '+a.v4.porPunto[k].maxDeg); }); });
});

try{ const out=path.join(__dirname,'..','..','..','scratchpad','o76'); } catch(_){}
try{ fs.mkdirSync('/tmp/claude-0/s/480962425837/scratchpad/o76',{recursive:true});
     fs.writeFileSync('/tmp/claude-0/s/480962425837/scratchpad/o76/sensibilidad.json', JSON.stringify(matriz,null,2)); }catch(_e){}

console.log('\nO76-B14 · sensibilidad: '+pass+' PASS / '+fail+' FAIL');
process.exit(fail?1:0);
