// FASE 3 · P0#4 — Contrato de comparabilidad clínica (pantalla _cmpTablaHTML y PDF _cmpVeredicto).
// Reproduce los 3 defectos que ChatGPT confirmó en la base: 90° vs 110° aparecían comparables cuando
// (a) una tiene ROM activo y la otra tipo desconocido, (b) una tiene plano confirmado y la otra no,
// (c) ambas carecen de tipo de ROM. Ahora → "comparabilidad no determinada" (Δ descriptivo, sin color).
// NO relaja ninguna suite protegida: preserva el bloqueo duro y el par 100% legado.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const source=fs.readFileSync(process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');
const no=()=>{},win={};
const cx={window:win,document:{getElementById:()=>null,querySelector:()=>null,addEventListener:no,head:{appendChild:no},body:{appendChild:no}},navigator:{},console,setTimeout,clearTimeout,setInterval,clearInterval,requestAnimationFrame:no,cancelAnimationFrame:no};
vm.createContext(cx);
// Exposición SOLO para la prueba (no agrega exports de producción), igual que la suite protegida rev01.
vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window._f3={cmpVeredicto:_cmpVeredicto,cmpExtraer:_cmpExtraer};})();'),cx);
const T=win.__BIO_TEST, F=win._f3;
let pass=0,fail=0;
const chk=(name,fn)=>{try{fn();pass++;console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,e.message)}};
// medida base: Codo flexión der, grado dado, con la traza indicada.
const m=(grado,traza)=>({key:'cod_flex',grupo:'Codo',mov:'Flexión',lado:'der',grado:grado,lim:145,ref:150,normTxt:'0–145°',estadoAnatomico:'revisada-fisio',traza:traza||{}});
const s=(med)=>({tipo:'goniometria',calidad:{algoVersion:'misma'},medidas:[med]});
const cmp=(ta,tb,ga=90,gb=110)=>T.cmpTablaHTML(s(m(ga,ta)),s(m(gb,tb)));
// "Comparabilidad no determinada:" (C mayúscula + dos puntos) solo aparece en la CELDA, no en la leyenda del pie.
const INDET=/Comparabilidad no determinada:/, BLOQ=/No directamente comparables/, COLOR=/cmp-up|cmp-dn/;
// _cmpVeredicto es el motor del PDF; se prueba directo sobre las filas de _cmpExtraer.
const ver=(ta,tb,ga=90,gb=110)=>F.cmpVeredicto(F.cmpExtraer(s(m(ga,ta)))[0], F.cmpExtraer(s(m(gb,tb)))[0]);

