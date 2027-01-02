// O76 BLOQUE 4 (P0) — CONFIANZA REAL DE CADA MEDICIÓN: calidad de la evidencia del FOTOGRAMA elegido.
// Defecto que ChatGPT pidió probar (PR #750): _romConfiable(reps,muestras,visPct) usa la COBERTURA GLOBAL
// del video; una serie muy visible en conjunto puede reportar su número desde un pico con un punto
// NECESARIO ocluido y aun así salir confiable:true. El candidato evalúa EL fotograma del pico y SOLO puede
// BAJAR confiable (nunca re-habilitarla); si no hay landmarks del pico, NO decide ('no-determinada').
// Diferencial:
//   node pruebas/rev-o76-confianza-pico.test.cjs                                        (candidato: todo verde)
//   node pruebas/rev-o76-confianza-pico.test.cjs scratchpad/o76/medidor.base-b4.js       (base: [DIF] fallan)
// Sin red, sin pacientes, sin MediaPipe (ángulos y landmarks sintéticos).
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const MOD=process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(MOD,'utf8');

function env(){
  const el=(tag)=>({style:{},classList:{add(){},remove(){},toggle(){},contains:()=>false},appendChild(){},remove(){},addEventListener(){},querySelector:()=>null,dataset:{},getContext:()=>({}),toDataURL:()=>'data:,'});
  const cx={window:{},document:{getElementById:()=>null,createElement:el,head:{appendChild(){}},body:{appendChild(){}},querySelector:()=>null},navigator:{},console,
    setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:()=>{},confirm:()=>true,
    URL:{createObjectURL:()=>'blob:x',revokeObjectURL(){}}, Date, Math, JSON, Promise, Object, Array, Number, String, isFinite, Infinity, NaN };
  vm.createContext(cx); vm.runInContext(source,cx); return cx;
}
let pass=0,fail=0;
function chk(name,fn){ try{ fn(); pass++; console.log('PASS',name); }catch(e){ fail++; console.log('FAIL',name,'—',e.message); } }

const cx=env(), A=cx.window.__BIO_TEST||{};
const esBase=!(A.acumular&&A.finalizarMedidas&&typeof A.romEvidenciaPico!=='function');
// esBase: la base NO tiene romEvidenciaPico (helper nuevo del candidato).
const tieneB4=typeof A.romEvidenciaPico==='function' && typeof A.romConfClase==='function';

// Landmarks de flexión de codo IZQ (puntos necesarios 11,13,15). visMuñeca controla la visibilidad del
// punto distal (15) en CADA cuadro; el resto del cuerpo queda plenamente visible.
function lmCodoIzq(deg, visMuñeca){
  const lm=[]; for(let i=0;i<33;i++) lm.push({x:0.5,y:0.5,z:0,visibility:1});
  lm[11]={x:0.40,y:0.35,z:0,visibility:1}; lm[12]={x:0.60,y:0.35,z:0,visibility:1};
  lm[23]={x:0.42,y:0.75,z:0,visibility:1}; lm[24]={x:0.58,y:0.75,z:0,visibility:1};
  lm[13]={x:0.40,y:0.55,z:0,visibility:1};
  const r=0.18, a=(180-deg)*Math.PI/180;
  lm[15]={x:0.40+Math.sin(a)*r*0.6, y:0.55+Math.cos(a)*r, z:0, visibility:(visMuñeca==null?1:visMuñeca)};
  return lm;
}
// Corre 3 reps de flexión de codo izq a 12 fps; visMuñeca aplica a TODOS los cuadros (y por tanto al pico).
// Todas las muestras entran como ok:true → visPct alto, ≥12 muestras, ≥3 reps → _romConfiable = true.
function correr(A, visMuñeca, conLm){
  const acc=A.nuevoAcumulador(); let frame=0; const perfil=[];
  [120,105,130].forEach(pico=>{ for(let k=0;k<=24;k++) perfil.push(pico*Math.sin(Math.PI*k/24)); for(let g=0;g<12;g++) perfil.push(null); });
  perfil.forEach(v=>{ frame++; const t=frame/12;
    const lm=(conLm===false)?null:lmCodoIzq(v==null?0:v, visMuñeca);
    if(v==null){ A.acumular(acc,{codo_flex_izq:{ok:false}},{t,lm}); return; }
    A.acumular(acc,{codo_flex_izq:{ok:true,val:v}},{t,lm}); });
  return A.finalizarMedidas(acc).find(x=>x.key==='codo_flex_izq');
}

// 1) CONTROL: pico plenamente visible → _romConfiable true y se conserva (no baja).
chk('control: pico visible → confiable:true + visPct alto',()=>{
  const m=correr(A, 1, true);
  assert.ok(m && m.media!=null,'mide');
  assert.ok(m.reps>=3 && m.muestras>=12 && m.visPct>=25, 'serie que _romConfiable aprueba (reps '+m.reps+' muestras '+m.muestras+' visPct '+m.visPct+')');
  assert.equal(m.confiable, true, 'pico visible → confiable true');
});

