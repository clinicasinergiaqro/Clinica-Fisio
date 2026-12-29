// SINERGIA REV06 cierre P0 — suite PROPIA de Code: RECUPERACIÓN VISIBLE (doc 39).
// Verifica que los ORIGINALES crudos pendientes y los BORRADORES INDEPENDIENTES (archivos elegidos durante
// un guardado en curso, R06.04) dejan de ser invisibles y se pueden listar/recuperar SIN borrar nada.
// Pacientes/archivos/IDB ficticios (Map); no requiere red ni navegador. No altera ninguna suite verbatim.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto').webcrypto;
const file=process.env.SINERGIA_JS||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(file,'utf8');

function env(uid){
  const ctl={ quota:true, uid:uid||'UID_ficticio_1' };
  const pac={id:'A',name:'Ficticio A',biomecanica:[],valoracion:{}};
  const disk=new Map();
  const el=()=>({style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){},textContent:'',disabled:false,set innerHTML(v){},get innerHTML(){return '';}});
  const win={ idbSet:async(k,v)=>{ if(!ctl.quota) return false; disk.set(k,v); return true; },
              idbGet:async(k)=>disk.has(k)?disk.get(k):null,
              idbGetAllKeys:async()=>[...disk.keys()] };
  const cx={ window:win, document:{getElementById:el,createElement:el,head:{appendChild(){}},body:{appendChild(){}}},
    navigator:{ get onLine(){ return true; } }, console, crypto, Blob, atob, setTimeout, clearTimeout, setInterval, clearInterval,
    currentPatient:pac, currentUser:{id:'U1',email:'ficticio@example.invalid',name:'Fisio ficticio'},
    get fbAuth(){ return {currentUser:{uid:ctl.uid}}; },
    showToast(){}, confirm:()=>false, saveDB:async()=>({ok:true,guardados:1}),
    fbStorage:{ ref:p=>({ put:()=>({ on:(ev,prog,err,done)=>{ done&&done(); }, snapshot:{ref:{getDownloadURL:async()=>'https://storage.invalid/'+p}} }) }) } };
  win.fbAuth=cx.fbAuth; win.fbStorage=cx.fbStorage; win.saveDB=cx.saveDB; win.confirm=cx.confirm;
  vm.createContext(cx);
  vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window.audit={BIO};})();'),cx);
  return { cx, win, ctl, T:win.__BIO_TEST, B:win.audit.BIO, pac, disk };
}
// Siembra un borrador independiente (lo que _bioStashImportDurante escribiría) directamente en el disco ficticio,
// con la clave canónica bioImportDraft::uid::pac::draft::rand.
async function sembrarBorrador(e, {pac='A', uid='UID_ficticio_1', tipo='foto', estado='borrador-independiente'}={}){
  const draft=e.T.draftId(); const key='bioImportDraft::'+uid+'::'+pac+'::'+draft+'::'+Math.random().toString(36).slice(2,9);
  const blob=new Blob(['crudo-'+key],{type:tipo==='video'?'video/quicktime':'image/jpeg'});
  await e.win.idbSet(key, { v:1, uid, pac, draft, dev:e.T.devId(), tipo, mime:blob.type, size:blob.size, kind:'import-durante-guardado', blob, estado, creado:new Date().toISOString() });
  return key;
}

let pass=0,fail=0;
async function check(n,f){ try{ await f(); ++pass; console.log('PASS',n); }catch(e){ ++fail; console.log('FAIL',n,'—',e.message); } }

(async()=>{
 await check('RV1: _bioListarBorradores lista SOLO los borradores de ESTE paciente+usuario (no cruza)',async()=>{
   const e=env(); e.T.setSello('A','Ficticio A');
   const kMio=await sembrarBorrador(e,{pac:'A',uid:'UID_ficticio_1'});
   await sembrarBorrador(e,{pac:'B',uid:'UID_ficticio_1'});            // otro paciente
   await sembrarBorrador(e,{pac:'A',uid:'UID_distinto'});              // otro usuario
   const l=await e.T.listarBorradores(e.pac);
   assert.equal(l.length,1,'listó borradores de otro paciente/usuario');
   assert.equal(l[0].key,kMio); assert.equal(l[0].tipo,'foto');
 });
 await check('RV2: _bioListarBorradores excluye los ya recuperados (estado≠borrador-independiente)',async()=>{
   const e=env(); e.T.setSello('A','Ficticio A');
   const k=await sembrarBorrador(e,{pac:'A'}); await sembrarBorrador(e,{pac:'A',estado:'recuperado'});
   const l=await e.T.listarBorradores(e.pac);
   assert.equal(l.length,1,'incluyó un borrador ya recuperado'); assert.equal(l[0].key,k);
 });
 await check('RV3: _bioPendientesOrig lista originales pendientes con bandera propio por dispositivo',async()=>{
   const e=env();
   e.pac.biomecanica=[{ id:'bm1', eliminado:false, fuentes:[
     { sourceId:'s1', tipo:'foto', estado:'pendiente-subida', origKey:'bioOrig::UID_ficticio_1::A::d::s1::'+e.T.devId(), dev:e.T.devId() },
     { sourceId:'s2', tipo:'video', estado:'pendiente-subida', origKey:'bioOrig::UID_ficticio_1::A::d::s2::OTRO', dev:'OTRO' },
     { sourceId:'s3', tipo:'foto', estado:'sincronizada', url:'https://x/s3' }
   ] }];
   const pend=e.T.pendientesOrig(e.pac);
   assert.equal(pend.length,2,'contó mal los pendientes');
   assert.equal(pend.filter(x=>x.propio).length,1,'bandera propio incorrecta');
 });
 await check('RV4: BIO_recuperarBorrador NO borra — marca estado recuperado y CONSERVA la copia cruda',async()=>{
   const e=env(); e.T.setSello('A','Ficticio A');
   const k=await sembrarBorrador(e,{pac:'A'}); const antes=e.disk.size;
   const r=await e.T.recuperarBorrador(k);
   assert.equal(r.ok,true,'no recuperó'); assert.equal(r.tipo,'foto');
   assert.equal(e.disk.size,antes,'cambió el número de claves (¿borró algo?)');
   const rec=await e.win.idbGet(k);
   assert.ok(rec && rec.blob,'perdió la copia cruda del borrador');     // conservada
   assert.equal(rec.estado,'recuperado','no marcó recuperado');
   const l=await e.T.listarBorradores(e.pac);
   assert.equal(l.length,0,'siguió listando el borrador ya recuperado');
 });
 await check('RV5: BIO_recuperarBorrador rechaza un borrador de OTRO usuario/expediente (no cruza ni recupera)',async()=>{
   const e=env(); e.T.setSello('A','Ficticio A');
   const kAjeno=await sembrarBorrador(e,{pac:'A',uid:'UID_distinto'});
   const r=await e.T.recuperarBorrador(kAjeno);
   assert.equal(r.ok,false,'recuperó un borrador ajeno'); assert.equal(r.motivo,'ajeno');
   const rec=await e.win.idbGet(kAjeno);
   assert.equal(rec.estado,'borrador-independiente','tocó el borrador ajeno');
 });
 console.log('RECUPERACIÓN VISIBLE: '+pass+' PASS / '+fail+' FAIL'); process.exitCode=fail?1:0;
})();
