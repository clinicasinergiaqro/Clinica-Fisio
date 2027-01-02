// FASE 4.1 BLOQUE 1 — honestidad clínica: TRI-ESTADO de confianza del ROM de brazos
// (BIO_construirPDF en PDF + _fmtMedida en pantalla), al nivel del goniómetro.
// CONTRATO (más estricto que el commit 50abcbf, que era BOOLEANO undefined→verde):
//   confiable===false   → gris, "baja conf." (baja confianza)
//   confiable ausente    → gris, "conf. no det." (confianza NO determinada; ANTES salía en verde)
//   confiable===true     → verde (confianza FAVORABLE del algoritmo, sin afirmar precisión validada)
// + ni la nota del PDF ni el resumen conservan márgenes ±5°/±10° como precisión validada; no infiere
//   normalidad ni mejoría. Es PRESENTACIÓN: los datos históricos se conservan íntegros.
// Diferencial base↔candidato (ambas bases verdean lo que el candidato agrisa):
//   node pruebas/rev-f41-rompdf-honesto.test.cjs                                     (candidato: todo verde)
//   node pruebas/rev-f41-rompdf-honesto.test.cjs scratchpad/f32/medidor.BASE.js      (base pre-P0 22b1c674: [DIF] fallan)
//   node pruebas/rev-f41-rompdf-honesto.test.cjs scratchpad/f41/medidor.50abcbf.js   (base BOOLEANA: [DIF nd] falla)
// Sin red ni pacientes reales. No toca suites protegidas.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const MOD=process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(MOD,'utf8');
function env(){
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){}});
  const cx={window:{},document:{getElementById:el,createElement:el,head:{appendChild(){}},body:{appendChild(){}}},navigator:{},console,
    setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:()=>{},confirm:()=>true};
  vm.createContext(cx); vm.runInContext(source,cx);
  return cx.window;
}
// Stub jsPDF que graba la SECUENCIA de operaciones (color + texto) para correlacionar color→valor.
function recPdf(log){
  return function(){
    return new Proxy({
      internal:{pageSize:{getWidth:()=>612,getHeight:()=>792}},
      setTextColor:(r,g,b)=>log.push({op:'color',rgb:[r,g,b]}),
      text:(v)=>log.push({op:'text',s:Array.isArray(v)?v.join(' '):String(v)}),
      splitTextToSize:(v)=>Array.isArray(v)?v:[String(v)],
      setProperties:()=>{}, addPage:()=>{}
    },{get:(o,k)=>k in o?o[k]:(()=>{})});
  };
}
function joined(log){ return log.filter(e=>e.op==='text').map(e=>e.s).join('\n'); }
function colorBefore(log, textStr){
  for(let i=0;i<log.length;i++){
    if(log[i].op==='text' && log[i].s===textStr){
      for(let j=i-1;j>=0;j--) if(log[j].op==='color') return log[j].rgb;
    }
  }
  return null;
}
const VERDE=[46,125,82], GRIS=[120,128,148];
function med(key,grupo,mov,media,mejor,reps,de,confiable){
  return {key,grupo,mov,media,mejor,reps,de,rango:media,min:media,max:media,confiable};
}
// Sesión con una medida FIABLE (hombro flexión izq, 120°) y una NO fiable (hombro flexión der, 73°).
function sesion(){
  return {id:'S',fecha:'2026-12-31',horaCreacion:'10:00',terapeuta:'Fisio',fuente:'video',duracionSeg:8,
    calidad:{framesValidos:40},
    medidas:[ med('hombro_flex_izq','Hombro','Flexión',120,125,3,2,true),
              med('hombro_flex_der','Hombro','Flexión',73,80,3,2,false) ]};
}
const pac={id:'A',name:'Paciente Ficticio',age:40,sexo:'F'};
let pass=0,fail=0;
function chk(name,fn){ try{ fn(); pass++; console.log('PASS',name); }catch(e){ fail++; console.log('FAIL',name,'—',e.message); } }

const W=env();

// ── UNIT (candidato): helper puro tri-estado ──
chk('[UNIT] romConfEstado tri-estado: false→baja; ausente/null→nd; true→ok',()=>{
  const A=W.__BIO_TEST||{};
  if(!A.romConfEstado){ console.log('  (base sin helper tri-estado — N/A)'); return; }
  assert.equal(A.romConfEstado({confiable:true}),'ok');
  assert.equal(A.romConfEstado({confiable:false}),'baja');
  assert.equal(A.romConfEstado({}),'nd');            // sesión vieja: sin campo → NO determinada
  assert.equal(A.romConfEstado(null),'nd');
});

