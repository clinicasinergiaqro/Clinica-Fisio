'use strict';
// O761 §2 — REV75 "Laboratorio de Movimiento". Contrato del motor de página + adaptadores
// (agrupación, <=4 tomas/página, A4-only, nota paginada, evidencia faltante declarada, foto del
// MISMO cuadro — nunca arco desde grado —, comparabilidad honesta). SIN PHI, datos sintéticos.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const MOD=process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(MOD,'utf8');
function env(){
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){},contains:()=>false},appendChild(){},remove(){},addEventListener(){},querySelector:()=>null,dataset:{},getContext:()=>({}),toDataURL:()=>'data:,'});
  const cx={window:{},document:{getElementById:()=>null,createElement:el,head:{appendChild(){}},body:{appendChild(){}},querySelector:()=>null},navigator:{},console,
    setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:()=>{},confirm:()=>true,
    URL:{createObjectURL:()=>'blob:x',revokeObjectURL(){}},Date,Math,JSON,Promise,Object,Array,Number,String,isFinite,Infinity,NaN,RegExp};
  vm.createContext(cx);vm.runInContext(source,cx);return cx;
}
// Mock jsPDF A4 que registra eventos (text/img/page) para inspección.
function makePDF(W=595,H=842){
  const vfs={},ev=[],pages=[1];let pg=1;
  const doc={
    internal:{pageSize:{getWidth:()=>W,getHeight:()=>H}},
    existsFileInVFS:(f)=>!!vfs[f],addFileToVFS:(f,d)=>{vfs[f]=d;},addFont:()=>{},
    setTextColor(){},setFont(){},setFontSize(){},getTextWidth:(s)=>String(s).length*5, // ~5pt/char -> cabe en 525
    text(t,x,y,o){ev.push({k:'text',p:pg,t:String(t),x,y});},
    setFillColor(){},rect(){},
    addImage(du,f,x,y,w,h){ if(du==='BAD')throw new Error('bad'); ev.push({k:'img',p:pg,du:String(du).slice(0,12),x,y,w,h}); },
    saveGraphicsState(){},restoreGraphicsState(){},
    splitTextToSize:(s)=>String(s||'').length>110?['l1','l2','l3']:(String(s||'')?String(s).split('§'):['']),
    addPage(){pg++;pages.push(pg);},save(){doc._saved=(doc._saved||0)+1;},output:()=>new Uint8Array(0),
    _ev:ev,_pages:()=>pg
  };
  return doc;
}
let pass=0,fail=0;const chk=(n,f)=>{try{f();pass++;console.log('PASS',n);}catch(e){fail++;console.log('FAIL',n,'—',e.message);}};
const cx=env(),A=cx.window.__BIO_TEST||{};
const jsC=function(){ return makePDF(); }; // ctor compatible con "new jsC({...})"

// Helpers de datos sintéticos
const IMG='data:image/jpeg;base64,/9j/AAAA'; // marcador de foto anotada
function img(key,rep,grado,ok){ return {ok:ok!==false,key,rep,etq:'Toma '+rep,grado,w:1600,h:1200,dataUrl:IMG}; }
function imgSin(key,rep,motivo){ return {ok:false,key,rep,etq:'Toma '+rep,grado:null,motivo:motivo||'no recuperable'}; }
function med(key,grupo,mov,lado,extra){ return Object.assign({key,grupo,mov,lado,media:(extra&&extra.media!=null?extra.media:90),confiable:(extra&&extra.confiable!=null?extra.confiable:true),traza:(extra&&extra.traza)||{}},extra&&extra.mas||{}); }

