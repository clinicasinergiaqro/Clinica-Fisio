// FASE 3.2 · #3 — CONSISTENCIA DEL VIDEO con su fuente. ChatGPT simuló fallo de ACK clínico: la fuente pasó
// a 'pendiente-subida' pero sesion.video permaneció 'sincronizada' (mostraba disponibilidad no confirmada).
// Contrato: sesion.video SIGUE el MISMO estado que su fuente (por sourceId) en GUARDADO (_v4Persistir),
// RECUPERACIÓN y REINTENTO (_bioReintentarFuentes). Sin ACK clínico → no 'sincronizada' ni url.
// Diferencial base↔candidato: contra el módulo BASE, _v4Persistir con saveDB ok:false deja el video
// 'sincronizada' con url (falla el [DIF]).
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const source=fs.readFileSync(process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');
let pass=0,fail=0;
const chk=(name,fn)=>Promise.resolve().then(fn).then(()=>{pass++;console.log('PASS',name)},e=>{fail++;console.log('FAIL',name,e&&e.message)});

function env(opts){
  opts=opts||{}; const idb=new Map(); const putPaths=[]; const win={};
  const fbStorage={ ref:(p)=>({ put:(blob,meta)=>{ putPaths.push(p);
    return { snapshot:{ref:{getDownloadURL:()=>Promise.resolve('https://stub/'+p)}},
             on:(ev,prog,err,done)=>{ if(opts.storageOk===false){ setTimeout(()=>err(new Error('net')),0); } else { setTimeout(done,0); } } }; } }) };
  const cx={window:win,document:{getElementById:()=>null,querySelector:()=>null,addEventListener:()=>{},head:{appendChild:()=>{}},body:{appendChild:()=>{}}},
    navigator:{},console,setTimeout,clearTimeout,setInterval,clearInterval,requestAnimationFrame:()=>{},cancelAnimationFrame:()=>{},
    fbStorage, fbAuth:{currentUser:{uid:'UID_TEST_1'}},
    localStorage:{getItem:()=>'dev_test_1',setItem:()=>{}},
    currentPatient:null, toast:()=>{}, usuarioActual:()=>'fisio', fechaHoy:()=>'2026-12-31', horaAhora:()=>'10:00',
    saveDB:(...a)=>Promise.resolve(opts.saveResult!==undefined?opts.saveResult:{ok:true,guardados:1}),
    renderExpediente:()=>{}, Blob,URL:{createObjectURL:()=>'blob:x',revokeObjectURL:()=>{}}};
  win.idbGet=(k)=>Promise.resolve(idb.has(k)?idb.get(k):undefined);
  win.idbSet=(k,v)=>{ if(v==='') idb.delete(k); else idb.set(k,v); return Promise.resolve(true); };
  vm.createContext(cx);
  vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window._f32vid={persistir:_v4Persistir,reintentar:_bioReintentarFuentes,BIO:BIO,origKey:_bioOrigKey};})();'),cx);
  return {F:win._f32vid, idb, cx, putPaths};
}
const P=()=>({id:'pFIC1', name:'ZZ PRUEBA', biomecanica:[], historialCambios:[]});

