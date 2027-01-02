// FASE 3.2 · #5 — Comparabilidad: reconocer las CONDICIONES que el módulo EMITE REALMENTE y exigir plano.
// ChatGPT reprodujo que _cmpExtraer solo aceptaba el literal 'confirmado' (de V4), pero la cámara/V3 emite
// 'confirmado-fisio' cuando el fisio confirma el tope → una medición de cámara confirmada por el fisio nunca
// se reconocía como "extremo confirmado". Además la AUSENCIA COMPLETA del plano no debe presentarse como
// equivalencia clínica confirmada cuando el protocolo lo requiere (la goniometría es un ángulo planar 2D).
// Contrato (más estricto, NO más permisivo): el Δ recibe color SOLO si AMBAS mediciones tienen tipo de ROM,
// extremo confirmado ('confirmado' o 'confirmado-fisio') y plano CONFIRMADO (la goniometría requiere plano).
// Diferencial base↔candidato: correr `node <este> <ruta-al-modulo>` contra el módulo BASE falla los casos
// marcados [DIF]; contra el candidato pasan todos.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const source=fs.readFileSync(process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');
const no=()=>{},win={};
const cx={window:win,document:{getElementById:()=>null,querySelector:()=>null,addEventListener:no,head:{appendChild:no},body:{appendChild:no}},navigator:{},console,setTimeout,clearTimeout,setInterval,clearInterval,requestAnimationFrame:no,cancelAnimationFrame:no};
vm.createContext(cx);
vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window._f32cmp={cmpExtraer:_cmpExtraer,cmpVeredicto:_cmpVeredicto};})();'),cx);
const T=win.__BIO_TEST, F=win._f32cmp;
let pass=0,fail=0;
const chk=(name,fn)=>{try{fn();pass++;console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,e.message)}};
const m=(grado,traza)=>({key:'cod_flex',grupo:'Codo',mov:'Flexión',lado:'der',grado:grado,lim:145,ref:150,normTxt:'0–145°',estadoAnatomico:'revisada-fisio',traza:traza||{}});
const s=(med)=>({tipo:'goniometria',calidad:{algoVersion:'misma'},medidas:[med]});
const cmp=(ta,tb,ga=90,gb=110)=>T.cmpTablaHTML(s(m(ga,ta)),s(m(gb,tb)));
const ver=(ta,tb,ga=90,gb=110)=>F.cmpVeredicto(F.cmpExtraer(s(m(ga,ta)))[0], F.cmpExtraer(s(m(gb,tb)))[0]);
const INDET=/Comparabilidad no determinada:/, BLOQ=/No directamente comparables/, COLOR=/cmp-up|cmp-dn/;

// ── [DIF] #5a — la cámara/V3 emite 'confirmado-fisio': con tipo de ROM y plano confirmado debe COLOREAR.
// (BASE: solo acepta 'confirmado' → extremoConfirmado=false → "no determinada", sin color.)
chk('[DIF] confirmado-fisio + tipoRom + plano confirmado → COLOR (reconocido como extremo confirmado)',()=>{
  const t={tipoRom:'activo',extremoRango:'confirmado-fisio',plano:'sagital-2d',planoConfirmado:true};
  const h=cmp(t,t);
  assert.match(h,COLOR); assert.doesNotMatch(h,INDET); assert.doesNotMatch(h,BLOQ);
});
// ── [DIF] #5a-extraer — registro REAL del módulo: la comparabilidad reconoce 'confirmado-fisio'.
chk('[DIF] _cmpExtraer: extremoConfirmado=true para confirmado-fisio (registro real de cámara)',()=>{
  const c=F.cmpExtraer(s(m(90,{tipoRom:'activo',extremoRango:'confirmado-fisio',plano:'sagital-2d',planoConfirmado:true})))[0].comparabilidad;
  assert.equal(c.extremoConfirmado,true);
  assert.equal(c.requierePlano,true);   // la goniometría siempre requiere plano
});
// ── [DIF] #5b — plano REQUERIDO: goniometría SIN plano (cámara que nunca confirma plano) NO colorea.
// (BASE: no marca la ausencia de plano → con tipoRom+extremo 'confirmado' colorea indebidamente.)
chk('[DIF] goniometría sin plano registrado → no determinada (el protocolo requiere plano), sin color',()=>{
  const t={tipoRom:'activo',extremoRango:'confirmado'};   // sin plano ni planoConfirmado
  const h=cmp(t,t);
  assert.match(h,INDET); assert.doesNotMatch(h,COLOR);
  assert.match(h,/plano no confirmado/);
});
// ── #5c — registro REAL de cámara (confirmado-fisio, SIN plano): honesto → no determinada (plano).
chk('registro real de cámara (confirmado-fisio, sin plano) → no determinada por plano',()=>{
  const t={tipoRom:'activo',extremoRango:'confirmado-fisio'};
  const h=cmp(t,t);
  assert.match(h,INDET); assert.doesNotMatch(h,COLOR);
});
// ── #5d — PDF (_cmpVeredicto): el MISMO contrato. confirmado-fisio + plano confirmado → cambio con dirección.
chk('[DIF] PDF: confirmado-fisio + plano confirmado → txt con (sube)/(baja)',()=>{
  const t={tipoRom:'activo',extremoRango:'confirmado-fisio',plano:'sagital-2d',planoConfirmado:true};
  const v=ver(t,t);
  assert.match(String(v.txt),/\(sube\)|\(baja\)/);
  assert.doesNotMatch(String(v.comp),/no determinada/i);
});
// ── control (pasa en base y candidato) — 'pico-dinamico' NO es extremo confirmado: no colorea aunque tenga plano.
chk('control: pico-dinamico (no confirmado) + plano confirmado → no determinada',()=>{
  const t={tipoRom:'activo',extremoRango:'pico-dinamico',plano:'sagital-2d',planoConfirmado:true};
  const h=cmp(t,t);
  assert.match(h,INDET); assert.doesNotMatch(h,COLOR);
});
// ── control — 'sin confirmar' sigue en BLOQUEO duro (prioridad), no "no determinada".
chk('control: extremo sin confirmar → bloqueo duro (prioridad)',()=>{
  const h=cmp({extremoRango:'sin confirmar',tipoRom:'activo',plano:'sagital-2d',planoConfirmado:true},
             {tipoRom:'activo',extremoRango:'confirmado',plano:'sagital-2d',planoConfirmado:true});
  assert.match(h,BLOQ); assert.doesNotMatch(h,COLOR);
});
// ── control — lectura íntegra del histórico: los grados SIEMPRE se muestran (aunque sea descriptivo).
chk('control: lectura preservada del histórico (grados visibles)',()=>{
  const h=cmp({},{},90,110);
  assert.match(h,/90°/); assert.match(h,/110°/); assert.match(h,INDET);
});

console.log('\nrev-f32-comparabilidad: '+pass+'/'+(pass+fail)+' ('+fail+' fallos)'+'  módulo='+(process.argv[2]||'candidato'));
process.exit(fail?1:0);
