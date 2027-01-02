// FASE 4.2 §5–§12 — DISEÑO EDITORIAL + UX (Code). Diferencial: pasa en el candidato, FALLA en la base
// post-parche `scratchpad/f42/medidor.PARCHE_a783c4c.js` (o cualquier módulo anterior al bloque editorial).
//   node pruebas/rev-f42-code-editorial.test.cjs                              (candidato)
//   node pruebas/rev-f42-code-editorial.test.cjs <ruta/medidor.BASE.js>       (base: varios [DIF] fallan)
// Cubre: lateralidad real ('Izq'/'Der') en la portada bilateral; valor impreso = revisada > automática rotulada;
// repeticiones excluidas/reclasificadas visibles con su estado pero fuera de la media; sin valor revisado con
// pendientes o sin aceptadas; B sin duplicar observaciones/límites; anexo de originales; recorte anatómico
// (caja pura: 1:1, dentro de la imagen, excluye la barra de procedencia, incluye los 3 puntos con margen);
// C con el veredicto de comparabilidad ANTES de los números; goniómetro B bilateral (No evaluado / activo≠pasivo);
// clasificador con medidas sin calc/dir (resuelve por key); sin modal "¿medir otra?" tras guardar goniometría;
// conteo honesto de inserciones. Sin red ni pacientes reales (datos sintéticos).
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const MOD=process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(MOD,'utf8');
function env(){
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){},dataset:{},querySelectorAll:()=>[]});
  const cx={window:{},document:{getElementById:el,createElement:el,head:{appendChild(){}},body:{appendChild(){}},querySelectorAll:()=>[]},navigator:{},console,
    setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:()=>{},confirm:()=>true,Image:function(){}};
  cx.window.addEventListener=()=>{}; cx.window.location={href:'http://localhost/'};
  vm.createContext(cx); vm.runInContext(source,cx); return cx;
}
function recPdf(log){
  return function(){
    const o={ internal:{pageSize:{getWidth:()=>595.28,getHeight:()=>841.89},pages:[0,1]},
      setTextColor:(r,g,b)=>log.push({op:'color',rgb:[r,g,b]}),
      text:(v)=>log.push({op:'text',s:Array.isArray(v)?v.join(' '):String(v)}),
      splitTextToSize:(v)=>Array.isArray(v)?v:[String(v)], getTextWidth:(v)=>String(v).length*5,
      addImage:(du)=>{ if(du==='BAD') throw new Error('bad image'); log.push({op:'img',du}); },
      addPage:()=>{ o.internal.pages.push(1); log.push({op:'page'}); },
      setPage:()=>{}, getNumberOfPages:()=>o.internal.pages.length-1,
      setProperties:()=>{}, addFileToVFS:()=>{}, addFont:()=>{}, getFontList:()=>({SinergiaInter:1}), setFont:()=>{}, setFontSize:()=>{},
      setFillColor:()=>{}, setDrawColor:()=>{}, setLineWidth:()=>{}, roundedRect:()=>{}, rect:()=>{}, line:()=>{}, circle:()=>{}, output:()=>'' };
    return new Proxy(o,{get:(t,k)=>k in t?t[k]:(()=>{})});
  };
}
const txt=log=>log.filter(e=>e.op==='text').map(e=>e.s).join('\n');
const pages=log=>1+log.filter(e=>e.op==='page').length;
function med(key,grupo,mov,lado,media,reps,de,confiable,extra){
  return Object.assign({key,grupo,mov,lado,media,mejor:media+3,reps,de,rango:media,min:media-5,max:media+3,confiable,visPct:60,muestras:40,
    traza:{algoVersion:'bio-2d-test',metodo:'pose-2d',plano:'frontal',planoConfirmado:false,tipoRom:'activo',fuente:'video',sourceId:'src1',tipoValor:'media-de-maximos',nRep:reps,evidencia:reps}},extra||{});
}
function img(key,lado,rep,grado,t,i,opts){ return Object.assign({key,rep,grupo:'Hombro',mov:'Abducción',lado,etq:key+' rep '+rep,grado,gradoAuto:grado,frameId:i,tSeg:t,sourceId:'src1',cuadro:'pico-rep',cuadroExacto:true,url:'u/'+key+'_'+rep,urlOrig:'o/'+key+'_'+rep,estado:'sincronizada',
  pxPts:{P:{x:230,y:540},V:{x:300,y:420},C:{x:350,y:330}},dims:{w:464,h:832}},opts||{}); }