(async()=>{
  // ── [DIF] GUARDADO: _v4Persistir con ACK clínico fallido → el video sigue a la fuente (pendiente, sin url).
  await chk('[DIF] guardado ACK-fail → video "pendiente-subida" y SIN url (sigue a su fuente)',async()=>{
    const e=env({saveResult:{ok:false}}); const p=P(); e.cx.currentPatient=p;
    const key='bioOrig::UID_TEST_1::pFIC1::nodraft::srcV::dev_test_1';
    const sesion={ id:'bm1', tipo:'goniometria', fecha:'2026-12-31', horaCreacion:'10:00', medidas:[],
      fuentes:[{ sourceId:'srcV', tipo:'video', estado:'sincronizada', url:'https://x/v.mp4', fbPath:'clinica/x/v.mp4', origKey:key, dev:'dev_test_1', _pendienteAckClinico:true }],
      video:{ url:'https://x/v.mp4', fbPath:'clinica/x/v.mp4', fuente:'v4', estado:'sincronizada', sourceId:'srcV' } };
    const ok=await e.F.persistir(p, sesion);
    assert.equal(ok,false);
    assert.equal(sesion.fuentes[0].estado,'pendiente-subida');
    assert.equal(sesion.video.estado,'pendiente-subida','el video DEBE caer a pendiente con su fuente');
    assert.equal(sesion.video.url,undefined,'el video NO debe mostrar url (disponibilidad no confirmada)');
  });

  // ── GUARDADO con ACK ok → video permanece sincronizada con url (consistente).
  await chk('guardado ACK-ok → video "sincronizada" con url (consistente con su fuente)',async()=>{
    const e=env({saveResult:{ok:true,guardados:1}}); const p=P(); e.cx.currentPatient=p;
    const key='bioOrig::UID_TEST_1::pFIC1::nodraft::srcV::dev_test_1';
    e.idb.set(key,{kind:'original-crudo'});   // journal presente (se liberará con ACK)
    const sesion={ id:'bm2', tipo:'goniometria', fecha:'2026-12-31', horaCreacion:'10:00', medidas:[],
      fuentes:[{ sourceId:'srcV', tipo:'video', estado:'sincronizada', url:'https://x/v.mp4', fbPath:'clinica/x/v.mp4', origKey:key, dev:'dev_test_1', _pendienteAckClinico:true }],
      video:{ url:'https://x/v.mp4', fbPath:'clinica/x/v.mp4', fuente:'v4', estado:'sincronizada', sourceId:'srcV' } };
    const ok=await e.F.persistir(p, sesion);
    assert.equal(ok,true);
    assert.equal(sesion.fuentes[0].estado,'sincronizada');
    assert.equal(sesion.video.estado,'sincronizada'); assert.ok(sesion.video.url);
  });

  // ── [DIF] REINTENTO: Storage OK + ACK ok → fuente Y video pasan a sincronizada JUNTOS.
  await chk('[DIF] reintento Storage✓+ACK✓ → fuente y video sincronizadas JUNTAS (con url)',async()=>{
    const e=env({storageOk:true, saveResult:{ok:true,guardados:1}}); const p=P(); e.cx.currentPatient=p;
    const key='bioOrig::UID_TEST_1::pFIC1::nodraft::srcV::dev_test_1';
    e.idb.set(key,{ kind:'original-crudo', uid:'UID_TEST_1', pac:'pFIC1', sourceId:'srcV', dev:'dev_test_1', draft:'nodraft', tipo:'video', mime:'video/mp4', size:4, ext:'mp4', blob:new Blob([new Uint8Array([1,2,3,4])],{type:'video/mp4'}) });
    const sesion={ id:'bm3', tipo:'goniometria', fecha:'2026-12-31', eliminado:false, medidas:[],
      fuentes:[{ sourceId:'srcV', tipo:'video', estado:'pendiente-subida', origKey:key, dev:'dev_test_1', ext:'mp4' }],
      video:{ fuente:'v4', estado:'pendiente-subida', sourceId:'srcV' } };
    p.biomecanica=[sesion];
    const r=await e.F.reintentar(p, 'bm3');
    assert.equal(r,true,'el reintento confirmó Storage+ACK');
    assert.equal(sesion.fuentes[0].estado,'sincronizada'); assert.ok(sesion.fuentes[0].url);
    assert.equal(sesion.video.estado,'sincronizada','el video sigue a su fuente en el reintento'); assert.ok(sesion.video.url);
  });

  // ── [DIF] REINTENTO: Storage OK pero ACK clínico falla → fuente Y video vuelven a pendiente (sin url).
  await chk('[DIF] reintento Storage✓ pero ACK✗ → fuente y video vuelven a pendiente (sin url), journal conservado',async()=>{
    const e=env({storageOk:true, saveResult:{ok:false}}); const p=P(); e.cx.currentPatient=p;
    const key='bioOrig::UID_TEST_1::pFIC1::nodraft::srcV::dev_test_1';
    e.idb.set(key,{ kind:'original-crudo', uid:'UID_TEST_1', pac:'pFIC1', sourceId:'srcV', dev:'dev_test_1', draft:'nodraft', tipo:'video', mime:'video/mp4', size:4, ext:'mp4', blob:new Blob([new Uint8Array([1,2,3,4])],{type:'video/mp4'}) });
    const sesion={ id:'bm4', tipo:'goniometria', fecha:'2026-12-31', eliminado:false, medidas:[],
      fuentes:[{ sourceId:'srcV', tipo:'video', estado:'pendiente-subida', origKey:key, dev:'dev_test_1', ext:'mp4' }],
      video:{ fuente:'v4', estado:'pendiente-subida', sourceId:'srcV' } };
    p.biomecanica=[sesion];
    const r=await e.F.reintentar(p, 'bm4');
    assert.equal(r,false);
    assert.equal(sesion.fuentes[0].estado,'pendiente-subida');
    assert.equal(sesion.video.estado,'pendiente-subida','el video NO queda sincronizada sin ACK');
    assert.equal(sesion.video.url,undefined);
    assert.ok(e.idb.has(key),'journal conservado (recuperable)');
  });

  console.log('\nrev-f32-video-consistente: '+pass+'/'+(pass+fail)+' ('+fail+' fallos)'+'  módulo='+(process.argv[2]||'candidato'));
  process.exit(fail?1:0);
})();
