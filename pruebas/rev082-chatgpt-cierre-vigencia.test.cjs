// REV08.2 — Pruebas adicionales independientes de ChatGPT. Un reportePdf
// guardado no debe reusarse si el contenido clínico que representa cambió, y el botón directo de la tarjeta
// no puede saltarse la comprobación. Carga el módulo REAL con vm + stubs (Storage/jsPDF/saveDB simulados,
// SIN red, SIN pacientes reales) y usa los hooks __BIO_TEST + BIO_pdf/BIO_verPdf reales. No modifica ni
// relaja ninguna suite protegida de ChatGPT.
'use strict';
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm'), assert=require('node:assert/strict');
const crypto=require('node:crypto').webcrypto;
const SRC=fs.readFileSync(process.env.SINERGIA_JS||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');

// jsPDF simulado: cualquier método desconocido es no-op; output() devuelve un Blob; registra fuentes sin fallar.
function jsPDFStub(){
  return function(){
    const api={
      internal:{ pageSize:{getWidth:()=>595.28,getHeight:()=>841.89}, getNumberOfPages:()=>1, pages:[null,{}] },
      output:()=> (typeof Blob!=='undefined'?new Blob(['%PDF-1.4'],{type:'application/pdf'}):Buffer.from('%PDF-1.4')),
      getFontList:()=>({}), addFileToVFS(){}, addFont(){},
      splitTextToSize:(v)=>Array.isArray(v)?v:[String(v)]
    };
    return new Proxy(api,{ get:(o,k)=> (k in o?o[k]:(()=>{})), set:(o,k,v)=>{o[k]=v;return true;} });
  };
}

// Construye un contexto fresco con el módulo cargado. `opts.fbStorage` controla la subida simulada.
function cargar(opts){
  opts=opts||{};
  const win={};
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},removeChild(){},addEventListener(){},setAttribute(){},getContext:()=>({}),dataset:{}});
  const opens=[]; const saves=[];
  const cx={
    window:win, document:{getElementById:el,createElement:el,querySelector:()=>null,head:{appendChild(){}},body:{appendChild(){},removeChild(){}}},
    navigator:{}, console, crypto, setTimeout:(f)=>{try{f&&f();}catch(_){}return 0;}, clearTimeout, Blob,
    atob:(b)=>Buffer.from(b,'base64').toString('binary'), btoa:(s)=>Buffer.from(s,'binary').toString('base64'),
    File:(typeof File!=='undefined'?File:require('node:buffer').File), URL,
    showToast(){}, confirm:()=>true, fechaHoy:undefined, usuarioActual:undefined,
    currentPatient:null, saveDB:async(k,arr)=>{ saves.push(arr&&arr[0]); return {ok:true,guardados:1}; },
    renderExpediente:()=>{}, fbStorage:opts.fbStorage||undefined
  };
  cx.window.open=(u)=>{ opens.push(u); };
  cx.window.jspdf={ jsPDF: jsPDFStub() };
  vm.createContext(cx);
  vm.runInContext(SRC,cx);
  return { cx, T:cx.window.__BIO_TEST, BIO_pdf:cx.window.BIO_pdf, BIO_verPdf:cx.window.BIO_verPdf, opens, saves };
}

// Sesión de goniometría ficticia (sin PHI).
function sesGonio(obs){
  return { id:'S1', tipo:'goniometria', fecha:'2026-12-29', terapeuta:'FISIO',
    observaciones:obs||'', hallazgos:[],
    medidas:[{ key:'cod_flex', grupo:'Codo', mov:'Flexión', lado:'der', grado:90, estadoAnatomico:'revisada-fisio',
               traza:{fuente:'foto', tipoRom:'activo', plano:'sagital', planoConfirmado:true, cuadro:'pico'} }],
    imagenes:[{ etq:'Codo flexión der', url:'https://stub/anot.jpg', urlOrig:'https://stub/orig.jpg', estado:'sincronizada', grado:90 }] };
}


(async()=>{
let pass=0,fail=0;
function check(name,ok){if(ok){pass++;console.log('PASS '+name);}else{fail++;console.error('FAIL '+name);}}
function fixture(){
 const {cx,T}=cargar(); const p={id:'A',name:'Demo',biomecanica:[]},s=sesGonio('Texto');
 p.biomecanica.push(s);cx.currentPatient=p;
 s.medidas[0].traza.extremoRango='sin confirmar';s.medidas[0].traza.frameId='f1';s.medidas[0].traza.tSeg=1;s.medidas[0].traza.protocolo='protocolo 1';s.imagenes[0].key='cod_flex_der_activo';
 s.reportePdf=T.reportePdfRef(s,p,'https://stub/prev.pdf','old',{diseno:'rev08-master43'},T.reporteFirma(s,p));
 return {p,s,T};
}
for(const [title,mut] of [
 ['Tope de ROM confirmado',s=>s.medidas[0].traza.extremoRango='confirmado'],
 ['Cambio del cuadro',s=>s.medidas[0].traza.frameId='f2'],
 ['Tiempo del cuadro',s=>s.medidas[0].traza.tSeg=2],
 ['Protocolo',s=>s.medidas[0].traza.protocolo='protocolo 2'],
 ['Clave de evidencia',s=>s.imagenes[0].key='cod_flex_der_pasivo'],
 ['Déficit vs flexión',s=>s.medidas[0].defic=true],
 ['Cambio de plano de sesión (legado)',s=>{delete s.medidas[0].traza.plano;s.plano='frontal';}]
]){
 const {p,s,T}=fixture();
 if(title.includes('legado')){delete s.medidas[0].traza.plano;s.plano='sagital';s.reportePdf.firma=T.reporteFirma(s,p);}
 mut(s);check(title,!T.reportePdfVigente(s,p));
}
let s; const fb={ref:()=>({put:async()=>{s.observaciones='observación nueva';},getDownloadURL:async()=>'https://stub/old-content.pdf'})};
const {cx,T,BIO_pdf,opens}=cargar({fbStorage:fb});const p={id:'A',name:'Demo',biomecanica:[]};cx.currentPatient=p;s=sesGonio('observación vieja');p.biomecanica.push(s);
await BIO_pdf('S1');
check('No abrir PDF obsoleto inmediatamente tras edición durante subida',opens.length===0);
console.log('REV08.2: '+pass+' PASS / '+fail+' FAIL');process.exitCode=fail?1:0;
})().catch(e=>{console.error(e);process.exitCode=1;});