// ── DEFECTO (a): ROM activo vs tipo de ROM desconocido (ambas modernas) → no determinada, sin color
chk('(a) ROM activo vs tipo desconocido → no determinada, sin color de mejoría',()=>{
  const h=cmp({tipoRom:'activo',extremoRango:'confirmado',plano:'sagital-2d',planoConfirmado:true},
              {extremoRango:'confirmado',plano:'sagital-2d',planoConfirmado:true});
  assert.match(h,INDET); assert.doesNotMatch(h,COLOR); assert.doesNotMatch(h,BLOQ);
});
// ── DEFECTO (b): plano confirmado en una y no en la otra → no determinada
chk('(b) plano confirmado asimétrico → no determinada',()=>{
  const h=cmp({tipoRom:'activo',extremoRango:'confirmado',plano:'sagital-2d',planoConfirmado:true},
              {tipoRom:'activo',extremoRango:'confirmado',plano:'sagital-2d',planoConfirmado:false});
  assert.match(h,INDET); assert.doesNotMatch(h,COLOR); assert.doesNotMatch(h,BLOQ);
});
// ── DEFECTO (c): ambas modernas SIN tipo de ROM → no determinada
chk('(c) ambas modernas sin tipo de ROM → no determinada',()=>{
  const h=cmp({extremoRango:'confirmado',plano:'sagital-2d',planoConfirmado:true},
              {extremoRango:'confirmado',plano:'sagital-2d',planoConfirmado:true});
  assert.match(h,INDET); assert.doesNotMatch(h,COLOR);
});
// ── El mismo contrato en el PDF (_cmpVeredicto): misma decisión que la pantalla
chk('(a) PDF _cmpVeredicto: ROM activo vs desconocido → no determinada, txt sin (sube)/(baja)',()=>{
  const v=ver({tipoRom:'activo',extremoRango:'confirmado',planoConfirmado:true},{extremoRango:'confirmado',planoConfirmado:true});
  assert.match(v.comp,/no determinada/i); assert.doesNotMatch(String(v.txt),/\(sube\)|\(baja\)/);
});
chk('(b) PDF _cmpVeredicto: plano asimétrico → no determinada',()=>{
  const v=ver({tipoRom:'activo',planoConfirmado:true,plano:'sagital-2d',extremoRango:'confirmado'},{tipoRom:'activo',planoConfirmado:false,extremoRango:'confirmado'});
  assert.match(v.comp,/no determinada/i); assert.doesNotMatch(String(v.txt),/\(sube\)|\(baja\)/);
});
chk('REG PDF _cmpVeredicto: mismo tipoRom+plano → "No comparable" NO; muestra (sube)',()=>{
  const v=ver({tipoRom:'activo',planoConfirmado:true,plano:'sagital-2d',extremoRango:'confirmado'},{tipoRom:'activo',planoConfirmado:true,plano:'sagital-2d',extremoRango:'confirmado'});
  assert.notEqual(v.txt,'No comparable'); assert.doesNotMatch(v.comp,/no determinada/i); assert.match(String(v.txt),/\(sube\)/);
});
chk('REG PDF _cmpVeredicto: tipoRom distinto → "No comparable"',()=>{
  const v=ver({tipoRom:'activo',extremoRango:'confirmado'},{tipoRom:'pasivo',extremoRango:'confirmado'});
  assert.equal(v.txt,'No comparable');
});
// ── REGRESIÓN 1: mismo tipo de ROM + plano confirmado en ambas → comparable (puede colorear)
chk('REG mismo tipoRom+plano → comparable (no determinada NO aplica)',()=>{
  const h=cmp({tipoRom:'activo',extremoRango:'confirmado',plano:'sagital-2d',planoConfirmado:true},
              {tipoRom:'activo',extremoRango:'confirmado',plano:'sagital-2d',planoConfirmado:true},90,110);
  assert.doesNotMatch(h,INDET); assert.doesNotMatch(h,BLOQ); assert.match(h,COLOR);
});
// ── REGRESIÓN 2: par 100% LEGADO (sin ningún metadato) conserva el contrato previo (NO no-determinada)
chk('REG par legado sin metadatos → NO se marca no determinada (lectura de expedientes antiguos)',()=>{
  const h=cmp({},{},90,110);
  assert.doesNotMatch(h,INDET); assert.doesNotMatch(h,BLOQ);
});
// ── REGRESIÓN 3: tipo de ROM DISTINTO (activo vs pasivo) sigue siendo BLOQUEO duro
chk('REG tipoRom activo vs pasivo → bloqueo duro',()=>{
  const h=cmp({tipoRom:'activo',extremoRango:'confirmado'},{tipoRom:'pasivo',extremoRango:'confirmado'});
  assert.match(h,BLOQ); assert.doesNotMatch(h,COLOR);
});
// ── REGRESIÓN 4: plano CONFIRMADO en ambas pero plano distinto → bloqueo duro
chk('REG planos confirmados distintos → bloqueo duro',()=>{
  const h=cmp({tipoRom:'activo',planoConfirmado:true,plano:'sagital-2d'},{tipoRom:'activo',planoConfirmado:true,plano:'frontal-2d'});
  assert.match(h,BLOQ);
});

console.log('\nF3-COMPARABILIDAD:',pass,'PASS /',fail,'FAIL');
process.exit(fail?1:0);
