// SINERGIA REV06 — suite PROPIA de Code (cobertura más estricta de la orden P0/P1, sin alterar la suite
// de aceptación 34). Pacientes/archivos/Storage ficticios; no requiere red. Cubre: reintento idempotente
// con recuperación de URL tras ACK de Storage + ACK clínico; sin ACK clínico se conserva copia+journal;
// clave de journal por UID+expediente (no cruza paciente ni usuario); otro dispositivo nunca marca perdida
// de lejos; error de IDB conserva; dedup SOLO por hash completo; inventario de huérfanos read-only (no borra).
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto').webcrypto;
const file=process.env.SINERGIA_JS||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(file,'utf8');

function env(){
  const ctl={ fail:true, quota:true, saveOk:true, saveGuardados:1, uid:'UID_ficticio_1' };
  const pac={id:'A',name:'Ficticio A',biomecanica:[],valoracion:{rom:'texto previo'}};
  const disk=new Map(), uploads=[];
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){},textContent:'',disabled:false});
  const win={ idbSet:async(k,v)=>{ if(!ctl.quota) return false; disk.set(k,v); return true; },
              idbGet:async(k)=>disk.has(k)?disk.get(k):null,
              idbGetAllKeys:async()=>[...disk.keys()] };
  const cx={ window:win, document:{getElementById:el,createElement:el,head:{appendChild(){}},body:{appendChild(){}}},
    navigator:{ get onLine(){ return !ctl.fail; } }, console, crypto, Blob, atob, setTimeout, clearTimeout, setInterval, clearInterval,
    currentPatient:pac, currentUser:{id:'U1',email:'ficticio@example.invalid',name:'Fisio ficticio'},
    get fbAuth(){ return {currentUser:{uid:ctl.uid}}; },
    showToast(){}, confirm:()=>false,
    saveDB:async()=>({ok:ctl.saveOk,guardados:ctl.saveGuardados}),
    fbStorage:{ ref:p=>({ put:(blob,meta)=>({ on:(ev,prog,err,done)=>{ uploads.push({path:p,blob,meta}); if(ctl.fail) err(new Error('offline ficticio')); else done(); },
      snapshot:{ref:{getDownloadURL:async()=>'https://storage.invalid/'+p}} }) }) } };
  win.fbAuth=cx.fbAuth; win.fbStorage=cx.fbStorage; win.saveDB=cx.saveDB; win.confirm=cx.confirm;
  vm.createContext(cx);
  vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window.audit={BIO,_bioRegistrarLoteGonio,_bioImportarLoteGonio};})();'),cx);
  return { cx, win, ctl, T:win.__BIO_TEST, B:win.audit.BIO, A:win.audit, pac, disk, uploads };
}
function prepararFoto(e, file){
  e.T.setSello('A','Ficticio A'); const id=e.T.nuevaFuente('foto', file);
  e.T.setAccGonio({cod_flex_der_activo:{key:'cod_flex',grupo:'Codo',mov:'Flexión',lado:'der',grado:90,ref:145,lim:130,normTxt:'0–145°',estadoAnatomico:'revisada-fisio',traza:{fuente:'foto',tipoRom:'activo',extremoRango:'confirmado',sourceId:id}}});
  return id;
}
function hex64(seed){ return crypto.subtle ? null : null; } // placeholder (no usado)
function blobsEn(v,seen=new Set()){ if(!v||typeof v!=='object'||seen.has(v))return[]; seen.add(v); if(v instanceof Blob)return[v]; return Object.values(v).flatMap(x=>blobsEn(x,seen)); }
async function discoTiene(disk,file){ for(const val of disk.values()){ for(const b of blobsEn(val)){ if(b.type===file.type&&b.size===file.size&&Buffer.from(await b.arrayBuffer()).equals(Buffer.from(await file.arrayBuffer())))return true; } } return false; }

let pass=0,fail=0;
async function check(n,f){ try{ await f(); ++pass; console.log('PASS',n); }catch(e){ ++fail; console.log('FAIL',n,'—',e.message); } }

