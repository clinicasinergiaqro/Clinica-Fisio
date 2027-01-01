// FASE 4.2.1 §2–§4 — TRAZABILIDAD + EDITORIAL + CONFIRMACIÓN INDIVIDUAL (Code). Diferencial: pasa en el
// candidato, FALLA en la base post-parche ChatGPT (blob fc67256; `scratchpad/f421/medidor.PARCHE_fc67256.js`).
//   node pruebas/rev-f421-code-trazabilidad.test.cjs                           (candidato)
//   node pruebas/rev-f421-code-trazabilidad.test.cjs <ruta/medidor.BASE.js>    (base: los [DIF] fallan)
// Cubre: portada declara auto→manual con tiempo exacto; cada cuadro de B lleva tiempo m:ss.mmm + nº de cuadro +
// ARCHIVO de origen; el registro de revisión imprime tiempo exacto y la confirmación individual; el profesional se
// identifica SOLO si está registrado; la leyenda del resumen bilateral nunca queda huérfana; aceptar una repetición
// discordante o de BAJA confianza exige motivo (fail-closed) y el lote no acepta baja confianza; C explica el
// motivo real de la indeterminación y las columnas no se enciman (se envuelven). Datos sintéticos, sin red.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const MOD=process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(MOD,'utf8');
function env(){
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){},dataset:{},querySelectorAll:()=>[]});
  const cx={window:{},document:{getElementById:el,createElement:el,head:{appendChild(){}},body:{appendChild(){}},querySelectorAll:()=>[]},navigator:{},console,
    setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:()=>{},confirm:()=>true,Image:function(){}};   // SIN prompt → fail-closed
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
function med(key,grupo,mov,lado,media,reps,de,confiable,extra){
  return Object.assign({key,grupo,mov,lado,media,mejor:media+3,reps,de,rango:media,min:media-5,max:media+3,confiable,visPct:60,muestras:40,
    traza:{algoVersion:'bio-2d-test',metodo:'pose-2d',plano:'frontal',planoConfirmado:false,tipoRom:'activo',fuente:'video',sourceId:'src1',tipoValor:'media-de-maximos',nRep:reps,evidencia:reps}},extra||{});
}
function img(key,lado,rep,grado,t,i,opts){ return Object.assign({key,rep,grupo:'Hombro',mov:'Abducción',lado,etq:key+' rep '+rep,grado,gradoAuto:grado,frameId:i,tSeg:t,sourceId:'src1',cuadro:'pico-rep',cuadroExacto:true,url:'u/'+key+'_'+rep,urlOrig:'o/'+key+'_'+rep,estado:'sincronizada',
  pxPts:{P:{x:230,y:540},V:{x:300,y:420},C:{x:350,y:330}},dims:{w:464,h:832}},opts||{}); }