// ── UNIT (candidato): resumen EN PANTALLA (_fmtMedida) agrisa nd y baja, verde solo ok ──
chk('[UNIT] _fmtMedida en pantalla: nd/baja en gris con etiqueta honesta; ok en verde',()=>{
  const A=W.__BIO_TEST||{};
  if(!A.fmtMedida){ console.log('  (base sin _fmtMedida expuesto — N/A)'); return; }
  const nd=A.fmtMedida({grupo:'Hombro',media:120,mejor:125,reps:3,de:2},'#3DDC97','#9BA3B5'); // sin confiable
  assert.match(nd,/confianza no determinada/);
  assert.doesNotMatch(nd,/#3DDC97/,'el valor no determinado NO debe ir en verde');
  const baja=A.fmtMedida({grupo:'Hombro',media:73,mejor:80,reps:3,de:2,confiable:false},'#3DDC97','#9BA3B5');
  assert.match(baja,/baja confianza/);
  assert.doesNotMatch(baja,/#3DDC97/,'el valor de baja confianza NO debe ir en verde');
  const ok=A.fmtMedida({grupo:'Hombro',media:150,mejor:155,reps:3,de:2,confiable:true},'#3DDC97','#9BA3B5');
  assert.match(ok,/#3DDC97/,'la medición favorable sí va en verde');
});

// ── [DIF] el valor NO fiable (confiable:false) NUNCA va en verde ──
chk('[DIF] ROM confiable:false se pinta en GRIS, no en VERDE',()=>{
  const log=[]; W.BIO_construirPDF(sesion(),pac,recPdf(log));
  assert.deepEqual(colorBefore(log,'120°'),VERDE,'el valor FIABLE sí debe ir en verde');
  assert.deepEqual(colorBefore(log,'73°'),GRIS,'el valor NO fiable debe ir en gris (base lo pinta verde)');
});

// ── [DIF] marcador "baja conf." presente para la medición no fiable ──
chk('[DIF] el PDF declara "baja conf." en la medición no fiable',()=>{
  const log=[]; W.BIO_construirPDF(sesion(),pac,recPdf(log));
  assert.match(joined(log),/baja conf\./,'falta el marcador de baja confianza (base no lo dibuja)');
});

// ── [DIF] nota honesta: estándar del goniómetro, sin márgenes "validados" ──
chk('[DIF] nota con frase de honestidad del proyecto y sin ±5°/±10° como precisión validada',()=>{
  const log=[]; W.BIO_construirPDF(sesion(),pac,recPdf(log));
  const j=joined(log);
  assert.match(j,/Estimación angular 2D pendiente de validación clínica formal/,'falta la frase estándar de honestidad');
  assert.doesNotMatch(j,/±10°/,'la nota no debe presentar ±10° como margen de precisión validado');
  assert.doesNotMatch(j,/±5°/,'la nota no debe presentar ±5° como margen de precisión validado');
});

// ── [DIF nd] sesión sin campo confiable → NO determinada: gris + "conf. no det." (antes iba en VERDE) ──
chk('[DIF nd] sesión vieja sin confiable → gris + "conf. no det." (el commit boolean la pintaba verde)',()=>{
  const s=sesion(); s.medidas.forEach(m=>{ delete m.confiable; });
  const log=[]; W.BIO_construirPDF(s,pac,recPdf(log));
  assert.deepEqual(colorBefore(log,'120°'),GRIS,'undefined → gris (no determinada)');
  assert.deepEqual(colorBefore(log,'73°'),GRIS);
  const j=joined(log);
  assert.match(j,/conf\. no det\./,'falta el marcador de confianza no determinada');
  assert.doesNotMatch(j,/baja conf\./,'ausente no es "baja", es "no determinada"');
});

// ── conservación de datos: las medidas del objeto NO se mutan al presentar ──
chk('[conserva] presentar no altera los datos históricos de la sesión',()=>{
  const s=sesion(); const snap=JSON.stringify(s.medidas);
  W.BIO_construirPDF(s,pac,recPdf([]));
  const A=W.__BIO_TEST||{}; if(A.fmtMedida){ s.medidas.forEach(m=>A.fmtMedida(m,'#3DDC97','#9BA3B5')); }
  assert.equal(JSON.stringify(s.medidas),snap,'las medidas no deben mutarse al generar PDF/resumen');
});

console.log('\nrev-f41-rompdf-honesto: '+pass+' pass, '+fail+' fail');
process.exit(fail?1:0);
