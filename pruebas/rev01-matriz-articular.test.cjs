// REV01 §7 — MATRIZ ARTICULAR de cierre sobre el motor REAL (calcularGonio del módulo):
// por articulación (cadera, rodilla, tobillo, codo) × AMBOS lados × caso correcto / limitación
// simulada / adversariales (oclusión, geometría degenerada, coordenadas inválidas) + techo
// fisiológico + corrección de aspecto 9:16; y muñeca fail-closed sin detector de mano.
// Sin navegador, sin datos reales. Hombro/cuello (ROM de brazos), sentadilla y marcha se
// cubren en sus propias suites (ver 06_EVIDENCIA_PRUEBAS).
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const source=fs.readFileSync(process.env.SINERGIA_JS||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');
const win={};
const cx={ window:win, navigator:{}, console, setTimeout, clearTimeout, setInterval, clearInterval,
  requestAnimationFrame:()=>{}, cancelAnimationFrame:()=>{},
  document:{ getElementById:()=>null, createElement:()=>({style:{},getContext:()=>null}), querySelector:()=>null,
    querySelectorAll:()=>[], addEventListener(){}, head:{appendChild(){}}, body:{appendChild(){}} },
  confirm:()=>false, currentPatient:null };
vm.createContext(cx); vm.runInContext(source,cx);
const T=win.__BIO_TEST, G=win.__BIO_GONIO;
let pass=0,fail=0;
const chk=(n,fn)=>{ try{ fn(); pass++; console.log('PASS',n); }catch(e){ fail++; console.log('FAIL',n,'—',e.message); } };

// Índices de MediaPipe Pose: der=pares, izq=impares.
const IDX={ der:{S:12,H:24,K:26,A:28,F:32,E:14,W:16}, izq:{S:11,H:23,K:25,A:27,F:31,E:13,W:15} };
function esqueleto(){ const L=[]; for(let i=0;i<33;i++) L.push({x:0.5,y:0.5,z:0,visibility:0.95}); return L; }
const dir=(phi)=>({ x:Math.sin(phi*Math.PI/180), y:-Math.cos(phi*Math.PI/180) });   // phi desde "arriba", horario
// Construye el miembro para un ángulo objetivo según la geometría EXACTA del motor
// (valor = 180 − ángulo interior; tobillo = |interior − 90|).
function lmPara(grupo, lado, objetivo, AR){
  AR=AR||1; const L=esqueleto(), I=IDX[lado];
  const X=(x0,dx)=>x0+dx/AR;
  const S={x:0.50,y:0.18}, H={x:0.50,y:0.46};   // tronco EXACTAMENTE vertical (la cadera mide contra el tronco)
  const put=(i,p)=>{ L[i]={x:p.x,y:p.y,z:0,visibility:0.97}; };
  put(I.S,S); put(I.H,H);
  if(grupo==='Codo'){
    const E={x:S.x,y:S.y+0.16};                       // brazo colgando: (E→S) = arriba
    const d=dir(180-objetivo);                        // interior en el codo = 180 − flexión
    const W={x:X(E.x,d.x*0.14), y:E.y+d.y*0.14};
    put(I.E,E); put(I.W,W);
  } else if(grupo==='Cadera'){
    const d=dir(180-objetivo);                        // interior en la cadera (tronco arriba) = 180 − flexión
    const K={x:X(H.x,d.x*0.20), y:H.y+d.y*0.20};
    put(I.K,K);
  } else if(grupo==='Rodilla'){
    const K={x:H.x,y:H.y+0.20};                       // muslo vertical: (K→H) = arriba
    const d=dir(180-objetivo);
    const A={x:X(K.x,d.x*0.20), y:K.y+d.y*0.20};
    put(I.K,K); put(I.A,A);
  } else if(grupo==='Tobillo'){
    const K={x:H.x,y:H.y+0.20}, A={x:K.x,y:K.y+0.20}; // pierna vertical: (A→K) = arriba
    const ia=(objetivo.mov==='Dorsiflexión') ? (90-objetivo.deg) : (90+objetivo.deg);
    const d=dir(ia);                                   // interior pierna–tobillo–pie
    const F={x:X(A.x,d.x*0.10), y:A.y+d.y*0.10};
    put(I.K,K); put(I.A,A); put(I.F,F);
  }
  return L;
}
const cerca=(v,obj,tol)=>Math.abs(v-obj)<=(tol||3);
const medidaDe=(e,lado,r)=>({ key:e.key, grupo:e.grupo, mov:e.mov, lado, grado:Math.round(r.val*10)/10,
  ref:e.ref, lim:e.lim, defic:!!e.defic, hiperext:!!e.hiperext, normTxt:e.normTxt,
  estadoAnatomico:'validada-auto', traza:{ extremoRango:'confirmado' } });
const catDe=(key)=>G.GONIO_CAT.find(e=>e.key===key);

T.setAspect && T.setAspect(1,1);   // _setAspect(w,h)
const CASOS=[
  { grupo:'Codo',    key:'cod_flex', mov:'Flexión',       ok:110, lim:70  },
  { grupo:'Cadera',  key:'cad_flex', mov:'Flexión',       ok:70,  lim:35  },
  { grupo:'Rodilla', key:'rod_flex', mov:'Flexión',       ok:90,  lim:55  },
  { grupo:'Tobillo', key:'tob_df',   mov:'Dorsiflexión',  ok:15,  lim:3   },
];
for(const C of CASOS){
  const e=catDe(C.key) || { key:C.key, grupo:C.grupo, mov:C.mov, ref:0, lim:0, normTxt:'' };
  for(const lado of ['der','izq']){
    const obj=(d)=> C.grupo==='Tobillo' ? {mov:C.mov, deg:d} : d;
    chk(`${C.grupo} ${C.mov} ${lado} · CORRECTO ~${C.ok}°`, ()=>{
      const r=G.calcularGonio(lmPara(C.grupo,lado,obj(C.ok)), C.grupo, C.mov, lado);
      assert.equal(r.ok,true); assert.ok(cerca(r.val,C.ok), 'val='+r.val);
    });
    chk(`${C.grupo} ${C.mov} ${lado} · LIMITACIÓN ~${C.lim}° → alerta clínica`, ()=>{
      const r=G.calcularGonio(lmPara(C.grupo,lado,obj(C.lim)), C.grupo, C.mov, lado);
      assert.equal(r.ok,true); assert.ok(cerca(r.val,C.lim), 'val='+r.val);
      if(e.lim){ assert.equal(G._gonioAlerta(medidaDe(e,lado,r)), true); }
    });
    chk(`${C.grupo} ${lado} · ADVERSARIAL oclusión (punto no visible) → no medible`, ()=>{
      const L=lmPara(C.grupo,lado,obj(C.ok)); const I=IDX[lado];
      const idx=(C.grupo==='Codo')?I.E:(C.grupo==='Tobillo')?I.F:I.K;
      L[idx]={...L[idx], visibility:0.05};
      const r=G.calcularGonio(L, C.grupo, C.mov, lado);
      assert.equal(r.ok,false); assert.equal(r.val,null);
    });
    chk(`${C.grupo} ${lado} · ADVERSARIAL degenerado (puntos encimados/escorzo) → no medible`, ()=>{
      const L=lmPara(C.grupo,lado,obj(C.ok)); const I=IDX[lado];
      const a=(C.grupo==='Codo')?I.S:(C.grupo==='Tobillo')?I.K:(C.grupo==='Cadera')?I.S:I.H;
      const b=(C.grupo==='Codo')?I.E:(C.grupo==='Tobillo')?I.A:(C.grupo==='Cadera')?I.H:I.K;
      L[a]={...L[b]};
      const r=G.calcularGonio(L, C.grupo, C.mov, lado);
      assert.equal(r.ok,false);
    });
    chk(`${C.grupo} ${lado} · ADVERSARIAL coordenadas inválidas (NaN) → no medible`, ()=>{
      const L=lmPara(C.grupo,lado,obj(C.ok)); const I=IDX[lado];
      const b=(C.grupo==='Codo')?I.W:(C.grupo==='Tobillo')?I.F:(C.grupo==='Cadera')?I.K:I.A;
      L[b]={x:NaN,y:NaN,z:0,visibility:0.97};
      const r=G.calcularGonio(L, C.grupo, C.mov, lado);
      assert.equal(r.ok,false);
    });
  }
}
// Techo fisiológico: un valor imposible queda BANDERADO (conserva el valor, nunca pasa limpio).
chk('Rodilla der · 174° → fueraTecho banderado (candado anti-escorzo)', ()=>{
  const r=G.calcularGonio(lmPara('Rodilla','der',174), 'Rodilla','Flexión','der');
  assert.ok(r.fueraTecho===true || r.ok===false, JSON.stringify(r));
});
// Corrección de aspecto (H1): el MISMO miembro construido para un lienzo 9:16 mide igual.
chk('Codo der · aspecto 9:16 compensado → mismo ángulo (H1)', ()=>{
  T.setAspect(9,16);   // lienzo 9:16 (w,h)
  const r=G.calcularGonio(lmPara('Codo','der',110, 9/16), 'Codo','Flexión','der');
  T.setAspect(1,1);
  assert.equal(r.ok,true); assert.ok(cerca(r.val,110,3), 'val='+r.val);
});
// Muñeca: SIN detector de mano NO hay número (fail-closed; el camino es Hands o la revisión V4).
for(const lado of ['der','izq']){
  chk(`Muñeca ${lado} · sin mano detectable → no medible (motivo honesto)`, ()=>{
    const L=lmPara('Codo',lado,110);   // antebrazo visible, mano sin Hands
    const r=G.calcularGonio(L,'Muñeca','Flexión',lado);
    assert.equal(r.ok,false); assert.ok(r.motivo==='mano'||r.motivo==='correspondencia', 'motivo='+r.motivo);
  });
}
console.log('REV01-MATRIZ:',pass,'PASS,',fail,'FAIL');
process.exitCode=fail?1:0;