(async()=>{

  await check('C1 reintento idempotente: tras fallo, con Storage OK + ACK clínico → sincronizada + url; vacía journal; 2.º reintento no duplica',async()=>{
    const e=env(); const f=new Blob(['foto-c1'],{type:'image/heic'}); const id=prepararFoto(e,f);
    e.ctl.fail=true; await e.T.guardarSesionGonio();                 // 1.ª vez: Storage cae → pendiente + journal durable
    const s=e.pac.biomecanica[0]; assert.ok(s,'no guardó la sesión'); const x=s.fuentes.find(y=>y.sourceId===id);
    assert.equal(x.estado,'pendiente-subida'); assert.ok(x.origKey,'sin origKey'); assert.ok(await discoTiene(e.disk,f),'no hay copia durable');
    e.ctl.fail=false;                                                 // reconecta
    await e.T.reintentarFuentes(e.pac, s.id);
    assert.equal(x.estado,'sincronizada','no quedó sincronizada tras el reintento'); assert.ok(x.url,'no recuperó url tras ACK de Storage');
    assert.equal(e.disk.get(x.origKey),'', 'no vació la copia durable tras el ACK clínico');
    const subidasAntes=e.uploads.length;
    await e.T.reintentarFuentes(e.pac, s.id);                         // idempotente: ya no hay pendientes
    assert.equal(e.uploads.length,subidasAntes,'el 2.º reintento volvió a subir (no idempotente)');
    assert.equal(x.estado,'sincronizada');
  });

  await check('C2 sin ACK clínico (saveDB guardados=0): sube a Storage pero NO marca sincronizada, revierte a pendiente y CONSERVA la copia',async()=>{
    const e=env(); const f=new Blob(['foto-c2'],{type:'image/jpeg'}); const id=prepararFoto(e,f);
    e.ctl.fail=true; await e.T.guardarSesionGonio();
    const s=e.pac.biomecanica[0]; const x=s.fuentes.find(y=>y.sourceId===id);
    e.ctl.fail=false; e.ctl.saveOk=true; e.ctl.saveGuardados=0;       // Storage OK pero el expediente NO confirma (guardados=0)
    await e.T.reintentarFuentes(e.pac, s.id);
    assert.equal(x.estado,'pendiente-subida','marcó sincronizada sin ACK clínico'); assert.ok(!x.url,'dejó url sin ACK clínico');
    assert.ok(await discoTiene(e.disk,f),'borró la única copia local sin ACK clínico');
  });

  await check('C3 clave de journal por UID+expediente: no cruza paciente ni usuario; un reintento de B no toca lo pendiente de A',async()=>{
    const e=env();
    const kA=e.T.origKey({id:'A'},'src1'), kB=e.T.origKey({id:'B'},'src1');
    assert.notEqual(kA,kB,'misma clave para expedientes distintos');
    e.ctl.uid='UID_otro'; const kA2=e.T.origKey({id:'A'},'src1');
    assert.notEqual(kA,kA2,'misma clave para usuarios distintos'); e.ctl.uid='UID_ficticio_1';
    // Pendiente real en A; cambiar currentPatient a B (sin biomecánica) y reintentar B no debe tocar a A.
    const f=new Blob(['foto-c3'],{type:'image/jpeg'}); const id=prepararFoto(e,f);
    e.ctl.fail=true; await e.T.guardarSesionGonio();
    const sA=e.pac.biomecanica[0]; const xA=sA.fuentes.find(y=>y.sourceId===id); assert.equal(xA.estado,'pendiente-subida');
    const pacB={id:'B',name:'Ficticio B',biomecanica:[],valoracion:{}}; e.cx.currentPatient=pacB; e.win.currentPatient=pacB;
    e.ctl.fail=false; await e.T.reintentarFuentes(pacB);              // B no tiene fuentes → no-op
    assert.equal(xA.estado,'pendiente-subida','el reintento de B tocó lo pendiente de A');
    assert.equal(pacB.biomecanica.length,0);
  });

  await check('C4 otro dispositivo: copia ausente NO se marca perdida de lejos; en el equipo de origen sí se declara error',async()=>{
    const e=env();
    // Sesión con una fuente pendiente cuya copia NO está en disco y cuyo dev es OTRO equipo.
    e.pac.biomecanica=[{ id:'bm_A_1', tipo:'goniometria', eliminado:false, fuentes:[
      { sourceId:'s_otro', tipo:'video', estado:'pendiente-subida', origKey:'bioOrig::UID_ficticio_1::A::d::s_otro::OTRO_EQUIPO', dev:'OTRO_EQUIPO' },
      { sourceId:'s_aqui', tipo:'video', estado:'pendiente-subida', origKey:'bioOrig::UID_ficticio_1::A::d::s_aqui::'+e.T.devId(), dev:e.T.devId() }
    ] }];
    e.ctl.fail=false;
    await e.T.reintentarFuentes(e.pac, 'bm_A_1');
    const fo=e.pac.biomecanica[0].fuentes.find(f=>f.sourceId==='s_otro');
    const fa=e.pac.biomecanica[0].fuentes.find(f=>f.sourceId==='s_aqui');
    assert.equal(fo.estado,'pendiente-subida','marcó perdida una copia que vive en otro equipo'); assert.ok(fo.notaOriginal,'sin nota de equipo de origen');
    assert.equal(fa.estado,'error-subida','no declaró error en el equipo de origen con copia ausente');
  });

  await check('C5 dedup SEGURO: solo hash completo + mismo expediente + MIME/tamaño + referencia + no tombstone',async()=>{
    const e=env(); const H='a'.repeat(64), H2='b'.repeat(64);
    const ref={hash:H,pac:'A',mime:'video/mp4',size:100,url:'https://x'};
    assert.equal(e.T.dedupSeguro({hash:H,pac:'A',mime:'video/mp4',size:100}, ref), true, 'no dedupeó un duplicado real');
    assert.equal(e.T.dedupSeguro({hash:H+'_h2m999',pac:'A',mime:'video/mp4',size:100}, ref), false, 'aceptó hash PARCIAL como identidad');
    assert.equal(e.T.dedupSeguro({hash:H2,pac:'A',mime:'video/mp4',size:100}, ref), false, 'aceptó hashes distintos');
    assert.equal(e.T.dedupSeguro({hash:H,pac:'B',mime:'video/mp4',size:100}, ref), false, 'cruzó expediente');
    assert.equal(e.T.dedupSeguro({hash:H,pac:'A',mime:'video/webm',size:100}, ref), false, 'ignoró MIME distinto');
    assert.equal(e.T.dedupSeguro({hash:H,pac:'A',mime:'video/mp4',size:999}, ref), false, 'ignoró tamaño distinto');
    assert.equal(e.T.dedupSeguro({hash:H,pac:'A',mime:'video/mp4',size:100}, {hash:H,pac:'A',mime:'video/mp4',size:100}), false, 'dedupeó contra referencia sin url/fbPath');
    assert.equal(e.T.dedupSeguro({hash:H,pac:'A',mime:'video/mp4',size:100}, Object.assign({tombstone:true},ref)), false, 'dedupeó contra tombstone');
  });

  await check('C6 inventario de huérfanos READ-ONLY: clasifica y NO borra nada del disco',async()=>{
    const e=env();
    // confirmado (fuente sincronizada), pendiente (origKey), y un journal bioOrig de un sourceId no referenciado.
    e.pac.biomecanica=[{ id:'bm_A_1', tipo:'goniometria', eliminado:false, fuentes:[
      { sourceId:'s_ok', tipo:'video', estado:'sincronizada', url:'https://storage.invalid/clinica/sinergia/A/biomecanica/fuente_s_ok.mp4', fbPath:'clinica/sinergia/A/biomecanica/fuente_s_ok.mp4' },
      { sourceId:'s_pend', tipo:'video', estado:'pendiente-subida', origKey:'bioOrig::U::A::d::s_pend::dev', ext:'mp4', dev:'dev' }
    ] }];
    await e.win.idbSet('bioOrig::U::A::d::s_huerf::dev', { pac:'A', sourceId:'s_huerf', ext:'mp4', dev:'dev', creado:'x', blob:new Blob(['x'],{type:'video/mp4'}) });
    await e.win.idbSet('bioImportDraft::U::A::d::zzz', { pac:'A', creado:'y', blob:new Blob(['y'],{type:'image/jpeg'}) });
    const clavesAntes=[...e.disk.keys()].length;
    const inv=await e.T.inventarioHuerfanos(e.pac);
    assert.ok(inv.confirmados.some(x=>x.sourceId==='s_ok'),'no listó el confirmado');
    assert.ok(inv.pendientes.some(x=>x.sourceId==='s_pend'),'no listó el pendiente');
    assert.ok(inv.noReferenciadosAparentes.some(x=>x.sourceId==='s_huerf'),'no listó el no-referenciado aparente');
    assert.ok(inv.noReferenciadosAparentes.every(x=>x.clasificacion==='dudoso-revisar'),'marcó huérfano confirmado en vez de dudoso-revisar');
    assert.ok(inv.dudosos.some(x=>x.tipo==='import-durante-guardado'),'no listó el borrador de importación');
    assert.equal([...e.disk.keys()].length, clavesAntes, 'el inventario BORRÓ claves del disco (debe ser read-only)');
  });

  await check('C7 R06.04 vía _bioImportarLoteGonio durante guardado: NO absorbe en la sesión en curso ni procesa; conserva borrador independiente',async()=>{
    const e=env(); e.B._gonioGuardando=true;                         // simula guardado en curso
    const nuevo=new Blob(['import-c7'],{type:'image/jpeg'});
    const colaAntes=(e.B.videoCola||[]).length, ftesAntes=(e.B._fuentesSesion||[]).length;
    e.A._bioImportarLoteGonio([nuevo]);
    await Promise.resolve();
    assert.equal((e.B.videoCola||[]).length, colaAntes, 'absorbió el archivo en la cola de la sesión en curso');
    assert.equal((e.B._fuentesSesion||[]).length, ftesAntes, 'absorbió el archivo como fuente de la sesión en curso');
    assert.ok(await discoTiene(e.disk,nuevo),'no conservó el archivo como borrador independiente durable');
  });

  console.log('REV06 Code (conservación): '+pass+' PASS / '+fail+' FAIL'); process.exitCode=fail?1:0;
})();
