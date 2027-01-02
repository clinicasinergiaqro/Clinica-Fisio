'use strict';
const {A,cx,pac,sesion,loaded,recPdf,txt,W}=require('./fixture.cjs'), assert=require('node:assert/strict');
let ok=0,bad=0;
async function test(name,fn){try{await fn();ok++;console.log('PASS',name)}catch(e){bad++;console.log('FAIL',name,String(e.message).slice(0,88))}}
function pdf(s,opts){const log=[]; A.construirPDFrom(s,pac,recPdf(log),loaded(s),opts);return log}
(async()=>{
await test('E separado, sin fotos, conserva registro',()=>{
 const log=pdf(sesion(),{anexo:true});assert.match(txt(log),/E · Registro de mediciones/);assert.match(txt(log),/Registro de revisión de repeticiones/);assert.ok(!log.some(e=>e.op==='img'&&e.du.includes('hombro')));
});
await test('A y E mutuamente excluyentes',()=>assert.throws(()=>pdf(sesion(),{resumen:true,anexo:true})));
for(const [k,v] of Object.entries({lado:'der',grupo:'Muñeca',mov:'Flexión',tipoRom:'pasivo',sourceId:'otro'})){
 await test('Rechazo previo a descarga por '+k,async()=>{
 const s=sesion();s.imagenes=[{...s.imagenes[0],[k]:v}];const out=await A.romImgsParaPdf(s);
 assert.equal(out[0].ok,false);assert.match(out[0].motivo,/inconsistente/);
 });
 if(k!=='sourceId')await test('Vigencia por '+k,()=>{const s=sesion(),f=A.reporteFirma(s,pac);s.imagenes[0][k]=v;assert.ok(f!==A.reporteFirma(s,pac))});
}
await test('Ficha D bloquea lado opuesto',()=>{let s=sesion();cx.document.createElement=()=>({getContext:()=>new Proxy({},{get:()=>()=>{}})});assert.throws(()=>A.fichaCanvas(s,{...s.imagenes[0],lado:'der'},{naturalWidth:300,naturalHeight:500},{}),/Verificar lado/)});
await test('B impide insertar foto de otra región',()=>{
 let s=sesion();s.imagenes[0].grupo='Muñeca';const log=pdf(s,{});assert.ok(!log.some(e=>e.op==='img'&&e.du.endsWith('hombro_abd_izq1')));assert.match(txt(log),/inconsistente/);
});
await test('Comparativo se cancela si se sustituye el expediente durante la carga',async()=>{
 const a=sesion(),b=sesion();b.id='S2';a.imagenes=[];b.imagenes=[];
 const p={...pac,biomecanica:[a,b]}; cx.currentPatient=p; W.__BIO_FR.BIO.cmp={idA:a.id,idB:b.id};
 let builds=0;W.jsPDF=function(){builds++;return new (recPdf([]))()};
 const task=W.BIO_cmpPDF();cx.currentPatient={...pac,id:'B',biomecanica:[]};await task;assert.equal(builds,0)
});
for(const action of ['cerrar','editar','reabrir','estable'])await test('Comparativo durante la carga / '+action,async()=>{
 const a=sesion(),b=sesion();b.id='S2';a.imagenes=[];b.imagenes=[];
 cx.currentPatient={...pac,biomecanica:[a,b]};const bio=W.__BIO_FR.BIO;bio.cmp={idA:a.id,idB:b.id};
 let builds=0;W.jsPDF=function(){builds++;return new (recPdf([]))()};
 const task=W.BIO_cmpPDF();
 if(action==='cerrar')W.BIO_cmpCerrar();
 if(action==='editar')b.observaciones='cambio';
 if(action==='reabrir')bio.cmp={...bio.cmp};
 await task;assert.equal(builds,action==='estable'?1:0);
});
console.log({ok,bad});process.exitCode=bad?1:0;
})();
