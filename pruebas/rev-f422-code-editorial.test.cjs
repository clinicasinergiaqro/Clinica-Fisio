'use strict';
// F4.2.2 (Code) — suite propia: procedencia de demostración (sesión sintética declarada), plurales, control de viuda del
// resumen bilateral, nota de cierre de C ligada a la última tarjeta, CSS del visor móvil y export JSON. Usa el mismo arnés
// (vm + jsPDF grabador) que rev-f422.test.cjs. Diferencial: varios checks FALLAN en el blob 68a74cc0 (solo parche 66).
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const MOD=process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(MOD,'utf8');
function env(){
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){},dataset:{},querySelectorAll:()=>[]});
  const cx={window:{},document:{getElementById:el,createElement:el,head:{appendChild(){}},body:{appendChild(){}},querySelectorAll:()=>[]},navigator:{},console,
    setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:()=>{},confirm:()=>true,Image:function(){}};
  cx.window.addEventListener=()=>{}; cx.window.location={href:'http://localhost/'}; vm.createContext(cx); vm.runInContext(source,cx); return cx;
}
function recPdf(log,H){
  return function(){
    const o={ internal:{pageSize:{getWidth:()=>595.28,getHeight:()=>(H||841.89)},pages:[0,1]},
      setTextColor:(r,g,b)=>log.push({op:'color',rgb:[r,g,b]}), text:(v)=>log.push({op:'text',s:Array.isArray(v)?v.join(' '):String(v)}),
      splitTextToSize:(v,w)=>{ if(Array.isArray(v)) return v; const n=Math.max(8,Math.floor((w||500)/5)); const out=[]; String(v).split('\n').forEach(l=>{ for(let i=0;i<Math.max(1,l.length);i+=n) out.push(l.slice(i,i+n)); }); return out; }, getTextWidth:(v)=>String(v).length*5,
      addImage:(du)=>{ log.push({op:'img',du}); }, addPage:()=>{ o.internal.pages.push(1); log.push({op:'page'}); },
      setPage:()=>{}, getNumberOfPages:()=>o.internal.pages.length-1, setProperties:()=>{}, addFileToVFS:()=>{}, addFont:()=>{}, getFontList:()=>({SinergiaInter:1}), setFont:()=>{}, setFontSize:()=>{},
      setFillColor:()=>{}, setDrawColor:()=>{}, setLineWidth:()=>{}, roundedRect:()=>{}, rect:()=>{}, line:()=>{}, circle:()=>{}, output:()=>'' };
    return new Proxy(o,{get:(t,k)=>k in t?t[k]:(()=>{})});
  };
}
const txt=log=>log.filter(e=>e.op==='text').map(e=>e.s).join('\n');
const flat=s=>String(s).replace(/\s*\n\s*/g,' ');   // las aserciones de frases largas toleran el ajuste de línea del grabador
function med(key,grupo,mov,lado,media,reps,confiable){ return {key,grupo,mov,lado,media,mejor:media+3,reps,de:4,rango:media,min:media-5,max:media+3,confiable,visPct:60,muestras:40,
  traza:{algoVersion:'t',metodo:'pose-2d',plano:'frontal',planoConfirmado:false,tipoRom:'activo',fuente:'video',sourceId:'src1',tipoValor:'media-de-maximos',nRep:reps,evidencia:reps}}; }
