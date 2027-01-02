// FASE 3 / 3.1 · P0#3 (conservación integral) + P0#4 (guardado TRANSACCIONAL) del original en V4.
// Defectos que ChatGPT reprodujo en la base:
//   · _v4ConservarFuente liberaba la copia durable al ACK de Storage, ANTES del ACK clínico → si saveDB
//     fallaba (ok:false/guardados:0), la fuente quedaba 'sincronizada' con el journal VACÍO y sin ACK clínico.
//   · una importación directa guardaba la sesión SIN propiedad `fuentes`.
// Contrato ENDURECIDO (más estricto, documentado):
//   · Storage OK → 'sincronizada'+url+ruta estable PERO la copia durable NO se libera aquí (origKey+dev
//     +_pendienteAckClinico); _v4Persistir la libera SOLO tras saveDB verificado (ok===true && guardados>0).
//   · saveDB falla → la fuente vuelve a 'pendiente-subida', el journal se CONSERVA (recuperable tras recarga),
//     sesion._estadoSync='local'. No se finaliza en silencio una sesión con original irrecuperable.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const source=fs.readFileSync(process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');
let pass=0,fail=0;
const chk=(name,fn)=>Promise.resolve().then(fn).then(()=>{pass++;console.log('PASS',name)},e=>{fail++;console.log('FAIL',name,e&&e.message)});

function env(opts){
  opts=opts||{};
  const idb=new Map(); const putPaths=[]; const win={};
  const fbStorage={ ref:(p)=>({ put:(blob,meta)=>{ putPaths.push(p);
    const task={ snapshot:{ref:{getDownloadURL:()=>Promise.resolve('https://stub/'+p)}},
                 on:(ev,prog,err,done)=>{ if(opts.storageOk===false){ setTimeout(()=>err(new Error('net')),0); } else { setTimeout(done,0); } } };
    return task; } }) };
  const cx={window:win,document:{getElementById:()=>null,querySelector:()=>null,addEventListener:()=>{},head:{appendChild:()=>{}},body:{appendChild:()=>{}}},
    navigator:{},console,setTimeout,clearTimeout,setInterval,clearInterval,requestAnimationFrame:()=>{},cancelAnimationFrame:()=>{},
    fbStorage,
    fbAuth:{currentUser:{uid:opts.uid||'UID_TEST_1'}},
    localStorage:{getItem:()=>opts.dev||'dev_test_1',setItem:()=>{}},
    // saveDB controlable por prueba (ACK clínico): default ok+guardados=1
    saveDB:(...a)=>Promise.resolve(opts.saveResult!==undefined?opts.saveResult:{ok:true,guardados:1}),
    Blob,Image:class{},URL:{createObjectURL:()=>'blob:x',revokeObjectURL:()=>{}}};
  win.idbGet=(k)=>Promise.resolve(idb.has(k)?idb.get(k):undefined);
  win.idbSet=(k,v)=>{ if(opts.idbOk===false) return Promise.resolve(false); if(v==='') idb.delete(k); else idb.set(k,v); return Promise.resolve(true); };
  vm.createContext(cx);
  vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window._f3v4={conservar:(typeof _v4ConservarFuente==="function"?_v4ConservarFuente:null),persistir:(typeof _v4Persistir==="function"?_v4Persistir:null),ext:_bioExtOriginal,BIO:BIO};})();'),cx);
  return {F:win._f3v4, idb, putPaths, win};
}
const fotoFuente=(sourceId)=>({ sourceId, tipo:'foto', nombre:'receta.jpg', _archivo:new Blob([new Uint8Array([1,2,3,4])],{type:'image/jpeg'}) });
const origen=(sourceId,source)=>({ sourceId, source:source||'foto', nombre:'Cuadro transferido', frameId:7, mediaTime:1.5 });
const journalKeys=(e)=>[...e.idb.keys()].filter(k=>/^bioOrig::/.test(k)&&e.idb.get(k));
const P=()=>({id:'pFIC1', name:'Ficticio', biomecanica:[], historialCambios:[]});

