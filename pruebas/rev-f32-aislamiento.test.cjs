// FASE 3.2 · P0#1 — AISLAMIENTO ENTRE EXPEDIENTES en _v4ImportarArchivo. ChatGPT inició una importación con
// el paciente A, suspendió la decodificación, cambió al paciente B y selló una nueva apertura: al terminar,
// V4 abrió en B y recibió el raster de A. Contrato: se congela uid/expediente/apertura/selección/sourceId
// ANTES del primer await; se re-verifica tras CADA await y antes de abrir/enviar; la apertura V4 debe ser del
// MISMO expediente congelado. Si algo cambió → aborta SIN enviar (el original ya quedó staged durable).
// Escenarios: A→B (durante staging), A→B (durante decodificación), A→B→A (resello), cambio de usuario, dos
// importaciones concurrentes. NINGUNA imagen debe cruzar expedientes.
// Diferencial base↔candidato: contra el módulo BASE, los cambios durante los await terminan enviando el
// raster al expediente equivocado (fallan los [DIF]).
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const source=fs.readFileSync(process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');
let pass=0,fail=0;
const chk=(name,fn)=>Promise.resolve().then(fn).then(()=>{pass++;console.log('PASS',name)},e=>{fail++;console.log('FAIL',name,e&&e.message)});

function env(){
  const sends=[]; const win={}; const ctl={ onStaging:null, onDecode:null };
  // Image stub: al asignar .src dispara onload en el siguiente tick; permite inyectar un cambio de contexto
  // JUSTO durante la decodificación (ctl.onDecode) para reproducir la suspensión que hizo ChatGPT.
  class ImgStub{ constructor(){ this.onload=null; this.onerror=null; this.naturalWidth=120; this.naturalHeight=90; }
    set src(v){ this._src=v; setTimeout(()=>{ try{ if(ctl.onDecode) ctl.onDecode(); if(this.onload) this.onload(); }catch(e){} },0); } get src(){ return this._src; } }
  function makeCanvas(){ return { width:0, height:0, getContext:()=>({drawImage:()=>{}}), toDataURL:()=>'data:image/jpeg;base64,AAAABBBB' }; }
  const doc={ getElementById:()=>null, querySelector:()=>null, addEventListener:()=>{}, head:{appendChild:()=>{}}, body:{appendChild:()=>{}},
    createElement:(t)=>{ if(t==='canvas') return makeCanvas(); if(t==='video') return { muted:false, playsInline:false, onloadeddata:null, onseeked:null, onerror:null, currentTime:0, duration:1, videoWidth:120, videoHeight:90, set src(v){ this._s=v; setTimeout(()=>{ try{ if(ctl.onDecode) ctl.onDecode(); if(this.onloadeddata) this.onloadeddata(); if(this.onseeked) this.onseeked(); }catch(e){} },0); } }; return {}; } };
  const cx={ window:win, document:doc, navigator:{}, console, setTimeout, clearTimeout, setInterval, clearInterval,
    requestAnimationFrame:()=>{}, cancelAnimationFrame:()=>{},
    currentPatient:null, toast:()=>{}, fbAuth:{currentUser:{uid:'UID_A'}},
    localStorage:{getItem:()=>'dev_1',setItem:()=>{}},
    crypto:{ randomUUID:()=>'n_'+Math.random().toString(36).slice(2) },
    Image:ImgStub, Blob, URL:{createObjectURL:()=>'blob:x',revokeObjectURL:()=>{}} };
  // staging seam: _bioStagingOriginal → window.idbSet(key,rec). Permite cambiar el contexto DURANTE el staging.
  win.idbSet=(k,v)=>{ try{ if(ctl.onStaging) ctl.onStaging(); }catch(e){} return Promise.resolve(true); };
  win.idbGet=()=>Promise.resolve(undefined);
  win.SinergiaV4Bridge={ open:()=>{}, send:(m)=>sends.push(m) };
  vm.createContext(cx);
  vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window._f32imp={importar:_v4ImportarArchivo,BIO:BIO,setSello:function(id,name){ _bioSello = id==null?null:{id:String(id),name:String(name||id),en:new Date().toISOString()}; }};})();'),cx);
  const F=win._f32imp;
  F.BIO.accG={ sel:{ key:'cod_flex', lado:'der', tipoRom:'activo' } };
  F.BIO._fuentesSesion=[];
  return {F, cx, sends, ctl, win};
}
const A={id:'pFIC_A', name:'ZZ A'}, B={id:'pFIC_B', name:'ZZ B'};
const file=(n)=>({ type:'image/jpeg', size:1000, name:n||'img.jpg', slice:()=>({}), arrayBuffer:async()=>new ArrayBuffer(0) });
function abrirA(e){ e.cx.currentPatient=A; e.F.setSello('pFIC_A','ZZ A'); }

