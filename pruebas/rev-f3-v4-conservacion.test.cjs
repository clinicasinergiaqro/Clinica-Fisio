// FASE 3 · P0#3 — Conservación INTEGRAL del original en V4 (_v4ConservarFuente).
// Defecto de la base: una medición V4 transferida registraba la fuente 'no-conservado' (solo la anotada
// sobrevivía). Ahora el ARCHIVO CRUDO original se conserva reutilizando el staging/journal/reintento REV06:
//   • Storage OK → 'sincronizada' con url + ruta ESTABLE (sin duplicar) + staging liberado.
//   • Storage FALLA + IDB OK → 'pendiente-subida' con origKey (6 partes) + dev → reintento idempotente.
//   • importación directa en V4 (sin original en el host) → 'no-conservado-sin-original-en-host' (honesto).
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const source=fs.readFileSync(process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');
let pass=0,fail=0;
const chk=(name,fn)=>Promise.resolve().then(fn).then(()=>{pass++;console.log('PASS',name)},e=>{fail++;console.log('FAIL',name,e&&e.message)});

// Entorno con Storage/IDB/Auth stubeados (controlables). Nada de red/credenciales reales.
function env(opts){
  opts=opts||{};
  const idb=new Map();
  const putPaths=[];
  const win={};
  const fbStorage={ ref:(p)=>({ put:(blob,meta)=>{ putPaths.push(p);
    const task={ snapshot:{ref:{getDownloadURL:()=>Promise.resolve('https://stub/'+p)}},
                 on:(ev,prog,err,done)=>{ if(opts.storageOk===false){ setTimeout(()=>err(new Error('net')),0); } else { setTimeout(done,0); } } };
    return task; } }) };
  const cx={window:win,document:{getElementById:()=>null,querySelector:()=>null,addEventListener:()=>{},head:{appendChild:()=>{}},body:{appendChild:()=>{}}},
    navigator:{},console,setTimeout,clearTimeout,setInterval,clearInterval,requestAnimationFrame:()=>{},cancelAnimationFrame:()=>{},
    fbStorage,
    fbAuth:{currentUser:{uid:opts.uid||'UID_TEST_1'}},
    localStorage:{getItem:()=>opts.dev||'dev_test_1',setItem:()=>{}},
    Blob,Image:class{},URL:{createObjectURL:()=>'blob:x',revokeObjectURL:()=>{}}};
  win.idbGet=(k)=>Promise.resolve(idb.has(k)?idb.get(k):undefined);
  win.idbSet=(k,v)=>{ if(opts.idbOk===false) return Promise.resolve(false); if(v==='') idb.delete(k); else idb.set(k,v); return Promise.resolve(true); };
  vm.createContext(cx);
  vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window._f3v4={conservar:(typeof _v4ConservarFuente==="function"?_v4ConservarFuente:null),ext:_bioExtOriginal,BIO:BIO};})();'),cx);
  return {F:win._f3v4, idb, putPaths, win};
}
const fotoFuente=(sourceId)=>({ sourceId, tipo:'foto', nombre:'receta.jpg', _archivo:new Blob([new Uint8Array([1,2,3,4])],{type:'image/jpeg'}) });
const origen=(sourceId,source)=>({ sourceId, source:source||'foto', nombre:'Cuadro transferido', frameId:7, mediaTime:1.5 });
const P={id:'pFIC1', name:'Ficticio'};

(async()=>{
  // La base NO tiene la función → diferencial directo (en la base esta suite no corre el resto)
  await chk('_v4ConservarFuente existe en el candidato',()=>{ const e=env(); assert.equal(typeof e.F.conservar,'function'); });

  await chk('transfer foto + Storage OK → sincronizada, url, ruta estable, staging liberado',async()=>{
    const e=env({storageOk:true}); e.F.BIO._fuentesSesion=[fotoFuente('src_A')];
    const f=await e.F.conservar(P, origen('src_A'), true);
    assert.equal(f.estado,'sincronizada'); assert.match(f.url,/^https:\/\/stub\//);
    assert.equal(e.putPaths[0],'clinica/sinergia/pFIC1/biomecanica/fuente_src_A.jpg','ruta estable por sourceId');
    assert.equal(f.evidenciaCuadro,true); assert.equal(f.frameId,7); assert.equal(f.tSeg,1.5);
    // staging liberado tras ACK de Storage: no queda copia cruda pendiente
    const keys=[...e.idb.keys()].filter(k=>/^bioOrig::/.test(k)&&e.idb.get(k)); assert.equal(keys.length,0,'staging liberado');
  });

  await chk('transfer foto + Storage FALLA + IDB OK → pendiente-subida con origKey(6) + dev',async()=>{
    const e=env({storageOk:false}); e.F.BIO._fuentesSesion=[fotoFuente('src_B')];
    const f=await e.F.conservar(P, origen('src_B'), false);
    assert.equal(f.estado,'pendiente-subida');
    assert.ok(f.origKey && f.origKey.split('::').length===6, 'origKey 6 partes'); assert.ok(f.dev);
    const parts=f.origKey.split('::'); assert.equal(parts[0],'bioOrig'); assert.equal(parts[1],'UID_TEST_1'); assert.equal(parts[2],'pFIC1'); assert.equal(parts[4],'src_B');
    // copia cruda durable presente para el reintento idempotente
    assert.ok(e.idb.get(f.origKey) && e.idb.get(f.origKey).kind==='original-crudo');
  });

  await chk('importación directa V4 (sin original en host) → no-conservado-sin-original-en-host (honesto)',async()=>{
    const e=env({storageOk:true}); e.F.BIO._fuentesSesion=[];   // el original vive solo en el iframe V4
    const f=await e.F.conservar(P, origen('src_C','video'), true);
    assert.equal(f.estado,'no-conservado-sin-original-en-host'); assert.match(f.motivo,/sandbox/i);
    assert.notEqual(f.estado,'no-conservado');   // ya no es el 'no-conservado' silencioso de la base
  });

  await chk('no duplica: re-conservar la MISMA fuente usa la MISMA ruta estable',async()=>{
    const e=env({storageOk:true}); e.F.BIO._fuentesSesion=[fotoFuente('src_D')];
    await e.F.conservar(P, origen('src_D'), true);
    await e.F.conservar(P, origen('src_D'), true);
    assert.equal(e.putPaths[0],e.putPaths[1],'misma ruta estable → sobrescribe, no duplica');
  });

  console.log('\nF3-V4-CONSERVACION:',pass,'PASS /',fail,'FAIL');
  process.exit(fail?1:0);
})();