function img(key,lado,rep,grado,t,i){ return {key,rep,grupo:'Hombro',mov:'Abducción',lado,etq:key+' rep '+rep,grado,gradoAuto:grado,frameId:i,tSeg:t,sourceId:'src1',cuadro:'pico-rep',cuadroExacto:true,url:'u/'+key+rep,urlOrig:'o/'+key+rep,estado:'sincronizada',pxPts:{P:{x:230,y:540},V:{x:300,y:420},C:{x:350,y:330}},dims:{w:464,h:832}}; }
function loaded(s){ return s.imagenes.map(im=>Object.assign({},im,{ok:true,dataUrl:'data:image/jpeg;base64,'+im.key+im.rep,w:464,h:866,orig:{ok:true,dataUrl:'data:image/jpeg;base64,o'+im.key+im.rep,w:464,h:866}})); }
function sesion(o){
  const s={ id:'S1', tipo:'rom', fuente:'video', fecha:'2027-01-01', horaCreacion:'10:00', fechaHoraISO:'2027-01-01T10:00:00Z', terapeuta:'Fisio Registrado', duracionSeg:20, calidad:{framesValidos:120,algoVersion:'t'},
    medidas:[ med('hombro_abd_izq','Hombro','Abducción','Izq',155,1,true), med('hombro_abd_der','Hombro','Abducción','Der',150,3,true) ],
    imagenes:[ img('hombro_abd_izq','izq',1,146,5.1,31), img('hombro_abd_der','der',1,172,6.0,36), img('hombro_abd_der','der',2,128,8.1,49), img('hombro_abd_der','der',3,166,9.9,60) ],
    fuentes:[{sourceId:'src1',tipo:'video',nombre:'v.mp4',estado:'sincronizada'}], video:{url:'v',estado:'sincronizada'}, observaciones:'Obs de prueba.' };
  s.imagenes.forEach(im=>{ im.rev={estado:'aceptada',procedencia:'fisio',por:'Fisio Registrado'}; });
  s.medidas[0].revision={estado:'revisada',nPendientes:0}; s.medidas[0].revisada={media:146,de:0,n:1,reps:[1],mejor:146,estado:'revisada'};
  s.medidas[1].revision={estado:'revisada',nPendientes:0}; s.medidas[1].revisada={media:155,de:19,n:3,reps:[1,2,3],mejor:172,estado:'revisada'};
  s.revision={estado:'revisada',conteo:{pendiente:0,aceptada:4,excluida:0,reclasificada:0,corregida:0},reps:[],segmentos:[]};
  return Object.assign(s,o||{});
}
const pac={id:'A',name:'Paciente Ficticio',age:40,sexo:'F'};
let pass=0,fail=0; function chk(n,fn){ try{ fn(); pass++; console.log('PASS',n); }catch(e){ fail++; console.log('FAIL',n,'—',e.message); } }
const cx=env(), W=cx.window, A=W.__BIO_TEST;
const A_=(s,o,H)=>{ const log=[]; A.construirPDFrom(s,pac,recPdf(log,H),loaded(s),o||{}); return {log,t:txt(log)}; };
const comp=(a,b)=>{ const log=[]; A.construirPDFcomparativo(a,b,pac,recPdf(log),[],{}); return {log,t:txt(log)}; };