function loaded(s){ return s.imagenes.map(im=>Object.assign({},im,{ok:true,dataUrl:'data:image/jpeg;base64,'+im.key+im.rep,w:464,h:866,orig:{ok:true,dataUrl:'data:image/jpeg;base64,o'+im.key+im.rep,w:464,h:866}})); }
function sesion(){
  const s={ id:'S1', tipo:'rom', fuente:'video', fecha:'2027-01-01', horaCreacion:'10:00', fechaHoraISO:'2027-01-01T10:00:00Z', terapeuta:'Fisio Registrado', duracionSeg:20, calidad:{framesValidos:120,algoVersion:'bio-2d-test'},
    medidas:[ med('hombro_abd_izq','Hombro','Abducción','Izq',155,3,4,true,{traza:{metodo:'pose-2d',plano:'frontal',planoConfirmado:false,tipoRom:'activo',fuente:'video',sourceId:'src1',objetivo:true}}),
              med('hombro_abd_der','Hombro','Abducción','Der',150,3,6,true,{traza:{metodo:'pose-2d',plano:'frontal',planoConfirmado:false,tipoRom:'activo',fuente:'video',sourceId:'src1',objetivo:true}}),
              med('codo_flex_izq','Codo','Flexión','Izq',112,2,10,true) ],
    imagenes:[ img('hombro_abd_izq','izq',1,146,5.1,31,{manual:{val:146},revision:'manual',gradoAuto:150}), img('hombro_abd_izq','izq',2,179,7.9,48), img('hombro_abd_izq','izq',3,135,9.2,56),
               img('hombro_abd_der','der',1,172,6.0,36), img('hombro_abd_der','der',2,128,8.1,49), img('hombro_abd_der','der',3,166,9.9,60),
               img('codo_flex_izq','izq',1,112,12.0,80), img('codo_flex_izq','izq',2,115,14.0,92) ],
    fuentes:[{sourceId:'src1',tipo:'video',nombre:'v.mp4',estado:'sincronizada'}], video:{url:'v',estado:'sincronizada'}, observaciones:'Obs de prueba.' };
  const rv=(estado,extra)=>Object.assign({estado,procedencia:'fisio',por:'Fisio Registrado'},extra||{});
  s.imagenes[0].rev=rv('corregida'); s.imagenes[1].rev=rv('aceptada'); s.imagenes[2].rev=rv('excluida',{motivo:'manos a la nuca'});
  s.imagenes[3].rev=rv('reclasificada',{hacia:'hombro_flex_der',motivo:'sube al frente'}); s.imagenes[4].rev=rv('aceptada',{motivo:'verificado',confirmacionIndividual:true,bajaConfianza:true}); s.imagenes[5].rev=rv('aceptada');
  s.imagenes[6].rev={estado:'pendiente',procedencia:'auto',sugerencia:'revisar'}; s.imagenes[7].rev={estado:'pendiente',procedencia:'auto',sugerencia:'revisar'};
  s.medidas[0].revision={estado:'revisada',nPendientes:0}; s.medidas[0].revisada={media:163,de:17,n:2,reps:[1,2],mejor:179,estado:'revisada'};
  s.medidas[1].revision={estado:'revisada',nPendientes:0}; s.medidas[1].revisada={media:147,de:19,n:2,reps:[2,3],mejor:166,estado:'revisada'};
  s.medidas[2].revision={estado:'pendiente',nPendientes:2}; s.medidas[2].revisada=null;
  s.revision={estado:'pendiente',conteo:{pendiente:2,aceptada:3,excluida:1,reclasificada:1,corregida:1},reps:[
    {key:'hombro_abd_izq',rep:3,tSeg:9.2,estado:'excluida',motivo:'manos a la nuca',procedencia:'fisio',por:'Fisio Registrado',en:'2027-01-01T10:00:00Z'},
    {key:'hombro_abd_der',rep:2,tSeg:8.1,estado:'aceptada',motivo:'verificado',procedencia:'fisio',por:'Fisio Registrado',confirmacionIndividual:true,bajaConfianza:true,en:'2027-01-01T10:00:00Z'}],segmentos:[]};
  return s;
}
const pac={id:'A',name:'Paciente Ficticio',age:40,sexo:'F'};
let pass=0,fail=0; function chk(name,fn){ try{ fn(); pass++; console.log('PASS',name); }catch(e){ fail++; console.log('FAIL',name,'—',e.message); } }
const cx=env(), W=cx.window, A=W.__BIO_TEST;
const A_=(s,o)=>{ const log=[]; A.construirPDFrom(s,pac,recPdf(log),loaded(s),o||{}); return {log,t:txt(log)}; };