// 2) [DIF] DEFECTO: la misma serie (alto visPct, ≥12 muestras, ≥3 reps) pero con el punto DISTAL (muñeca)
//    ocluido en el/los fotograma(s) del pico. La base la da por confiable; el candidato NO.
chk('[DIF] pico con punto necesario ocluido → candidato baja confiable; base la deja en true (defecto)',()=>{
  const m=correr(A, 0.1, true);   // muñeca (15) a 10% de visibilidad < VIS_MIN 0.5
  assert.ok(m && m.media!=null,'mide igual (el ángulo se calculó)');
  assert.ok(m.reps>=3 && m.muestras>=12 && m.visPct>=25, '_romConfiable la aprobaría por cobertura global');
  if(tieneB4){
    assert.equal(m.confiable, false, 'CANDIDATO: pico con punto ocluido → confiable:false');
    assert.equal(m.evidenciaPico, 'requiere-revision', 'estado requiere-revision');
    assert.ok(m.picoEvid && m.picoEvid.evaluable && m.picoEvid.visMin<=0.11, 'registra la visibilidad del pico: '+(m.picoEvid&&m.picoEvid.visMin));
  } else {
    // En la BASE no existe el gate: la medición sale confiable:true (el defecto).
    assert.equal(m.confiable, true, 'BASE: el defecto — confiable:true con el pico ocluido');
  }
});

// 3) no-determinada: hay media pero SIN landmarks del pico para juzgar el cuadro → no se baja confiable.
chk('sin landmarks del pico → no se decide (no-determinada), no baja confiable',()=>{
  const m=correr(A, 1, false);   // conLm:false → acc sin _fr con lm
  assert.ok(m && m.media!=null,'mide');
  if(tieneB4){
    assert.equal(m.evidenciaPico, 'no-determinada', 'no-determinada');
    assert.equal(m.confiable, true, 'la ausencia de evidencia del pico NO baja confiable');
    assert.ok(m.picoEvid && m.picoEvid.evaluable===false, 'picoEvid.evaluable=false');
  }
});

// 4) clasificador de 5 estados + SEPARACIÓN de la aceptación profesional de la confianza algorítmica.
if(tieneB4) chk('romConfClase: 5 estados y la aceptación del fisio es independiente del algoritmo',()=>{
  assert.equal(A.romConfClase(null), 'no-medible');
  assert.equal(A.romConfClase({media:null}), 'no-medible');
  assert.equal(A.romConfClase({media:90,evidenciaPico:'favorable',confiable:true}), 'favorable');
  assert.equal(A.romConfClase({media:90,evidenciaPico:'requiere-revision',confiable:false}), 'requiere-revision');
  assert.equal(A.romConfClase({media:90,evidenciaPico:'no-determinada',confiable:true}), 'no-determinada');
  // aceptación profesional: aunque el algoritmo la marcó requiere-revision, si el fisio la corrigió/aceptó
  // el estado CLÍNICO es 'revisado-manual' — registrado SEPARADO de la confianza algorítmica original.
  assert.equal(A.romConfClase({media:90,evidenciaPico:'requiere-revision',confiable:false,rev:{estado:'corregida',procedencia:'fisio'}}), 'revisado-manual');
  assert.equal(A.romConfClase({media:90,evidenciaPico:'favorable',confiable:true,rev:{estado:'aceptada',procedencia:'fisio-lote'}}), 'revisado-manual');
});

// 5) puntos necesarios por articulación (no se confunde extremidad).
if(tieneB4) chk('romPtsNecesarios: codo der usa 12/14/16, hombro incluye tronco, cuello usa nariz+hombros',()=>{
  const codoD=A.romPtsNecesarios({calc:'codo',pts:[12,14,16]});
  assert.deepEqual(codoD.pts,[12,14,16],'codo der');
  const hombroI=A.romPtsNecesarios({calc:'hombro',hombro:11,codo:13});
  assert.ok(hombroI.pts.indexOf(11)>=0 && hombroI.pts.indexOf(13)>=0 && hombroI.pts.indexOf(12)>=0 && hombroI.pts.indexOf(23)>=0,'hombro izq: hombro+codo+hombro opuesto+cadera');
  const cuello=A.romPtsNecesarios({calc:'cuello'});
  assert.equal(cuello.pts.length,3,'cuello: 3 puntos');
  [0,11,12].forEach(i=>assert.ok(cuello.pts.indexOf(i)>=0,'cuello incluye '+i));
});

console.log('\nO76-B4 · '+(tieneB4?'CANDIDATO':'BASE')+': '+pass+' PASS / '+fail+' FAIL');
process.exit(fail?1:0);
