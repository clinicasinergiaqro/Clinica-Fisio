// FASE 3.2 · P0#2 — ACK CLÍNICO ESTRICTO en _v4Persistir. ChatGPT simuló saveDB devolviendo únicamente
// {ok:true} (sin `guardados`) y comprobó que el journal del original crudo se LIBERABA (se daba por guardado
// algo sin confirmación positiva de escritura). Contrato endurecido (más estricto): se exige
// res.ok===true && Number(res.guardados)>0. Un {ok:true} AMBIGUO, {ok:true,guardados:0}, {ok:false} o una
// excepción conservan el original (journal intacto, fuente 'pendiente-subida', _estadoSync='local').
// Diferencial base↔candidato: contra el módulo BASE el caso [DIF] (bare {ok:true}) libera el journal (falla).
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const source=fs.readFileSync(process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js'),'utf8');
const no=()=>{};
// idbSet captura los borrados de journal: _bioBorrarStaging(key) llama window.idbSet(key,'').
let borrados=[], saveRet=null;
const win={ idbSet:async(k,v)=>{ if(v===''||v==null) borrados.push(k); return true; },
            idbGet:async()=>null, _syncBiomecanicaFS:async()=>{} };
const cx={window:win,document:{getElementById:()=>null,querySelector:()=>null,addEventListener:no,head:{appendChild:no},body:{appendChild:no}},navigator:{},console,setTimeout,clearTimeout,setInterval,clearInterval,requestAnimationFrame:no,cancelAnimationFrame:no,
  currentPatient:null, toast:no, usuarioActual:()=>'fisio_test', fechaHoy:()=>'2026-12-31', horaAhora:()=>'10:00',
  saveDB:async(k,v)=>saveRet };
cx.window.idbSet=win.idbSet; cx.window.idbGet=win.idbGet;
vm.createContext(cx);
vm.runInContext(source.replace(/\}\)\(\);\s*$/, 'window._f32v4={v4Persistir:_v4Persistir,bioOrigKey:_bioOrigKey,devId:_bioDevId};})();'),cx);
const V=cx.window._f32v4;
let pass=0,fail=0;
const chk=(name,fn)=>{(async()=>{})();};  // placeholder, real runner below
const tests=[];
const it=(name,fn)=>tests.push([name,fn]);

// Construye paciente+sesión con UNA fuente de video pendiente de ACK clínico (Storage ya confirmó: tiene url
// + origKey + _pendienteAckClinico). Representa el estado tras _v4ConservarFuente, antes del saveDB verificado.
function armar(){
  const p={ id:'pFIC_A', name:'ZZ PRUEBA A', biomecanica:[], historialCambios:[] };
  const key='bioOrig::uidX::pFIC_A::draftX::src1::devX';
  const sesion={ id:'bm_x', tipo:'goniometria', fecha:'2026-12-31', horaCreacion:'10:00',
    medidas:[{key:'cod_flex',grupo:'Codo',mov:'Flexión',lado:'der',grado:90}],
    fuentes:[{ sourceId:'src1', tipo:'video', estado:'sincronizada', url:'https://x/v.mp4', fbPath:'clinica/x/v.mp4',
               origKey:key, dev:'devX', _pendienteAckClinico:true }],
    video:{ url:'https://x/v.mp4', fbPath:'clinica/x/v.mp4', fuente:'v4', estado:'sincronizada', sourceId:'src1' } };
  return {p, sesion, key};
}

it('[DIF] saveDB {ok:true} SIN guardados → NO libera el journal (ambiguo = conservar)',async()=>{
  borrados=[]; saveRet={ok:true};
  const {p,sesion,key}=armar(); cx.currentPatient=p;
  const ok=await V.v4Persistir(p,sesion);
  assert.equal(ok,false,'okSave debe ser false ante {ok:true} ambiguo');
  assert.equal(borrados.includes(key),false,'el journal NO debe liberarse');
  assert.equal(sesion.fuentes[0].estado,'pendiente-subida');
  assert.equal(sesion.fuentes[0]._pendienteAckClinico,undefined);
  assert.equal(sesion._estadoSync,'local');
});
it('saveDB {ok:true,guardados:0} → conserva (guardados==0 no es escritura)',async()=>{
  borrados=[]; saveRet={ok:true,guardados:0};
  const {p,sesion,key}=armar(); cx.currentPatient=p;
  const ok=await V.v4Persistir(p,sesion);
  assert.equal(ok,false); assert.equal(borrados.includes(key),false);
  assert.equal(sesion.fuentes[0].estado,'pendiente-subida');
});
it('saveDB {ok:true,guardados:1} → ACK positivo: libera el journal y marca sincronizada',async()=>{
  borrados=[]; saveRet={ok:true,guardados:1};
  const {p,sesion,key}=armar(); cx.currentPatient=p;
  const ok=await V.v4Persistir(p,sesion);
  assert.equal(ok,true); assert.equal(borrados.includes(key),true,'con ACK positivo SÍ se libera');
  assert.equal(sesion.fuentes[0].estado,'sincronizada');
  assert.equal(sesion._estadoSync,'sincronizada');
});
it('saveDB {ok:false} → conserva el journal',async()=>{
  borrados=[]; saveRet={ok:false};
  const {p,sesion,key}=armar(); cx.currentPatient=p;
  const ok=await V.v4Persistir(p,sesion);
  assert.equal(ok,false); assert.equal(borrados.includes(key),false);
});
it('saveDB lanza excepción → conserva el journal (no da por guardado)',async()=>{
  borrados=[]; cx.saveDB=async()=>{ throw new Error('red'); };
  const {p,sesion,key}=armar(); cx.currentPatient=p;
  const ok=await V.v4Persistir(p,sesion);
  assert.equal(ok,false); assert.equal(borrados.includes(key),false);
  assert.equal(sesion.fuentes[0].estado,'pendiente-subida');
  cx.saveDB=async(k,v)=>saveRet;   // restaurar
});

(async()=>{
  for(const [name,fn] of tests){ try{ await fn(); pass++; console.log('PASS',name); }catch(e){ fail++; console.log('FAIL',name,e.message); } }
  console.log('\nrev-f32-ack-estricto: '+pass+'/'+(pass+fail)+' ('+fail+' fallos)'+'  módulo='+(process.argv[2]||'candidato'));
  process.exit(fail?1:0);
})();