chk('[DIF] portada: repetición corregida a mano declara automático→manual y tiempo EXACTO (m:ss.mmm)',()=>{
  const t=A_(sesion(),{resumen:true}).t.split('Resumen bilateral')[0];
  assert.match(t,/Repetición 1 · 146° \(corregido a mano; automático 150°\) · 0:05\.100/);
  assert.doesNotMatch(t,/· 0:05 ·|· 0:05\n/);
});
chk('[DIF] B: cada cuadro lleva tiempo exacto + nº de cuadro + ARCHIVO de origen (no el id interno)',()=>{
  const t=A_(sesion(),{}).t;
  assert.match(t,/Tiempo 0:07\.900 · Cuadro 48 · pico de la repetición · archivo v\.mp4/);
  assert.match(t,/Tiempo 0:12\.000 · Cuadro 80 · pico de la repetición · archivo v\.mp4/);
  assert.doesNotMatch(t,/Tiempo 7\.9 s/);
  assert.match(t,/Original sin anotar · Hombro Abducción izq · rep 2 · 0:07\.900/);
});
chk('[DIF] registro de revisión: tiempo exacto + "confirmación individual (medición de baja confianza)"',()=>{
  const t=A_(sesion(),{}).t;
  assert.match(t,/rep 3 · 0:09\.200: Excluida · motivo: manos a la nuca/);
  assert.match(t,/rep 2 · 0:08\.100: Aceptada · motivo: verificado · fisioterapeuta Fisio Registrado · confirmación individual \(medición de baja confianza\)/);
});
chk('[DIF] profesional responsable SOLO si está registrado (nunca "undefined" ni placeholder)',()=>{
  const t1=A_(sesion(),{}).t; assert.match(t1,/Profesional responsable de la sesión: Fisio Registrado · 2027-01-01 10:00/);
  const s2=sesion(); s2.terapeuta=''; const t2=A_(s2,{}).t; assert.doesNotMatch(t2,/Profesional responsable/); assert.doesNotMatch(t2,/undefined/);
  const s3=sesion(); delete s3.terapeuta; assert.doesNotMatch(A_(s3,{}).t,/Profesional responsable/);
});
chk('leyenda del resumen bilateral viaja con la tabla (misma página que la última fila) en A y B',()=>{
  [{resumen:true},{}].forEach(o=>{ const {log}=A_(sesion(),o); const T=log.filter(e=>e.op==='text'||e.op==='page');
    const iFila=T.findIndex(e=>e.op==='text'&&/^Codo · Flexo-ext\./.test(e.s)); const iLey=T.findIndex((e,i)=>i>iFila&&e.op==='text'&&/^Revisada = media de las repeticiones/.test(e.s));
    assert.ok(iFila>=0&&iLey>iFila,'fila y leyenda presentes'); assert.ok(!T.slice(iFila,iLey).some(e=>e.op==='page'),'sin salto de página entre la última fila y la leyenda'); });
});
chk('[DIF] aceptar una repetición DISCORDANTE o de BAJA confianza exige motivo (fail-closed); el lote no acepta baja confianza',()=>{
  const BIO=W.__BIO_FR.BIO;
  BIO._romMedidas=[{key:'k_baja',media:100,reps:1,confiable:false},{key:'k_ok',media:120,reps:2,confiable:true}];
  BIO._romEv={ k_baja:[{rep:1,t:1,gradoAuto:100,rev:{estado:'pendiente',procedencia:'auto',sugerencia:'aceptar'}}],
               k_ok:[{rep:1,t:2,gradoAuto:120,rev:{estado:'pendiente',procedencia:'auto',sugerencia:'aceptar'}},{rep:2,t:3,gradoAuto:118,rev:{estado:'pendiente',procedencia:'auto',sugerencia:'revisar',tarea:'codo-incidental'}}] };
  W.BIO_romRevAceptarCoherentes();
  assert.equal(BIO._romEv.k_baja[0].rev.estado,'pendiente','lote: baja confianza sigue pendiente');
  assert.equal(BIO._romEv.k_ok[0].rev.estado,'aceptada','lote: coherente con confianza favorable'); assert.equal(BIO._romEv.k_ok[1].rev.estado,'pendiente','lote: la señalada sigue pendiente');
  A.romRevEstado('k_baja',0,'aceptada',{}); assert.equal(BIO._romEv.k_baja[0].rev.estado,'pendiente','baja confianza sin motivo → no se acepta');
  A.romRevEstado('k_ok',1,'aceptada',{}); assert.equal(BIO._romEv.k_ok[1].rev.estado,'pendiente','discordante sin motivo → no se acepta');
  A.romRevEstado('k_ok',1,'aceptada',{motivo:'el codo se flexiona como parte del gesto; verificado'}); assert.equal(BIO._romEv.k_ok[1].rev.estado,'aceptada'); assert.equal(BIO._romEv.k_ok[1].rev.confirmacionIndividual,true); assert.equal(BIO._romEv.k_ok[1].rev.bajaConfianza,false);
  A.romRevEstado('k_baja',0,'aceptada',{motivo:'brazo visible de frente, trayectoria lateral verificada'}); assert.equal(BIO._romEv.k_baja[0].rev.estado,'aceptada'); assert.equal(BIO._romEv.k_baja[0].rev.bajaConfianza,true);
  A.romRevEstado('k_ok',0,'excluida',{motivo:'x'}); assert.equal(BIO._romEv.k_ok[0].rev.estado,'excluida','excluir nunca exige confirmación extra');
});
chk('[DIF] C: la indeterminación explica su motivo real y las columnas no-comparables se envuelven con fecha',()=>{
  const s1=sesion(), s0=sesion(); s0.id='S0'; s0.fecha='2026-12-01'; s0.medidas[0].revisada.media=148; s0.medidas[1].revisada.media=140;
  const log=[]; A.construirPDFcomparativo(s0,s1,pac,recPdf(log),[],{}); const t=txt(log);
  assert.match(t,/Comparabilidad clínica: Comparabilidad no determinada/);
  assert.match(t,/Motivo: .*plano no confirmado/); assert.doesNotMatch(t,/Una medición no registró protocolo\/condiciones/);
  assert.match(t,/1 dic 2026 · 112° activo/); assert.match(t,/1 ene 2027 · 112° activo/);   // no-comparable: codo pendiente, ambas columnas con su fecha
});
chk('[DIF] C: no lista movimientos que ninguna sesión midió; evidencia ROM emparejada por key+rep y compacta (2 pares por página)',()=>{
  const s1=sesion(), s0=sesion(); s0.id='S0'; s0.fecha='2026-12-01';
  // ambas sesiones traen además 2 medidas vacías (como finalizarMedidas): NO deben aparecer como "No comparable"
  [s0,s1].forEach(s=>{ s.medidas.push({key:'cuello_lat_izq',grupo:'Cuello',mov:'Lateralización',lado:'Izq',media:null,reps:0}); s.medidas.push({key:'hombro_ext_der',grupo:'Hombro',mov:'Extensión',lado:'Der',media:null,reps:0}); });
  const log=[]; A.construirPDFcomparativo(s0,s1,pac,recPdf(log),[],{}); const t=txt(log);
  assert.doesNotMatch(t,/Cuello Lateralización/); assert.doesNotMatch(t,/Hombro Extensión/); assert.doesNotMatch(t,/Falta una de las dos mediciones/);
  const ia=s0.imagenes.map(im=>Object.assign({},im,{ok:true,dataUrl:'data:image/jpeg;base64,a'+im.rep,etq:'A '+im.key+' rep '+im.rep})), ib=s1.imagenes.map(im=>Object.assign({},im,{ok:true,dataUrl:'data:image/jpeg;base64,b'+im.rep,etq:'B '+im.key+' rep '+im.rep}));
  ib.pop();   // la última repetición de "después" no tiene pareja
  const pares=A.cmpParesEvidencia?A.cmpParesEvidencia(ia,ib):W.__BIO_TEST.cmpParesEvidencia(ia,ib);
  const completos=pares.filter(q=>q.antes&&q.despues); assert.equal(completos.length,ib.length,'cada rep de A casa con la MISMA key+rep de B'); completos.forEach(q=>{ assert.equal(q.antes.key,q.despues.key); assert.equal(q.antes.rep,q.despues.rep); });
  const log2=[]; A.construirPDFcomparativo(s0,s1,pac,recPdf(log2),pares,{}); const t2=txt(log2);
  assert.match(t2,/Evidencia visual · antes \/ después \(misma articulación, movimiento, lado y repetición\)/); assert.match(t2,/Evidencia sin pareja equivalente/);
  const pEv=log2.filter(e=>e.op==='page').length; assert.ok(pEv<=1+Math.ceil(completos.length/2)+2,'evidencia compacta: páginas='+(1+pEv));
});
console.log('\nRESULTADO: '+pass+' PASS / '+fail+' FAIL'); process.exit(fail?1:0);
