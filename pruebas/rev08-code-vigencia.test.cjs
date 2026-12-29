// REV08.1 (Code) — VIGENCIA del PDF (regresión reauditada por ChatGPT). Pruebas ADITIVAS: un reportePdf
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

let pass=0, fail=0;
function check(name,fn){ try{ fn(); pass++; console.log('PASS',name); }catch(e){ fail++; console.log('FAIL',name,'—',e.message); } }
async function acheck(name,fn){ try{ await fn(); pass++; console.log('PASS',name); }catch(e){ fail++; console.log('FAIL',name,'—',e.message); } }

(async function(){
  // ---- 1,4: la firma es determinista y cambia SOLO si cambia el contenido clínico ----
  check('S1: reportePdfVigente true tras sellar; firma determinista (reúso sin duplicar)',()=>{
    const {cx,T}=cargar(); const p={id:'A',name:'Px Ficticio',biomecanica:[]}; cx.currentPatient=p;
    const s=sesGonio('Dolor leve al final del arco.'); p.biomecanica.push(s);
    const f1=T.reporteFirma(s,p), f1b=T.reporteFirma(s,p);
    assert.equal(f1,f1b,'firma determinista');
    assert.ok(f1 && f1.length,'firma no vacía');
    s.reportePdf=T.reportePdfRef(s,p,'https://stub/r.pdf','clinica/x.pdf',{diseno:'rev08-master43'},f1);
    assert.equal(T.reportePdfVigente(s,p),true,'vigente sin cambios → reúso');
  });

  // ---- 1: generar, editar observaciones, volver a generar → NO vigente ----
  check('S1: editar observaciones invalida la vigencia (no reusa el PDF viejo)',()=>{
    const {cx,T}=cargar(); const p={id:'A',name:'Px',biomecanica:[]}; cx.currentPatient=p;
    const s=sesGonio('Dolor leve.'); p.biomecanica.push(s);
    s.reportePdf=T.reportePdfRef(s,p,'https://stub/r.pdf','x.pdf',{diseno:'rev08-master43'},T.reporteFirma(s,p));
    assert.equal(T.reportePdfVigente(s,p),true);
    s.observaciones='Dolor leve. Mejora con isométricos.';   // el fisio edita y guarda
    assert.equal(T.reportePdfVigente(s,p),false,'obs editadas → PDF desactualizado');
  });

  // ---- 2: recuperar una fotografía pendiente actualiza el reporte ----
  check('S2: recuperar evidencia pendiente (pendiente→sincronizada+url) invalida la vigencia',()=>{
    const {cx,T}=cargar(); const p={id:'A',name:'Px',biomecanica:[]}; cx.currentPatient=p;
    const s=sesGonio('obs'); s.imagenes=[{etq:'Codo',url:'',urlOrig:'',estado:'pendiente-subida',grado:90}]; p.biomecanica.push(s);
    s.reportePdf=T.reportePdfRef(s,p,'https://stub/r.pdf','x.pdf',{diseno:'rev08-master43'},T.reporteFirma(s,p));
    assert.equal(T.reportePdfVigente(s,p),true);
    s.imagenes[0].estado='sincronizada'; s.imagenes[0].url='https://stub/recuperada.jpg';   // llega la foto
    assert.equal(T.reportePdfVigente(s,p),false,'foto recuperada → regenerar');
  });

  // ---- 3: un PDF de diseño anterior (REV07 / sin firma / sin diseño) NO es vigente ----
  check('S3: PDF REV07 (sin firma / diseño≠rev08) NUNCA se presenta como vigente',()=>{
    const {cx,T}=cargar(); const p={id:'A',name:'Px',biomecanica:[]}; cx.currentPatient=p;
    const s=sesGonio('obs'); p.biomecanica.push(s);
    s.reportePdf={ url:'https://stub/rev07.pdf', fbPath:'x.pdf', fecha:'2026-11-01' };   // sin firma (viejo)
    assert.equal(T.reportePdfVigente(s,p),false,'sin firma → no vigente');
    s.reportePdf={ url:'https://stub/rev07.pdf', firma:T.reporteFirma(s,p) };            // firma pero sin diseño rev08
    assert.equal(T.reportePdfVigente(s,p),false,'gonio sin diseño rev08 → no vigente');
  });

  // ---- 1 corregida vs medición: corregir un ángulo invalida ----
  check('Corregir una medición (ángulo/estado) invalida la vigencia',()=>{
    const {cx,T}=cargar(); const p={id:'A',name:'Px',biomecanica:[]}; cx.currentPatient=p;
    const s=sesGonio('obs'); p.biomecanica.push(s);
    s.reportePdf=T.reportePdfRef(s,p,'u','x',{diseno:'rev08-master43'},T.reporteFirma(s,p));
    assert.equal(T.reportePdfVigente(s,p),true);
    s.medidas[0].grado=118;   // medición corregida
    assert.equal(T.reportePdfVigente(s,p),false);
  });

  // ---- 4 (integración): reutilizar un PDF vigente NO genera duplicados (no sube a Storage) ----
  await acheck('S4: BIO_pdf con PDF vigente reúsa (abre) y NO sube a Storage (sin duplicar)',async()=>{
    let puts=0; const fb={ ref:()=>({ put:async()=>{puts++;}, getDownloadURL:async()=>'https://stub/new.pdf' }) };
    const {cx,T,BIO_pdf,opens}=cargar({fbStorage:fb}); const p={id:'A',name:'Px',biomecanica:[]}; cx.currentPatient=p;
    const s=sesGonio('obs'); p.biomecanica.push(s);
    s.reportePdf=T.reportePdfRef(s,p,'https://stub/vigente.pdf','x.pdf',{diseno:'rev08-master43'},T.reporteFirma(s,p));
    await BIO_pdf('S1');
    assert.equal(puts,0,'no debe subir nada (reúso)');
    assert.deepEqual(opens,['https://stub/vigente.pdf'],'abre el PDF vigente guardado');
  });

  // ---- 1 (integración): BIO_pdf con PDF ESTALE regenera (sube) y abre el nuevo, sella firma vigente ----
  await acheck('S1-int: BIO_pdf regenera cuando el PDF está desactualizado y abre el nuevo',async()=>{
    let puts=0; const fb={ ref:()=>({ put:async()=>{puts++;}, getDownloadURL:async()=>'https://stub/nuevo.pdf' }) };
    const {cx,T,BIO_pdf,opens}=cargar({fbStorage:fb}); const p={id:'A',name:'Px',biomecanica:[]}; cx.currentPatient=p;
    const s=sesGonio('obs vieja'); p.biomecanica.push(s);
    s.reportePdf=T.reportePdfRef(s,p,'https://stub/viejo.pdf','x.pdf',{diseno:'rev08-master43'},T.reporteFirma(s,p));
    s.observaciones='obs NUEVA editada';   // desactualiza
    await BIO_pdf('S1');
    assert.equal(puts,1,'genera uno nuevo');
    assert.deepEqual(opens,['https://stub/nuevo.pdf'],'abre el PDF nuevo, no el viejo');
    assert.equal(T.reportePdfVigente(s,p),true,'el nuevo PDF queda vigente');
  });

  // ---- botón de tarjeta: BIO_verPdf NO abre directo un PDF estale; regenera ----
  await acheck('Botón tarjeta: BIO_verPdf no abre un PDF desactualizado, regenera',async()=>{
    let puts=0; const fb={ ref:()=>({ put:async()=>{puts++;}, getDownloadURL:async()=>'https://stub/regen.pdf' }) };
    const {cx,T,BIO_verPdf,opens}=cargar({fbStorage:fb}); const p={id:'A',name:'Px',biomecanica:[]}; cx.currentPatient=p;
    const s=sesGonio('obs'); p.biomecanica.push(s);
    s.reportePdf=T.reportePdfRef(s,p,'https://stub/viejo.pdf','x.pdf',{diseno:'rev08-master43'},T.reporteFirma(s,p));
    s.medidas[0].grado=120;   // desactualiza
    await BIO_verPdf('S1');
    assert.equal(puts,1,'el botón de la tarjeta regenera, no abre el viejo');
    assert.deepEqual(opens,['https://stub/regen.pdf']);
  });
  await acheck('Botón tarjeta: BIO_verPdf abre directo cuando el PDF SÍ es vigente',async()=>{
    let puts=0; const fb={ ref:()=>({ put:async()=>{puts++;}, getDownloadURL:async()=>'https://stub/x.pdf' }) };
    const {cx,T,BIO_verPdf,opens}=cargar({fbStorage:fb}); const p={id:'A',name:'Px',biomecanica:[]}; cx.currentPatient=p;
    const s=sesGonio('obs'); p.biomecanica.push(s);
    s.reportePdf=T.reportePdfRef(s,p,'https://stub/vigente.pdf','x.pdf',{diseno:'rev08-master43'},T.reporteFirma(s,p));
    await BIO_verPdf('S1');
    assert.equal(puts,0); assert.deepEqual(opens,['https://stub/vigente.pdf']);
  });

  // ---- 5: cambiar de paciente DURANTE la generación (antes de la subida) ----
  await acheck('S5: cambio de paciente durante la subida → no abre, persiste al paciente correcto',async()=>{
    const otro={id:'B',name:'Otro',biomecanica:[]};
    let puts=0; const fb={ ref:()=>({ put:async()=>{ puts++; cx.currentPatient=otro; }, getDownloadURL:async()=>'https://stub/g.pdf' }) };
    const {cx,T,BIO_pdf,opens,saves}=cargar({fbStorage:fb}); const p={id:'A',name:'Px',biomecanica:[]}; cx.currentPatient=p;
    const s=sesGonio('obs'); p.biomecanica.push(s);
    await BIO_pdf('S1');
    assert.equal(puts,1);
    assert.equal(opens.length,0,'no abre si el expediente cambió');
    assert.ok(saves.indexOf(p)>=0,'persiste al paciente correcto (p=A), no al nuevo');
    assert.ok(saves.indexOf(otro)<0,'nunca persiste al paciente equivocado');
    assert.ok(s.reportePdf && s.reportePdf.url,'el PDF generado no se pierde (queda en la sesión de A)');
  });

  // ---- 6: cambiar de paciente DURANTE la obtención de URL ----
  await acheck('S6: cambio de paciente durante getDownloadURL → no abre, persiste a A',async()=>{
    const otro={id:'B',name:'Otro',biomecanica:[]};
    const fb={ ref:()=>({ put:async()=>{}, getDownloadURL:async()=>{ cx.currentPatient=otro; return 'https://stub/g.pdf'; } }) };
    const {cx,T,BIO_pdf,opens,saves}=cargar({fbStorage:fb}); const p={id:'A',name:'Px',biomecanica:[]}; cx.currentPatient=p;
    const s=sesGonio('obs'); p.biomecanica.push(s);
    await BIO_pdf('S1');
    assert.equal(opens.length,0); assert.ok(saves.indexOf(p)>=0); assert.ok(saves.indexOf(otro)<0);
  });

  // ---- 7: error de Storage durante la generación ----
  await acheck('S7: error de Storage → no abre, no deja reportePdf a medias',async()=>{
    const fb={ ref:()=>({ put:async()=>{ throw new Error('storage caído'); }, getDownloadURL:async()=>'x' }) };
    const {cx,BIO_pdf,opens}=cargar({fbStorage:fb}); const p={id:'A',name:'Px',biomecanica:[]}; cx.currentPatient=p;
    const s=sesGonio('obs'); p.biomecanica.push(s);
    await BIO_pdf('S1');
    assert.equal(opens.length,0,'no abre nada');
    assert.ok(!s.reportePdf,'no deja un reportePdf inválido');
  });

  // ---- 8: editar observaciones MIENTRAS se genera → el PDF sellado queda desactualizado (regenera después) ----
  await acheck('S8: editar durante la subida sella la firma del contenido GENERADO (queda estale → regenera)',async()=>{
    const fb={ ref:()=>({ put:async()=>{ s.observaciones='EDITADO durante la subida'; }, getDownloadURL:async()=>'https://stub/g.pdf' }) };
    const {cx,T,BIO_pdf}=cargar({fbStorage:fb}); const p={id:'A',name:'Px',biomecanica:[]}; cx.currentPatient=p;
    var s=sesGonio('obs original'); p.biomecanica.push(s);
    await BIO_pdf('S1');
    assert.ok(s.reportePdf && s.reportePdf.firma,'se sella firma');
    assert.equal(T.reportePdfVigente(s,p),false,'la edición a mitad deja el PDF desactualizado → se regenerará');
  });

  // ---- 9: conservar reportes históricos (no destructivo): regenerar NO borra la ruta Storage anterior ----
  await acheck('S9: regenerar usa ruta Storage NUEVA y no borra la anterior (histórico conservado)',async()=>{
    const paths=[]; let n=0;
    const fb={ ref:(pt)=>{ paths.push(pt); return { put:async()=>{}, getDownloadURL:async()=>('https://stub/'+(++n)+'.pdf') }; }, delete:()=>{ throw new Error('no debe borrar'); } };
    const {cx,T,BIO_pdf}=cargar({fbStorage:fb}); const p={id:'A',name:'Px',biomecanica:[]}; cx.currentPatient=p;
    const s=sesGonio('v1'); p.biomecanica.push(s);
    await BIO_pdf('S1'); const p1=s.reportePdf.fbPath;
    s.observaciones='v2'; await new Promise(r=>setTimeout(r,2)); await BIO_pdf('S1'); const p2=s.reportePdf.fbPath;
    assert.notEqual(p1,p2,'cada generación crea una ruta nueva en Storage (no sobrescribe el archivo anterior)');
    assert.equal(paths.filter(x=>x===p1).length,1,'el archivo anterior no se toca');
  });

  console.log('REV08.1-vigencia: '+pass+' PASS / '+fail+' FAIL');
  process.exitCode=fail?1:0;
})();