chk('agrupa por key y pagina <=4 (5 reps -> 4+1)',()=>{
  const s={id:'S',tipo:'rom',fecha:'2026-10-08',medidas:[med('rod_flex_der','Rodilla','Flexión','der')]};
  const imgs=[1,2,3,4,5].map(r=>img('rod_flex_der',r,40+r));
  const gr=A.rev75Grupos(s,imgs,{});
  assert.equal(gr.length,2,'2 páginas');
  assert.equal(gr[0].items.length,4);assert.equal(gr[1].items.length,1);
  gr.forEach(p=>assert.ok(p.items.length>=1&&p.items.length<=4,'<=4 por página'));
});
chk('columnas: 4 ítems -> 2 columnas; 3 -> 1 (vertical, como el modelo)',()=>{
  const s={id:'S',tipo:'rom',medidas:[med('rod_flex_der','Rodilla','Flexión','der')]};
  const g4=A.rev75Grupos(s,[1,2,3,4].map(r=>img('rod_flex_der',r,40)),{});
  const g3=A.rev75Grupos(s,[1,2,3].map(r=>img('rod_flex_der',r,40)),{});
  assert.equal(g4[0].columnas,2);assert.equal(g3[0].columnas,1);
});
chk('título y subtítulo del grupo (Flexión de rodilla · Lado derecho)',()=>{
  const s={id:'S',tipo:'rom',medidas:[med('rod_flex_der','Rodilla','Flexión','der',{traza:{tipoRom:'activo',plano:'sagital'}})]};
  const gr=A.rev75Grupos(s,[img('rod_flex_der',1,49)],{});
  assert.equal(gr[0].titulo,'Flexión de rodilla');
  assert.match(gr[0].subtitulo,/Lado derecho/);assert.match(gr[0].subtitulo,/ROM activo/);
});
chk('evidencia faltante se DECLARA (img null + sinTxt), no se omite',()=>{
  const s={id:'S',tipo:'rom',medidas:[med('rod_flex_der','Rodilla','Flexión','der')]};
  const gr=A.rev75Grupos(s,[img('rod_flex_der',1,49),imgSin('rod_flex_der',2,'pendiente de subida')],{});
  const it=gr[0].items;assert.equal(it.length,2);
  assert.equal(it[1].img,null);assert.match(it[1].sinTxt,/Sin evidencia/);assert.match(it[1].sinTxt,/pendiente de subida/);
});
chk('confianza limitada -> estado y nota honestos (no inventa "ok")',()=>{
  const s={id:'S',tipo:'rom',medidas:[med('rod_flex_der','Rodilla','Flexión','der',{confiable:false})]};
  const gr=A.rev75Grupos(s,[img('rod_flex_der',1,49)],{});
  assert.match(gr[0].estado,/confianza limitada/i);
  assert.match(gr[0].nota,/Confianza limitada/);
});
chk('resumen (A) = mejor toma por grupo (1 ítem)',()=>{
  const s={id:'S',tipo:'rom',medidas:[med('rod_flex_der','Rodilla','Flexión','der')]};
  const gr=A.rev75Grupos(s,[1,2,3].map(r=>img('rod_flex_der',r,40+r)),{resumen:true});
  assert.equal(gr.length,1);assert.equal(gr[0].items.length,1);
});
chk('motor de página EXIGE A4 (no-A4 lanza)',()=>{
  const bad=makePDF(612,792);
  assert.throws(()=>A.rev75Pagina(bad,{titulo:'x',estado:'e',items:[{etiqueta:'a',grado:10,w:1,h:1,img:IMG}]},{'Inter-Regular.ttf':'x','Inter-Bold.ttf':'x','Lora_400Regular.ttf':'x','logo.png':'x'},()=>{}),/A4/);
});
chk('nota > 2 filas -> lanza (paginar, no truncar)',()=>{
  const d=makePDF();
  const notaLarga='x'.repeat(200);
  assert.throws(()=>A.rev75Pagina(d,{titulo:'T',estado:'E',nota:notaLarga,items:[{etiqueta:'a',grado:10,w:1,h:1,img:IMG}]},
    {'Inter-Regular.ttf':'x','Inter-Bold.ttf':'x','Lora_400Regular.ttf':'x','logo.png':'x'},(doc,m,r)=>{}),/nota/);
});
chk('draw usa la FOTO del cuadro (addImage con la dataUrl), NO arco desde grado',()=>{
  const s={id:'S',tipo:'rom',fecha:'2026-10-08',medidas:[med('rod_flex_der','Rodilla','Flexión','der')]};
  const doc=A.construirPDFrom75(s,{id:'p'},jsC,[img('rod_flex_der',1,49),img('rod_flex_der',2,46)],{});
  const imgs=doc._ev.filter(e=>e.k==='img');
  // el logo (PNG) + una foto por toma; la foto se dibuja desde la dataUrl provista, no se genera arco
  assert.ok(imgs.some(e=>e.du.indexOf('data:image')===0||e.du.indexOf('/9j/')>=0),'dibuja la foto del cuadro');
});
chk('construirPDFrom75 A/B producen páginas; E = anexo técnico',()=>{
  const s={id:'S',tipo:'rom',fecha:'2026-10-08',medidas:[med('rod_flex_der','Rodilla','Flexión','der',{media:49})]};
  const imgs=[img('rod_flex_der',1,49),img('rod_flex_der',2,46)];
  const B=A.construirPDFrom75(s,{id:'p'},jsC,imgs,{});assert.ok(B._pages()>=1);
  const Ar=A.construirPDFrom75(s,{id:'p'},jsC,imgs,{resumen:true});assert.ok(Ar._pages()>=1);
  const E=A.construirPDFrom75(s,{id:'p'},jsC,imgs,{anexo:true});
  assert.ok(E._ev.some(e=>e.k==='text'&&/Anexo t[eé]cnico/i.test(e.t)),'E lleva cabecera de anexo');
});
chk('comparativo: comparable solo si misma identidad + confianza; si no, "No comparable"+motivo',()=>{
  const A1={id:'A',tipo:'rom',medidas:[med('rod_flex_der','Rodilla','Flexión','der',{traza:{tipoRom:'activo'}})]};
  const B1={id:'B',tipo:'rom',medidas:[med('rod_flex_der','Rodilla','Flexión','der',{traza:{tipoRom:'activo'}})]};
  const iA=[img('rod_flex_der',1,40)],iB=[img('rod_flex_der',1,55)];
  const par=A.rev75Pares(A1,B1,iA,iB)[0];
  assert.equal(par.comparable,true);assert.match(par.delta,/\+15/);
  // distinto tipo de ROM -> no comparable
  const B2={id:'B',tipo:'rom',medidas:[med('rod_flex_der','Rodilla','Flexión','der',{traza:{tipoRom:'pasivo'}})]};
  const par2=A.rev75Pares(A1,B2,iA,iB)[0];
  assert.equal(par2.comparable,false);assert.match(par2.motivo,/tipo de ROM/);
});
console.log({pass,fail});process.exitCode=fail?1:0;
