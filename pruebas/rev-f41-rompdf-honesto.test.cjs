// FASE 4.1 P0 — honestidad del PDF de ROM de brazos (BIO_construirPDF), al nivel del goniómetro.
// Cierra los defectos que ChatGPT reprodujo con datos reales: (1) una medición confiable:false se
// presentaba EN VERDE (verde = confianza); (2) la nota conservaba márgenes ±5°/±10° como precisión
// validada, sin la frase de honestidad del proyecto. Diferencial base↔candidato:
//   node pruebas/rev-f41-rompdf-honesto.test.cjs                      (candidato: todo verde)
//   node pruebas/rev-f41-rompdf-honesto.test.cjs scratchpad/f32/medidor.BASE.js   (base: [DIF] fallan)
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

// ── UNIT (candidato): helper puro de confianza ──
chk('[UNIT] romPdfConf: confiable:false→false; true/undefined/null→true',()=>{
  const A=W.__BIO_TEST||{};
  if(!A.romPdfConf){ console.log('  (base sin helper — N/A)'); return; }
  assert.equal(A.romPdfConf({confiable:true}),true);
  assert.equal(A.romPdfConf({}),true);            // sesión vieja: sin campo → verde (compat)
  assert.equal(A.romPdfConf(null),true);
  assert.equal(A.romPdfConf({confiable:false}),false);
});

// ── [DIF] el valor NO fiable NUNCA va en verde ──
chk('[DIF] ROM confiable:false se pinta en GRIS, no en VERDE',()=>{
  const log=[]; W.BIO_construirPDF(sesion(),pac,recPdf(log));
  assert.deepEqual(colorBefore(log,'120°'),VERDE,'el valor FIABLE sí debe ir en verde');
  assert.deepEqual(colorBefore(log,'73°'),GRIS,'el valor NO fiable debe ir en gris (base lo pinta verde)');
});

// ── [DIF] marcador "baja conf." presente para la medición no fiable ──
chk('[DIF] el PDF declara "baja conf." en la medición no fiable',()=>{
  const log=[]; W.BIO_construirPDF(sesion(),pac,recPdf(log));
  // marcador de FILA; la nota de interpretación ya NO lo menciona literalmente → único a la fila
  assert.match(joined(log),/baja conf\./,'falta el marcador de baja confianza (base no lo dibuja)');
});

// ── [DIF] nota honesta: estándar del goniómetro, sin márgenes "validados" ──
chk('[DIF] nota con frase de honestidad del proyecto y sin ±10° como precisión validada',()=>{
  const log=[]; W.BIO_construirPDF(sesion(),pac,recPdf(log));
  const j=joined(log);
  assert.match(j,/Estimación angular 2D pendiente de validación clínica formal/,'falta la frase estándar de honestidad');
  assert.doesNotMatch(j,/±10°/,'la nota no debe presentar ±10° como margen de precisión validado');
  assert.doesNotMatch(j,/±5°/,'la nota no debe presentar ±5° como margen de precisión validado');
});

// ── una sesión SIN confiable (vieja) conserva el verde (compat, no regresión) ──
chk('[compat] sesión vieja sin campo confiable mantiene el verde',()=>{
  const s=sesion(); s.medidas.forEach(m=>{ delete m.confiable; });
  const log=[]; W.BIO_construirPDF(s,pac,recPdf(log));
  assert.deepEqual(colorBefore(log,'120°'),VERDE);
  assert.deepEqual(colorBefore(log,'73°'),VERDE);  // sin confiable:false → verde
  assert.doesNotMatch(joined(log),/baja conf\./);  // ninguna fila marcada; la nota ya no lo menciona
});

console.log('\nrev-f41-rompdf-honesto: '+pass+' pass, '+fail+' fail');
process.exit(fail?1:0);