(async()=>{
  // ── [DIF] A→B durante el STAGING del original (primer await) → aborta, nada se transfiere.
  await chk('[DIF] A→B durante staging → NO se envía raster a V4',async()=>{
    const e=env(); abrirA(e);
    e.ctl.onStaging=()=>{ e.cx.currentPatient=B; };   // el fisio cambió de expediente durante el staging
    await e.F.importar(A, file('imgA.jpg'));
    assert.equal(e.sends.length,0,'no debe enviarse ningún cuadro');
  });
  // ── [DIF] A→B durante la DECODIFICACIÓN (segundo await) → aborta.
  await chk('[DIF] A→B durante decodificación → NO se envía raster a V4',async()=>{
    const e=env(); abrirA(e);
    e.ctl.onDecode=()=>{ e.cx.currentPatient=B; };
    await e.F.importar(A, file('imgA.jpg'));
    assert.equal(e.sends.length,0);
  });
  // ── [DIF] A→B→A con RESELLO (reabrir el medidor en A) → aborta (la apertura del medidor cambió).
  await chk('[DIF] A→B→A con resello del medidor → NO se envía (contexto renovado)',async()=>{
    const e=env(); abrirA(e);
    e.ctl.onDecode=()=>{ e.cx.currentPatient=B; e.F.setSello('pFIC_B','ZZ B'); e.cx.currentPatient=A; e.F.setSello('pFIC_A','ZZ A'); };
    await e.F.importar(A, file('imgA.jpg'));
    assert.equal(e.sends.length,0,'el sello del medidor se renovó → operación original abortada');
  });
  // ── [DIF] cambio de USUARIO (uid) durante el staging → aborta.
  await chk('[DIF] cambio de usuario (uid) durante staging → NO se envía',async()=>{
    const e=env(); abrirA(e);
    e.ctl.onStaging=()=>{ e.cx.fbAuth.currentUser.uid='UID_OTRO'; };
    await e.F.importar(A, file('imgA.jpg'));
    assert.equal(e.sends.length,0);
  });
  // ── control (happy path) — sin cambios → SÍ se transfiere el raster de A a la apertura de A.
  await chk('control: sin cambios → se transfiere el raster de A a V4 (apertura de A)',async()=>{
    const e=env(); abrirA(e);
    await e.F.importar(A, file('imgA.jpg'));
    assert.equal(e.sends.length,1,'debe enviarse exactamente un cuadro');
    assert.equal(e.sends[0].meta.nombre,'imgA.jpg');
    assert.equal(e.F.BIO._v4Apertura.pid,'pFIC_A','la apertura es del expediente A');
  });
  // ── [DIF] dos importaciones concurrentes con cambio de expediente A→B entre ambas → la de A NO cruza a B.
  await chk('[DIF] importaciones concurrentes A y B → ninguna imagen de A cruza al expediente B',async()=>{
    const e=env(); abrirA(e);
    const p1=e.F.importar(A, file('imgA.jpg'));     // import de A
    e.cx.currentPatient=B; e.F.setSello('pFIC_B','ZZ B');   // el fisio cambió a B y reabrió el medidor
    const p2=e.F.importar(B, file('imgB.jpg'));     // import de B (concurrente)
    await Promise.all([p1,p2]);
    const cruzada=e.sends.filter(s=>s.meta.nombre==='imgA.jpg');
    assert.equal(cruzada.length,0,'el raster de A NUNCA debe enviarse (el contexto cambió a B)');
    e.sends.forEach(s=>{ assert.equal(e.F.BIO._v4Apertura.pid,'pFIC_B'); assert.notEqual(s.meta.nombre,'imgA.jpg'); });
  });

  console.log('\nrev-f32-aislamiento: '+pass+'/'+(pass+fail)+' ('+fail+' fallos)'+'  módulo='+(process.argv[2]||'candidato'));
  process.exit(fail?1:0);
})();