chk('[DIF] C documenta la procedencia de AMBAS sesiones y declara la sintética',()=>{
  const s0=sesion({id:'S0',fecha:'2026-12-01',demo:true,demoSintetica:true,demoOrigen:'copia con ángulos reducidos para demostrar C'});
  const s1=sesion({demo:true,demoOrigen:'video de-identificado analizado con el motor real'});
  const t=flat(comp(s0,s1).t);
  assert.match(t,/Sesión anterior \(1 dic 2026\): SESIÓN SINTÉTICA construida para demostrar el informe/);
  assert.match(t,/Sesión actual \(1 ene 2027\): sesión de prueba\. Origen: video de-identificado/);
  assert.match(t,/SIMULADAS/);
  assert.ok(!comp(sesion({id:'S0',fecha:'2026-12-01'}),sesion()).t.includes('Procedencia'),'sin demo no se imprime procedencia');
});
chk('[DIF] A y B marcan la revisión como SIMULADA (observaciones y registro) solo cuando demo',()=>{
  const s=sesion({demo:true,demoOrigen:'prueba'}); s.revision.reps=[{key:'hombro_abd_der',rep:2,tSeg:8.1,estado:'aceptada',motivo:'ok',procedencia:'fisio',por:'Fisio Registrado',en:'2027-01-01T10:00:00Z'}];
  const tA=flat(A_(s,{resumen:true}).t), tB=flat(A_(s,{}).t);
  assert.match(tA,/Informe de demostración: las revisiones y decisiones que aparecen son SIMULADAS/); assert.match(tA,/Procedencia/); assert.match(tA,/sesión de prueba\. Origen: prueba/);   // (el grabador parte líneas por caracteres)
  assert.match(tB,/Revisión SIMULADA \(demostración\): las decisiones siguientes no son decisiones clínicas reales/);
  const sN=sesion(); sN.revision.reps=s.revision.reps; const tN=A_(sN,{}).t; assert.ok(!/SIMULAD/.test(tN),'sesión clínica: sin marca de simulación');
});
chk('[DIF] plurales correctos: "1 rep" / "3 reps", "1 medición" / "2 mediciones", nunca "(es)"',()=>{
  const s=sesion(); s.medidas[0].revision={estado:'pendiente',nPendientes:1}; s.medidas[0].revisada=null; s.medidas[0].confiable=false;
  const t=A_(s,{}).t; assert.match(t,/\(1 rep, 1 por decidir\)/); assert.match(t,/\(3 reps\)/); assert.match(t,/1 medición con baja confianza/); assert.ok(!/\(es\)/.test(t),'sin "(es)"');
});
chk('[DIF] resumen bilateral: nunca UNA sola fila en la página siguiente (las dos últimas pasan juntas con la leyenda)',()=>{
  // 4 filas con celdas largas + A resumen: forzamos el salto midiendo dónde cae cada fila respecto de los saltos de página
  const s=sesion(); s.medidas=[ med('codo_flex_izq','Codo','Flexión','Izq',112,4,true), med('codo_flex_der','Codo','Flexión','Der',103,4,true), med('hombro_flex_izq','Hombro','Flexión','Izq',171,2,false), med('hombro_flex_der','Hombro','Flexión','Der',106,1,false), med('hombro_abd_izq','Hombro','Abducción','Izq',155,3,true), med('hombro_abd_der','Hombro','Abducción','Der',158,3,true), med('cuello_lat_izq','Cuello','Lateralización','Izq',50,2,false) ];
  s.medidas.forEach(m=>{ m.revision={estado:'pendiente',nPendientes:m.reps}; m.revisada=null; }); s.imagenes=[img('hombro_abd_izq','izq',1,146,5.1,31),img('hombro_abd_der','der',1,172,6.0,36)];
  // página CORTA (560 pt) para que el resumen no quepa completo y la regla de viuda tenga que actuar
  const {log}=A_(s,{},560); let page=0; const rows={};
  log.forEach(e=>{ if(e.op==='page') page++; if(e.op==='text'&&/^(Codo · Flexo-ext\.|Hombro · Flexión|Hombro · Abducción|Cuello · Lateraliz\.)$/.test(e.s)&&rows[e.s]==null) rows[e.s]=page; });
  const pages=Object.values(rows); const last=Math.max(...pages); const enUltima=pages.filter(p=>p===last).length;
  assert.ok(Object.keys(rows).length===4,'4 filas: '+JSON.stringify(rows));
  assert.ok(!pages.every(p=>p===pages[0]),'el fixture debe provocar un salto de página en el resumen: '+JSON.stringify(rows));
  assert.ok(enUltima>=2, 'tras el salto, la última página lleva ≥2 filas (sin viuda): '+JSON.stringify(rows));
});
chk('[DIF] C: la nota de cierre no queda sola en una página nueva (viaja con la última tarjeta)',()=>{
  const mk=(id,f)=>{ const s=sesion({id,fecha:f}); s.medidas=['a','b','c','d','e','f','g','h'].map((k,i)=>med('hombro_'+k+'_izq','Hombro','M'+i,'Izq',90+i,2,true)); s.medidas.forEach(m=>{ m.revision={estado:'pendiente',nPendientes:2}; m.revisada=null; }); return s; };
  const {log}=comp(mk('X','2026-12-01'),mk('Y','2027-01-01')); let page=0, lastCard=-1, cierre=-1;
  log.forEach(e=>{ if(e.op==='page') page++; if(e.op==='text'&&e.s==='No comparable') lastCard=page; if(e.op==='text'&&/^Cambio = Después menos Antes/.test(e.s)) cierre=page; });
  assert.ok(lastCard>=0&&cierre>=0,'hay tarjetas y nota'); assert.equal(cierre,lastCard,'la nota de cierre va en la misma página que la última tarjeta');
});
chk('[DIF] portada ROM: la línea "Revisada" no repite el grado de la insignia',()=>{ const t=A_(sesion(),{resumen:true}).t; assert.match(t,/Revisada \(valor superior\) · 1 aceptada/); assert.ok(!/Revisada 146° · 1 aceptada/.test(t)); });
chk('[DIF] CSS móvil: visor de repetición anclado al viewport y contenedor de foto sin encoger; pies de foto con elipsis',()=>{
  assert.match(source,/\.bio-romv\{position:fixed;inset:0/); assert.match(source,/\.bio-romv-wrap\{[^}]*flex:0 0 auto\}/);
  assert.deepEqual(A.rptClip(['uno','dos','tres','cuatro ·','cinco'],4),['uno','dos','tres','cuat…']); assert.deepEqual(A.rptClip(['uno','dos'],4),['uno','dos']);
  assert.equal(A.pl(1,'rep','reps'),'1 rep'); assert.equal(A.pl(3,'medición','mediciones'),'3 mediciones');
});
chk('[DIF] export JSON de sesión conserva demo/demoSintetica/demoOrigen (y no inventa cuando no son demo)',()=>{
  assert.match(source,/if\(s\.demoSintetica===true\) data\.demoSintetica=true; if\(s\.demoOrigen\) data\.demoOrigen=String\(s\.demoOrigen\)/);
  assert.notEqual(A.reporteFirma(sesion({demo:true}),pac),A.reporteFirma(sesion(),pac));
});
console.log('RESULTADO: '+pass+' PASS / '+fail+' FAIL'); process.exitCode=fail?1:0;
