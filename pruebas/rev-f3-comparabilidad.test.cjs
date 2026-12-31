// FASE 3 / 3.1 · P0#5 — Contrato de comparabilidad clínica (pantalla _cmpTablaHTML y PDF _cmpVeredicto).
// FASE 3.1: ChatGPT reprodujo que 90° vs 110° seguían apareciendo EQUIVALENTES y con color cuando faltan
// datos indispensables de forma SIMÉTRICA. Contrato endurecido (más estricto, NO más permisivo): un Δ recibe
// color (verde/rojo) SOLO si AMBAS mediciones tienen tipo de ROM (activo/pasivo), extremo de ROM confirmado y
// plano confirmado si quedó registrado. Si falta en una o en ambas (incl. legado sin metadatos) → "no determinada"
// (Δ descriptivo gris). Se mantiene la LECTURA del histórico (los grados y el Δ se muestran). El bloqueo duro
// (protocolo/tipoRom/fuente/plano DISTINTOS, extremo 'sin confirmar', revisión) tiene prioridad. Pantalla ≡ PDF.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const source=fs.readFileSync(process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');
const no=()=>{},win={};
const cx={window:win,document:{getElementById:()=>null,querySelector:()=>null,addEventListener:no,head:{appendChild:no},body:{appendChild:no}},navigator:{},console,setTimeout,clearTimeout,setInterval,clearInterval,requestAnimationFrame:no,cancelAnimationFrame:no};
vm.createContext(cx);
vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window._f3={cmpVeredicto:_cmpVeredicto,cmpExtraer:_cmpExtraer};})();'),cx);
const T=win.__BIO_TEST, F=win._f3;
let pass=0,fail=0;
const chk=(name,fn)=>{try{fn();pass++;console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,e.message)}};
const m=(grado,traza)=>({key:'cod_flex',grupo:'Codo',mov:'Flexión',lado:'der',grado:grado,lim:145,ref:150,normTxt:'0–145°',estadoAnatomico:'revisada-fisio',traza:traza||{}});
const s=(med)=>({tipo:'goniometria',calidad:{algoVersion:'misma'},medidas:[med]});
const cmp=(ta,tb,ga=90,gb=110)=>T.cmpTablaHTML(s(m(ga,ta)),s(m(gb,tb)));
const INDET=/Comparabilidad no determinada:/, BLOQ=/No directamente comparables/, COLOR=/cmp-up|cmp-dn/;
const ver=(ta,tb,ga=90,gb=110)=>F.cmpVeredicto(F.cmpExtraer(s(m(ga,ta)))[0], F.cmpExtraer(s(m(gb,tb)))[0]);
// una medición PLENAMENTE documentada: tipoRom + extremo confirmado + plano confirmado
const DOC=(t)=>Object.assign({tipoRom:'activo',extremoRango:'confirmado',plano:'sagital-2d',planoConfirmado:true},t||{});

