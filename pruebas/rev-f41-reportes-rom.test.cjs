// FASE 4.1 BLOQUE 4 — REPORTES A/B/C/D del ROM de brazos con FOTOGRAMAS REALES por repetición
// (BIO_construirPDF_rom, _romImgsParaPdf, _cmpExtraer[rom], tarjeta del expediente, ficha D).
// CONTRATO (aditivo; el constructor previo BIO_construirPDF se conserva para sesiones sin evidencia):
//   • A/B: resumen BILATERAL por movimiento (Izq | Der, "No evaluado" declarado, nunca 0° inventado);
//     valor = media de máximos con nº de reps; cada repetición imprime SU grado de cuadro (no la media),
//     tiempo, cuadro, fuente; automático vs manual declarados; confianza tri-estado; leyenda de honestidad.
//   • evidencia no recuperable/pendiente se DECLARA (conteo honesto de insertadas), nunca se omite en silencio;
//   • C: una sesión ROM moderna entra al contrato de comparabilidad (tipoRom/plano/confianza) → su Δ es
//     DESCRIPTIVO (sin color) y baja confianza = "No comparable"; las sesiones ROM legado conservan su contrato.
//   • BIO_pdf/BIO_pdfResumen enrutan ROM con imágenes al constructor nuevo SIN tocar la vigencia (firma antes y
//     después de recuperar evidencia); _reporteFirma ya cubre rep/frameId/tSeg/grado de cada imagen.
// Diferencial: node pruebas/rev-f41-reportes-rom.test.cjs                           (candidato: verde)
//              node pruebas/rev-f41-reportes-rom.test.cjs scratchpad/f41/medidor.fa275cc.js  (base: FALLA)
// Sin red ni pacientes reales (datos sintéticos). No toca suites protegidas.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const MOD=process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(MOD,'utf8');
function env(){
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){},dataset:{},querySelectorAll:()=>[]});
  const cx={window:{},document:{getElementById:el,createElement:el,head:{appendChild(){}},body:{appendChild(){}},querySelectorAll:()=>[]},navigator:{},console,
    setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:()=>{},confirm:()=>true,Image:function(){}};
  cx.window.addEventListener=()=>{}; cx.window.location={href:'http://localhost/'};
  vm.createContext(cx); vm.runInContext(source,cx);
  return cx.window;
}
// Stub jsPDF: graba textos, imágenes insertadas y páginas; reporta fallo de inserción para dataUrl 'BAD'.
function recPdf(log){
  return function(){
    const o={ internal:{pageSize:{getWidth:()=>595.28,getHeight:()=>841.89},pages:[0,1]},
      setTextColor:(r,g,b)=>log.push({op:'color',rgb:[r,g,b]}),
      text:(v)=>log.push({op:'text',s:Array.isArray(v)?v.join(' '):String(v)}),
      splitTextToSize:(v)=>Array.isArray(v)?v:[String(v)],   // líneas enteras: el contrato se prueba por texto, no por maquetación
      getTextWidth:(v)=>String(v).length*5,
      addImage:(du)=>{ if(du==='BAD') throw new Error('bad image'); log.push({op:'img',du}); },
      addPage:()=>{ o.internal.pages.push(1); log.push({op:'page'}); },
      setPage:()=>{}, getNumberOfPages:()=>o.internal.pages.length-1,
      setProperties:()=>{}, addFileToVFS:()=>{}, addFont:()=>{}, getFontList:()=>({SinergiaInter:1}), setFont:()=>{}, setFontSize:()=>{},
      setFillColor:()=>{}, setDrawColor:()=>{}, setLineWidth:()=>{}, roundedRect:()=>{}, rect:()=>{}, line:()=>{}, circle:()=>{}, output:()=>'' };
    return new Proxy(o,{get:(t,k)=>k in t?t[k]:(()=>{})});
  };
}
const txt=log=>log.filter(e=>e.op==='text').map(e=>e.s).join('\n');
function med(key,grupo,mov,lado,media,reps,de,confiable,extra){
  return Object.assign({key,grupo,mov,lado,media,mejor:media+3,reps,de,rango:media,min:media-5,max:media+3,confiable,visPct:60,muestras:40,
    traza:{algoVersion:'bio-2d-test',metodo:'pose-2d',plano:'frontal',planoConfirmado:false,tipoRom:'activo',fuente:'video',sourceId:'src1',tipoValor:'media-de-maximos',nRep:reps,evidencia:reps}},extra||{});
}
function img(key,rep,grado,t,i,opts){ return Object.assign({key,rep,grupo:'Hombro',mov:'Abducción',lado:'izq',etq:key+' rep '+rep,grado,gradoAuto:grado,frameId:i,tSeg:t,sourceId:'src1',cuadro:'pico-rep',cuadroExacto:true,url:'u/'+key+'_'+rep,urlOrig:'o/'+key+'_'+rep,estado:'sincronizada',estadoAnot:'sincronizada',estadoOrig:'sincronizada'},opts||{}); }
// Sesión: abducción bilateral (izq 3 reps, der 2 reps baja conf), codo izq sin imagen, flexión der NO evaluada.
function sesion(){
  return { id:'S1', tipo:'rom', fuente:'video', fecha:'2027-01-01', horaCreacion:'10:00', terapeuta:'Fisio', duracionSeg:20, calidad:{framesValidos:120,algoVersion:'bio-2d-test'},
    medidas:[ med('hombro_abd_izq','Hombro','Abducción','izq',155,3,4,true,{manualMedia:154}),
              med('hombro_abd_der','Hombro','Abducción','der',150,2,6,false),
              med('codo_flex_izq','Codo','Flexo-ext.','izq',112,4,10,true),
              {key:'hombro_flex_der',grupo:'Hombro',mov:'Flexión',lado:'der',media:null,reps:0} ],
    imagenes:[ img('hombro_abd_izq',1,146,5.1,31,{manual:{val:146},revision:'manual',gradoAuto:150}), img('hombro_abd_izq',2,179,7.9,48), img('hombro_abd_izq',3,140,9.2,56,{filtrado:true,gradoEnMedia:120}),
               img('hombro_abd_der',1,172,6.0,36), img('hombro_abd_der',2,128,8.1,49) ],
    fuentes:[{sourceId:'src1',tipo:'video',nombre:'v.mp4',estado:'sincronizada'}], video:{url:'v',estado:'sincronizada'},
    observaciones:'Obs de prueba.', repeticionesSinImagen:[{key:'codo_flex_izq',rep:1}] };
}
// Evidencias "recuperadas": todas ok salvo rep 2 der (no recuperable) y rep 3 izq (jsPDF no la inserta).
function loaded(s){ return s.imagenes.map(im=>{ const base=Object.assign({},im,{ok:true,dataUrl:'data:image/jpeg;base64,x',w:464,h:866,orig:{ok:true,dataUrl:'data:image/jpeg;base64,o',w:464,h:866}});
  if(im.key==='hombro_abd_der'&&im.rep===2) return Object.assign({},im,{ok:false,motivo:'no recuperable'});
  if(im.key==='hombro_abd_izq'&&im.rep===3) base.dataUrl='BAD';
  return base; }); }
