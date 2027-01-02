// REV05 (Code): el anexo del PDF no reporta un conteo optimista. Una imagen puede traer
// dataUrl y aun así fallar en jsPDF.addImage después de decodificar; esas se cuentan como
// "no insertadas realmente" y se DECLARAN, no se presentan como incluidas (doc 31, ítem c).
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto').webcrypto;
const source=fs.readFileSync(process.env.SINERGIA_JS||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');
function audit(){
  const win={};
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){}});
  const cx={window:win,document:{getElementById:el,createElement:el,head:{appendChild(){}},body:{appendChild(){}}},navigator:{},console,crypto,
    setTimeout,clearTimeout,Blob,atob,showToast(){},confirm:()=>true,currentPatient:{id:'A',biomecanica:[]}};
  vm.createContext(cx);
  vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window.audit={BIO_construirPDF_gonio};})();'),cx);
  return win.audit;
}
// jsPDF de prueba: captura todo el texto y falla addImage cuando el dataUrl contiene `failData`
// (determinista por CONTENIDO de imagen, no por índice de llamada).
function pdfConFalloAddImage(texts, failData){
  return function(){
    const api={ internal:{pageSize:{getWidth:()=>612,getHeight:()=>792}},
      text:(v)=>texts.push(Array.isArray(v)?v.join(' '):String(v)),
      splitTextToSize:(v)=>Array.isArray(v)?v:[String(v)],
      addImage:(data)=>{ if(failData && String(data).indexOf(failData)>=0) throw new Error('addImage falló tras decodificar'); } };
    return new Proxy(api,{get:(o,k)=>k in o?o[k]:(()=>{})});
  };
}
const med={key:'cod_flex',grupo:'Codo',mov:'Flexión',lado:'der',grado:90,ref:145,lim:130,normTxt:'0–145°',
  estadoAnatomico:'revisada-fisio',traza:{fuente:'foto',tipoRom:'activo',extremoRango:'confirmado'}};
const ses={id:'S',tipo:'goniometria',fecha:new Date().toISOString(),medidas:[med]};
// 2 imágenes con dataUrl recuperado; el logo se intenta primero (addImage #1), la 1ª evidencia #2, la 2ª #3.
const imgs=[
  {ok:true,key:'cod_flex_der_activo',dataUrl:'data:image/jpeg;base64,AAAA',w:100,h:100,etq:'Codo activo',grado:90},
  {ok:true,key:'cod_flex_der_pasivo',dataUrl:'data:image/jpeg;base64,BBBB',w:100,h:100,etq:'Codo pasivo',grado:120}
];
let pass=0,fail=0;
function check(name,fn){try{fn();pass++;console.log('PASS',name);}catch(e){fail++;console.log('FAIL',name,'—',e.message);}}

const A=audit();
check('Anexo: ambas imágenes se insertan → "2 de 2" sin nota de fallo',()=>{
  const texts=[]; A.BIO_construirPDF_gonio(ses,{id:"A"},pdfConFalloAddImage(texts,null),imgs,{});
  const t=texts.join('\n');
  assert.match(t,/2 evidencia\(s\) con imagen recuperada de 2 seleccionada\(s\)/);
  assert.doesNotMatch(t,/Insertadas realmente/);                 // no hace falta el aviso si todas entraron
  assert.doesNotMatch(t,/no la pudo insertar/);
});
check('Anexo: una imagen falla addImage tras decodificar → se declara, conteo NO optimista',()=>{
  // La 2ª evidencia (dataUrl BBBB) falla addImage tras decodificar; la 1ª (AAAA) entra bien.
  const texts=[]; A.BIO_construirPDF_gonio(ses,{id:"A"},pdfConFalloAddImage(texts,"BBBB"),imgs,{});
  const t=texts.join('\n');
  assert.match(t,/Insertadas realmente en el PDF: 1 de 2 recuperada\(s\)/);  // conteo real, no optimista
  assert.match(t,/no la pudo insertar/);                          // la fallida se DECLARA
  assert.match(t,/no insertable/);                                // su etiqueta lo marca bajo la imagen
});
console.log('REV05-pdf: '+pass+' PASS / '+fail+' FAIL');process.exitCode=fail?1:0;
