'use strict';
// REV-F2 (Fase 2, punto 4) — END-TO-END: el HOST real _v4ComprobarRegistro (medidor-biomecanico.js)
// ACEPTA un registro de RODILLA producido por el motor V4 (geometry.provenance). Prueba que la rodilla
// no quedó "a medias en el motor": el _V4_MOV REAL del módulo la mapea (rod_*), el gate de hiperextensión
// la cubre, y el host recomputa el ángulo de los puntos y coincide. Sin tocar suites protegidas.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const CORE=require('../biomecanica-v4/geometry.js');
const src=fs.readFileSync(path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');
// Extraer del MÓDULO REAL: _V4_MOV, los motores y la función host (no literales de respaldo).
function slice(marca,fin){const s=src.indexOf(marca);const e=src.indexOf(fin,s);assert(s>=0&&e>s,'slice '+marca);return src.slice(s,e);}
const movSrc=slice('var _V4_MOV={',';\n');
const motNuevos=slice('var V4_MOTORES_NUEVOS=','];')+'];';
const motLegado=slice('var V4_MOTORES_LEGADO=','];')+'];';
const fnSrc=slice('  function _v4ComprobarRegistro(rec){','  function _v4MostrarConfirmacion(){');
const cx=vm.createContext({document:{getElementById:()=>true}});
vm.runInContext(movSrc+';'+motNuevos+motLegado+fnSrc,cx);
let n=0;const chk=(name,fn)=>{fn();n++;console.log('  ok',name);};

// Confirmar que el _V4_MOV REAL del módulo incluye rodilla.
chk('_V4_MOV real mapea knee-* a rod_*',()=>{
  assert.equal(cx._V4_MOV['knee-flexion'],'rod_flex');
  assert.equal(cx._V4_MOV['knee-extension'],'rod_ext');
  assert.equal(cx._V4_MOV['knee-hyperextension'],'rod_hext');
});

const IMG={width:1080,height:1920};
const flex90={A:{x:540,y:500},B:{x:560,y:1000},C:{x:900,y:1010}};
function regKnee(mov,extra){
  return CORE.provenance(Object.assign({image:IMG,points:flex90,movement:mov,side:'derecho',
    protocol:'2d-ejes-manuales',source:'image',manualReviewed:true,therapistConfirmation:true,
    maxConfirmed:true,planeConfirmed:true,directionConfirmed:false},extra||{}));
}
chk('host ACEPTA registro de rodilla-flexión manual (recomputa el ángulo)',()=>{
  const r=cx._v4ComprobarRegistro(regKnee('knee-flexion'));
  assert.ok(r.ok,'rechazado: '+(r.reason||'')); assert.ok(r.angulo>60&&r.angulo<120);
});
chk('host ACEPTA rodilla déficit de extensión',()=>{
  const r=cx._v4ComprobarRegistro(regKnee('knee-extension'));
  assert.ok(r.ok,'rechazado: '+(r.reason||''));
});
chk('host RECHAZA knee-hyperextension sin dirección confirmada',()=>{
  // provenance exige directionConfirmed para knee-hyperextension (interpret devuelve null si no) →
  // se construye el registro con dirección confirmada en el motor, pero se envía al host con la
  // evidencia de dirección en false → el host debe rechazar por HIPEREXTENSION_NO_CONFIRMADA.
  const reg=regKnee('knee-hyperextension',{directionConfirmed:true});
  reg.evidence.directionConfirmed=false;
  const r=cx._v4ComprobarRegistro(reg);
  assert.equal(r.ok,false); assert.equal(r.reason,'HIPEREXTENSION_NO_CONFIRMADA');
});
chk('host ACEPTA knee-hyperextension con dirección confirmada',()=>{
  const r=cx._v4ComprobarRegistro(regKnee('knee-hyperextension',{directionConfirmed:true}));
  assert.ok(r.ok,'rechazado: '+(r.reason||''));
});
chk('host RECHAZA motor desconocido para rodilla',()=>{
  const reg=regKnee('knee-flexion'); reg.engine='sinergia-fotogonio-1.0';
  assert.equal(cx._v4ComprobarRegistro(reg).reason,'MOTOR_DESCONOCIDO');
});
chk('host RECHAZA rodilla con plano NO confirmado (motor nuevo exige plano)',()=>{
  const reg=regKnee('knee-flexion',{planeConfirmed:true}); reg.evidence.planeConfirmed=false;
  assert.equal(cx._v4ComprobarRegistro(reg).reason,'PLANO_NO_CONFIRMADO');
});
// Regresión: el host sigue aceptando codo.
chk('regresión: host acepta codo-flexión',()=>{
  const reg=CORE.provenance({image:IMG,points:flex90,movement:'elbow-flexion',side:'derecho',
    protocol:'2d-ejes-manuales',manualReviewed:true,therapistConfirmation:true,maxConfirmed:true,planeConfirmed:true});
  assert.ok(cx._v4ComprobarRegistro(reg).ok);
});
console.log(`REV-F2 rodilla HOST: ${n} verificaciones OK`);