function loaded(s){ return s.imagenes.map(im=>Object.assign({},im,{ok:true,dataUrl:'data:image/jpeg;base64,'+im.key+im.rep,w:464,h:866,orig:{ok:true,dataUrl:'data:image/jpeg;base64,o'+im.key+im.rep,w:464,h:866}})); }
// Sesión REAL-LIKE: medidas con lado CAPITALIZADO ('Izq'/'Der') como las produce finalizarMedidas/guardarSesion.
function sesion(){
  return { id:'S1', tipo:'rom', fuente:'video', fecha:'2027-01-01', horaCreacion:'10:00', terapeuta:'Fisio', duracionSeg:20, calidad:{framesValidos:120,algoVersion:'bio-2d-test'},
    medidas:[ med('hombro_abd_izq','Hombro','Abducción','Izq',155,3,4,true,{traza:{metodo:'pose-2d',plano:'frontal',planoConfirmado:false,tipoRom:'activo',fuente:'video',sourceId:'src1',objetivo:true}}),
              med('hombro_abd_der','Hombro','Abducción','Der',150,3,6,true,{traza:{metodo:'pose-2d',plano:'frontal',planoConfirmado:false,tipoRom:'activo',fuente:'video',sourceId:'src1',objetivo:true}}),
              med('codo_flex_izq','Codo','Flexión','Izq',112,2,10,true),
              {key:'codo_flex_der',grupo:'Codo',mov:'Flexión',lado:'Der',media:null,reps:0} ],
    imagenes:[ img('hombro_abd_izq','izq',1,146,5.1,31), img('hombro_abd_izq','izq',2,179,7.9,48), img('hombro_abd_izq','izq',3,135,9.2,56),
               img('hombro_abd_der','der',1,172,6.0,36), img('hombro_abd_der','der',2,128,8.1,49), img('hombro_abd_der','der',3,166,9.9,60),
               img('codo_flex_izq','izq',1,112,12.0,80), img('codo_flex_izq','izq',2,115,14.0,92) ],
    fuentes:[{sourceId:'src1',tipo:'video',nombre:'v.mp4',estado:'sincronizada'}], video:{url:'v',estado:'sincronizada'}, observaciones:'Obs de prueba.' };
}
// Misma sesión con REVISIÓN (F4.2 §3): abd izq rep3 excluida (manos a la nuca), abd der rep1 reclasificada a flexión,
// resto aceptadas; codo izq PENDIENTE (sin decidir).
function sesionRevisada(){
  const s=sesion();
  const rv=(estado,extra)=>Object.assign({estado,procedencia:'fisio',por:'Fisio'},extra||{});
  s.imagenes[0].rev=rv('aceptada'); s.imagenes[1].rev=rv('aceptada'); s.imagenes[2].rev=rv('excluida',{motivo:'manos a la nuca: tarea funcional'});
  s.imagenes[3].rev=rv('reclasificada',{hacia:'hombro_flex_der',motivo:'el brazo sube al frente'}); s.imagenes[4].rev=rv('aceptada'); s.imagenes[5].rev=rv('aceptada');
  s.imagenes[6].rev={estado:'pendiente',procedencia:'auto',sugerencia:'revisar'}; s.imagenes[7].rev={estado:'pendiente',procedencia:'auto',sugerencia:'revisar'};
  s.medidas[0].revision={estado:'revisada',nPendientes:0,nAceptadas:2,nExcluidas:1}; s.medidas[0].revisada={media:163,de:17,n:2,reps:[1,2],mejor:179,estado:'revisada'};
  s.medidas[1].revision={estado:'revisada',nPendientes:0,nAceptadas:2,nReclasificadas:1}; s.medidas[1].revisada={media:147,de:19,n:2,reps:[2,3],mejor:166,estado:'revisada'};
  s.medidas[2].revision={estado:'pendiente',nPendientes:2}; s.medidas[2].revisada=null;
  s.revision={estado:'pendiente',conteo:{pendiente:2,aceptada:4,excluida:1,reclasificada:1,corregida:0},reps:[
    {key:'hombro_abd_izq',rep:3,tSeg:9.2,estado:'excluida',motivo:'manos a la nuca: tarea funcional',procedencia:'fisio',por:'Fisio',en:'2027-01-01T10:00:00Z'},
    {key:'hombro_abd_der',rep:1,tSeg:6.0,estado:'reclasificada',hacia:'hombro_flex_der',motivo:'el brazo sube al frente',procedencia:'fisio',por:'Fisio',en:'2027-01-01T10:00:00Z'}],segmentos:[{tIni:0,tFin:20,orient:'frontal',etq:'de frente'}]};
  return s;
}
const pac={id:'A',name:'Paciente Ficticio',age:40,sexo:'F'};
let pass=0,fail=0;
function chk(name,fn){ try{ fn(); pass++; console.log('PASS',name); }catch(e){ fail++; console.log('FAIL',name,'—',e.message); } }
const cx=env(), W=cx.window, A=W.__BIO_TEST;
const A_=(s,o)=>{ const log=[]; A.construirPDFrom(s,pac,recPdf(log),loaded(s),o||{}); return {log,t:txt(log),p:pages(log)}; };

