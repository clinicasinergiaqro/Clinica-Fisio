// Prueba DIRECTA de reglas Firestore (SDK cliente modular contra el emulador). Valida acceso
// positivo (writer) y negativo (autenticado NO writer) — no solo render de botones.
const { initializeApp } = require('firebase/app');
const { getAuth, connectAuthEmulator, signInWithEmailAndPassword, signOut } = require('firebase/auth');
const { getFirestore, connectFirestoreEmulator, doc, getDoc, updateDoc, setDoc } = require('firebase/firestore');
const app = initializeApp({ apiKey:'demo', projectId:'demo-sinergia-qa' });
const auth = getAuth(app); connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});
const db = getFirestore(app); connectFirestoreEmulator(db,'127.0.0.1',8080);
const PW='QAtest-emulador-1234';
const results=[];
const rec=(name,status,detail)=>{ results.push({name,status,detail}); console.log(`${status}\t${name}\t${detail||''}`); };
async function denied(fn){ try{ await fn(); return false; }catch(e){ return String(e.code||e.message).includes('permission-denied'); } }
(async()=>{
  const P='pacientes/mig_pac_qa0001';
  // WRITER (fisio1): read OK + clinical update OK
  await signInWithEmailAndPassword(auth,'fisio1.qa@demo-sinergia.test',PW);
  try{ const s=await getDoc(doc(db,P)); rec('writer_read_paciente', s.exists()?'PASS':'FAIL', 'exists='+s.exists()); }catch(e){ rec('writer_read_paciente','FAIL',e.code||e.message); }
  try{ await updateDoc(doc(db,P),{ dx:'Tendinopatía rotuliana (QA update writer)', updatedAt:Date.now() }); rec('writer_update_clinico','PASS','update permitido'); }catch(e){ rec('writer_update_clinico','FAIL',e.code||e.message); }
  // WRITER negative: update with a NON-whitelisted field must be denied (pacienteClinicoUpdateOK hasOnly)
  const badField = await denied(()=>updateDoc(doc(db,P),{ campoProhibidoQA:'x' }));
  rec('writer_update_campo_no_permitido_denegado', badField?'PASS':'FAIL', badField?'denegado como se espera':'NO denegado (riesgo)');
  await signOut(auth);
  // NON-WRITER (norol): authenticated but not in allowlist → read & write denied
  await signInWithEmailAndPassword(auth,'norol.qa@demo-sinergia.test',PW);
  const rDen = await denied(()=>getDoc(doc(db,P)));
  rec('nonwriter_read_denegado', rDen?'PASS':'FAIL', rDen?'lectura denegada':'lectura PERMITIDA (riesgo)');
  const wDen = await denied(()=>setDoc(doc(db,'pacientes/mig_pac_hack'),{ id:'x', name:'x', updatedAt:Date.now() }));
  rec('nonwriter_write_denegado', wDen?'PASS':'FAIL', wDen?'escritura denegada':'escritura PERMITIDA (riesgo)');
  await signOut(auth);
  const fails=results.filter(r=>r.status==='FAIL').length;
  require('fs').writeFileSync('evidence_rules.json', JSON.stringify(results,null,1));
  console.log('\n== RULES: '+results.filter(r=>r.status==='PASS').length+' PASS / '+fails+' FAIL ==');
  process.exit(fails?1:0);
})().catch(e=>{ console.error('RULES_TEST FAIL', e); process.exit(2); });