const pac={id:'A',name:'Paciente Ficticio',age:40,sexo:'F'};
let pass=0,fail=0;
function chk(name,fn){ try{ fn(); pass++; console.log('PASS',name); }catch(e){ fail++; console.log('FAIL',name,'—',e.message); } }

const W=env(), A=W.__BIO_TEST;
chk('T1 constructor B expuesto + A4 + fuente Inter + bilateral Izq|Der con "No evaluado" y sin 0° inventado',()=>{
  assert.equal(typeof W.BIO_construirPDF_rom,'function'); assert.equal(typeof A.construirPDFrom,'function');
  const log=[]; const doc=A.construirPDFrom(sesion(),pac,recPdf(log),loaded(sesion()),{});
  assert.equal(doc.__rptFont,'SinergiaInter');
  const t=txt(log);
  assert.match(t,/Resumen bilateral por movimiento/); assert.match(t,/Izquierdo/); assert.match(t,/Derecho/);
  assert.match(t,/Hombro · Flexión/); assert.match(t,/No evaluado/);
  assert.doesNotMatch(t,/\b0°/);  // la flexión derecha NO evaluada jamás sale como 0°
  assert.match(t,/155° · 3 reps · ±4°/); assert.match(t,/corregida 154°/);
  assert.match(t,/150° · 2 reps · ±6° · baja confianza/);
});
chk('T2 cada repetición imprime SU grado de cuadro (no la media), tiempo, cuadro y fuente; automático vs manual declarados',()=>{
  const log=[]; A.construirPDFrom(sesion(),pac,recPdf(log),loaded(sesion()),{}); const t=txt(log);
  assert.match(t,/Repetición 1 · 146°  \(corregido a mano; automático 150°\)/);
  assert.match(t,/Repetición 2 · 179°/);
  assert.match(t,/Tiempo 0:07\.900 · Cuadro 48 · pico de la repetición · archivo v\.mp4/);   // F4.2.1: tiempo exacto m:ss.mmm + nombre del archivo fuente
  assert.match(t,/Repetición 1 · 172°/);
  // la media (155°) NUNCA se atribuye a un cuadro individual
  assert.doesNotMatch(t,/Repetición \d · 155°/);
});
chk('T3 cuadro filtrado (chispazo) declara el valor usado en la media; conteo HONESTO de insertadas y no recuperables',()=>{
  const log=[]; A.construirPDFrom(sesion(),pac,recPdf(log),loaded(sesion()),{}); const t=txt(log);
  assert.match(t,/para la media se usó 120°/);
  // insertadas reales = izq rep1 (anotada+original) + rep2 (2) + rep3 (sólo original: la anotada 'BAD' no se pudo insertar) + der rep1 (2) = 7
  assert.match(t,/insertadas realmente en el PDF: 7\./);
  assert.match(t,/Evidencia NO recuperable o pendiente \(2\)/);   // rep2 der (no recuperable) + rep3 izq (no insertable)
  assert.match(t,/se decodificó pero jsPDF no la pudo insertar/);
  assert.match(t,/1 repetición sin imagen disponible/   /* F4.2.2 §3: singular correcto, ya no "(es)" */);
  assert.match(t,/Sin fotograma disponible para este movimiento/);  // codo sin evidencia
});
chk('T4 leyenda de honestidad + límites tri-estado + trazabilidad (fuente, motor, plano no confirmado) en B; A resumen con evidencia principal del objetivo',()=>{
  const log=[]; A.construirPDFrom(sesion(),pac,recPdf(log),loaded(sesion()),{}); const t=txt(log);
  assert.match(t,/Estimación angular 2D pendiente de validación clínica formal\. No sustituye la goniometría manual ni certifica precisión/);
  assert.match(t,/1 medición con baja confianza o confianza no determinada: no usar como rango máximo/   /* F4.2.2 §3 */);
  assert.match(t,/Fuente: video importado · 20 s · 120 cuadros válidos · motor bio-2d-test · plano frontal no confirmado/);
  assert.match(t,/Video original conservado/); assert.match(t,/Obs de prueba/);
  assert.doesNotMatch(t,/normalidad confirmada|mejoría clínica demostrada/i);
  const la=[]; const s=sesion(); s.medidas[0].traza.objetivo=true; A.construirPDFrom(s,pac,recPdf(la),loaded(s),{resumen:true}); const ta=txt(la);
  assert.match(ta,/A · Resumen para el paciente y el expediente/); assert.match(ta,/Evidencia principal/);
  assert.match(ta,/Repetición 1 · 146° \(corregido a mano; automático 150°\) · 0:05\.100/);   // F4.2.1: portada declara auto→manual y tiempo exacto assert.match(ta,/media de 3 reps/);
  assert.match(ta,/Imagen anotada del pico de UNA repetición \(el valor de la tarjeta es la media de todas\)/);
});
chk('T5 _romImgsParaPdf declara lo no recuperable (sin URL / pendiente) sin fetch; conserva rep/frameId/tSeg/manual',async()=>{
  const s=sesion(); s.imagenes[1].url=null; s.imagenes[1].estado='pendiente-subida'; s.imagenes[4].url=null;
  const out=await A.romImgsParaPdf(s);
  assert.equal(out.length,5);
  assert.deepEqual(out[1].ok,false); assert.equal(out[1].motivo,'pendiente de subida'); assert.equal(out[1].rep,2); assert.equal(out[1].frameId,48);
  assert.equal(out[4].ok,false); assert.equal(out[4].motivo,'sin URL disponible');
});
chk('T6 comparador C: sesión ROM moderna → Δ DESCRIPTIVO (no determinada) y baja confianza → No comparable; ROM legado conserva contrato',()=>{
  const s1=sesion(), s0=sesion(); s0.id='S0'; s0.fecha='2026-12-01'; s0.medidas[0].media=140;
  const ra=A.cmpExtraer?A.cmpExtraer(s0):null;
  const ex=W.__BIO_TEST.cmpExtraer||null;
  // usar _cmpExtraer a través del constructor comparativo (expuesto) si no hay hook directo
  const log=[]; A.construirPDFcomparativo(s0,s1,pac,recPdf(log),[],{}); const t=txt(log);
  assert.match(t,/Hombro Abducción izquierdo/);
  assert.match(t,/comparabilidad no determinada/i);           // activo/activo pero plano sin confirmar + extremo no confirmado
  assert.doesNotMatch(t,/Cambio registrado en condiciones equivalentes/);
  assert.match(t,/Confianza favorable · 3 reps/);
  assert.match(t,/No comparable/);                           // hombro_abd_der: baja confianza → pendiente de revisión → bloqueo
  // legado: sin traza → contrato previo (comparable por metadatos registrados)
  const l0=sesion(), l1=sesion(); [l0,l1].forEach(s=>{ s.medidas.forEach(m=>{ delete m.traza; }); s.imagenes=[]; }); l0.id='L0'; l0.medidas[0].media=130;
  const lg=[]; A.construirPDFcomparativo(l0,l1,pac,recPdf(lg),[],{}); assert.match(txt(lg),/Comparable según los metadatos registrados/);
});
chk('T7 tarjeta del expediente: fotogramas por rep con grado/tiempo/✋, objetivo visible, PDF resumen, pendientes declarados',()=>{
  const s=sesion(); s.seleccion={grupo:'Hombro',mov:'Abducción',lado:'ambos',tipoRom:'activo'}; s.imagenes[3].estado='pendiente-subida'; s.imagenes[3].estadoAnot='pendiente-subida';
  const html=W.BIO_renderPestana({id:'A',name:'X',biomecanica:[s]});
  assert.match(html,/Fotogramas por repetición/);
  assert.match(html,/Rep 1 · <b>146°<\/b> ✋ · 0:05/); assert.match(html,/Rep 2 · <b>179°<\/b> · 0:08/);
  assert.match(html,/media de máximos <b>155°<\/b> \(3 reps\)/);
  assert.match(html,/objetivo: Hombro Abducción · ROM activo/);
  assert.match(html,/BIO_pdfResumen\(this\.dataset\.sid\)/); assert.match(html,/BIO_gonioFicha\('S1',0\)/);
  assert.match(html,/1 imagen\(es\) pendiente\(s\) de subir/); assert.match(html,/1 repetición\(es\) sin fotograma disponible/);
});
chk('T8 vigencia: _reporteFirma cambia si se corrige a mano una repetición o llega una imagen pendiente (regenera, no reusa)',()=>{
  const s=sesion(); const f0=A.reporteFirma?A.reporteFirma(s,pac):null;
  if(!A.reporteFirma){ assert.ok(/function _reporteFirma/.test(source)); return; }
  s.imagenes[1].grado=170; s.imagenes[1].manual={val:170}; const f1=A.reporteFirma(s,pac); assert.notEqual(f0,f1);
  const s2=sesion(); s2.imagenes[4].url=null; s2.imagenes[4].estado='pendiente-subida'; const f2=A.reporteFirma(s2,pac); s2.imagenes[4].url='o/x'; s2.imagenes[4].estado='sincronizada'; assert.notEqual(f2,A.reporteFirma(s2,pac));
});
Promise.resolve().then(()=>{ setTimeout(()=>{ console.log(`\n${pass} PASS / ${fail} FAIL`); process.exit(fail?1:0); }, 50); });
