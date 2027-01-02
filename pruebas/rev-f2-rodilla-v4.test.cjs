// REV-F2 (Fase 2, punto 4): medición MANUAL de RODILLA en el motor V4 (biomecanica-v4/geometry.js).
// ChatGPT confirmó que el motor interpretaba codo+muñeca pero NO rodilla. Esta suite prueba que:
//   - interpret() reconoce knee-flexion / knee-extension / knee-hyperextension (gated por dirección);
//   - provenance() construye un registro válido de rodilla desde puntos COLOCADOS A MANO;
//   - proposeFromDetector() propone rodilla cuando Pose ve el miembro inferior completo (nunca certifica);
//   - en una foto PARCIAL (sin cadera visible) la propuesta auto FALLA, pero la vía MANUAL igual mide
//     (es justo el caso IMG_7441/IMG_7442: sólo pierna, Pose no detecta el cuerpo);
//   - codo y muñeca siguen funcionando (regresión).
// No toca medidor-biomecanico.js ni ninguna suite protegida. Motor sin dependencias.
const assert=require('node:assert/strict');
const C=require('../biomecanica-v4/geometry.js');
let n=0; const chk=(name,fn)=>{fn();n++;console.log('  ok',name);};

const IMG={width:1080,height:1920};
// puntos en px: cadera (A) arriba, rodilla (B) vértice, tobillo (C) abajo-adelante → flexión ~90°
const flex90={A:{x:540,y:500},B:{x:560,y:1000},C:{x:900,y:1010}};
// pierna casi recta → déficit de extensión pequeño (~8°)
const casiRecta={A:{x:540,y:400},B:{x:548,y:1000},C:{x:560,y:1600}};

chk('interpret knee-flexion da "Flexión de rodilla" con grados',()=>{
  const r=C.angles(flex90); assert.ok(r.ok);
  const i=C.interpret(r,'knee-flexion',false);
  assert.equal(i.name,'Flexión de rodilla'); assert.ok(i.degrees>60&&i.degrees<120);
});
chk('interpret knee-extension da "Déficit de extensión de rodilla"',()=>{
  const r=C.angles(casiRecta);
  const i=C.interpret(r,'knee-extension',false);
  assert.equal(i.name,'Déficit de extensión de rodilla');
});
chk('knee-hyperextension SIN dirección confirmada = null (no se presenta)',()=>{
  const r=C.angles(casiRecta);
  assert.equal(C.interpret(r,'knee-hyperextension',false),null);
});
chk('knee-hyperextension CON dirección confirmada = genu recurvatum',()=>{
  const r=C.angles(casiRecta);
  const i=C.interpret(r,'knee-hyperextension',true);
  assert.match(i.name,/Hiperextensión de rodilla/);
});
chk('provenance() de rodilla MANUAL (A/B/C a mano) produce registro válido',()=>{
  const prov=C.provenance({image:IMG,points:flex90,movement:'knee-flexion',side:'derecho',
    protocol:'manual-rodilla',source:'image',manualReviewed:true,maxConfirmed:true,
    directionConfirmed:false,planeConfirmed:true,therapistConfirmation:true});
  assert.equal(prov.engine,C.MODEL);
  assert.equal(prov.selection.movement,'knee-flexion');
  assert.equal(prov.plane.confirmed,true);
  assert.ok(prov.calculation.degreeDisplay>60&&prov.calculation.degreeDisplay<120);
  assert.equal(prov.evidence.manualReviewed,true);
  assert.match(prov.status,/FOTOGONIOMETRIA_2D_REVISADA/);
});
chk('provenance() exige revisión manual (sin manualReviewed lanza)',()=>{
  assert.throws(()=>C.provenance({image:IMG,points:flex90,movement:'knee-flexion',side:'der',
    protocol:'manual-rodilla',manualReviewed:false,maxConfirmed:true,planeConfirmed:true}),/REVIEW_REQUIRED/);
});
// Pose con miembro inferior visible → propone cadera(24)/rodilla(26)/tobillo(28), nunca certifica.
function poseFull(){
  const p=Array.from({length:33},()=>({x:.5,y:.5,visibility:.9}));
  p[24]={x:.50,y:.26,visibility:.9}; p[26]={x:.52,y:.52,visibility:.9}; p[28]={x:.83,y:.53,visibility:.9};
  return p;
}
chk('proposeFromDetector rodilla (pose completa) propone puntos y pide revisión manual',()=>{
  const r=C.proposeFromDetector({pose33:poseFull(),image:IMG,dims:{w:1080,h:1920,rot:0}},
    {image:IMG,side:'derecho',movement:'knee-flexion'});
  assert.ok(r.ok); assert.equal(r.method,'pose-proposal');
  assert.equal(r.anatomyCertified,false); assert.equal(r.requiresManualReview,true);
  assert.ok(r.points.A&&r.points.B&&r.points.C);
});
chk('foto PARCIAL (cadera no visible) → auto FALLA, pero MANUAL mide igual (caso IMG_7441/7442)',()=>{
  const p=poseFull(); p[24]={x:.5,y:.26,visibility:.2}; // cadera fuera de cuadro / no confiable
  const auto=C.proposeFromDetector({pose33:p,image:IMG,dims:{w:1080,h:1920,rot:0}},
    {image:IMG,side:'derecho',movement:'knee-flexion'});
  assert.equal(auto.ok,false); assert.equal(auto.reason,'POSE_LANDMARK_MISSING');
  // vía manual: el fisio coloca A/B/C → el motor SÍ entrega el ángulo
  const prov=C.provenance({image:IMG,points:flex90,movement:'knee-flexion',side:'der',
    protocol:'manual-rodilla',manualReviewed:true,maxConfirmed:true,planeConfirmed:true});
  assert.ok(prov.calculation.degreeDisplay>60);
});
chk('proposeFromDetector rodilla rechaza movimiento no soportado quedando en manual',()=>{
  const r=C.proposeFromDetector({pose33:poseFull(),image:IMG,dims:{w:1080,h:1920,rot:0}},
    {image:IMG,side:'der',movement:'knee-rotation'});
  assert.equal(r.ok,false); assert.equal(r.reason,'UNSUPPORTED_MOVEMENT');
});
// Regresión: codo y muñeca intactos.
chk('regresión codo-flexión intacta',()=>{
  assert.equal(C.interpret(C.angles(flex90),'elbow-flexion',false).name,'Flexión de codo');
});
chk('regresión muñeca-flexión intacta',()=>{
  assert.equal(C.interpret(C.angles(flex90),'wrist-flexion',false).name,'Flexión de muñeca');
});
chk('regresión: movimiento desconocido sigue null',()=>{
  assert.equal(C.interpret(C.angles(flex90),'shoulder-flexion',false),null);
});

console.log(`REV-F2 rodilla V4: ${n} verificaciones OK`);
