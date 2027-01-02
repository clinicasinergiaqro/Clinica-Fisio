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
function correr(A, visMuñeca, conLm, alter){
  const acc=A.nuevoAcumulador(); let frame=0; const perfil=[];
  [120,105,130].forEach(pico=>{ for(let k=0;k<=24;k++) perfil.push(pico*Math.sin(Math.PI*k/24)); for(let g=0;g<12;g++) perfil.push(null); });
  perfil.forEach(v=>{ frame++; const t=frame/12;
    const lm=(conLm===false)?null:lmCodoIzq(v==null?0:v, visMuñeca);
    if(alter)alter(lm,frame);
    if(v==null){ A.acumular(acc,{codo_flex_izq:{ok:false}},{t,lm}); return; }
    A.acumular(acc,{codo_flex_izq:{ok:true,val:v}},{t,lm}); });
  return A.finalizarMedidas(acc).find(x=>x.key==='codo_flex_izq');
}
chk('Sin puntos, no presentar favorable',()=>assert.equal(A.romConfEstado(correr(A,1,false)),'nd'));
chk('La revisión profesional no altera el estado de evidencia',()=>assert.equal(A.romConfEstado({...correr(A,1,false),rev:{estado:'aceptada',procedencia:'fisio'}}),'nd'));
chk('No redondear 0.499 al umbral',()=>assert.equal(A.romConfEstado(correr(A,.499,true)),'baja'));
for(const v of [undefined,NaN,Infinity,1.1])chk('Visibilidad no válida '+v,()=>assert.notEqual(A.romConfEstado(correr(A,1,true,l=>l[15].visibility=v)),'ok'));
chk('Coordenada nula',()=>assert.notEqual(A.romConfEstado(correr(A,1,true,l=>l[15].x=null)),'ok'));
chk('Faltan puntos de una repetición',()=>assert.notEqual(A.romConfEstado({confiable:true,evidenciaPico:'favorable',picoEvid:{evaluable:true,picosSinLm:1}}),'ok'));
chk('Control visible',()=>assert.equal(A.romConfEstado(correr(A,1,true)),'ok'));
chk('Control histórico',()=>assert.equal(A.romConfEstado({confiable:true}),'ok'));
chk('Control baja',()=>assert.equal(A.romConfEstado(correr(A,.1,true)),'baja'));
console.log({pass,fail});process.exitCode=fail?1:0;