(async()=>{
  await chk('P0#3/#4 _v4ConservarFuente y _v4Persistir existen en el candidato',()=>{ const e=env(); assert.equal(typeof e.F.conservar,'function'); assert.equal(typeof e.F.persistir,'function'); });

  await chk('P0#4 transfer foto + Storage OK → sincronizada, url, ruta estable, PERO journal CONSERVADO hasta ACK clínico',async()=>{
    const e=env({storageOk:true}); e.F.BIO._fuentesSesion=[fotoFuente('src_A')];
    const f=await e.F.conservar(P(), origen('src_A'), true);
    assert.equal(f.estado,'sincronizada'); assert.match(f.url,/^https:\/\/stub\//);
    assert.equal(e.putPaths[0],'clinica/sinergia/pFIC1/biomecanica/fuente_src_A.jpg','ruta estable por sourceId');
    assert.ok(f.origKey && f.origKey.split('::').length===6,'origKey conservado para liberar tras ACK clínico');
    assert.equal(f._pendienteAckClinico,true,'marcado pendiente de ACK clínico');
    assert.equal(journalKeys(e).length,1,'journal NO liberado al ACK de Storage (lo libera _v4Persistir)');
  });

  await chk('P0#4 _v4Persistir con ACK clínico (ok+guardados>0) → libera journal y sella sincronizada',async()=>{
    const e=env({storageOk:true, saveResult:{ok:true,guardados:1}}); const p=P(); e.F.BIO._fuentesSesion=[fotoFuente('src_K')];
    const f=await e.F.conservar(p, origen('src_K'), true);
    assert.equal(journalKeys(e).length,1,'journal presente antes de persistir');
    const sesion={ id:'bm_1', tipo:'goniometria', fecha:'2026-12-31', horaCreacion:'10:00', medidas:[], fuentes:[f] };
    const ok=await e.F.persistir(p, sesion);
    assert.equal(ok,true,'ACK clínico');
    assert.equal(sesion._estadoSync,'sincronizada');
    assert.equal(journalKeys(e).length,0,'journal LIBERADO recién tras Storage ✓ + clínico ✓');
    assert.ok(!f._pendienteAckClinico,'bandera de pendiente de ACK limpiada');
  });

  await chk('P0#4 DEFECTO: Storage OK pero saveDB ok:false/guardados:0 → journal CONSERVADO, fuente pendiente, estado local',async()=>{
    const e=env({storageOk:true, saveResult:{ok:false,guardados:0}}); const p=P(); e.F.BIO._fuentesSesion=[fotoFuente('src_X')];
    const f=await e.F.conservar(p, origen('src_X'), true);
    const sesion={ id:'bm_2', tipo:'goniometria', fecha:'2026-12-31', horaCreacion:'10:00', medidas:[], fuentes:[f] };
    const ok=await e.F.persistir(p, sesion);
    assert.equal(ok,false,'sin ACK clínico');
    assert.equal(f.estado,'pendiente-subida','la fuente NO queda "sincronizada" sin ACK clínico');
    assert.equal(journalKeys(e).length,1,'journal CONSERVADO → recuperable tras recarga');
    assert.equal(sesion._estadoSync,'local');
    assert.ok(f.origKey,'origKey intacto para _bioReintentarFuentes');
  });

  await chk('P0#4 guardados:0 con ok:true tampoco es ACK (regla caso-Dulce)',async()=>{
    const e=env({storageOk:true, saveResult:{ok:true,guardados:0}}); const p=P(); e.F.BIO._fuentesSesion=[fotoFuente('src_Y')];
    const f=await e.F.conservar(p, origen('src_Y'), true);
    const sesion={ id:'bm_3', tipo:'goniometria', fecha:'2026-12-31', horaCreacion:'10:00', medidas:[], fuentes:[f] };
    const ok=await e.F.persistir(p, sesion);
    assert.equal(ok,false); assert.equal(journalKeys(e).length,1,'journal conservado'); assert.equal(f.estado,'pendiente-subida');
  });

  await chk('P0#4 Storage FALLA + IDB OK → pendiente-subida con origKey(6)+dev (recuperable)',async()=>{
    const e=env({storageOk:false}); e.F.BIO._fuentesSesion=[fotoFuente('src_B')];
    const f=await e.F.conservar(P(), origen('src_B'), false);
    assert.equal(f.estado,'pendiente-subida');
    const parts=f.origKey.split('::'); assert.equal(parts.length,6); assert.equal(parts[1],'UID_TEST_1'); assert.equal(parts[2],'pFIC1'); assert.equal(parts[4],'src_B');
    assert.ok(e.idb.get(f.origKey) && e.idb.get(f.origKey).kind==='original-crudo');
  });

  await chk('P0#3 importación directa V4 (sin original en host) → no-conservado-sin-original-en-host (honesto, no el silencioso "no-conservado")',async()=>{
    const e=env({storageOk:true}); e.F.BIO._fuentesSesion=[];
    const f=await e.F.conservar(P(), origen('src_C','video'), true);
    assert.equal(f.estado,'no-conservado-sin-original-en-host'); assert.match(f.motivo,/sandbox/i);
    assert.notEqual(f.estado,'no-conservado'); assert.equal(f.sinOriginalDurable,true);
  });

  await chk('no duplica: re-conservar la MISMA fuente usa la MISMA ruta estable',async()=>{
    const e=env({storageOk:true}); e.F.BIO._fuentesSesion=[fotoFuente('src_D')];
    await e.F.conservar(P(), origen('src_D'), true);
    await e.F.conservar(P(), origen('src_D'), true);
    assert.equal(e.putPaths[0],e.putPaths[1],'misma ruta estable → sobrescribe, no duplica');
  });

  console.log('\nF3-V4-CONSERVACION:',pass,'PASS /',fail,'FAIL');
  process.exit(fail?1:0);
})();