// ── DEFECTO (a): ROM activo vs tipo de ROM desconocido (ambas modernas) → no determinada, sin color
chk('(a) ROM activo vs tipo desconocido → no determinada, sin color de mejoría',()=>{
  const h=cmp(DOC(), DOC({tipoRom:undefined}));
  assert.match(h,INDET); assert.doesNotMatch(h,COLOR); assert.doesNotMatch(h,BLOQ);
});
// ── DEFECTO (b): plano confirmado en una y no en la otra → no determinada
chk('(b) plano confirmado asimétrico → no determinada',()=>{
  const h=cmp(DOC(), DOC({planoConfirmado:false}));
  assert.match(h,INDET); assert.doesNotMatch(h,COLOR); assert.doesNotMatch(h,BLOQ);
});
// ── DEFECTO (c): ambas modernas SIN tipo de ROM → no determinada
chk('(c) ambas modernas sin tipo de ROM → no determinada, con color NO',()=>{
  const h=cmp(DOC({tipoRom:undefined}), DOC({tipoRom:undefined}));
  assert.match(h,INDET); assert.doesNotMatch(h,COLOR);
});
// ── F3.1 DEFECTO #1: AMBAS con el plano registrado SIN confirmar (simétrico) → no determinada
chk('(F3.1-1) ambas plano registrado sin confirmar → no determinada, sin color',()=>{
  const h=cmp(DOC({planoConfirmado:false}), DOC({planoConfirmado:false}));
  assert.match(h,INDET); assert.doesNotMatch(h,COLOR); assert.doesNotMatch(h,BLOQ);
});
// ── F3.1 DEFECTO #2: AMBAS sin el extremo de ROM confirmado (ausente, no 'sin confirmar') → no determinada
chk('(F3.1-2) ambas sin extremo confirmado (ausente) → no determinada, sin color',()=>{
  const h=cmp(DOC({extremoRango:undefined}), DOC({extremoRango:undefined}));
  assert.match(h,INDET); assert.doesNotMatch(h,COLOR); assert.doesNotMatch(h,BLOQ);
});
// ── F3.1 DEFECTO #3: AMBAS legadas sin metadatos → se LEEN los grados, pero Δ descriptivo (no determinada), sin color/bloqueo
chk('(F3.1-3) par 100% legado sin metadatos → lectura preservada + no determinada (sin color, sin bloqueo)',()=>{
  const h=cmp({},{},90,110);
  assert.match(h,/90°/); assert.match(h,/110°/);     // lectura íntegra del histórico
  assert.match(h,INDET); assert.doesNotMatch(h,COLOR); assert.doesNotMatch(h,BLOQ);
});
// ── El mismo contrato en el PDF (_cmpVeredicto)
chk('(a) PDF: ROM activo vs desconocido → no determinada, txt sin (sube)/(baja)',()=>{
  const v=ver(DOC(),DOC({tipoRom:undefined}));
  assert.match(v.comp,/no determinada/i); assert.doesNotMatch(String(v.txt),/\(sube\)|\(baja\)/);
});
chk('(F3.1-1) PDF: ambas plano sin confirmar → no determinada',()=>{
  const v=ver(DOC({planoConfirmado:false}),DOC({planoConfirmado:false}));
  assert.match(v.comp,/no determinada/i); assert.doesNotMatch(String(v.txt),/\(sube\)|\(baja\)/);
});
chk('(F3.1-3) PDF: par legado → no determinada (no afirma mejoría)',()=>{
  const v=ver({},{});
  assert.match(v.comp,/no determinada/i); assert.doesNotMatch(String(v.txt),/\(sube\)|\(baja\)/);
});
// ── REGRESIÓN 1: AMBAS plenamente documentadas e iguales → comparable (puede colorear), pantalla y PDF
chk('REG ambas documentadas (tipoRom+extremo+plano) → comparable con color',()=>{
  const h=cmp(DOC(), DOC(), 90, 110);
  assert.doesNotMatch(h,INDET); assert.doesNotMatch(h,BLOQ); assert.match(h,COLOR);
});
chk('REG PDF ambas documentadas → (sube), NO "No comparable", NO no determinada',()=>{
  const v=ver(DOC(),DOC());
  assert.notEqual(v.txt,'No comparable'); assert.doesNotMatch(v.comp,/no determinada/i); assert.match(String(v.txt),/\(sube\)/);
});
// ── REGRESIÓN 2: tipo de ROM DISTINTO (activo vs pasivo) sigue siendo BLOQUEO duro (no solo descriptivo)
chk('REG tipoRom activo vs pasivo → bloqueo duro',()=>{
  const h=cmp(DOC(), DOC({tipoRom:'pasivo'}));
  assert.match(h,BLOQ); assert.doesNotMatch(h,COLOR);
});
// ── REGRESIÓN 3: plano CONFIRMADO en ambas pero plano distinto → bloqueo duro
chk('REG planos confirmados distintos → bloqueo duro',()=>{
  const h=cmp(DOC(), DOC({plano:'frontal-2d'}));
  assert.match(h,BLOQ);
});
// ── REGRESIÓN 4: extremo 'sin confirmar' en una → bloqueo duro (prioridad sobre "no determinada")
chk('REG extremo "sin confirmar" en una → bloqueo duro (no solo descriptivo)',()=>{
  const h=cmp(DOC({extremoRango:'sin confirmar'}), DOC());
  assert.match(h,BLOQ); assert.doesNotMatch(h,COLOR);
});

console.log('\nF3-COMPARABILIDAD:',pass,'PASS /',fail,'FAIL');
process.exit(fail?1:0);