chk('[DIF] portada bilateral acepta la lateralidad REAL (Izq/Der): imprime ambos lados, no "Lateralidad pendiente"',()=>{
  const r=A_(sesion(),{resumen:true});
  assert.doesNotMatch(r.t,/Lateralidad pendiente de revisión/);
  assert.match(r.t,/Evidencia principal · Hombro · Abducción/); assert.match(r.t,/Repetición 1 · 172°/); assert.match(r.t,/Repetición 1 · 146°/);
  assert.equal(typeof A.romLadoKey,'function'); assert.equal(A.romLadoKey({lado:'Izq'}),'izq'); assert.equal(A.romLadoKey({lado:'derecha'}),'der'); assert.equal(A.romLadoKey({lado:''}),'');
});
chk('[DIF] valor impreso = media REVISADA; la automática se rotula aparte (A y B); pendiente → sin valor revisado',()=>{
  const s=sesionRevisada(), a=A_(s,{resumen:true}), b=A_(s,{});
  assert.match(a.t,/163° revisada · 2 aceptadas/); assert.match(a.t,/automática 155° \(3 reps\)/);
  assert.match(a.t,/147° revisada · 2 aceptadas/); assert.match(a.t,/automática 150° \(3 reps\)/);
  assert.match(a.t,/Pendiente de revisión · automática 112° \(2 reps, 2 por decidir\)/);
  assert.match(b.t,/Media revisada · 2 aceptadas/); assert.match(b.t,/Revisión de repeticiones PENDIENTE en 1 medición/);
  const v=A.romRptValor(s.medidas[0]); assert.equal(v.tipo,'revisada'); assert.equal(v.val,163); assert.equal(v.auto,155);
  assert.equal(A.romRptValor(s.medidas[2]).tipo,'pendiente'); assert.equal(A.romRptValor(s.medidas[2]).val,null);
  assert.equal(A.romRptValor(sesion().medidas[0]).tipo,'automatica');
});
chk('[DIF] repeticiones EXCLUIDAS/RECLASIFICADAS se muestran con su estado y NO alimentan la portada ni la media',()=>{
  const s=sesionRevisada(), b=A_(s,{});
  assert.match(b.t,/Repetición 3 · 135°/); assert.match(b.t,/Excluida/); assert.match(b.t,/Reclasificada/);
  assert.match(b.t,/manos a la nuca: tarea funcional/); assert.match(b.t,/Registro de revisión de repeticiones/);
  // la portada del lado derecho no usa la rep 1 (reclasificada): usa la primera aceptada (rep 2 · 128°)
  const a=A_(s,{resumen:true}); assert.doesNotMatch(a.t,/Repetición 1 · 172° · 0:06/); assert.match(a.t,/Repetición 2 · 128° · 0:08/);
});
chk('[DIF] sin repeticiones aceptadas → sin resultado clínico revisado (declarado, nunca un número)',()=>{
  const s=sesionRevisada(); s.medidas[2].revision={estado:'sin-aceptadas',nPendientes:0}; s.medidas[2].revisada=null; s.imagenes[6].rev={estado:'excluida',procedencia:'fisio'}; s.imagenes[7].rev={estado:'excluida',procedencia:'fisio'};
  const a=A_(s,{resumen:true}); assert.match(a.t,/Sin repeticiones aceptadas · automática 112° \(2 reps\) · sin resultado revisado/);
  assert.doesNotMatch(a.t,/112° revisada/);
});
chk('[DIF] B no duplica observaciones ni límites; incluye anexo de originales y registro por medición',()=>{
  const b=A_(sesion(),{});
  assert.equal((b.t.match(/^Observaciones clínicas$/gm)||[]).length,1,'una sola sección de observaciones en B');
  assert.equal((b.t.match(/Estimación angular 2D pendiente de validación clínica formal\. No sustituye la goniometría manual/g)||[]).length,1);
  assert.match(b.t,/Anexo · cuadros originales sin anotar/); assert.match(b.t,/Original sin anotar · Hombro Abducción izq · rep 1/);
  assert.match(b.t,/Registro de la evaluación/); assert.match(b.t,/Trazabilidad/);
  assert.match(b.t,/Imágenes únicas \(anotadas y originales\) insertadas realmente en el PDF: 16\./);   // 8 anotadas + 8 originales
});
chk('[DIF] B agrupa Derecho | Izquierdo por movimiento y declara "No evaluado" al lado ausente',()=>{
  const b=A_(sesion(),{}); const t=b.t;
  const i=t.indexOf('Codo · Flexo-ext. · ROM activo'); assert.ok(i>0,'bloque de codo');
  const seg=t.slice(i,i+600); assert.match(seg,/Derecho/); assert.match(seg,/No evaluado/); assert.match(seg,/Izquierdo/);
});
chk('[DIF] recorte anatómico: caja 1:1 dentro de la imagen, excluye la barra de procedencia, contiene los 3 puntos con margen',()=>{
  assert.equal(typeof A.rptRecorteBox,'function');
  const pts=[{x:230,y:540},{x:300,y:420},{x:350,y:330}], bx=A.rptRecorteBox(pts,928,1732,{w:464,h:832},0.9);   // imagen 2x + barra (1732-1664=68)
  assert.ok(bx && bx.w>0 && bx.h>0);
  assert.ok(bx.x>=0 && bx.y>=0 && bx.x+bx.w<=928 && bx.y+bx.h<=1664+0.5,'dentro de la imagen base (sin barra): '+JSON.stringify(bx));
  assert.ok(Math.abs(bx.w/bx.h-0.9)<0.02,'aspecto del tile');
  pts.forEach(q=>{ const X=q.x*2,Y=q.y*2; assert.ok(X>bx.x+8 && X<bx.x+bx.w-8 && Y>bx.y+8 && Y<bx.y+bx.h-8,'punto '+JSON.stringify(q)+' dentro con margen'); });
  assert.equal(A.rptRecorteBox(null,928,1732,null,0.9),null);
  const full=A.rptRecorteBox([{x:1,y:1},{x:463,y:831}],464,832,{w:464,h:832},0.9); assert.ok(full===null||(full.w===464&&full.h<=832),'puntos que cubren toda la imagen: sin recorte útil o ancho completo');
});
chk('[DIF] C: el veredicto de comparabilidad se imprime ANTES de los números',()=>{
  const l0=sesion(); l0.id='L0'; l0.fecha='2026-12-01'; const l1=sesion(); l1.id='L1';
  const lg=[]; A.construirPDFcomparativo(l0,l1,pac,recPdf(lg),[],{}); const t=txt(lg);
  // F4.2.2 (parche 66): con comparabilidad indeterminada el rótulo es 'DIFERENCIA DESCRIPTIVA' (gris), no 'CAMBIO'.
  // El contrato de ORDEN (veredicto antes del número) se conserva y ahora se exige además que NO aparezca 'CAMBIO' en verde para un par indeterminado.
  const iV=t.indexOf('Comparabilidad clínica:'), iC=t.indexOf('CAMBIO'), iD=t.indexOf('DIFERENCIA DESCRIPTIVA');
  const iN=(iD>=0)?iD:iC; assert.ok(iV>0 && iN>iV,'veredicto antes del cambio: '+iV+' < '+iN);
  assert.ok(t.includes('Comparabilidad no determinada') && iD>0 && iC<0,'par indeterminado: DIFERENCIA DESCRIPTIVA sin CAMBIO');
});
chk('[DIF] goniómetro B: bloques Derecho | Izquierdo por movimiento+tipo; activo y pasivo nunca en el mismo bloque',()=>{
  const a={key:'cod_flex',grupo:'Codo',mov:'Flexión',lado:'der',grado:110,estadoAnatomico:'revisada-fisio',traza:{fuente:'foto',tipoRom:'activo',extremoRango:'confirmado',plano:'sagital-2d',planoConfirmado:true}};
  const b={...a,grado:128,traza:{...a.traza,tipoRom:'pasivo'}}, c={...a,lado:'izq',grado:100};
  const s={id:'G',tipo:'goniometria',fecha:'2026-12-28',medidas:[a,b,c],observaciones:'Datos ficticios.'};
  const lg=[]; A.construirPDFgonio(s,pac,recPdf(lg),[],{}); const t=txt(lg);
  const i1=t.indexOf('Flexión de codo · ROM activo'), i2=t.indexOf('Flexión de codo · ROM pasivo'); assert.ok(i1>0&&i2>0&&i1!==i2,'dos bloques');
  const seg2=t.slice(i2,i2+800); assert.match(seg2,/No evaluado/,'pasivo sin lado izquierdo lo declara');
  assert.match(t,/110°/); assert.match(t,/128°/); assert.match(t,/100°/); assert.match(t,/Registro de la evaluación/);
});
chk('[DIF] clasificador: medidas SIN calc/dir (como las guardadas/finalizadas) resuelven por key — codo → rama codo, abd → rama abducción',()=>{
  // cuadro sintético frontal: brazo derecho lateral elevado
  const lm=[]; for(let i=0;i<33;i++) lm.push({x:0.5,y:0.5,z:0,visibility:1});
  lm[0]={x:0.5,y:0.12,z:-0.3,visibility:1}; lm[11]={x:0.62,y:0.30,z:0,visibility:1}; lm[12]={x:0.38,y:0.30,z:0,visibility:1};
  lm[23]={x:0.58,y:0.62,z:0,visibility:1}; lm[24]={x:0.42,y:0.62,z:0,visibility:1};
  lm[14]={x:0.12,y:0.24,z:0,visibility:1}; lm[16]={x:0.01,y:0.18,z:0,visibility:1};   // der claramente lateral (plano frontal)
  lm[13]={x:0.66,y:0.48,z:0,visibility:1}; lm[15]={x:0.68,y:0.64,z:0,visibility:1};   // izq colgando
  const fr={}; for(let i=0;i<12;i++) fr[i]={t:i*0.1,lm};
  const acc={_fr:fr}, ar=0.5625;
  const rAbd=A.romClasificarRep(acc,{key:'hombro_abd_der',grupo:'Hombro',mov:'Abducción',lado:'Der'},{rep:1,i:5,iIni:2,iFin:8},ar);
  assert.equal(rAbd.tipo,'coherente',JSON.stringify(rAbd));
  const rFlex=A.romClasificarRep(acc,{key:'hombro_flex_der',grupo:'Hombro',mov:'Flexión',lado:'Der'},{rep:1,i:5,iIni:2,iFin:8},ar);
  assert.equal(rFlex.tipo,'abduccion'); assert.equal(rFlex.hacia,'hombro_abd_der');
  const rCodo=A.romClasificarRep(acc,{key:'codo_flex_der',grupo:'Codo',mov:'Flexión',lado:'Der'},{rep:1,i:5,iIni:2,iFin:8},ar);
  assert.ok(['coherente','orientacion','codo-incidental'].includes(rCodo.tipo)); assert.notEqual(rCodo.tipo,'abduccion','un codo nunca se "reclasifica a abducción"');
});
chk('[DIF] tras guardar una goniometría no hay modal "¿medir otra?" (sin confirm de navegación)',()=>{
  assert.doesNotMatch(source,/¿Medir OTRA articulación de este paciente ahora mismo\?/);
  assert.match(source,/Puedes medir otra articulación o cerrar/);
});
chk('A: ≤2 páginas con observaciones largas (stub) y sin la tabla duplicada',()=>{
  const s=sesionRevisada(); s.observaciones=Array(40).fill('Observación clínica larga de prueba.').join(' ');
  const a=A_(s,{resumen:true}); assert.ok(a.p<=2,'páginas A='+a.p);
  assert.equal((a.t.match(/Resumen bilateral por movimiento/g)||[]).length,1);
});
chk('conteo honesto: evidencia no recuperable + no insertable se declaran (B)',()=>{
  const s=sesion(); const ld=loaded(s); ld[1].ok=false; ld[1].dataUrl=null; ld[1].motivo='no recuperable'; ld[3].dataUrl='BAD';
  const log=[]; A.construirPDFrom(s,pac,recPdf(log),ld,{}); const t=txt(log);
  assert.match(t,/Evidencia NO recuperable o pendiente \(2\)/); assert.match(t,/se decodificó pero jsPDF no la pudo insertar/);
});
console.log('\nRESULTADO: '+pass+' PASS / '+fail+' FAIL'); if(fail) process.exit(1);
