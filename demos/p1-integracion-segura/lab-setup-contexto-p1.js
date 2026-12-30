'use strict';
// One-time seed, synthetic-only, DO NOT re-run on server restart.
// No data or approvals copied from legacy fixture/repository; no clinical ratification.
const {createHash}=require('node:crypto'),path=require('node:path');
const {assertLocal,build,C}=require('./emulador-contexto-p1');
const cat=require('../p1-integracion/catalogo-p1.json');
const gate=require('./identity-gate');
const LAB_PW='p1c-fixture-only-2026';
const USERS=[['p1c-fisio-a','fisioterapeuta'],['p1c-fisio-b','fisioterapeuta'],['p1c-super','supervisor'],['p1c-lector','fisioterapeuta']].map(([uid,role])=>({uid,email:uid+'@fixture.invalid',role,enabled:true,version:1}));
const PATIENTS=['p-demo-0001','mig_pac_demo0001','p-demo-carrera','p-demo-borrado'].map(id=>({id,exists:true,deleted:id==='p-demo-borrado'}));
const h=s=>createHash('sha256').update(JSON.stringify(s)).digest('hex');
async function seedOnce({auth,db}){
 assertLocal();if(process.env.P1_CONTEXT_SEED!=='1')throw Error('EXPLICIT_SEED_REQUIRED');
 const marker=db.collection('p1cMeta').doc('seed-v1');if((await marker.get()).exists)throw Error('ALREADY_SEEDED_NO_OVERWRITE');
 for(const u of USERS)await auth.createUser({uid:u.uid,email:u.email,emailVerified:true,password:LAB_PW,disabled:false});
 const batch=db.batch();batch.create(marker,{synthetic:true,version:1});
 for(const u of USERS)batch.create(db.collection(C.staff).doc(u.uid),u);
 for(const p of PATIENTS)batch.create(db.collection(C.patients).doc(h(['p',p.id])),p);
 // Supervisor intentionally has no automatic grant; readers only receive explicit grants in tests.
 for(const u of USERS.filter(x=>x.uid==='p1c-fisio-a'||x.uid==='p1c-fisio-b'))for(const p of PATIENTS){
  batch.create(db.collection(C.createGrants).doc(h(['cg',u.uid,p.id])),{uid:u.uid,patientId:p.id,active:true,mode:'create_episode',version:1});
 }
 for(const r of cat.routes.filter(x=>x.id!=='rehab.gtps.conservador')){
  batch.create(db.collection(C.approvals).doc(h(['a',r.id])),{authorized:true,scope:'fase_seguimiento',routeId:r.id,catalogSha:gate.CATALOG_SHA,approvalId:'FIXTURE_'+r.id.replaceAll('.','_'),version:1,reviewerUid:'FIXTURE_REVIEWER',reviewedAt:'2026-12-29T12:00:00Z',phases:r.phases.map(p=>({phaseId:p.id,decision:'aprobada',sourceSha:p.source.sha256,criteriaSha:p.advance.sha256,restrictionsSha:p.restrictions.sha256}))});
 }
 await batch.commit();
}
if(require.main===module)(async()=>{const {auth,db}=build();try{await seedOnce({auth,db});console.log('FIXTURES_ONLY_SEEDED')}finally{await db.terminate()}})().catch(e=>{console.error(e.message);process.exitCode=1});
module.exports={seedOnce,USERS,PATIENTS,LAB_PW};
